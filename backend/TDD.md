# Aika Backend — Technical Design Document (TDD)

**Scope:** Backend for roadmap v0 → v0.1.0 (see `/ROADMAP.md`)
**Status:** Draft for review
**Audience:** Backend, data, AI, DevOps and QA engineers

> Items marked **[DECISION]** are proposed defaults and need sign-off before v0.0.1 starts. Items marked **[OPEN]** are unresolved questions (Section 22).

> **Revision 2 (platform decisions):**
> 1. **Stack fixed to FastAPI + Redis + MySQL 8** (not PostgreSQL). Consequences are handled in §4, §8, §11, §14: no pgvector (dedicated vector store), no RLS (enforced tenant scoping in the data-access layer), no JSONB (MySQL `JSON`).
> 2. **Identity is delegated, not handled internally.** Aika is an OAuth 2.0 / OpenID Connect *client + resource server*. No passwords are stored or verified by us. Sign-up is offered through the external Identity Provider (IdP) via standard OAuth2/OIDC flows. Refresh tokens rotate with reuse detection (§10).
> 3. **Architecture is sized for mid-tier companies** (tens to low-hundreds of seats per tenant, hundreds of tenants, single region, managed services, no Kubernetes requirement) — see §1.4.
> 4. **Company Brain and Vault use recovery-phrase-rooted encryption** modeled on 12-word crypto-wallet security (BIP-39 style), with per-item randomized keys and nonces — see §19.2.

> **Revision 3:**
> 5. **A workspace is a self-contained operating environment.** Its required inventory — unique identity, name/description, members, roles & permissions, Workspace Brain, integrations, AI agents, workflows, projects and goals, settings, activity & audit history — is specified in §1.6 and is the contract the rest of the document implements.
> 6. **The AI architecture is OpenAI SDK-compatible** (§15.4): the gateway's internal contract is the Chat Completions / Responses / Embeddings surface, providers that speak it are reached with the official `openai` Python SDK, and Aika exposes an OpenAI-compatible `/openai/v1` API so existing OpenAI clients can call the platform without a custom SDK.

---

## Table of Contents

1. Goals, non-goals and constraints (incl. 1.5 Domain model, 1.6 Workspace contents)
2. Current state and migration plan
3. Architecture overview
4. Technology stack
5. Repository and module structure
6. Module design and dependency rules
7. Configuration, secrets and environments
8. Database design
9. API design
10. Authentication and authorization
11. Multi-tenancy and workspace isolation
12. Integration (connector) framework
13. Unified data layer and synchronization
14. Brand & Business Knowledge Engine (Company Brain / Workspace Brain)
15. AI model gateway (OpenAI SDK-compatible)
16. Agent runtime
17. Workflow engine and human-in-the-loop
18. Audit, logging, observability
19. Security design
20. Testing strategy
21. CI/CD, deployment, operations
22. Open questions and risks
23. Version-by-version implementation plan
24. Appendices

---

## 1. Goals, non-goals and constraints

### 1.1 Goals
- A **modular monolith** exposing a versioned REST API (`/api/v1`), with strict module boundaries that allow later extraction.
- Multi-tenant foundation: Company → Workspace, with server-side RBAC and enforced row-level tenant scoping (application-layer, since MySQL has no RLS).
- A connector framework where new providers are added without touching core code. First connectors: Google Sheets, HubSpot, CleverTap, Asana.
- A unified internal data model with provenance and idempotent sync.
- Company Brain and Workspace Brain (roadmap: "Brand Brain"): ingestion, chunking, embeddings, scoped retrieval with citations and versioning.
- Operating-model entities from the glossary (§1.5): Members, Roles/Permissions, Decisions, Projects, Goals, with agents as accountable-owned AI workers and a complete audit log.
- An **OpenAI SDK-compatible** AI model gateway (OpenAI, Anthropic, and any OpenAI-compatible provider) with usage and cost tracking; bounded agent runtime; workflow engine with human approvals.
- Every workspace is a complete operating environment as defined in §1.6.
- Every consequential action auditable.

### 1.2 Non-goals for v0.1 (from roadmap §4)
Full attribution engine, ad-platform analytics, advanced identity resolution, competitor/social intelligence at scale, creative/video generation, autonomous campaign management, public marketplace/SDK, forecasting.

### 1.3 Constraints
- Small team; prefer boring, well-supported technology.
- Existing code is Python (agno + OpenAI + pydantic), so the backend is Python / **FastAPI**.
- Datastores are fixed: **MySQL 8.0** (system of record), **Redis 7** (queue, cache, rate limit, locks, sessions). A third store (vector DB) is introduced only because MySQL has no usable vector index (§14).
- No microservices in v0.1. Async work runs in separate worker *processes* of the same codebase.
- No password handling, no credential-recovery email flows, no MFA implementation inside Aika — all delegated to the IdP.

### 1.4 Target scale (mid-tier sizing)
| Dimension | Design target (v0.1) | Headroom plan |
|---|---|---|
| Tenants (companies) | 50 – 500 | Shard-ready keys (`company_id` first in composite indexes) |
| Seats per tenant | 10 – 300 | — |
| Workspaces per tenant | 1 – 20 | — |
| API load | ~50 rps sustained, ~300 rps burst | Horizontal API replicas (stateless) |
| Connected data volume | up to ~5–20M canonical rows per tenant | Archive/partition by month for event-like tables |
| Knowledge base | up to ~200k chunks per workspace | Vector store scales independently |
| Background jobs | ~100 concurrent jobs | Add worker replicas |
| Availability | 99.5% single-region, multi-AZ managed MySQL/Redis | Multi-region is out of scope |
| Deployment | Docker on a managed container service (ECS/Cloud Run/Fly/VMs); managed MySQL (RDS/Cloud SQL/PlanetScale-compatible) and Redis | Kubernetes optional, not required |

Mid-tier implications: favour operational simplicity (managed services, few moving parts, one codebase, one image) over maximum scale; avoid bespoke infra (service mesh, Kafka, per-tenant databases). Large-enterprise needs (SSO per tenant with SCIM, BYOK/HSM, regional residency) are designed-for but deferred.

### 1.5 Domain model and glossary

Canonical product vocabulary. Code, API, database and docs must use these terms exactly.

| Concept | Definition | Backend representation |
|---|---|---|
| **Company** | The top-level organization using the platform. | `companies` (the tenant; `company_id` on every tenant row). Replaces "organization" used in earlier drafts and in ROADMAP.md. |
| **Workspace** | An independent working environment belonging to a company. | `workspaces` (`workspace_id`); the main unit of data, integration and automation isolation. Required contents are listed in §1.6. |
| **Member** | A human user associated with a company. | `members` (company membership of a `users` identity) + `workspace_members`. AI agents are **not** members. |
| **Role** | A collection of responsibilities and access permissions. | `roles` (scope `company` or `workspace`), system + custom. |
| **Permission** | An explicitly authorized action on a resource. | `permissions` = `(resource_type, action)`; granted via `role_permissions` and optional resource-level `resource_grants`. Deny by default. |
| **Company Brain** | Shared organizational knowledge and intelligence. | `brains` row with `scope=company`: brand profile, policies, shared knowledge, published Decisions. Encrypted under the Company-Brain key (§19.2). |
| **Workspace Brain** | Specialized knowledge and context for a workspace. | `brains` row with `scope=workspace`; extends/overrides Company Brain items. Encrypted under that workspace's Brain key. |
| **Integration** | A connected external application or data source. | `connectors` (catalog) → `connections` (authenticated link, secrets in the Vault) → `data_sources`. Workspace-scoped. |
| **AI Agent** | An AI worker assigned a defined responsibility. | `agents` with an explicit `responsibility`, an accountable human `owner_member_id`, allow-listed tools/knowledge, and its own permission set. |
| **Workflow** | A sequence of coordinated activities and actions. | `workflows` / `workflow_executions` (steps = agent, integration, approval, ...). |
| **Decision** | A business choice with context, rationale, ownership and approval. | `decisions` + immutable `decision_versions`, `decision_participants`, generic `approvals` (§8.6). |
| **Project** | A structured initiative with objectives and tasks. | `projects`, `project_objectives`, `project_tasks` (§8.6). Distinct from externally synced `external_projects`. |
| **Goal** | A measurable business outcome. | `goals` + `goal_measurements` (§8.6); projects, decisions, agents and workflows link to goals. |
| **Audit Log** | A record of important user, system and agent activities. | `audit_events` (append-only) with `actor_type ∈ member|system|agent|api_key|idp` (§18.1). |

**Relationships**
```
Company 1─* Workspace 1─* {Integration(Connection), AI Agent, Workflow, Project, Decision*, Goal*, Workspace Brain}
Company 1─1 Company Brain            Company 1─* Member *─* Workspace (via workspace_members + Role)
Goal 1─* Project(objectives) 1─* Task (assignee: Member | AI Agent)
Decision ─informs/implements─▶ Goal | Project | Workflow        Workflow ─requests─▶ Approval(Member)
AI Agent ─owned by─▶ Member; acts under an explicit Permission set; every action ─▶ Audit Log
(*Decision and Goal may also be company-level: workspace_id = NULL)
```
**Conventions that follow from the glossary**
- *Members, not users*, are the actors inside a company: `*_member_id` columns reference `members.id`; `users` is only the global IdP-linked identity (a person may be a Member of several companies). Existing `created_by`/`user_id` columns in this document mean the acting member unless they refer to authentication tables (`auth_sessions`, `user_identities`).
- **Agents act as AI workers, never as people:** they appear as `actor_type=agent` in the audit log, can be assigned tasks, and may *propose* Decisions but never approve them.
- **Scope rule:** a resource is either company-level (`workspace_id IS NULL`, allowed only for Company Brain, Decisions, Goals, company settings) or workspace-level. Workspace-level data is never readable from another workspace unless explicitly shared through the Company Brain or a Decision/Goal marked company-level.
- ROADMAP.md uses "Organization" and "Brand Brain"; map to **Company** and **Company Brain / Workspace Brain** respectively. Decisions, Projects and Goals are new first-class concepts beyond the roadmap's original entity list — phased in §23.

### 1.6 What every workspace contains

A workspace is **not complete** until it has all of the following. Creating a workspace (§8.2, bootstrap) provisions the identity, settings, system roles, an empty Workspace Brain and the workspace key domain in one transaction; everything else is added by members. Deleting or archiving a workspace removes or locks all of them together.

| Required element | Meaning | How the backend provides it | API (all under `/api/v1`) |
|---|---|---|---|
| **Unique identity** | Stable, globally unique id; human-facing slug unique within the company | `workspaces.id` (UUIDv7, never reused, never changes) + `workspaces.slug` (`UNIQUE(company_id, slug)`). The id is the only identifier used in foreign keys, audit rows, encryption AAD (§19.2) and storage keys. Renaming the slug does not change the id. | `GET /workspaces/{id}` returns `id`, `slug` |
| **Name and description** | Display name and purpose | `workspaces.name`, `workspaces.description`; both editable by `workspace_admin` | `PATCH /workspaces/{id}` |
| **Assigned members** | The humans who work in it | `workspace_members` (a `members` row of the same company, with status). A company member is not automatically in every workspace. | `GET/POST/PATCH/DELETE /workspaces/{id}/members` |
| **Workspace roles and permissions** | What each assigned member may do in *this* workspace | System workspace roles plus optional company-defined custom roles (`roles.scope=workspace`); effective permissions = workspace role ∪ company-wide grants, evaluated by `rbac` (§10.2). Permissions never leak from one workspace to another. | `GET /workspaces/{id}/roles`, `GET /workspaces/{id}/permissions` (caller's effective set) |
| **Workspace Brain** | Specialized knowledge and context | A `brains` row with `scope=workspace`, bootstrapped with the workspace, encrypted under that workspace's Brain key; retrieval merges it with the Company Brain (§14.2) | `/workspaces/{id}/brain/...` |
| **Connected integrations** | External applications and data sources | `connections` + `data_sources`, secrets in the workspace Vault | `/workspaces/{id}/connections`, `/data-sources` |
| **AI agents** | AI workers with a defined responsibility | `agents` rows owned by this workspace, each with an accountable member | `/workspaces/{id}/agents` |
| **Workflows** | Coordinated sequences of work | `workflows` and their executions, scoped to the workspace | `/workspaces/{id}/workflows` |
| **Projects and goals** | Structured initiatives and measurable outcomes | `projects` (workspace-scoped) and `goals` (workspace-scoped, or company-level and linked) | `/workspaces/{id}/projects`, `/workspaces/{id}/goals` |
| **Workspace-specific settings** | Locale, defaults, budgets, feature flags, notification and approval policy | `workspace_settings` (§8.2), validated against a versioned schema; overrides company defaults where the company allows | `GET/PATCH /workspaces/{id}/settings` |
| **Activity and audit history** | What members, the system and agents did | `audit_events` filtered by `workspace_id` (§18.1); the **activity feed** is a read model over the same events with human-readable summaries; the **audit history** is the full, permission-gated record (`audit.read`) | `GET /workspaces/{id}/activity`, `GET /workspaces/{id}/audit-events` |

**Completeness rule (release gate).** For every resource type in the table, an automated test creates two workspaces in one company and asserts that a member of workspace A cannot list, read, modify or reference any of B's elements, and that creating a workspace leaves it with an id, a Workspace Brain, default settings and a first audit event. This test is part of the tenant-isolation release gate (§11, §20).

**Workspace home.** `GET /workspaces/{id}` returns the identity, the caller's role and effective permissions, and counts plus health for each element (brain lock state, connections, agents, running workflows, open projects/goals, recent activity). The frontend dashboard is built from this single call.

---

## 2. Current state and migration plan

### 2.1 Current state (summary)
`backend/agents/` contains prototype agents (content, creative, policy, competitor analyzer, CRM manager, reviewer, human feedback block) built on `agno` with `OpenAIChat` hard-coded. Several files are empty placeholders. There is no server, DB, auth, tests or CI. `backend/env/` is a local virtualenv. `error_handling.error_handling` is imported by agents but does not exist in the repo. Prompts/config dicts are imported by bare module name (`from content_agent_prompts import ...`), so the agents cannot be imported as a package today.

### 2.2 Migration approach
1. Do **not** extend the prototypes in place. Create the new package layout (Section 5) and move the prototypes to `app/modules/agents/legacy/` (or `backend/prototypes/`) untouched, excluded from lint/coverage, until each is rewritten.
2. Rewrite each prototype against the **model gateway** and **agent runtime** interfaces (Sections 15–16) in v0.0.8. Mapping:

| Prototype | Becomes |
|---|---|
| `content_agents/*` | Content/Brand Assistant agent template + `ContentDraft` structured outputs (post-v0.1 for channel variety) |
| `policies_agent/*` | Brand consistency checker (v0.0.7) |
| `compeitior_analyzer_agents/*` | Research Agent tool (deferred in depth; basic research in v0.1) |
| `crm_manager_agent.py`, `reviewer_agent.py`, `human_feedback_block.py` | Workflow definitions with approval steps (v0.0.9) |
| `analyst/report/scheduler/posting` (empty) | Business Analyst, Reporting agents (v0.0.8); scheduler → workflow scheduled trigger; posting → deferred |

3. Fix hygiene in v0.0.1: root `.gitignore` (`env/`, `.venv/`, `.env`, `__pycache__/`, `.DS_Store`), correct `backend/README.md` (still carries the old project name), pin deps with a lock file, remove `package-lock.json` from the frontend `.gitignore` list (lock files should be committed).

---

## 3. Architecture overview

```
                        ┌──────────────────────────────────────────┐
  Frontend (React) ───▶ │  API process (FastAPI, uvicorn)          │ ◀──▶ External IdP
  Webhooks/3rd party ─▶ │  routers → services → repositories       │      (OAuth2 / OIDC:
                        └───────┬──────────────┬───────────────────┘       login + signup)
                                │              │
                       ┌────────▼───┐   ┌──────▼───────┐
                       │ MySQL 8    │   │ Redis        │ (queue, cache, rate limit, locks,
                       │ (InnoDB)   │   └──────▲───────┘  unlock sessions, token-family state)
                       └────────▲───┘          │
                                │      ┌───────┴──────┐
                                │      │ Vector store │ (Qdrant; encrypted payloads)
                                │      └──────▲───────┘
                                │      ┌───────┴────────────────────┐
                                └──────│ Worker process(es)         │
                                       │ sync jobs, ingestion,      │
                                       │ agent runs, workflow steps,│
                                       │ scheduler (beat)           │
                                       └───────┬────────────────────┘
                                               │
              ┌────────────────────────────────┼────────────────────────┐
              ▼                                ▼                        ▼
      External providers               LLM providers             Object storage (S3)
      (Sheets, HubSpot, ...)           (OpenAI, Anthropic)       (files, assets)
```

**Style:** layered inside each module — `router (HTTP) → service (business logic) → repository (DB) `, plus `schemas` (pydantic), `models` (ORM), and `tasks` (async jobs). Cross-module calls go through the other module's **public service interface** only.

**Process types** (one codebase, one image, different commands): `api`, `worker`, `scheduler`.

---

## 4. Technology stack

| Concern | Choice **[DECISION]** | Rationale / alternatives |
|---|---|---|
| Language | Python 3.12 | Matches existing code and venv |
| Web framework | FastAPI + Uvicorn | Async, pydantic-native, OpenAPI for free |
| Validation | Pydantic v2 | Already in use |
| ORM / migrations | SQLAlchemy 2.0 (async) + Alembic | Mature, explicit |
| Database | **MySQL 8.0 (InnoDB, utf8mb4)** | Fixed platform decision. Relational integrity, `JSON` type, generated columns, `SKIP LOCKED`, InnoDB FULLTEXT. Driver: `asyncmy`/`aiomysql` via SQLAlchemy 2 async |
| Vector store | **Qdrant** (single node → managed cloud) behind a `VectorStore` interface | MySQL Community has no vector index. Qdrant is simple to run for mid-tier, supports payload filtering by `workspace_id`. Alternatives behind the same interface: pgvector-in-a-sidecar-Postgres, OpenSearch k-NN |
| Queue / workers | Redis + **Arq** (async) or Celery | Arq is lightweight and async-native; Celery if team prefers maturity. Behind a `JobQueue` interface |
| Cache / rate limit | Redis | |
| Object storage | S3-compatible (MinIO locally) | Files, brand assets |
| Auth | **External IdP via OAuth 2.0 Authorization Code + PKCE / OIDC** (Auth0, Okta, Keycloak, Cognito, Azure Entra, Google Workspace). `authlib` as client, `PyJWT`/`authlib.jose` to validate JWTs against the IdP's JWKS | §10. No password storage in Aika |
| Encryption | `cryptography` (AES-256-GCM, HKDF, Argon2id via `argon2-cffi`), BIP-39 wordlist (`mnemonic` lib); cloud KMS for the operational wrap | §19.2 |
| HTTP client | `httpx` (async) | Already a dependency |
| LLM SDKs | Official **`openai` Python SDK** as the primary client, pointed at any OpenAI-compatible `base_url` (OpenAI, Azure OpenAI, Groq, Together, vLLM, Ollama, …). `anthropic` SDK only inside the Anthropic adapter, which translates to and from the OpenAI shape. **agno** only inside the agent runtime adapter | One client contract; §15.4 |
| Doc parsing | `pypdf`, `python-docx`, `trafilatura` (web) | |
| Logging | `structlog` JSON | |
| Tracing/metrics | Prometheus metrics (required); OpenTelemetry tracing (optional in v0.1, via managed APM) | Mid-tier: use the cloud provider's managed monitoring where possible |
| Errors | Sentry | |
| Testing | pytest, pytest-asyncio, httpx `AsyncClient`, factory-boy, testcontainers (MySQL/Redis/Qdrant), a mock OIDC provider (e.g. `oidc-provider-mock` / Keycloak test realm), respx (HTTP mocks), hypothesis (selected), locust/k6 (load) | |
| Lint/format/type | ruff, black (or ruff-format), mypy (strict on core), pre-commit | |
| Dependency mgmt | `uv` or `pip-tools` with lock file | Reproducible builds |
| Containers | Docker, docker-compose for local | |
| CI | GitHub Actions (frontend CI exists already) | |

---

## 5. Repository and module structure

```
backend/
  TDD.md
  README.md
  pyproject.toml
  alembic.ini
  Dockerfile
  docker-compose.yml          # mysql, redis, qdrant, minio, keycloak (dev IdP), api, worker
  .env.example
  migrations/                 # alembic versions
  app/
    main.py                   # app factory, router mounting
    worker.py                 # worker entry point
    scheduler.py              # periodic jobs entry point
    core/                     # config, db, security primitives, logging, errors, deps, events
      config.py  database.py  security.py  logging.py  errors.py
      pagination.py  responses.py  middleware.py  queue.py  clock.py
    shared/                   # id generation, enums, base models, utils, types
    modules/
      auth/        users/       companies/   workspaces/   members/
      crypto_vault/                                  # §19.2: recovery phrase, key hierarchy, vault
      rbac/        integrations/  datasync/      knowledge/     # knowledge = Company + Workspace Brain
      decisions/   projects/      goals/
      ai_gateway/  agents/        workflows/     analytics/
      audit/       settings/      files/
        # each module:
        #   router.py  service.py  repository.py  models.py  schemas.py
        #   tasks.py   events.py   exceptions.py  tests/ (unit)
  connectors/                 # provider adapters (plugin-style)
    base.py  registry.py
    google_sheets/  hubspot/  clevertap/  asana/
  tests/
    integration/  api/  e2e/  security/  load/  fixtures/
  prototypes/                 # legacy agents (excluded from CI gates)
```

Roadmap §0.0.1 modules (`core`, `auth`, `users`, `companies`, `workspaces`, `integrations`, `knowledge`, `agents`, `workflows`, `analytics`, `audit`, `shared`) map 1:1; `members`, `decisions`, `projects`, `goals` come from the domain glossary (§1.5); `rbac`, `datasync`, `ai_gateway`, `settings`, `files` are added because they are distinct responsibilities. `analytics` is a stub in v0.1 (reporting reads only).

---

## 6. Module design and dependency rules

### 6.1 Allowed dependency direction
```
core, shared  ◀── everything
auth, users, companies, workspaces, members, rbac, audit, settings   (platform layer)
      ▲
integrations, files, datasync                                   (data layer)
      ▲
knowledge, ai_gateway                                           (intelligence layer)
      ▲
agents ──▶ ai_gateway, knowledge, integrations (via tool registry)
      ▲
goals, projects, decisions ──▶ knowledge, datasync (read), agents (assignment), rbac, audit
      ▲
workflows ──▶ agents, integrations, decisions, projects, goals, audit, rbac
```
Rules (enforced by `import-linter` in CI):
- No module imports another module's `repository` or `models` — only `service` public interface or `schemas`.
- Lower layers never import upper layers. Cross-layer notification uses **domain events** (in-process pub/sub in v0.1; outbox pattern for anything that must be reliable — see 6.3).
- Connectors depend only on `connectors.base` and `core`; never on module internals.

### 6.2 Module responsibilities

| Module | Responsibility | Key public interface |
|---|---|---|
| `auth` | OIDC client (login/signup redirect, callback, token validation, session + refresh-token rotation, logout/revocation). **No passwords.** | `AuthService.validate_access_token`, `SessionService.rotate` |
| `crypto_vault` | Recovery-phrase generation/verification, key hierarchy, wrap/unwrap, unlock sessions, encrypt/decrypt primitives for Vault, Company Brain and Workspace Brain | `KeyService`, `VaultService`, `EnvelopeCipher` |
| `users` | Profile, preferences | `UserService.get/update` |
| `companies` | Company lifecycle, company settings, company-level Brain bootstrap | `CompanyService` |
| `members` | Member lifecycle (invite/join/suspend/remove), company + workspace membership | `MemberService` |
| `decisions` | Decision drafting, versions, participants, approval, outcomes, publish-to-Brain | `DecisionService` |
| `projects` | Projects, objectives, tasks (member/agent assignees), external task mirroring | `ProjectService` |
| `goals` | Goals, metric definitions, measurements (manual/automatic), progress/risk | `GoalService` |
| `workspaces` | Workspace lifecycle and bootstrap (§1.6: identity, brain, settings, key domain, first audit event), archive/delete | `WorkspaceService.create/archive/home` |
| `rbac` | Roles, permissions, policy evaluation | `PermissionChecker.require(ctx, perm, resource)` |
| `integrations` | Connector registry, connections, credentials, health | `ConnectionService` |
| `datasync` | Sync runs, cursors, canonical entities, source mapping, identity links, DQ | `SyncService`, `EntityRepository` |
| `knowledge` | Brand profile, documents, chunks, embeddings, retrieval, brand checks | `KnowledgeService.retrieve` |
| `ai_gateway` | OpenAI-compatible model gateway, provider adapters, usage/cost, `/openai/v1` API (§15) | `ModelGateway.generate/structured/embed` |
| `agents` | Agent definitions, runs, tools | `AgentRuntime.run` |
| `workflows` | Definitions, triggers, executions, approvals | `WorkflowEngine` |
| `audit` | Append-only audit events | `AuditService.record` |
| `settings` | Feature flags, company settings, workspace-specific settings (§8.2 `workspace_settings`) | `SettingsService` |
| `files` | Upload, storage, virus-scan hook, signed URLs | `FileService` |

### 6.3 Events and the outbox
- Services emit domain events (`UserRegistered`, `ConnectionCreated`, `SyncCompleted`, `ApprovalDecided`, …).
- Audit and notifications subscribe. For events that must not be lost (audit, workflow triggers), write to an `outbox_events` table in the **same transaction** as the state change; a relay worker publishes them. Others can be in-process.

---

## 7. Configuration, secrets and environments

- `pydantic-settings` `Settings` class, loaded from env vars (12-factor). Nested groups: `DB_*`, `REDIS_*`, `VECTOR_*`, `OIDC_*` (issuer, client_id, client_secret/private-key, redirect URIs, audience, JWKS cache TTL), `CRYPTO_*` (KMS key id, session TTLs), `STORAGE_*`, `LLM_*`, `CONNECTOR_OAUTH_<PROVIDER>_*` (third-party connector apps, distinct from the login IdP).
- Environments: `local`, `test`, `staging`, `production`. Settings validate at startup; app refuses to boot in production with default secrets, `DEBUG=true`, or wildcard CORS.
- `.env.example` committed; `.env` ignored. No secrets in repo; CI secret scanning (gitleaks).
- Secrets: env vars from the platform secret manager in cloud; `SecretStore` interface for **tenant** secrets (connector tokens, BYO LLM keys) → encrypted in DB (Section 19.2).
- Feature flags: `feature_flags` table (key, scope: global/company/workspace, enabled, rollout). Read through cached `SettingsService`.

---

## 8. Database design

### 8.1 Conventions
- **MySQL 8.0, InnoDB, `utf8mb4` / `utf8mb4_0900_ai_ci`**, `sql_mode=STRICT_ALL_TABLES,ONLY_FULL_GROUP_BY`, isolation `READ COMMITTED` (avoids gap-lock contention in job tables), single schema in v0.1.
- **Type mapping used in the entity listings below** (written in Postgres-neutral shorthand): `uuid` → `BINARY(16)` (UUIDv7 stored binary for index locality; API exposes the string form); `jsonb` → MySQL `JSON`; `text[]`/`x[]` → `JSON` array (or a child table when it must be queried/indexed); `bytea` → `VARBINARY`/`LONGBLOB`; `timestamptz` → `DATETIME(6)` stored in UTC; `vector` → not in MySQL (see §14, vector store). Partial indexes are emulated with generated columns + unique indexes.
- MySQL-specific rules: every `JSON` column that is queried gets a **generated column + index**; no `SELECT ... FOR UPDATE` without `SKIP LOCKED`/`NOWAIT` on queue-like tables; DDL on large tables uses online DDL (`ALGORITHM=INPLACE`) or `gh-ost`/`pt-online-schema-change` for risky changes; `ON UPDATE CURRENT_TIMESTAMP(6)` is **not** relied on (set in app, testable with `Clock`).
- Primary keys: **UUIDv7** (time-sortable) `id uuid` (`BINARY(16)`). Public API exposes UUIDs.
- Every tenant-owned table has `company_id` and (where applicable) `workspace_id`, both `NOT NULL` with FKs and composite indexes starting with the tenant column.
- Timestamps: `created_at`, `updated_at` (`timestamptz`, UTC). Soft delete (`deleted_at`) for user-facing entities; hard delete governed by retention jobs.
- Enums as `VARCHAR` + `CHECK` constraint (MySQL 8.0.16+ enforces CHECK; avoids `ENUM` migration pain).
- JSONB only for provider-specific/variable payloads; core attributes are columns.
- Migrations: Alembic, linear history, one migration per PR, each tested upgrade + downgrade in CI. Destructive changes use expand → migrate → contract.
- Tenant isolation: MySQL has **no Row-Level Security**; isolation is enforced in the data-access layer with a mandatory tenant filter (see §11), plus optional per-tenant **secure views** for the reporting role.
- Connection settings: `pool_pre_ping`, TLS to DB required in staging/production, least-privilege DB users (`app_rw` for API/worker, `app_migrate` for DDL, `app_ro` for reporting; `audit_events` has INSERT/SELECT only for `app_rw`).

### 8.2 Core entities (v0 → v0.0.5)

```
companies(id, name, slug*, plan, status, settings jsonb, created_at, ...)
users(id, email*, email_verified bool /*mirrored from IdP claim*/, full_name, avatar_url, status,
      last_login_at, ...)                            -- NO password/MFA columns: IdP owns credentials
user_identities(id, user_id, issuer*, subject*, idp_alias, last_claims_hash, created_at,
                UNIQUE(issuer, subject))              -- links IdP identity (iss+sub) to a local user
auth_sessions(id, user_id, family_id, idp_session_id null, refresh_token_enc, refresh_jti_hash,
              created_at, last_rotated_at, expires_at, absolute_expires_at, revoked_at,
              revoke_reason, user_agent, ip)          -- see §10: rotating refresh + reuse detection
-- Member = a human user associated with a company (a user may be a member of several companies)
members(id, company_id, user_id, display_name, job_title, status /*invited|active|suspended|removed*/,
        company_role_id /*-> roles (scope=company)*/, invited_by, joined_at, UNIQUE(company_id, user_id))
workspaces(id /*UUIDv7, unique identity, immutable*/, company_id, name, slug, description,
           status /*provisioning|active|archived|deleting*/, created_by_member_id, created_at,
           UNIQUE(company_id, slug))
-- Workspace-specific settings (versioned schema, §1.6). One row per workspace, created at bootstrap.
workspace_settings(workspace_id pk, company_id, schema_version,
                   timezone, locale,
                   default_model_alias /*fast|balanced|reasoning*/,
                   ai_monthly_budget_usd, ai_budget_hard_limit bool,
                   approval_policy json /*separation_of_duties, default reviewers, timeouts*/,
                   notification_prefs json,
                   brain_search_mode /*semantic|blind_index_only*/,
                   flags json /*workspace feature flags; company flags win when a flag is company-locked*/,
                   updated_by_member_id, updated_at)
workspace_members(id, company_id, workspace_id, member_id, role_id /*-> roles (scope=workspace)*/,
                  status, UNIQUE(workspace_id, member_id))   -- FK (company_id, member_id) → members
-- Role = collection of responsibilities and access permissions
roles(id, company_id null /*null = system role*/, scope /*company|workspace*/, key, name, description,
      is_system, UNIQUE(company_id, scope, key))
-- Permission = an explicitly authorized action on a resource: (resource_type, action[, constraint])
permissions(id, key* /*e.g. integrations.connect*/, resource_type, action, description,
            constraint_schema json null /*optional allowed conditions, e.g. {"own_only":true}*/)
role_permissions(role_id, permission_id, constraint json null)
-- Explicit, resource-level grants layered on top of roles (least privilege, deny-by-default)
resource_grants(id, company_id, workspace_id null, principal_type /*member|agent|api_key*/, principal_id,
                resource_type, resource_id, permission_id, effect /*allow|deny*/, granted_by, expires_at)
invitations(id, company_id, workspace_id null, email, company_role_id, workspace_role_id null,
            token_hash, expires_at, accepted_at, invited_by)
api_keys(id, workspace_id, name, key_prefix, key_hash, scopes[], last_used_at, revoked_at)
feature_flags(id, key, scope_type, scope_id, enabled, config jsonb)
-- Audit Log: important activities of members, the system and AI agents
audit_events(id, company_id, workspace_id null,
             actor_type /*member|system|agent|api_key|idp*/, actor_id,
             on_behalf_of_member_id null /*for agent/api_key actions initiated by a member*/,
             agent_run_id null, workflow_execution_id null, decision_id null,
             action, resource_type, resource_id, outcome /*success|denied|failure*/,
             metadata jsonb /*allow-listed, no secrets/prompts*/, ip, request_id, created_at,
             prev_hash binary(32) null, row_hash binary(32) null /*optional tamper-evidence chain*/)
outbox_events(id, topic, payload jsonb, created_at, published_at null, attempts)
files(id, company_id, workspace_id, storage_key, filename, mime, size, sha256,
      status, uploaded_by, ...)
```

### 8.3 Integration and data entities (v0.0.4 → v0.0.6)

```
connectors(key pk, name, auth_type, capabilities jsonb, version)    -- seeded from registry
connections(id, company_id, workspace_id, connector_key, display_name, status,
            account_identifier, scopes[], credential_id /*-> vault_items*/, config jsonb,
            health_status, last_health_check_at, last_sync_at, last_error, created_by)
-- "Vault" item store; encryption design in §19.2
vault_items(id, company_id, workspace_id, kind /*oauth|api_key|llm_key|webhook_secret|...*/,
            label, ciphertext bytea, nonce binary(12), dek_wrapped bytea, dek_wrap_nonce binary(12),
            wrapping_key_id, wrapping_key_version, aad_hash, expires_at, rotated_at, created_by)
-- (`credentials` in later sections refers to vault_items of kind oauth/api_key)
data_sources(id, workspace_id, connection_id, external_ref /*sheet id, hub object type*/,
             name, config jsonb, sync_mode, schedule_cron, enabled)
sync_runs(id, data_source_id, workspace_id, type /*full|incremental|webhook*/, status,
          started_at, finished_at, cursor_before, cursor_after,
          counts jsonb /*fetched, created, updated, skipped, failed*/, error, triggered_by,
          idempotency_key UNIQUE)
sync_cursors(data_source_id pk, cursor jsonb, updated_at)
sync_failures(id, sync_run_id, external_id, error_code, payload jsonb, retry_count, resolved_at)
webhook_events(id, connector_key, connection_id, external_event_id, payload jsonb,
               received_at, processed_at, status, UNIQUE(connector_key, external_event_id))
```

**Canonical entities** (prioritise those needed for the first workflows; others later):

Naming note (glossary collision): **"Company" always means the tenant** (the customer organization using Aika). External CRM companies are called **accounts**; externally synced projects/tasks are **external_projects/external_tasks** to distinguish them from native Aika **Projects** (§8.6). All tables below also carry `company_id` (omitted from the listing for brevity) per §8.1.

```
contacts(id, workspace_id, email, phone, first_name, last_name, account_id, attributes jsonb,
         source_updated_at, ...)
accounts(id, workspace_id, name, domain, industry, attributes jsonb, ...)      -- CRM companies
deals(id, workspace_id, name, amount, currency, stage, pipeline, owner_ref, account_id,
      contact_ids, close_date, attributes jsonb, ...)
customers(id, workspace_id, attributes jsonb)                   -- CleverTap profiles resolve here
events(id, workspace_id, customer_id null, name, occurred_at, properties jsonb, source)
external_projects(id, workspace_id, name, status, attributes jsonb)   -- e.g. Asana projects
external_tasks(id, workspace_id, external_project_id, title, status, assignee_ref, due_date, attributes jsonb)
tabular_records(id, workspace_id, data_source_id, row_key, data jsonb)   -- Sheets raw rows
```

**Source mapping (provenance) — one table for all canonical types:**
```
source_records(id, workspace_id, connection_id, provider, external_type, external_id,
               entity_type, entity_id, raw_payload jsonb /*or object-store ref if large*/,
               content_hash, source_updated_at, last_synced_at, freshness_status,
               mapping_status /*mapped|partial|failed*/, mapping_version,
               UNIQUE(workspace_id, provider, external_type, external_id))
```
**Identity foundation:**
```
identity_links(id, workspace_id, entity_a_type, entity_a_id, entity_b_type, entity_b_id,
               match_rule, confidence numeric, status /*auto|suggested|confirmed|rejected*/,
               evidence jsonb, created_by)
```
Only `confidence ≥ threshold` **and** deterministic rule (e.g. exact normalized email) auto-links; ambiguous matches stay `suggested` for human confirmation. Never auto-merge entities.

### 8.4 Brain entities — Company Brain and Workspace Brain (v0.0.7)

**Definitions.** The **Company Brain** is shared organizational knowledge and intelligence (brand identity, mission, policies, products, audiences, approved messaging, decision log summaries) readable by every workspace of the company according to permissions. A **Workspace Brain** is specialized knowledge and context for one workspace (campaign playbooks, team processes, local terminology, project context) and may **extend or override** Company Brain items. Both are the same storage model with a different `scope`; retrieval merges them (§14.2).

```
-- Every content-bearing column marked [ENC] is stored ENCRYPTED (§19.2):
-- AES-256-GCM ciphertext + nonce + per-row random DEK wrapped under the Company-Brain or Workspace-Brain key.
brains(id, company_id, workspace_id null /*null = Company Brain*/, scope /*company|workspace*/,
       name, status, created_at, UNIQUE(company_id, workspace_id))
brand_profiles(id, brain_id, current_version_id)                    -- company brand; workspace may hold an override
brand_profile_versions(id, brand_profile_id, version_no, content_enc [ENC] /*mission, vision, voice, audience, ...*/,
                       status /*draft|published*/, created_by_member_id, created_at)
knowledge_documents(id, company_id, brain_id, workspace_id null, title_enc [ENC],
                    source_type /*manual|file|web|connector|decision|project*/, file_id, source_url_enc [ENC],
                    status, current_version_id, visibility /*company|workspace|restricted*/,
                    access_policy jsonb, tags_enc [ENC], overrides_document_id null)
knowledge_document_versions(id, document_id, version_no, content_hash /*HMAC, not plain SHA*/, text_ref, metadata_enc [ENC])
knowledge_chunks(id, company_id, brain_id, workspace_id null, document_version_id, ordinal, text_enc [ENC],
                 token_count, vector_point_id /*-> vector store*/, embedding_model, metadata_enc [ENC])
brand_rules(id, brain_id, type /*terminology|prohibited|disclaimer|tone*/, pattern_enc [ENC], severity, active)

-- Key management metadata (§19.2): ONE recovery phrase per company; workspace keys are derived from it
company_keys(id, company_id, key_role /*root*/, key_version, wrapped_key varbinary,
             wrap_scheme /*recovery_phrase|kms_operational*/, kdf_params json, salt binary(16),
             check_value binary(32) /*phrase verifier*/, status /*active|retired*/, created_at, rotated_at)
key_domains(id, company_id, workspace_id null, domain /*company_brain|workspace_brain|vault|brain_search*/,
            key_version, status, rotated_at)                        -- derivation metadata only, no key material
recovery_phrase_receipts(id, company_id, created_by_member_id, created_at, confirmed_at, confirmed_by_member_id, last_verified_at)
unlock_sessions(id, company_id, workspace_id null, member_id,
                scope /*company_brain|workspace(ws)|all*/, created_at, expires_at, revoked_at)
```
**Indexing (MySQL + vector store):**
- Vectors live in **Qdrant**, one collection per embedding model with payload `{company_id, brain_id, workspace_id|null, document_id, version_id, chunk_id}`; every query carries a mandatory `company_id` filter plus a `brain_id IN (company brain, caller's workspace brain)` filter (payload indexes on both). Chunk **text is not stored in the vector store**; only the vector and opaque ids (no plaintext payload).
- Keyword search over ciphertext is impossible, so v0.1 retrieval is vector-first; optional **blind-index tokens** (HMAC of normalized terms under a `brain_search` subkey) in a `chunk_terms(chunk_id, term_hmac)` table enable exact-term lookup without exposing plaintext (§14.2).
- Plain structural columns (ids, ordinal, token_count, status, timestamps) stay unencrypted so MySQL can index/filter. `embedding_model` stored per chunk so models can be migrated by re-embedding.

### 8.5 AI, agent and workflow entities (v0.0.8 → v0.0.9)

```
ai_provider_configs(id, company_id, workspace_id null, provider, credential_id, enabled, defaults jsonb)
ai_models(provider, model, capabilities jsonb /*tools, json_mode, vision, ctx_window*/,
          price_in_per_mtok, price_out_per_mtok, active)
ai_usage(id, company_id, workspace_id, provider, model, run_id null, agent_run_id null,
         prompt_tokens, completion_tokens, cost_usd, latency_ms, status, created_at)

-- AI Agent = an AI worker assigned a defined responsibility, owned by an accountable human member
agents(id, company_id, workspace_id, key, name, description,
       responsibility text /*the defined job: scope, deliverables, boundaries ("what I am accountable for")*/,
       owner_member_id /*accountable human*/, instructions, model_policy jsonb,
       knowledge_scope jsonb /*which brains/documents/tags*/, allowed_tools[], limits jsonb /*max_steps,max_tokens,timeout*/,
       status, version, is_template)
agent_assignments(id, company_id, workspace_id, agent_id, target_type /*goal|project|workflow*/, target_id,
                  role /*owner|contributor|reviewer-assist*/, created_by_member_id)
agent_versions(...)                       -- immutable snapshots
agent_runs(id, agent_id, agent_version, workspace_id, status, input jsonb, output jsonb,
           error, started_at, finished_at, triggered_by, workflow_execution_id null, cost_usd)
agent_run_steps(id, run_id, step_no, type /*llm|tool|retrieval*/, input jsonb, output jsonb,
                started_at, duration_ms, status, error)

workflows(id, workspace_id, name, status, current_version_id)
workflow_versions(id, workflow_id, version_no, definition jsonb, created_by)  -- DAG, see 17
workflow_triggers(id, workflow_id, type /*manual|schedule|api|event*/, config jsonb, enabled)
workflow_executions(id, workflow_version_id, workspace_id, status, trigger_type, input jsonb,
                    output jsonb, started_at, finished_at, error, idempotency_key)
workflow_step_executions(id, execution_id, step_key, status, attempt, input jsonb, output jsonb,
                         started_at, finished_at, error, next_retry_at)
-- Generic human approval; subject may be a workflow step, a Decision, an agent action, a brain publish, ...
approvals(id, company_id, workspace_id, subject_type /*workflow_step|decision|agent_action|brain_publish|...*/,
          subject_id, execution_id null, step_key null,
          status /*pending|approved|rejected|expired|cancelled*/,
          payload jsonb, requested_by_type /*member|agent|system*/, requested_by_id, requested_at,
          decided_at, decided_by_member_id, reviewer_ids[], required_approvals int default 1, comment)
approval_comments(id, approval_id, member_id, body, created_at)
```

### 8.6 Decisions, Projects and Goals (company operating model)

```
-- Goal = a measurable business outcome
goals(id, company_id, workspace_id null /*null = company-level goal*/, parent_goal_id null,
      title, description_enc [ENC], owner_member_id,
      metric_key, metric_definition jsonb /*what is measured: source (entity query/data_source/manual), aggregation, filters*/,
      unit, direction /*increase|decrease|maintain*/, baseline_value, target_value, current_value,
      period_start, period_end, status /*draft|active|at_risk|achieved|missed|cancelled*/,
      measurement_mode /*manual|automatic*/, last_measured_at, created_at)
goal_measurements(id, goal_id, company_id, value, measured_at, source /*manual|data_sync|agent|workflow*/,
                  source_ref jsonb /*provenance: source_record ids / query hash*/, recorded_by_type, recorded_by_id)
goal_links(id, goal_id, target_type /*project|decision|agent|workflow*/, target_id)       -- what contributes to the goal

-- Project = a structured initiative with objectives and tasks (native to Aika; not the synced external_projects)
projects(id, company_id, workspace_id, name, description_enc [ENC], objective_enc [ENC], owner_member_id,
         status /*proposed|planned|active|on_hold|completed|cancelled*/, start_date, target_date, completed_at,
         created_by_type /*member|agent*/, created_by_id)
project_objectives(id, project_id, title, description_enc [ENC], goal_id null /*serves this Goal*/, status, ordinal)
project_tasks(id, company_id, workspace_id, project_id, objective_id null, parent_task_id null, title,
              description_enc [ENC], status /*todo|in_progress|blocked|done|cancelled*/, assignee_type /*member|agent*/,
              assignee_id, due_date, priority, depends_on json,
              external_link jsonb null /*e.g. {provider:"asana", external_id:"..."} when mirrored via a connector*/)
project_members(project_id, member_id, project_role /*lead|contributor|viewer*/)

-- Decision = a business choice with context, rationale, ownership and approval
decisions(id, company_id, workspace_id null /*null = company-level decision*/, title,
          status /*draft|proposed|in_review|approved|rejected|implemented|superseded|reversed*/,
          owner_member_id /*accountable decision owner*/, current_version_id,
          decided_at, review_by_date /*when to check outcome*/, supersedes_decision_id null,
          created_by_type /*member|agent*/, created_by_id, created_at)
decision_versions(id, decision_id, version_no,
                  context_enc [ENC]   /*situation, data, constraints*/,
                  options_enc [ENC]   /*alternatives considered*/,
                  choice_enc [ENC]    /*what is decided*/,
                  rationale_enc [ENC] /*why*/,
                  risks_enc [ENC], expected_outcome_enc [ENC],
                  created_by_type, created_by_id, created_at)   -- immutable; edits create a new version
decision_links(id, decision_id, target_type /*goal|project|workflow|agent_run|document|deal|...*/, target_id,
               relation /*informs|implements|blocks|evidence*/)
decision_participants(decision_id, member_id, role /*owner|approver|consulted|informed*/)   -- RACI-style
decision_outcomes(id, decision_id, reviewed_at, reviewed_by_member_id, outcome_enc [ENC], assessment /*as_expected|better|worse|inconclusive*/)
-- Approval of a decision uses the generic `approvals` table (subject_type='decision').
```
**Rules**
- A Decision must have an **owner** (a Member), **context** and **rationale** before it can leave `draft`; approval must be granted by a Member with `decisions.approve` who is an approver participant and **not the sole author when separation-of-duties is on**. AI agents may *draft or propose* decisions (`created_by_type=agent`) but **cannot approve**; approvals are always human.
- Approved decisions are **immutable** (new version + re-approval to change; or `superseded`/`reversed` with a link). Approved decisions are optionally **published into the Brain** as `knowledge_documents(source_type='decision')` so agents retrieve organizational precedent (company-level decision → Company Brain; workspace decision → Workspace Brain).
- Goals have a measurable `metric_definition`; **automatic** goals are evaluated by a scheduled job that runs a vetted, parameterized query over canonical entities (never free-form SQL), writing `goal_measurements` with provenance. `at_risk` status is computed from trajectory vs target (simple linear projection in v0.1).
- Projects link to Goals via objectives; tasks can be assigned to Members **or AI Agents** (agent tasks execute through the agent runtime and, if they have side effects, through approvals). Mirroring tasks to Asana is a connector operation recorded in `external_link`.
- Workflows reference Decisions/Projects/Goals as context and can create/advance them (e.g. "decision approved → create project + tasks → Asana tasks"), all audited.

### 8.7 Indexing and retention
- All tenant tables: `(workspace_id, created_at desc)` or `(workspace_id, <lookup>)`.
- `audit_events` and `ai_usage`, `agent_run_steps`, `sync_runs` are high-volume: use MySQL `PARTITION BY RANGE` on month (PK must include the partition column — design the PK as `(id, created_at)` for these tables; evaluate in v0.0.10) or archive-and-purge jobs, retention configurable (default: audit 400 days, step payloads 90 days).
- Large payloads (`raw_payload`, step I/O) over a threshold (e.g. 256 KB) go to object storage with a reference.

---

## 9. API design

### 9.1 Conventions
- Base path `/api/v1`. Breaking change → `/api/v2`. Additive changes allowed within v1.
- JSON, `snake_case`. IDs are UUID strings. Timestamps ISO-8601 UTC.
- Resource-oriented, tenant in path: `/api/v1/workspaces/{workspace_id}/...`; company-level: `/api/v1/companies/{company_id}/...`. Tenant derived from path **and verified against the token's membership** on every request.
- Success envelope:
```json
{ "data": { ... }, "meta": { "request_id": "..." } }
```
- List envelope (cursor pagination default; `limit` ≤ 100):
```json
{ "data": [ ... ], "meta": { "next_cursor": "...", "has_more": true, "request_id": "..." } }
```
- Filtering: `?filter[status]=active`; sorting: `?sort=-created_at`; sparse fields optional later.
- Idempotency: `Idempotency-Key` header on non-idempotent POSTs that trigger side effects (sync run, workflow execute, agent run, invite).
- Optimistic concurrency: `ETag` / `If-Match` on mutable configs (workflow definitions, brand profile).
- OpenAPI auto-generated; schema snapshot committed and diffed in CI to detect breaking changes.

### 9.2 Error format (RFC 7807-style)
```json
{
  "error": {
    "code": "validation_error",
    "message": "Request validation failed",
    "details": [{ "field": "email", "code": "invalid_format", "message": "..." }],
    "request_id": "..."
  }
}
```
| HTTP | `code` examples |
|---|---|
| 400 | `bad_request`, `validation_error` (422 acceptable for FastAPI; **[DECISION]** normalize to 422 for validation) |
| 401 | `unauthenticated`, `token_expired`, `token_invalid` |
| 403 | `forbidden`, `permission_denied`, `workspace_access_denied` |
| 404 | `not_found` (also returned for cross-tenant access to avoid leaking existence) |
| 409 | `conflict`, `duplicate_resource`, `version_conflict` |
| 429 | `rate_limited` (with `Retry-After`) |
| 5xx | `internal_error`, `upstream_error`, `upstream_timeout` |

A single error code registry (`core/errors.py`) is the source for the "Error code reference" doc required by v0.0.3.

### 9.3 Endpoint catalog (v0.1 target)

**Auth / identity** (`/auth`, `/users`)
```
GET  /auth/login?screen_hint=login|signup&redirect=...   (302 → IdP authorize endpoint, PKCE+state+nonce)
GET  /auth/callback                  (IdP redirect target; code exchange; sets session cookie)
POST /auth/refresh                   (optional explicit trigger; refresh is normally transparent & server-side, §10.1.3)
POST /auth/logout                    (IdP token revocation + local session family revoked; optional RP-initiated logout)
POST /auth/backchannel-logout        (called by IdP; signed logout_token; public, signature-verified)
POST /auth/logout/all                (revoke all of the user's sessions)
GET  /auth/session                   (current session info; no token material)
-- Sign-up is the IdP's hosted sign-up page, reached via screen_hint=signup (or `prompt=create`);
-- there are intentionally NO /register, /password, or /email-verify endpoints in Aika.
GET  /users/me                       PATCH /users/me   (profile fields only; email/password managed at IdP)
GET  /users/me/memberships
```
**Company / workspace / RBAC**
```
POST/GET        /companies                    GET/PATCH   /companies/{company}
GET/POST        /companies/{company}/workspaces   GET/PATCH/DELETE /workspaces/{ws}
GET             /workspaces/{ws}                  (workspace home: identity, caller role, permissions, element counts/health — §1.6)
GET             /workspaces/{ws}/roles            GET /workspaces/{ws}/permissions   (caller's effective set)
GET             /workspaces/{ws}/activity         (human-readable activity feed; audit history is GET /workspaces/{ws}/audit-events)
GET/PATCH       /companies/{company}/members      PATCH /companies/{company}/members/{id}  (role, suspend, remove)
GET/POST/DELETE /workspaces/{ws}/members          PATCH /workspaces/{ws}/members/{id}      (workspace role)
POST/GET        /companies|workspaces/.../invitations   POST /invitations/{token}/accept
GET/POST/PATCH  /companies/{company}/roles        GET /permissions   (catalog: resource_type + action)
GET/POST/DELETE /companies/{company}/resource-grants   (explicit per-resource allow/deny, expiring)
GET/PATCH       /workspaces/{ws}/settings         GET/PATCH /companies/{company}/settings   (workspace settings schema in §8.2)
GET/POST/DELETE /workspaces/{ws}/api-keys
```
**Integrations / data**
```
GET  /connectors                                   GET /connectors/{key}
POST /workspaces/{ws}/connections                  (start; returns auth_url for OAuth)
GET  /connections/oauth/{provider}/callback
GET/PATCH/DELETE /workspaces/{ws}/connections/{id}
POST /workspaces/{ws}/connections/{id}/validate | reconnect | disconnect
GET  /workspaces/{ws}/connections/{id}/health
GET/POST/PATCH /workspaces/{ws}/data-sources
POST /workspaces/{ws}/data-sources/{id}/sync       (Idempotency-Key)
GET  /workspaces/{ws}/sync-runs[/{id}]             POST /sync-runs/{id}/retry
GET  /workspaces/{ws}/sync-failures                POST /sync-failures/{id}/retry
POST /webhooks/{connector_key}/{connection_id}     (signature-verified, public)
GET  /workspaces/{ws}/entities/{type}              GET /entities/{type}/{id}  (+ provenance)
GET  /workspaces/{ws}/identity-links               PATCH /identity-links/{id} (confirm/reject)
GET  /workspaces/{ws}/data-quality/report
```
**Brains** (`knowledge`; Company Brain and Workspace Brain)
```
GET  /companies/{company}/brain                    GET /workspaces/{ws}/brain        (metadata, stats, lock state)
GET/PUT /companies/{company}/brain/brand-profile   GET/PUT /workspaces/{ws}/brain/brand-profile   (override)
POST /companies/{company}/brain/documents          POST /workspaces/{ws}/brain/documents
POST /workspaces/{ws}/brain/search                 (merged: Workspace Brain + Company Brain, with source labels)
POST /companies/{company}/brain/search             (Company Brain only)
```
(The earlier `/knowledge/*` routes in the next block are aliases scoped to the Workspace Brain.)

**Decisions, Projects, Goals**
```
GET/POST/PATCH /workspaces/{ws}/decisions | /companies/{company}/decisions
POST /decisions/{id}/versions            POST /decisions/{id}/submit    (→ approvals; owner/context/rationale required)
POST /decisions/{id}/supersede|reverse   POST /decisions/{id}/outcomes  GET /decisions/{id}/links|participants
POST /decisions/{id}/publish-to-brain
GET/POST/PATCH /workspaces/{ws}/projects          GET/POST/PATCH /projects/{id}/objectives|tasks|members
POST /project-tasks/{id}/assign           (member or agent)    POST /project-tasks/{id}/mirror/{connection_id}
GET/POST/PATCH /workspaces/{ws}/goals | /companies/{company}/goals
POST /goals/{id}/measurements             GET /goals/{id}/progress    POST /goals/{id}/links
```

**Vault & Brain encryption** (`crypto_vault`, §19.2)
```
(one recovery phrase per COMPANY; unlock scope = company_brain | a workspace | all)
POST /companies/{company}/security/recovery-phrase/initialize (generates phrase ONCE; returns it a single time)
POST /companies/{company}/security/recovery-phrase/confirm    (member proves they saved it: 3 random word positions)
POST /companies/{company}/security/recovery-phrase/verify     (periodic re-verification, no unlock)
POST /companies/{company}/security/unlock                     (phrase [+passphrase], body.scope → time-boxed unlock session)
POST /companies/{company}/security/lock                       (revoke unlock session(s))
GET  /companies/{company}/security/status                     (initialized? confirmed? locked per scope? key versions)
POST /companies/{company}/security/recovery-phrase/rotate     (new phrase; re-wraps root key)
POST /companies/{company}/security/keys/rotate                (rotate brain/vault KEKs; re-wrap DEKs, async job)
POST /companies/{company}/security/unattended-mode            (enable/disable KMS-sealed operational wrap)
GET/POST/DELETE /workspaces/{ws}/vault/items                  (secrets metadata only; values never returned)
```

**Knowledge**
```
GET/PUT /workspaces/{ws}/brand-profile             GET /brand-profile/versions[/{v}]
POST    /brand-profile/publish
POST    /workspaces/{ws}/knowledge/documents       (multipart or JSON/text/url)
GET/PATCH/DELETE /knowledge/documents/{id}         GET .../versions
POST    /workspaces/{ws}/knowledge/search          POST /knowledge/context  (service API)
POST    /workspaces/{ws}/brand-check               GET/POST /brand-rules
```
**AI / agents**
```
GET/PUT /workspaces/{ws}/ai/providers              GET /ai/models
GET     /workspaces/{ws}/ai/usage                  (aggregations)
GET/POST/PATCH /workspaces/{ws}/agents             GET /agents/templates
POST    /workspaces/{ws}/agents/{id}/runs          GET /agent-runs[/{id}[/steps]]
POST    /agent-runs/{id}/cancel
```
**Workflows / approvals**
```
GET/POST/PATCH /workspaces/{ws}/workflows          POST /workflows/{id}/publish
POST    /workflows/{id}/executions                 (manual or API trigger; Idempotency-Key)
GET     /workflow-executions[/{id}]                POST /workflow-executions/{id}/cancel|retry-step
GET     /workspaces/{ws}/approvals?status=pending
POST    /approvals/{id}/approve | reject | comment
```
**Platform**
```
GET /health/live   GET /health/ready   GET /version   GET /workspaces/{ws}/audit-events
```
**OpenAI-compatible API** (§15.4; responses use the OpenAI error/object format, **not** the Aika envelope)
```
POST /workspaces/{ws}/openai/v1/chat/completions     (stream=true → SSE, `data: [DONE]`)
POST /workspaces/{ws}/openai/v1/responses            (Responses API shape, v0.1 subset)
POST /workspaces/{ws}/openai/v1/embeddings
GET  /workspaces/{ws}/openai/v1/models               GET /workspaces/{ws}/openai/v1/models/{model}
-- Auth: Aika API key or session (never a provider key). `model` accepts an alias (`fast`, `balanced`, `reasoning`)
-- or a configured provider model. Workspace is taken from the path and must match the caller's membership.
```

Long-running operations return `202 Accepted` with a resource (`sync_run`, `agent_run`, `workflow_execution`) to poll; SSE endpoint `GET /agent-runs/{id}/events` for streaming is optional in v0.1.

---

## 10. Authentication and authorization

### 10.1 Authentication
**Principle: Aika never handles credentials.** Authentication, sign-up, password storage/reset, email verification, MFA, social login and enterprise SSO federation are the **IdP's** job. Aika implements only the standards-based *client* and *resource-server* roles.

**Standards used:** OAuth 2.0 (RFC 6749), PKCE (RFC 7636), OAuth 2.0 Security BCP (RFC 9700), OAuth 2.0 for Browser-Based Apps BCP (BFF pattern), OpenID Connect Core 1.0 + Discovery, JWT access tokens (RFC 9068), Token Revocation (RFC 7009), Token Introspection (RFC 7662, optional for opaque tokens), OIDC Back-Channel Logout, DPoP (RFC 9449, optional hardening).

#### 10.1.1 Roles
| Role | Who |
|---|---|
| Identity Provider (OP) | External: Auth0 / Okta / Keycloak / AWS Cognito / Azure Entra ID / Google Workspace. Configured via `OIDC_ISSUER` (discovery document). Any compliant OP works. |
| Client (RP) | Aika backend acting as a **confidential client in a BFF pattern** (tokens stay server-side; the browser only holds an opaque session cookie). |
| Resource server | Aika API validating IdP-issued access tokens (for the BFF and for first-party/CLI clients using the same IdP). |

#### 10.1.2 Login and sign-up flow (Authorization Code + PKCE)
1. `GET /auth/login?screen_hint=login|signup` → backend generates `state`, `nonce`, PKCE `code_verifier`/`code_challenge` (S256), stores them in Redis (TTL 10 min, bound to a pre-login cookie), and redirects to the IdP authorization endpoint. **Sign-up option** = `screen_hint=signup` (or `prompt=create`/IdP-specific equivalent) → the IdP's hosted sign-up page. Whether sign-up is open, invite-only or domain-restricted is configured **at the IdP**; Aika additionally supports "invite-only" mode by rejecting first logins for emails with no company/invitation when `SIGNUP_MODE=invite_only`.
2. IdP authenticates (password / social / SSO / MFA — not our concern) and redirects to `/auth/callback?code&state`.
3. Backend validates `state`, exchanges `code` + `code_verifier` at the token endpoint (client authentication: `private_key_jwt` preferred, `client_secret_basic` acceptable), receives `id_token`, `access_token`, `refresh_token`.
4. Validates the ID token: signature via cached JWKS (with `kid` rotation handling), `iss`, `aud`, `exp`, `iat`, `nonce`, `azp`; requires `email_verified=true` for account linking/creation (configurable).
5. **Just-in-time provisioning:** look up `user_identities(issuer, subject)`; if absent, create `users` + `user_identities` (and, if invited, accept the invitation; if first user of a new company, run company onboarding). **Never link accounts by email alone** unless `email_verified` is true and the issuer is on the trusted list.
6. Creates an `auth_sessions` row, sets `__Host-aika_sid` cookie (opaque 256-bit random id; `HttpOnly; Secure; SameSite=Lax; Path=/`), returns 302 to the frontend.

#### 10.1.3 Token handling and **rotating refresh**
- **Access tokens:** short-lived (5–15 min, set at IdP), JWT (RFC 9068) with `iss`, `sub`, `aud` = Aika API audience, `scope`, `exp`, `jti`, optional `sid`. **No Aika permissions inside the token**; roles/permissions are resolved server-side from the DB (§10.2).
- **Refresh tokens:** requested with `offline_access`. The IdP is configured for **refresh-token rotation with automatic reuse detection** (each refresh returns a *new* refresh token and invalidates the previous one; reuse of an old token revokes the whole token family) and **absolute + idle lifetimes** (defaults: idle 7 days, absolute 30 days).
- **Where refresh happens:** server-side only, transparently, when a session's access token is within 60 s of expiry (or on a 401 from our own validator). The browser never sees the access or refresh token.
- **Storage:** refresh token stored **encrypted** (AES-256-GCM, platform operational key from KMS — *not* the workspace recovery-phrase hierarchy, since login must work while a workspace is locked) in `auth_sessions.refresh_token_enc`; only the hash of its `jti`/value is kept for diagnostics. Access token cached in Redis (encrypted, TTL = token expiry).
- **Rotation safety (avoid false reuse-revocation):** refresh is serialized per session with a Redis lock (`SET NX PX`); the new refresh token is persisted **in the same transaction** that marks the old one superseded; if the IdP call succeeds but persistence fails, the session is marked `needs_relogin` rather than retrying with a consumed token. Parallel requests wait on the lock and reuse the freshly refreshed access token.
- **Reuse/compromise response:** if the IdP returns `invalid_grant` (reused/revoked/expired), Aika revokes the local session family, clears the cookie, emits an `auth.refresh_reuse_detected` audit event + alert, and requires re-login.
- **Revocation:** `/auth/logout` calls the IdP revocation endpoint (RFC 7009) for the refresh token, deletes the local session, and optionally performs RP-initiated logout. `/auth/backchannel-logout` (OIDC Back-Channel Logout) lets the IdP terminate sessions (e.g. admin disables a user, or password reset) — validated logout token → revoke matching `auth_sessions` by `sid`/`sub`.
- **Sliding vs. absolute expiry:** session cookie TTL slides with activity up to `absolute_expires_at`; never beyond the IdP's absolute refresh lifetime.

#### 10.1.4 Authenticating API requests
Resolution order in the `get_request_context` dependency:
1. **Session cookie** (browser/BFF): look up session → obtain (possibly refreshed) access token → validate claims locally.
2. **`Authorization: Bearer <JWT>`** (first-party CLI/mobile/service using the same IdP): validate signature (JWKS cache with kid-miss refresh and rate-limited refetch), `iss`, `aud`, `exp`, `nbf`, required scope. Opaque tokens → introspection endpoint with short Redis cache.
3. **`Authorization: Bearer apsk_…` API key** (machine access to workspace APIs): hashed lookup (HMAC-SHA-256 with server pepper), workspace-scoped, explicit scopes, rate limited. API keys do **not** authenticate users; they authenticate a workspace service principal. (IdP `client_credentials` clients can be mapped to service principals as an alternative.)

CSRF: cookie-authenticated state-changing requests require a double-submit CSRF token header **and** `Origin`/`Sec-Fetch-Site` validation; bearer-authenticated requests are CSRF-immune.

#### 10.1.5 What the IdP owns (explicitly out of scope for Aika code)
Passwords & policy, breached-password checks, reset/forgot flows, email verification, MFA/passkeys, brute-force/lockout, social login, SAML/enterprise federation, account recovery, user-facing sign-up UX. Aika surfaces rate limiting on `/auth/*` and audit logging only.

#### 10.1.6 IdP configuration requirements (checklist, verified at startup/health)
Authorization Code + PKCE enabled; refresh-token rotation **on**, reuse-detection **on**; refresh lifetimes set; `offline_access` allowed; JWT access tokens with API audience; exact redirect URIs registered (no wildcards); back-channel logout URI registered; sign-up enabled/disabled per policy; custom claims (optional): `company_hint`. Startup self-check fetches the discovery document and warns on missing `code_challenge_methods_supported=S256` or revocation endpoint.

#### 10.1.7 Not in v0.1
Per-tenant IdP configuration (each customer bringing its own SSO) and SCIM provisioning — the schema (`user_identities.issuer`) already supports multiple issuers; the product work is deferred. Until then, enterprise SSO is achieved by federating customer IdPs **inside** the single platform IdP.

### 10.2 Authorization model
- **Roles** are collections of permissions at two scopes: **company roles** (`company_owner`, `company_admin`, `company_member`) and **workspace roles** (system: `workspace_admin`, `manager`, `editor`, `analyst`, `viewer`; custom roles per company later). A Member's effective permissions in a workspace = company-role permissions that apply company-wide ∪ workspace-role permissions for that workspace ∪ explicit `resource_grants`, minus explicit `deny` grants. **Deny by default; deny overrides allow.**
- **Permissions** are explicit `(resource_type, action)` pairs written `<resource>.<action>`, e.g. `integrations.connect`, `brain.company.write`, `brain.workspace.write`, `decisions.approve`, `goals.write`, `projects.write`, `agents.run`, `workflows.approve`, `audit.read`, `members.manage`, `settings.write`. Optional constraints (e.g. `own_only`) are evaluated by the checker.
- **AI agents are principals, not members:** an agent has its own explicit permission set (`agent.allowed_tools` and `resource_grants` with `principal_type=agent`). When it runs, effective authority = `agent permissions ∩ permissions of the initiating member/workflow principal`. Agents can never hold `decisions.approve`, `members.manage`, `security.unlock`, or `workflows.approve` (hard-coded ban list).
- `RequestContext` (resolved in a dependency): `principal_type (member|agent|api_key)`, `member_id | agent_id | api_key_id`, `company_id`, `workspace_id`, `roles`, `permissions`, `request_id`.
- Enforcement: a `require_permission("integrations.connect")` FastAPI dependency on **every** router endpoint, plus service-level checks for internal/async callers (agents and workflows run with a **principal** that carries permissions: the triggering user, or a service principal scoped to the workflow's creator at publish time — never "superuser").
- A CI test iterates over all registered routes and fails if any route lacks an auth/permission dependency and isn't on an explicit public allow-list (`/health/*`, `/auth/*`, `/webhooks/*`, `/invitations/*/accept`).
- Resource-level checks: agent-specific knowledge scope, connection-level access (`connection_grants`), approval reviewer assignment.

### 10.3 Permission matrix (initial)

| Permission | viewer | analyst | editor | manager | ws_admin |
|---|:-:|:-:|:-:|:-:|:-:|
| data.read, knowledge.read, reports.read | ✔ | ✔ | ✔ | ✔ | ✔ |
| agents.run, knowledge.search | | ✔ | ✔ | ✔ | ✔ |
| knowledge.write, brand.write | | | ✔ | ✔ | ✔ |
| workflows.write, workflows.execute | | | ✔ | ✔ | ✔ |
| workflows.approve | | | | ✔ | ✔ |
| integrations.connect/disconnect, datasources.write | | | | ✔ | ✔ |
| agents.write, ai.configure | | | | | ✔ |
| members.manage, settings.write, audit.read, apikeys.manage | | | | | ✔ |
| brain.workspace.read, decisions.read, projects.read, goals.read | ✔ | ✔ | ✔ | ✔ | ✔ |
| projects.write, tasks.assign, goals.measure, decisions.draft | | | ✔ | ✔ | ✔ |
| goals.write, decisions.approve (if named approver) | | | | ✔ | ✔ |
| brain.workspace.write, brain.workspace.publish | | | ✔ | ✔ | ✔ |

Company-level permissions (not workspace-scoped): `brain.company.read` (all members by default), `brain.company.write`/`publish` (company_admin and designated knowledge owners), `decisions.approve` for company-level decisions (named approvers only), `goals.write` for company-level goals (company_admin / goal owner), `security.manage`/`security.unlock` (company_owner, company_admin), `members.manage`, `audit.read` (company-wide).

(To be reviewed with product; permissions are data — seeded by migration — not hard-coded in handlers.)

---

## 11. Multi-tenancy and workspace isolation

Isolation is the highest-risk area; defense in depth:

1. **Request layer:** `workspace_id` from path is checked against membership in the dependency; mismatch ⇒ `404`.
2. **Repository layer:** base repository requires a `TenantScope(company_id, workspace_id)` argument; queries without it do not compile (typed API). No raw `session.execute` in services.
3. **Database layer (MySQL has no RLS, so isolation is enforced by construction):**
   - A SQLAlchemy `do_orm_execute` event hook (`with_loader_criteria`) automatically appends `company_id = :company AND workspace_id = :ws` to **every** ORM SELECT/UPDATE/DELETE on models inheriting `TenantScoped`; inserts get tenant columns stamped (and verified) from the session's `TenantContext`. A session without a `TenantContext` raises on touching a tenant table. Cross-tenant/system jobs must opt in explicitly via `with_system_scope(reason)` which is audited.
   - Raw SQL/Core statements are banned outside `core/db/raw.py` (lint rule); the helper there requires the tenant predicate to be passed and asserts its presence in the compiled SQL.
   - Composite foreign keys include `workspace_id` where parent/child must belong to the same tenant (e.g. `FOREIGN KEY (workspace_id, data_source_id) REFERENCES data_sources (workspace_id, id)`), so a child row can't point at another tenant's parent.
   - Reporting access uses per-tenant **views** or a parameterized `app_ro` role only through the same scoped layer.
   - Residual risk vs. RLS is higher (a bug in the hook = leak), hence: the isolation matrix tests are a hard release gate, and the hook itself has dedicated tests including "forgotten filter" negative tests.
4. **Async jobs:** every job payload includes `company_id`, `workspace_id`, `principal`; worker establishes the same scoped session. Jobs without tenant context are rejected.
5. **Vector search & caches:** always filter by `workspace_id`; Redis keys namespaced `ws:{id}:...`; object storage keys prefixed `company/{id}/ws/{id}/`.
6. **Tests:** a parametrised "tenant isolation" suite creates two companies/workspaces and asserts that **every** list/get/update/delete endpoint cannot see or modify the other's data (generated from the route table where possible). This is a release gate for v0.0.3, v0.0.5 and v0.0.10.
7. **Workspace completeness:** the §1.6 inventory (members, roles, Workspace Brain, integrations, agents, workflows, projects, goals, settings, activity, audit) is covered by the same isolation matrix, and workspace bootstrap is tested to create identity, brain, settings and the first audit event atomically. Company-level resources (`workspace_id IS NULL`) are readable across a company's workspaces only through the permissions in §10.3, never by omitting the workspace filter.

---

## 12. Integration (connector) framework

### 12.1 Connector contract (`connectors/base.py`)

```python
class Connector(Protocol):
    meta: ConnectorMeta                 # key, name, version, auth_type, scopes, capabilities
    # --- auth lifecycle
    def build_authorization_url(self, state, redirect_uri) -> str: ...
    async def exchange_code(self, code, redirect_uri) -> CredentialPayload: ...
    async def refresh_credentials(self, cred) -> CredentialPayload: ...
    async def revoke(self, cred) -> None: ...
    async def validate(self, cred) -> ValidationResult: ...        # who am I, scopes ok?
    async def health(self, cred) -> HealthStatus: ...
    # --- discovery & read
    async def list_sources(self, cred) -> list[SourceDescriptor]: ...   # sheets, object types, projects
    async def get_schema(self, cred, source) -> SourceSchema: ...
    def fetch(self, cred, source, cursor, mode) -> AsyncIterator[Page]: ...  # paginated
    # --- transform
    def normalize(self, record: RawRecord) -> list[CanonicalUpsert]: ...
    # --- write (optional capability)
    async def execute(self, cred, operation, params) -> OperationResult: ...
    # --- webhooks (optional)
    def verify_webhook(self, headers, body, secret) -> bool: ...
    def parse_webhook(self, body) -> list[WebhookEvent]: ...
    rate_limit: RateLimitPolicy
```
- `Page` = `{records, next_cursor, rate_limit_info}`; connectors never write to the DB.
- `CanonicalUpsert` = `{entity_type, external_id, attributes, relations, source_updated_at, content_hash}`.
- Capabilities flags: `read`, `incremental`, `webhooks`, `write`, `oauth_refresh`.
- Common error taxonomy (`ConnectorAuthError`, `RateLimited(retry_after)`, `Transient`, `Permanent`, `SchemaMismatch`) mapped to retry/disable/notify behavior by the framework.

### 12.2 Registry
Connectors register via entry-point style discovery (`connectors/registry.py` scans `connectors/*/connector.py`), exposing `ConnectorMeta`. Adding a connector = new folder + registration + tests; **no core changes**. A **contract test suite** (`connectors/testing/contract.py`) runs against every connector using recorded fixtures (respx/VCR) and must pass for registration in CI.

### 12.3 Connection lifecycle
`register → authenticate (OAuth/API key) → validate → store credential (encrypted) → connection=active → select sources → sync → health checks (scheduled) → refresh as needed → disconnect (revoke + purge credential; data retention per policy)`.
- OAuth `state` = signed, short-lived, bound to `user_id`/`workspace_id`/nonce; PKCE where supported.
- Token refresh: proactive (before `expires_at − skew`) and reactive (on 401, once). Refresh uses a Redis lock per connection to avoid races.
- Failure states: `active | needs_reauth | error | paused | disconnected`; transitions are audited and surfaced in the UI.

### 12.4 Provider-specific notes (validate against real API plans before build)

| Connector | Auth | v0.1 read scope | Sync strategy | Risks |
|---|---|---|---|---|
| **Google Sheets** | Google OAuth2 (`spreadsheets.readonly`, `drive.metadata.readonly`; Picker or list) | spreadsheets → worksheets → headers → rows | Full read by range windows; incremental via row hash diff (Sheets has no change feed; optionally Drive `changes`/`modifiedTime`) | Quota (per-minute read limits), OAuth app verification for sensitive scopes |
| **HubSpot** | OAuth2 (public app) | contacts, companies, deals + selected properties | Search API with `hs_lastmodifieddate` cursor; webhooks for subscribed objects | Rate limits (burst/daily), property schemas vary per portal |
| **CleverTap** | Account ID + passcode (API key pair), region base URL | profiles, events, segments (as API permits) | Cursor-based event/profile download APIs (async export-style endpoints) | Plan-dependent API access, throttling, export latency |
| **Asana** | OAuth2 (or PAT for dev) | workspaces, projects, tasks, users, assignees, due dates, status | `modified_since` + events API; webhooks | Pagination via offset tokens; webhook handshake |

Write operations in v0.1: Asana `create_task` only (needed by workflow example 2). All writes pass through `ConnectionService.execute_operation`, which checks permission, records an audit event, and supports dry-run.

### 12.5 Sync job infrastructure
- Job types: `sync_data_source(data_source_id, mode)`, `process_webhook_event(id)`, `refresh_credentials(connection_id)`, `check_health(connection_id)`.
- **No duplicate sync:** Redis lock (`SET NX PX` with fencing token) per `data_source_id`, backed by a unique "one running run per data source" constraint in MySQL (generated column on `status='running'`); second request returns the running `sync_run`.
- **Idempotency:** `sync_runs.idempotency_key` unique; record upserts keyed by `(workspace, provider, external_type, external_id)` with `content_hash` short-circuit.
- **Retries:** exponential backoff + jitter, honoring `Retry-After`; max attempts per error class; dead-letter state visible via `sync_failures` and `sync_runs.status = failed|partial`.
- **Logging:** connector-scoped logger binds `connection_id`, `connector_key`, `sync_run_id`.

---

## 13. Unified data layer and synchronization

### 13.1 Pipeline
```
fetch(page) → store raw (source_records.raw_payload, content_hash)
            → normalize → validate (pydantic schema per entity)
            → upsert canonical entity (+ link source_records)
            → data-quality checks → identity-link candidates (async)
```
- Page-sized transactions (e.g. 200 records) so that a failure doesn't roll back whole run; record-level failures go to `sync_failures` and the run ends `partial` if under a threshold.
- **Deletes:** providers differ; incremental syncs mark `deleted_at` only when the provider reports deletion/archival; periodic full sync reconciles missing records (flag as `stale`, not delete, in v0.1).
- **Freshness:** `freshness_status` computed from `last_synced_at` vs data source schedule (`fresh|stale|unknown`).
- **Conflicts:** when one canonical entity has several sources, field-level precedence config (`source_priority`) + keep all values in `source_records`; no silent overwrites without provenance.

### 13.2 Data quality
Per-run report: missing required fields, type coercion failures, duplicate keys, schema drift (new/removed columns), freshness. Stored on `sync_runs.counts` / separate `data_quality_issues` table; exposed via `/data-quality/report`.

### 13.3 Identity matching (foundation only)
- Deterministic rules v0.1: exact match on normalized email, phone (E.164), CRM external id ↔ CleverTap identity. Each rule has a fixed confidence band and is recorded in `identity_links.evidence`.
- Ambiguity (multiple candidates or weak signal) ⇒ `suggested`, requires human confirmation. Never merge records automatically; links are reversible.

### 13.4 Scheduling
`scheduler` process enqueues due `data_sources` based on `schedule_cron` using a DB-backed schedule (`next_run_at` with `FOR UPDATE SKIP LOCKED`) so multiple scheduler instances are safe.

---

## 14. Brand & Business Knowledge Engine (Company Brain and Workspace Brain)

### 14.1 Ingestion pipeline (async)
```
upload/URL/text → file stored (S3) + document row → job: extract text (pdf/docx/html/plain)
→ normalize (unicode, whitespace, boilerplate strip) → metadata (title, language, headings)
→ dedupe (sha256 of normalized text; near-dup via simhash optional)
→ chunk → embed (batch via ai_gateway.embed) → ENCRYPT text/metadata with per-chunk random DEK
→ store ciphertext in MySQL + vectors in Qdrant (+ blind-index terms) → status=ready
(requires an active unlock session or unattended mode; otherwise the job parks as `waiting_unlock`)
```
- Chunking: structure-aware (headings/paragraphs) with target ~500–800 tokens, 10–15% overlap; store `ordinal` and heading path in `metadata` for citations.
- Web content: only user-approved URLs; respect robots.txt; SSRF protection (block private IP ranges, redirects re-validated); size/time limits.
- File safety: size limit, MIME sniffing, extension allow-list, optional AV scan hook, parse in sandboxed worker with timeouts.
- Versioning: new upload for an existing document creates `document_version`; chunks belong to a version; retrieval uses `current_version_id`. Old versions retained for audit/citation of past runs.

### 14.2 Retrieval
- `KnowledgeService.retrieve(ctx, query, k, filters, agent_scope)`:
  1. Authorization: `brain.company.read` and/or `brain.workspace.read`, plus agent `knowledge_scope` (brains/document tags/ids) and document `visibility`/`access_policy`.
  2. **Scope merge:** candidates come from the caller's **Workspace Brain** and the **Company Brain**; items linked by `overrides_document_id` suppress the Company Brain original inside that workspace; each result is labelled `scope: workspace|company` and ranked with a configurable boost for the Workspace Brain. Brand profile resolution: workspace override if published, else company profile.
  3. Vector similarity in Qdrant (filtered by `company_id` + `brain_id IN (company_brain, workspace_brain)` + allowed document ids), optionally fused with exact-term matches from the blind-index table (`chunk_terms`) via reciprocal rank fusion. Result chunk ids → MySQL → **decrypt `text_enc` using the unlocked Brain key (§19.2)** → context assembly. MySQL FULLTEXT is *not* used on Brain content, because that would require plaintext in the database.
  4. If a required Brain domain is **locked** (no unlock session covering it and unattended mode off), retrieval returns `423 Locked` (`brain_locked`, naming the locked scope); if only the Workspace Brain is available, results are returned with `partial=true` and a warning; agents/workflows that require the missing scope pause with `waiting_unlock`.
  5. Returns `ContextChunk{text, document_id, version_id, chunk_id, score, citation}`.
- Brand profile is injected as a **structured context block** separate from retrieved chunks (always included for brand-aware agents).
- Context-assembly utility enforces token budgets and returns citations used later by agent run records.

### 14.3 Brand consistency checks (v0.1)
- Rule-based: prohibited/restricted terms, required disclaimers, approved terminology (from `brand_rules`).
- LLM-based: tone/voice and messaging alignment using the policy prompts from the prototype `policy_agent`, returning `ContentPolicyViolation`-style structured results (`position`, `policy`, `suggestion`, `severity`).
- Visual brand checks deferred.

### 14.4 Embedding management
`embedding_model` + dimension recorded; a `reindex` job re-embeds on model change (needs unlock to decrypt source text); dimension changes use a **new Qdrant collection** (blue/green switch), documented in the migration procedure.

### 14.5 Known confidentiality limits (stated honestly)
- Plaintext necessarily reaches process memory during embedding, retrieval and LLM calls, and is sent to the chosen LLM/embedding provider. Encryption-at-rest protects against database/backup/snapshot theft and insider DB access, **not** against a compromised running API/worker while a workspace is unlocked, nor against the model provider.
- **Embeddings are not encrypted** (the vector store must compute similarity). Embeddings can leak semantic information and are partially invertible. Mitigations: no plaintext or titles in the vector payload, per-workspace filter, vector store disk encryption + network isolation, access only from the app network. Customers with stricter requirements can disable semantic search (blind-index term search only) via a workspace flag — a documented trade-off.

---

## 15. AI model gateway

**Decision:** the AI architecture is **OpenAI SDK-compatible**. Application code, agents and external clients speak the OpenAI Chat Completions / Responses / Embeddings contract. The gateway translates that contract to each provider. Details in §15.4.

### 15.1 Interface
```python
class ModelGateway:
    async def generate(self, ctx, req: GenerateRequest) -> GenerateResponse
    async def stream(self, ctx, req) -> AsyncIterator[Chunk]
    async def structured(self, ctx, req, schema: type[BaseModel]) -> StructuredResponse[T]
    async def embed(self, ctx, texts, model) -> list[Vector]
```
- `GenerateRequest` is the OpenAI Chat Completions request (`model`, `messages`, `tools`, `tool_choice`, `temperature`, `max_tokens`/`max_completion_tokens`, `response_format`, `stream`, `stream_options`) plus Aika fields that never leave the gateway (`timeout_s`, `metadata` for usage attribution). `GenerateResponse` is the OpenAI Chat Completions response (`id`, `choices[].message`, `tool_calls`, `finish_reason`, `usage`).
- `ProviderAdapter` implementations: `OpenAICompatibleAdapter` (official `openai` SDK against a configurable `base_url`; covers OpenAI itself) and `AnthropicAdapter` (translates the OpenAI request to the Anthropic Messages API and the response back). Each declares `ModelCapabilities` (tool calling, JSON/structured output mode, vision, context window, max output). Gateway validates the request against capabilities and **degrades explicitly** (structured output via tool-call emulation for Anthropic) or raises `UnsupportedCapability`, returned to OpenAI-compatible callers as an OpenAI error object.
- **Model aliases** (`fast`, `balanced`, `reasoning`) mapped per workspace (`workspace_settings.default_model_alias` and the provider config) so agents and OpenAI clients don't hard-code vendor model names. Aliases are listed by `GET …/openai/v1/models`.

### 15.2 Cross-cutting behavior
- **Credentials:** workspace/company BYO key (encrypted credential) or platform key; resolution order configurable; keys never logged.
- **Resilience:** per-call timeout; retries on 429/5xx/timeouts with backoff+jitter (not on 4xx); optional fallback provider chain (opt-in per agent); circuit breaker per provider/model.
- **Normalization:** unified response (`text`, `tool_calls`, `finish_reason`, `usage`), unified error types (`ProviderRateLimited`, `ProviderAuthError`, `ContextLengthExceeded`, `ContentFiltered`, `ProviderTimeout`).
- **Usage & cost:** every call writes `ai_usage` (tokens, cost from `ai_models` price table, latency, status). Budgets: per-workspace monthly soft/hard limit; hard limit rejects with `budget_exceeded`.
- **Safety:** prompt/response logging **off by default** (store hashes + sizes); opt-in debug capture with PII redaction and short retention. Basic input size caps. Prompt-injection posture described in 16.4.
- **Testing:** `FakeProvider` adapter with deterministic scripted responses used across the test suite; no network in unit/integration tests.

### 15.3 Reusable AI services (built on gateway)
`summarize`, `classify`, `extract` (structured), `generate_text`, `analyze_data` (tabular summary → narrative), `research` (tool-using), `answer_with_knowledge` (RAG with citations). Each is a small service with versioned prompt templates (prompts live in files with ids/versions, referenced in `agent_run_steps` for reproducibility).

### 15.4 OpenAI SDK compatibility

"OpenAI SDK-compatible" means three things, all required:

1. **One internal contract.** Every model call inside Aika — gateway services, agent runtime, brand checks, evaluations — goes through `ModelGateway`, whose request and response objects are the OpenAI shapes. No feature code imports a provider SDK.
2. **Providers reached through the official SDK where they support it.** `OpenAICompatibleAdapter` constructs `openai.AsyncOpenAI(api_key=…, base_url=…, timeout=…, max_retries=0)`; retries and circuit breaking stay in the gateway so behaviour is uniform. Adding an OpenAI-compatible vendor is configuration (`base_url`, key, model catalog), not a new adapter. Anthropic is the translation adapter: `system` is taken from system/developer messages, `tools` map to Anthropic tool schemas, streamed deltas are re-emitted as OpenAI `chat.completion.chunk` events, and `usage` is normalised to `prompt_tokens` / `completion_tokens`.
3. **An OpenAI-compatible HTTP API.** Aika exposes the endpoints listed in §9.3 under `/api/v1/workspaces/{ws}/openai/v1/...`. A client written for OpenAI works by changing only `base_url` and `api_key`:

```python
from openai import OpenAI
client = OpenAI(
    api_key=aika_api_key,   # workspace API key or short-lived session token; never a provider key
    base_url=f"https://api.aika.example/api/v1/workspaces/{workspace_id}/openai/v1",
)
client.chat.completions.create(model="balanced", messages=[{"role": "user", "content": "Summarise this week's pipeline"}])
```

**Compatibility rules**
- Supported in v0.1: `chat/completions` (non-streaming and SSE streaming, tool calls, `response_format` json_object/json_schema where the model supports it, `stream_options.include_usage`), `embeddings`, `models` list/retrieve. The Responses API is supported for the same feature subset; fields outside the subset return `unsupported_parameter` rather than being silently ignored.
- Not supported in v0.1, and rejected explicitly: Assistants, fine-tuning, files, batch, audio, images, `n > 1`, `logprobs`. The error body matches OpenAI's shape `{ "error": { "message", "type", "param", "code" } }`.
- Authentication uses an Aika workspace API key (`aika_api_key`) or the member session. The key is scoped to one workspace and must carry `ai.invoke` (added to the §10.3 catalog for workspace admins and manager-level roles). Provider keys stay in the Vault and are never returned.
- Authorisation, workspace isolation, budgets, rate limits, usage recording and audit apply exactly as they do to the internal gateway. A call through `/openai/v1` is an AI invocation by the API key's service principal and is audited as `actor_type=api_key`.
- Tool calls are **returned to the caller**; the `/openai/v1` endpoint does not execute Aika tools. Tool execution stays inside the agent runtime (§16), where permission intersection and approvals apply. This keeps the compatible endpoint a pure model proxy.
- Brain context is opt-in via an Aika extension header/field (`X-Aika-Brain: workspace|company+workspace`) that injects retrieved context before the model call and returns citations in a response extension field. Requests without it are plain model calls. The extension is ignored by clients that don't know it only if absent; unknown fields otherwise follow the rejection rule above.
- Compatibility is tested (§20): a contract suite drives the official `openai` SDK against the test server and asserts response schema, streaming chunk order, error shape, and that an unconfigured parameter is rejected. The same suite runs against recorded provider fixtures.

---

## 16. Agent runtime

### 16.1 Model
- **Agent definition:** instructions, model policy, knowledge scope, allowed tools, limits (`max_steps`, `max_tokens`, `max_cost_usd`, `timeout_s`), output schema. Immutable `agent_versions`.
- **Run:** `queued → running → (waiting_approval) → succeeded | failed | cancelled | timed_out`.
- **Execution loop:** build context (instructions + brand profile + retrieved knowledge) → call gateway → if tool calls: authorize + execute each (with schema-validated args) → append results → repeat until final answer, step/token/cost/time limit, or cancellation. Every iteration persisted to `agent_run_steps`.
- **Adapter:** the loop is our own thin implementation behind an `AgentExecutor` interface and talks to models only through `ModelGateway`, so agents inherit OpenAI SDK compatibility (§15.4) without depending on a vendor. An `AgnoExecutor` adapter can wrap the existing prototype logic if desired, but the DB model and tool permission layer are ours so we aren't tied to agno's internals. Agent tools are declared to the model in the OpenAI function-tool schema.

### 16.2 Tools
- `Tool` = name, description, JSON schema for params, `required_permissions`, `side_effect: none|read|write`, handler.
- **Tool registry** (v0.1): `knowledge.search`, `data.query_entities` (read-only, structured filters—no raw SQL), `integration.read` (via normalized data not live provider calls where possible), `asana.create_task` (write ⇒ approval required by default), `web.fetch` (allow-listed, SSRF-protected), `report.render`.
- **Permission evaluation:** effective permissions = `agent.allowed_tools ∩ run_principal.permissions`. A write tool with `side_effect=write` requires either an explicit approval step in a workflow or `approval_required=true` handling that pauses the run.
- Tool args validated by pydantic; tool outputs size-capped and sanitised before re-entering the model context.

### 16.3 Initial agents (templates, bounded)
| Agent | Inputs | Tools | Output schema |
|---|---|---|---|
| Business Analyst | question/data source refs | `data.query_entities`, `knowledge.search` | `AnalysisResult{summary, findings[], metrics[], caveats[], citations[]}` |
| Research | topic/questions | `web.fetch`, `knowledge.search` | `ResearchFindings{findings[{claim, sources[]}], gaps[]}` |
| Reporting | analysis results + template | `knowledge.search`, `report.render` | `Report{sections[], citations[]}` |
| Brand Assistant | brief + content type | `knowledge.search`, `brand.check` | `ContentDraft{variants[], brand_check}` |

### 16.4 Safety and control
- Hard limits on steps/tokens/cost/time; kill switch via feature flag and per-agent disable.
- **Prompt-injection mitigations:** retrieved/web/connector content is passed as delimited *data*, never as instructions; tools can't be added from content; write tools gated by approval; outputs validated against schemas; PII-minimisation when building context.
- Agents cannot see connections/data outside their principal's workspace and tool allow-list (tested negatively).
- All runs, steps, tool calls, and approvals are audited.

---

## 17. Workflow engine and human-in-the-loop

### 17.1 Definition (JSON, versioned, validated by pydantic)
```json
{
  "triggers": [{"type": "manual"}, {"type": "schedule", "cron": "0 9 * * 1"}],
  "steps": [
    {"key": "pull", "type": "connector_read", "connection_id": "...", "params": {}},
    {"key": "analyze", "type": "agent", "agent_id": "...", "input": "{{steps.pull.output}}",
     "retry": {"max_attempts": 3, "backoff": "exp"}},
    {"key": "check", "type": "branch", "condition": "{{steps.analyze.output.confidence}} >= 0.7",
     "then": "review", "else": "fail_notice"},
    {"key": "review", "type": "approval", "reviewers": ["role:manager"], "timeout_h": 48},
    {"key": "create_tasks", "type": "connector_action", "operation": "asana.create_task", "params": {}}
  ]
}
```
- Step types v0.1: `agent`, `connector_read`, `connector_action`, `knowledge_retrieve`, `transform` (safe, declarative mapping—no arbitrary code), `branch`, `approval`, `notify`.
- Expressions: a restricted, sandboxed expression language (e.g. `simpleeval`-style allow-list); **no** `eval` of arbitrary Python.
- Definitions are validated at publish: schema, DAG acyclicity, referenced resources exist and are permitted for the publisher, approval before any write step (policy lint).

### 17.2 Execution semantics
- Engine is a **durable state machine** persisted in `workflow_executions` / `workflow_step_executions`; workers are stateless. Each step runs as a job; on completion the engine computes next steps and enqueues them (transactional with the state update, via outbox).
- Per-step: timeout, retry policy (attempt counter, `next_retry_at`), failure policy (`fail_workflow | continue | pause_for_review`). Failed steps can be inspected and **retried individually** (`retry-step`), keeping prior attempts.
- **Idempotency:** each step attempt carries an idempotency key `execution_id:step_key:attempt` passed to connector writes (e.g. Asana task external-reference check) so retries don't duplicate side effects.
- **Pause/resume:** an `approval` step sets execution `waiting_approval`; decision resumes. Timeout ⇒ `expired` ⇒ configured failure policy.
- Triggers: manual (UI), schedule (scheduler enqueues; at-least-once with execution idempotency key per scheduled time), API (`api_key` scope `workflows.execute`), event (subset of integration events, e.g. `sync.completed`, via outbox).
- Concurrency: per-workflow max concurrent executions; global worker concurrency config; overlap policy for scheduled runs (`skip|queue|allow`).

### 17.3 Human-in-the-loop
- `approvals` are **generic** (`subject_type`/`subject_id`): workflow steps, **Decisions**, risky agent actions and Brain publishes share one approval engine and history. Payload shown to reviewers (what will be done, diff/preview, agent output + citations), assigned reviewers (users or roles), comments, approve/reject, decider recorded.
- Permission check at decision time (`workflows.approve` + reviewer membership); the requester cannot approve their own run if policy `separation_of_duties` is enabled.
- Notifications: in-app + email (`notify` abstraction; email provider later).
- Full approval history in `approvals` + `audit_events`.

### 17.4 Roadmap example workflows as acceptance fixtures
1. CleverTap data → Business Analyst → Brand context → Report → Approval.
2. AI action plan → Approval → Asana task creation → tracking.
3. Research → synthesis → structured findings → Approval.
4. Company Brain + Workspace Brain → Brand Assistant draft → Approval → export (publishing deferred).

These become the E2E test scenarios of v0.0.10.

---

## 18. Audit, logging and observability

### 18.1 Audit
- Append-only `audit_events` (no UPDATE/DELETE grants to the app role; periodic hash-chain checkpoint optional).
- **Actors recorded:** members (human users), the **system** (schedulers, sync jobs, key rotation), **AI agents** (with `agent_run_id`, `on_behalf_of_member_id`, `workflow_execution_id`) and API keys. Agent-initiated actions always carry the initiating member/workflow so accountability traces to a human owner.
- Recorded events: Decision lifecycle (draft/propose/approve/reject/supersede/reverse/outcome), Goal create/target change/measurement, Project/task create/assign/status, Company/Workspace Brain publish/override/delete, recovery-phrase init/confirm/verify/rotate, unlock/lock, key rotation, unattended-mode change, login/logout/failed login, user create, role/permission change, invite/accept, integration connect/disconnect/refresh failure, credential rotation, sync start/finish/failure, knowledge upload/delete/publish, AI provider config change, agent run start/finish, workflow publish/execute, approval request/decision, admin actions, API key create/revoke.
- Written via `AuditService.record(ctx, action, resource, outcome, metadata)`; metadata is allow-listed and **never includes secrets or raw prompts**.
- Query API with filters (actor, action, resource, time) and `audit.read` permission.

### 18.2 Logging
- `structlog` JSON to stdout; fields: `timestamp, level, event, request_id, trace_id, user_id, company_id, workspace_id, module, job_id, connection_id, sync_run_id, agent_run_id, execution_id`.
- PII/secret scrubbing processor (denylist keys: `password`, `token`, `authorization`, `secret`, `api_key`, `cookie`…).
- `X-Request-ID` accepted/generated, echoed in responses and error bodies.

### 18.3 Metrics, tracing, health
- Prometheus metrics: request latency/error rate by route, DB pool usage, queue depth/age, job duration/failures by type, sync success rate by connector, LLM latency/tokens/cost by provider, approval wait time.
- OpenTelemetry traces across API → job → provider calls.
- `/health/live` (process up), `/health/ready` (DB, Redis, migrations at head). Sentry for exceptions with tenant tags (no PII).
- Alerts (v0.0.10): error-rate, queue lag, sync failures, LLM provider errors, budget breach.

---

## 19. Security design

### 19.1 Application security
- Input validation on every endpoint via pydantic; max body sizes; strict content types; upload limits.
- SQL injection: parameterized queries only (ORM); lint rule forbids string-built SQL; text search uses bound params.
- XSS: API returns JSON only; user-generated text is stored raw and **never** rendered as HTML by the API; `Content-Type: application/json`, `X-Content-Type-Options: nosniff`, CSP for any served docs/pages; frontend escapes output.
- CSRF: bearer-token requests are immune; cookie-session requests require a CSRF header token + `Origin`/`Sec-Fetch-Site` validation (§10.1.4).
- CORS: explicit allow-list per environment; credentials allowed only for listed origins.
- Rate limiting: Redis token bucket per IP + per user + per API key + per route class (auth routes strict). Returns `429` with `Retry-After`.
- Security headers via middleware (HSTS, frame options, referrer policy).
- SSRF guard utility (used by web ingestion, `web.fetch`, webhook callbacks).
- Dependency scanning (pip-audit / Dependabot), secret scanning (gitleaks), SAST (bandit/semgrep) in CI.

### 19.2 Vault, Company Brain and Workspace Brain encryption — recovery-phrase model

**Scope.** Four protected key domains, all rooted in **one recovery phrase per company**:
- **Company Brain** (`company_brain`) — shared organizational knowledge: company brand profile, policies, shared documents, published company-level Decisions.
- **Workspace Brain** (`workspace_brain:<ws>`) — workspace-specific knowledge, overrides, workspace-level Decisions/Projects/Goals free-text fields (`[ENC]` columns in §8.4 and §8.6).
- **Vault** (`vault:<ws>`) — connector OAuth tokens/API keys, customer LLM keys, webhook secrets (`vault_items`) of that workspace.
- **Brain search** (`brain_search:<scope>`) — HMAC keys for blind indexes.

(Login/session tokens are *not* in this hierarchy; they use the platform operational key, §10.1.3, so sign-in never depends on a workspace recovery phrase.)

**Model, in one line:** like a 12-word crypto wallet, each **company** has a **randomly generated 12-word recovery phrase** shown to the customer exactly once; everything is encrypted under keys that can only be re-derived from that phrase (or from an explicitly enabled, KMS-sealed operational wrap). Every stored item additionally gets its **own random key and random nonce** (the "randomiser"), so no two ciphertexts share key material and compromise of one item reveals nothing about others.

#### 19.2.1 Recovery phrase (BIP-39 style)
- Generation: 128 bits of entropy from the OS CSPRNG (`secrets.token_bytes(16)`) → 4-bit checksum (first bits of SHA-256) → 132 bits → **12 words** from the standard 2048-word BIP-39 English list (11 bits per word). 128-bit entropy ≈ 2¹²⁸ possibilities; with Argon2id stretching, offline brute force is infeasible.
- Optional **passphrase** (the "25th word" equivalent): extra secret mixed into the KDF; if set, phrase alone is insufficient. Recommended for high-sensitivity tenants. Loss of passphrase = loss of data, same as a wallet.
- **Shown once.** `POST …/recovery-phrase/initialize` generates the phrase **server-side in memory only**, returns it in the response body over TLS with `Cache-Control: no-store`, and never persists, logs or audits it (scrubber rule: any field named `phrase|mnemonic|passphrase` is dropped; the response is excluded from request/response logging and Sentry). *Alternative (stronger, optional later):* generate in the browser (Web Crypto) and send only the derived wrapped key — the server then never sees the phrase; the API accepts a client-wrapped root key. v0.1 ships server-side generation with a fixed, tested code path; the API shape is designed so the client-side variant is non-breaking.
- **Confirmation step:** workspace cannot enable Vault/Brain writes until the owner passes `…/confirm` (user re-enters 3 randomly chosen word positions). Recorded in `recovery_phrase_receipts` (timestamps/users only; never content).
- **Re-verification:** periodic nudge (`…/verify`) checks the phrase against `check_value` without unlocking, so owners know the phrase they stored still works.
- Optional **Shamir split** (M-of-N, e.g. 2-of-3 among workspace admins) as an alternative to a single written phrase — designed-for, deferred past v0.1.

#### 19.2.2 Key hierarchy
```
12-word phrase (+ optional passphrase)
   │  BIP-39 seed:  PBKDF2-HMAC-SHA512(phrase, "aika-mnemonic"+passphrase, 2048)   [wallet-compatible stretch]
   │  then Argon2id(seed, salt_ws[16B], m=64MiB, t=3, p=4)  → 256-bit  RecoveryKey (RK)
   ▼
Company Root Key (CRK)  — 256-bit random, generated at init (NOT derived from the phrase)
   │   stored only as:  wrapped_key = AES-256-GCM(RK, CRK)            [wrap_scheme = recovery_phrase]
   │                    and (if unattended mode on) AES-256-GCM(KMS-KEK, CRK)   [wrap_scheme = kms_operational]
   │  HKDF-SHA256(CRK, info = "aika/v1/<company_id>/<domain>[/<workspace_id>]/<key_version>")
   ├──► CompanyBrainKEK            (domain = "company_brain")
   ├──► WorkspaceBrainKEK(ws)      (domain = "workspace_brain", one per workspace)
   ├──► VaultKEK(ws)               (domain = "vault", one per workspace)
   └──► SearchKey(scope)           (domain = "brain_search", used only for HMAC blind indexes)
   (the CRK itself is never held beyond the unwrap operation; only the derived, domain-scoped KEKs a session needs)
          │
          ▼  per item (the randomiser)
   DEK_i = 256-bit CSPRNG key, unique per vault item / per document version / per chunk batch
   ciphertext_i = AES-256-GCM(DEK_i, nonce_i[96-bit random], plaintext_i, AAD = company_id‖workspace_id|∅‖table‖row_id‖key_version)
   stored: ciphertext_i, nonce_i, wrapped_DEK_i = AES-256-GCM(CompanyBrainKEK|WorkspaceBrainKEK|VaultKEK, wrap_nonce_i, DEK_i, AAD)
```
Why the CRK is random rather than phrase-derived: the phrase can be **rotated** (re-wrap one 32-byte key) without re-encrypting any data, and a leaked old phrase can be invalidated cheaply. This mirrors how modern wallets separate seed from encryption keys.

- **Randomizers:** DEK (256-bit), nonce (96-bit), KDF salt (128-bit), wrap nonce — all from `os.urandom`/`secrets`. Nonce reuse protection: random 96-bit nonces are safe for < 2³² encryptions per key; because **each DEK encrypts one item (or a bounded batch)**, the limit is never approached; a unit test asserts DEK uniqueness and nonce non-repetition across a bulk run.
- **AAD binding:** ciphertext is bound to `company_id`, `workspace_id` (if any), table, row id and key version, so a ciphertext copied to another row, workspace or company fails authentication (defeats row-swap attacks).
- **Domain separation (and workspace separation):** Company Brain, each Workspace Brain and each workspace's Vault have independent KEKs (HKDF `info`). A Marketing-workspace unlock cannot decrypt the Finance workspace's Brain or Vault; reading the Company Brain does not expose any Vault. Unlock `scope` = `company_brain | workspace:<id> (workspace brain + vault + company brain read) | all`.
- Algorithms are versioned in the envelope (`{v:1, alg:"A256GCM", kid, key_version, nonce, wdek, ct}`) so migration to new primitives is possible. Libraries: `cryptography` (AES-GCM, HKDF), `argon2-cffi`, `mnemonic`. No custom cryptography.

#### 19.2.3 Unlocking and runtime access
The server has to use plaintext at runtime (sync jobs call providers; agents read the Brain). Two explicit operating modes per company (chosen by the company owner; may be overridden to *attended* for individual workspaces that need stricter handling, changeable; **default = Attended**):

| | **Attended mode (phrase-gated)** | **Unattended mode (KMS-sealed operational wrap)** |
|---|---|---|
| CRK wrapped by | Recovery key only | Recovery key **and** cloud KMS KEK |
| Who can start background work | Only while an admin has an active unlock session | Always (scheduled syncs, workflows, agents) |
| Server-compromise exposure | Keys exist in memory/Redis only during unlock windows | Server can decrypt anytime (KMS-authorized) |
| DB/backup theft | Cannot decrypt | Cannot decrypt (needs KMS access) |
| Fit | Security-sensitive tenants, interactive use | Mid-tier default for automation (scheduled sync, cron workflows) |

- **Unlock session:** `POST …/security/unlock` with phrase (+passphrase), authenticated user must hold `security.unlock`. Server derives RK, unwraps CRK, derives only the KEKs for the requested `scope`, then stores the **derived KEKs** (not the phrase, not RK) in Redis encrypted under a per-session random key held with the session record; TTL default 8 h (max 24 h; configurable, `company_settings.unlock_ttl`), sliding disabled, revocable via `…/lock`. Phrase/passphrase are zeroized from memory (best-effort in Python: `bytearray` + overwrite; documented limitation) and never logged. Unlock attempts are rate-limited (5/15 min per user+workspace, then lockout) and audited (`security.unlock.success|failure`).
- **Workers in attended mode:** jobs requiring keys fetch the session-scoped KEKs from Redis by `workspace_id`; if absent they park as `waiting_unlock` and notify admins. Scheduled workflows therefore only run during unlock windows — surfaced clearly in the UI.
- **Unattended mode:** enabling requires an unlocked session + step-up re-auth at the IdP (`max_age=0`/`acr`) + audit; the KMS-wrapped CRK copy is stored; workers unwrap via KMS (IAM-restricted to the worker role; KMS key policy enforces encryption-context `workspace_id`). Disabling deletes the KMS-wrapped copy (the phrase-wrapped copy remains).
- **Break-glass/recovery:** a forgotten login is an IdP matter. A lost **phrase** with attended mode = **permanent loss** of Vault and Brain contents (by design; same as a wallet). With unattended mode on, an admin who is still logged in can issue a **phrase rotation** (generates a new phrase, re-wraps CRK) without the old phrase — the main reason mid-tier customers are expected to run unattended mode. Aika staff cannot recover a lost phrase and cannot decrypt in attended mode.

#### 19.2.4 Rotation and revocation
| Operation | Cost | Procedure |
|---|---|---|
| **Rotate recovery phrase** | O(1) | Unlock → generate new phrase → new RK → re-wrap CRK → confirm step → old wrapped key retired. Data untouched. |
| **Rotate VaultKEK/BrainKEK** (`key_version++`) | O(items) async job | New KEK from HKDF with new `key_version`; background job re-wraps every DEK (never touches ciphertext); progress tracked; dual-read of old+new versions during migration. |
| **Rotate CRK** (suspected compromise) | O(items) async job | New CRK, new KEKs, re-wrap all DEKs; revoke all unlock sessions; combine with phrase rotation. |
| **Rotate a vault item** | O(1) | New DEK + nonce on write; old row version retained briefly then purged. |
| **Revoke access** | immediate | `…/lock` deletes Redis session keys; disabling unattended mode deletes KMS-wrapped copy. |
| **Delete workspace / company / crypto-shred** | O(1) | Delete the workspace's `key_domains` (workspace) or `company_keys` (whole company) and KMS copy → all ciphertext (including backups) becomes unrecoverable. Supports data-deletion requests. |

#### 19.2.5 Operational rules
- Every encrypt/decrypt goes through `EnvelopeCipher` (the only module importing `cryptography` primitives); repositories receive/return **encrypted envelope objects** at the persistence boundary and the service layer decrypts — a lint rule forbids storing `[ENC]` columns as plain types.
- Vault values are **never** returned by any API after creation (only label, kind, masked suffix, timestamps). Reads happen in-process by connector/gateway code with a `use_secret(item_id)` context manager that audits access (`vault.secret_used`, sampled for high-frequency use).
- Secrets use `SecretStr`/`SecretBytes` wrappers whose `repr` is redacted; crash dumps/Sentry scrubbed.
- Backups: MySQL backups contain only ciphertext + wrapped keys; Redis is not persisted for unlock sessions (`save ""` for the session DB or use a no-persistence instance); KMS keys have separate backup/retention and deletion-protection.
- Search/analytics on encrypted fields: only via blind-index (exact-term) or decrypt-in-process after retrieval; no SQL `LIKE`/FULLTEXT on `[ENC]` columns.
- Phrase is **not** a login credential: knowing it does not authenticate anyone; unlocking additionally requires an authenticated session with the right permission.

#### 19.2.6 Threats covered / not covered
| Scenario | Outcome |
|---|---|
| MySQL dump, snapshot or backup stolen | Safe: ciphertext + wrapped keys only (attended or unattended). |
| Insider with DB read access | Safe. |
| Insider with DB + KMS access (unattended mode) | **Not** safe; mitigated by KMS policy, IAM separation, alerting. Customers needing more use attended mode. |
| Attacker compromises running API/worker during an unlock window | Can read decrypted data/keys in memory/Redis for that window; mitigations: short TTLs, network isolation, least-privilege workers, rapid `…/lock`. |
| Phrase leaked | Attacker also needs a valid authenticated session with `security.unlock` to use it through Aika; but with DB access + phrase they could decrypt offline → rotate phrase immediately (and CRK if DB was also exposed). |
| Customer loses phrase (attended) | Data unrecoverable by design. UI warnings + confirmation + periodic verification. |
| Cross-tenant ciphertext swap | Fails GCM authentication (AAD). |

#### 19.2.7 Other credential handling (non-Vault)
- OAuth tokens for **connectors** are Vault items (kind `oauth`), refreshed automatically (§12.3); revocation on disconnect; access audited (`vault.secret_used`, sampled).
- A sync cannot start when the Vault is locked/attended-without-unlock: the run is created `waiting_unlock` and surfaced.
- Webhook secrets are Vault items per connection; signature + timestamp verification; replay protection via `webhook_events` uniqueness. Webhook verification needs the secret, so in attended mode inbound webhooks are **queued** (stored encrypted-at-rest by the platform operational key) and processed after unlock.

### 19.3 Threat model highlights (STRIDE-lite)
| Threat | Mitigation |
|---|---|
| Cross-tenant data access | Section 11 (4 layers + automated tests) |
| Token theft / replay | Short access TTL, IdP refresh rotation + reuse detection, tokens kept server-side (BFF), `__Host-` HttpOnly session cookie, back-channel logout |
| Stolen connector credentials | Recovery-phrase-rooted envelope encryption with per-item random DEKs (§19.2), least-privilege OAuth scopes, revoke on disconnect |
| DB / backup theft exposing Brain or Vault | Ciphertext-only storage; keys not in DB in plaintext; crypto-shred supported |
| IdP misconfiguration (no rotation, wildcard redirect) | Startup self-check, exact redirect URIs, PKCE S256 enforced |
| Malicious uploads | Type/size limits, sandboxed parsing, no execution, AV hook |
| Prompt injection → unauthorized action | Tool allow-lists, permission intersection, write tools need approval, schema-validated outputs |
| SSRF via URL features | Resolver-level private-range block, redirect re-validation |
| Abuse / cost blowup | Rate limits, per-workspace LLM budgets, run limits |
| Privilege escalation via workflow | Publish-time permission lint; execution principal is scoped, not superuser |
| Audit tampering | Append-only role, no delete path |

### 19.4 Privacy and data handling
PII inventory (emails, phones, CRM data, CleverTap profiles). Data retention settings per company/workspace; delete-workspace and delete-company purge jobs (data, files, vectors, credentials). Export/delete user data endpoints (basic) planned for post-v0.1 but data model must permit them (no PII in unstructured logs). LLM providers: use zero-retention/enterprise terms where available; document data flows.

---

## 20. Testing strategy

### 20.1 Pyramid and tooling
| Layer | Scope | Tooling | Runs |
|---|---|---|---|
| Unit | services, validators, crypto, rule engines, expression evaluator, chunking, connector `normalize` | pytest, hypothesis (parsers/validators) | every commit |
| Repository / DB | queries, constraints, transactions, tenant-scope hook, migrations up/down | pytest + testcontainers MySQL 8 | every PR |
| API | each endpoint: success, 400/401/403/404/409/422/429, pagination/filter/sort | httpx AsyncClient | every PR |
| Integration | auth flows, workspace isolation, sync pipeline with mocked providers, ingestion→retrieval, workflow with fake LLM | respx, FakeProvider, mock OIDC provider, testcontainers (MySQL+Redis+Qdrant) | every PR |
| Crypto | phrase generation/checksum vectors (official BIP-39 test vectors), wrap/unwrap round-trips, AAD tamper tests, nonce/DEK uniqueness, rotation + dual-read, lock/unlock lifecycle, "no plaintext/phrase in logs/DB/responses" scans | pytest + hypothesis + log/DB scanners | every PR |
| Contract | each connector vs recorded fixtures | shared contract suite | every PR touching connectors |
| Security | authz matrix, route-auth coverage, tenant isolation, injection cases, secret leakage in logs/responses | pytest + custom, bandit, pip-audit | every PR / nightly |
| Performance | load on hot endpoints, query plans (EXPLAIN in tests for key queries), sync throughput | locust/k6 | nightly / pre-release |
| E2E | roadmap user journeys (v0.1.0 acceptance criteria 1–12) against compose stack | pytest + httpx (API-level), optional Playwright with frontend | pre-release, nightly |
| Regression | every bug gets a test | | |

### 20.2 Specific requirements
- **Determinism:** no network in tests; time via injectable `Clock`; fixed seeds; `FakeProvider` for LLMs.
- **Isolation tests:** generated from the OpenAPI route table (two-tenant matrix).
- **Permission tests:** table-driven (role × endpoint × expected status), derived from the permission matrix to keep docs/tests/code aligned.
- **Migration tests:** fresh DB → head; head → base → head; "previous release schema + new code" compatibility check.
- **Quality gates (per module, agreed not blanket %):** core/auth/rbac/crypto/tenancy ≥ 90% line + branch; other modules ≥ 80%; connectors: contract suite 100% pass. Mutation testing on auth/rbac as a stretch.
- **Fixtures/factories:** `factory-boy` factories per model; helper `make_workspace_with_members()`.

---

## 21. CI/CD, deployment, operations

### 21.1 CI (GitHub Actions, `backend-ci.yml`)
Jobs: `lint` (ruff, mypy, import-linter) → `unit` → `db+api+integration` (services: mysql:8.0, redis:7, qdrant, mock OIDC provider) → `security` (bandit, pip-audit, gitleaks) → `openapi-diff` → `build image`. Required checks on PRs; path filters mirror `frontend-ci.yml`. Coverage reports and OpenAPI artifact uploaded.

### 21.2 Branching and PRs
Trunk-based with short-lived `feat/…`, `fix/…`, `chore/…` branches; Conventional Commits; PR template with checklist from roadmap §8 *Definition of Done*; CODEOWNERS per module; semantic version tags with release notes (roadmap §7).

### 21.3 Environments
- **Local:** `docker compose up` (MySQL 8, Redis, Qdrant, MinIO, Keycloak dev realm as the IdP, api, worker, scheduler, mailhog). `make dev|test|migrate|seed`.
- **Staging:** auto-deploy from `main`; seeded demo data; real (sandbox) provider apps.
- **Production-like (v0.1.0 release candidate):** same image, managed MySQL (multi-AZ)/Redis/S3, Qdrant (managed or single node with snapshots), hosted IdP tenant, KMS, secrets manager.
- Container: multi-stage, non-root, pinned base image, healthcheck. Migrations run as a pre-deploy job (not on app start).

### 21.4 Operations (v0.0.10 deliverables)
- Backups: automated MySQL PITR (binlog) + tested restore runbook; Qdrant snapshots (vectors are rebuildable from decrypted chunks, but only with unlock — so snapshot them); object storage versioning; KMS key deletion protection; **restore drill must include proving that restored data decrypts using only the recovery phrase / KMS path**.
- Rollback: image rollback + backward-compatible migrations (expand/contract); runbook.
- Runbooks: stuck sync, queue backlog, provider outage, credential compromise, tenant data incident.
- Capacity baseline from load tests recorded in the performance report.

---

## 22. Open questions and risks

### 22.1 Open decisions
1. **[OPEN]** Queue: Arq vs Celery (both on Redis). Proposed: Arq behind `JobQueue`. Note Redis persistence (AOF `everysec`) is required for job durability; the **outbox in MySQL** is the source of truth for critical jobs so Redis loss is recoverable.
2. **[OPEN]** Hosting target (AWS/GCP/other) — affects KMS, S3, managed MySQL/Redis choice.
3. **[OPEN]** LLM keys: platform-provided only, BYO only, or both in v0.1? (Design supports both.)
4. **[OPEN]** Do we keep `agno` in the runtime, or fully own the loop? (Proposed: own the loop, optional adapter.)
5. **[OPEN]** Frontend/backend deployment: same origin (cookie simplicity) or separate (CORS + cookie settings)?
6. **[OPEN]** Email provider for verification/invites/notifications.
7. **[OPEN]** Embedding model and dimension (e.g. OpenAI `text-embedding-3-small`, 1536) and whether to allow per-workspace choice.
8. **[OPEN]** MFA/SSO timing; company-level custom roles timing.
9. **[OPEN]** Compliance targets (SOC 2 / GDPR / DPDP India) that may alter retention, residency and audit requirements.
10. **[OPEN]** Which CleverTap APIs are available on the target plan (profile/event export endpoints, regions).
11. **[OPEN]** **IdP selection** (hosted: Auth0/Okta/Cognito/Entra, or self-hosted Keycloak) — must support refresh-token rotation + reuse detection, PKCE, back-channel logout, hosted sign-up. Proposed: Auth0 or Keycloak; Aika stays IdP-agnostic via OIDC discovery.
12. **[OPEN]** Sign-up policy: open self-serve, invite-only, or allow-listed email domains (`SIGNUP_MODE`).
13. **[OPEN]** Default key mode for new workspaces: Attended (max protection, automation only while unlocked) vs Unattended (KMS-sealed). Proposed: **Unattended default for mid-tier with Attended as an opt-in hardening**, phrase still mandatory either way.
14. **[OPEN]** Recovery phrase generated server-side (v0.1 proposal) vs in-browser (server never sees it). Passphrase optional vs required. Shamir M-of-N timing.
15. **[OPEN]** Vector store: Qdrant (proposed) vs OpenSearch vs a Postgres+pgvector sidecar; whether to allow "no semantic search" high-confidentiality mode (§14.5).
16. **[OPEN]** Scope of Decisions/Projects/Goals in v0.1: this TDD phases a *minimal viable* version into v0.0.9 (schema + CRUD + approval linkage); confirm whether they move earlier (e.g. Projects with Asana in v0.0.4–0.0.6) or are fully post-v0.1. Also confirm native Projects vs. mirroring Asana as source of truth.
17. **[OPEN]** Goal measurement sources for v0.1 (manual only vs. automatic from HubSpot/CleverTap-derived metrics), and the allowed metric-definition grammar.
18. **[OPEN]** Whether Company Brain encryption should use a **separate** recovery phrase from workspace Vault/Brain keys (higher separation, more phrases to manage) — current design: one company phrase, domain/workspace-separated derived keys.
19. **[OPEN]** Whether the OpenAI-compatible API also exposes a company-wide base URL (workspace chosen by API key) in addition to the per-workspace URL in §15.4. Proposed: per-workspace URL only in v0.1, because the workspace is the isolation boundary.
20. **[OPEN]** Whether the Responses API subset ships in v0.1 or chat completions only. Proposed: both, with the rejection rule in §15.4.

### 22.2 Key risks
| Risk | Impact | Mitigation |
|---|---|---|
| Connector API limits/plan constraints | Scope cuts | Validate with real accounts in v0.0.4 week 1 (spike); design capability flags |
| Tenant isolation defect | Critical | No RLS in MySQL → enforced ORM scoping hook + composite tenant FKs + typed repositories + automated matrix + release gate |
| Lost recovery phrase (attended mode) | Permanent data loss | Mandatory confirmation, periodic re-verification, unattended-mode rotation path, clear UX warnings |
| IdP outage or misconfig | Nobody can log in | Valid sessions survive short outages; health/self-check; documented IdP failover; status page |
| Python can't truly zeroize secrets | Residual memory exposure | Short unlock TTLs, minimal key lifetime in memory, isolated workers, documented limitation |
| Encrypted Brain reduces search quality | Product trade-off | Vector-first retrieval + blind-index terms; tested recall benchmarks in v0.0.7 |
| Scope creep into deferred features | Delay | Roadmap §4 enforced in review |
| LLM nondeterminism hurting tests | Flaky CI | FakeProvider; eval suite separate from CI gates |
| Cost runaway | $ | Budgets, limits, usage dashboards from day one of v0.0.8 |
| Prototype debt (agents) | Rework | Quarantine under `prototypes/`, rewrite per Section 2 |
| Google OAuth verification lead time | Blocks Sheets in prod | Start verification early; test mode meanwhile |

---

## 23. Version-by-version implementation plan

Each version lists backend work items (WI), key design artifacts, tests, and exit gates (aligned to ROADMAP.md).

### v0 — Architecture (docs)
- WI: finalize this TDD (resolve §22.1), ER diagram (from §8), OpenAPI skeleton, module dependency diagram, dev environment spec, backlog.
- Exit: TDD approved; decisions logged as ADRs (`docs/adr/0001-…`).

### v0.0.1 — Base foundation
- WI-1 repo hygiene (§2.2), `pyproject`, lockfile, ruff/mypy/pytest config, pre-commit.
- WI-2 app factory, config, structured logging, request-id middleware, error handlers, response envelope, `/health/*`, `/version`.
- WI-3 async DB session, Alembic baseline, base model mixins (id, timestamps), base repository with tenant scope type.
- WI-4 docker-compose (MySQL 8, Redis, Qdrant, MinIO, Keycloak dev IdP), Dockerfile, Makefile.
- WI-5 backend CI workflow; `.env.example`; README and dev setup docs.
- WI-6 move prototypes to `prototypes/`; fix missing `error_handling` import or exclude.
- Tests: health endpoint, error handler, config validation. Exit: matches roadmap v0.0.1 exit criteria; frontend can call `/health` with CORS configured.

### v0.0.2 — Functional app
- WI: `auth` as OIDC client (login/signup redirect, PKCE, callback, JWKS validation, JIT user provisioning via `user_identities`, `auth_sessions` with transparent rotating refresh + reuse handling, logout/back-channel logout, CSRF), `users` (profile only; no passwords), `companies`, `workspaces` (unique identity, name, description, bootstrap of settings + first audit event; Workspace Brain bootstrap lands in v0.0.7), membership + basic role assignment (seed roles), profile APIs, pagination/filter/sort helpers, validation error mapping, CRUD for foundational entities, migrations for §8.2 subset.
- Frontend contract: OpenAPI published; typed client generation proposal.
- Exit: sign up / log in via the IdP → JIT user created → create company/workspace → dashboard data persists; session survives access-token expiry via server-side rotating refresh.

### v0.0.3 — Test and reliability hardening
- WI: complete unit/repo/API/integration suites for v0.0.2 scope; security tests (§19, §20); CORS, rate limiting (Redis), timeouts, pool tuning, transaction helpers (unit-of-work); tenant-scope ORM hook + composite tenant FKs verified by "forgotten filter" tests; auth tests against the mock IdP (refresh rotation, reuse → revoke, expired/forged tokens, wrong `aud`/`iss`/`nonce`, back-channel logout); performance baseline (locust) and query plan review; docs (API, errors, migrations, conventions); issue register.
- Gates: tenant isolation suite green; no critical/high vulns; migrations reproducible.

### v0.0.4 — Connectors
- WI: connector contract, registry, contract-test kit; `crypto_vault` core pulled forward (recovery phrase generation/confirm, key hierarchy, `EnvelopeCipher`, `vault_items`, unlock/lock, attended + unattended modes) so no connector token is ever stored outside the Vault; OAuth flow engine; `connections`, `data_sources`, `sync_runs` basic; job queue + worker + retry/backoff; Google Sheets → HubSpot → CleverTap → Asana connectors (sequential, each behind its own PR set); connection health + management APIs.
- Tests: contract suite per connector with recorded fixtures; sync idempotency; failure/retry visibility.

### v0.0.5 — Platform infrastructure
- WI: `members` module (invite/join/suspend/remove, company vs workspace membership), invitations, full RBAC (scoped roles, `(resource, action)` permissions, `resource_grants`, deny-overrides, agent-principal ban list, checker, route-coverage test), API keys, workspace-specific settings (§8.2 `workspace_settings`) and company settings, workspace home + activity feed (§1.6), feature flags, credential rotation + OAuth refresh scheduler, connection grants, `audit` module (events + API) wired to all existing modules, outbox relay.
- Gates: permissions enforced server-side (matrix tests, incl. member vs agent principals); credentials never exposed; audit coverage list in §18.1 for implemented features.

### v0.0.6 — Unified data
- WI: canonical entities (priority: contacts, accounts, deals, customers/events, external_projects/external_tasks, tabular_records), `source_records`, normalization in each connector, incremental + scheduled + webhook-triggered sync, DQ reporting, failed-record retry, identity links (deterministic rules), entity APIs with provenance.
- Gates: idempotent reprocessing (run twice ⇒ no duplicates), provenance traceable, isolation maintained.

### v0.0.7 — Company Brain and Workspace Brain
- WI: `files` module, brand profile + versions, document ingestion pipeline, chunking/embedding (using a stub gateway embed or minimal gateway slice), encrypted Brain storage (`[ENC]` columns), Qdrant vector store adapter + blind-index terms, locked-workspace behavior (`waiting_unlock`), key rotation jobs, retrieval benchmark, context API, access control, citations, brand rules + checks.
- Note: implement `ai_gateway.embed` slice here (or pull gateway earlier) — see §22 dependency note: **gateway core is needed by v0.0.7**; schedule gateway interface + OpenAI adapter in this version, full multi-provider in v0.0.8.
- WI (glossary alignment): `brains` with company/workspace scope, scope-merged retrieval with overrides, per-workspace keys, Company Brain visible to all workspaces by permission.
- Gates: cross-workspace retrieval impossible (tested); Company Brain readable from every workspace by permission; Workspace Brain of workspace A unreadable from B (including after unlock of B); versioning works.

### v0.0.8 — AI infrastructure
- WI: OpenAI SDK-compatible gateway (§15.4): `OpenAICompatibleAdapter` via the official SDK, `AnthropicAdapter` translation, aliases, capabilities, retries, timeouts, usage/cost, budgets; `/openai/v1` chat completions (stream + tools), embeddings, models; AI services (§15.3); agent definitions/versions, runtime loop, tool registry + permission intersection, run/step persistence, four template agents, runs API, kill switches.
- Gates: the official `openai` SDK contract suite passes against the test server; provider failure/timeout handling tested with fakes; unauthorized tool/data access negative tests; usage measurable.

### v0.0.9 — Workflows, approvals and Decisions
- WI: definition schema + validator, durable executor, step types, triggers (manual/schedule/API/event), retries and per-step retry API, approvals (assignment, comments, pause/resume, history), expression sandbox, scheduler integration, four example workflows as fixtures.
- WI (operating model, minimal viable): generic `approvals` (subject_type), **Decisions** (versions, participants, approval, publish-to-Brain, outcome review), **Projects** (objectives, tasks with member/agent assignees, Asana mirror via connector action), **Goals** (manual measurements + one automatic metric type from canonical entities), workflow steps that create/advance them, agent `responsibility`/`owner_member_id`/assignments, audit coverage for all.
- Gates: agents can propose but not approve Decisions (negative tests); decision versions immutable after approval; goal measurements carry provenance; multi-step run, approval pauses/resumes, failed step retryable without duplicate side effects, full audit trail.

### v0.0.10 — Hardening (no new features)
- WI: E2E journeys (roadmap §3 list), cross-integration tests, security review + pen-test checklist, dependency audit, load/soak tests, queue-failure recovery drills, monitoring/alerts/dashboards, backup/restore drill, rollback drill, docs and known-issues register.
- Gates: roadmap v0.0.10 exit criteria.

### v0.1.0 — Release
- Release candidate tag, release notes, deployment docs, acceptance checklist (12 criteria in ROADMAP) executed on staging.

> **Sequencing note:** The Vault/recovery-phrase core (v0.0.4) and a minimal embedding gateway slice (v0.0.7) are pulled earlier than their roadmap versions because their dependents need them. This is a dependency correction, not scope creep.

---

## 24. Appendices

### A. Example request context and permission dependency
```python
@router.post("/workspaces/{workspace_id}/connections", status_code=201)
async def create_connection(
    payload: ConnectionCreate,
    ctx: RequestContext = Depends(require_permission("integrations.connect")),
    svc: ConnectionService = Depends(),
):
    return ok(await svc.start_connection(ctx, payload))
```

### B. Example canonical upsert and idempotency
`UPSERT INTO contacts … ON CONFLICT (workspace_id, id)` is driven by `source_records` lookup: find by `(workspace, provider, external_type, external_id)`; if `content_hash` unchanged ⇒ skip; else update entity + `source_records` in one transaction.

### C. Glossary
- **Connection:** an authenticated link between a workspace and a provider account.
- **Data source:** a selectable thing within a connection (a sheet, an object type, a project).
- **Canonical entity:** Aika's internal representation of a business object.
- **Provenance:** record of which external record(s) a canonical value came from and when.
- **Principal:** the identity (user or service) under whose permissions an agent/workflow runs.

### D. Traceability to ROADMAP.md
| Roadmap section | TDD section |
|---|---|
| §3.1–3.5 (v0) | 3, 4, 5, 8, 9, 23 |
| v0.0.1 | 5, 7, 21, 23 |
| v0.0.2 | 8.2, 9.3, 10 |
| v0.0.3 | 11, 19, 20 |
| v0.0.4 | 12 |
| v0.0.5 | 10, 18, 19.2 |
| v0.0.6 | 13 |
| v0.0.7 | 14 |
| v0.0.8 | 15, 16 |
| v0.0.9 | 17 |
| v0.0.10 / v0.1.0 | 18, 20, 21, 23 |
| §5 engineering standards | 6, 9, 19, 20 |
