# Aika — Design Document

**Product:** Aika  
**Scope:** Marketing website and the application UI that will replace it  
**Status:** Design standard. The marketing frontend follows this document. `Pricing` and `Services` are restyled but not routed. The unused `liquid-metal-button` component still uses its own colours and is not imported.  
**Audience:** Design and frontend engineering

This document is the single source for structure, colour, type, and component rules. New screens follow it. Existing screens are brought into line when they are touched.

---

## 1. What exists today

The frontend is a Vite + React + TypeScript marketing site. It is not the application described in `backend/TDD.md`.

| Area | Current state |
|---|---|
| Entry | `src/main.tsx` mounts `App`. Global CSS is imported from `App.tsx`. |
| Routing | `src/App.tsx`. `/` is the landing page. Other routes are marketing or placeholder pages. |
| Layout | `Header` on every route. `/` uses `Footer`. Several inner routes use `SimpleFooter`. |
| Sections | `Hero`, `Features`, `Integrations`, `Architecture`, `Testimonials`, `CTA`. `Pricing` and `Services` exist but are not routed. |
| Styles | `styles/tokens.css`, `globals.css`, `components.css`, plus Tailwind utilities in components. |
| Fonts | Inter, IBM Plex Mono, and Libre Baskerville, loaded from Google Fonts. |
| Colour | Three overlapping systems: violet (`#8B5CF6`) in tokens, blue (`#3B82F6`) in some inline styles, orange (`#FF4F00`) in glass hover states. |
| Theme | Tokens describe a dark page (`#04050A`). The header is a light glass bar. Inner pages use dark glass cards (`aksha-glass-dark`) on the same page background. |
| App UI | No login, dashboard, workspace, or data views. |

The gaps that this standard closes:

- Colour tokens, Tailwind config, and component classes disagree.
- Heading weight is 700 in `globals.css` and 600 in `.heading-display`.
- Type sizes in components (`text-4xl`, `text-5xl`, `text-lg`) do not match a shared scale.
- Two footer components and an unused pricing/services section.
- Class names still say `aksha-`.
- `index.html` theme colour is still `#22c55e`.

---

## 2. Principles

1. One palette. Every colour in the UI comes from the tokens in §4. No raw hex in components.
2. One type family for interface text (Geist Sans) and one for code, ids, and logs (Geist Mono).
3. The page background is warm and light. Dark surfaces are not the default.
4. Brand primary carries identity and primary actions. Accent is a highlight, not a text colour on light backgrounds.
5. The marketing site and the application share tokens, type, spacing, and components. They differ in layout density, not in visual language.
6. Motion is short and optional. Respect `prefers-reduced-motion`.

---

## 3. Information architecture

### 3.1 Marketing website

```
/                     Landing: hero, features, integrations, architecture, proof, call to action
/architecture         Architecture
/integrations         Integrations
/developer            Developer
/get-started          Contact / start
/about /blog /careers /contact
/privacy-policy /terms-of-service
```

`/agents` and `/changelog` stay as product pages. Pricing, if published, uses the existing `Pricing` section rather than a second visual system.

### 3.2 Application (to be built)

The application is a separate shell from the marketing site. It does not use the marketing header or the landing sections.

```
App shell
├── Sidebar          Workspace switcher, primary navigation
├── Header           Workspace name, search, member menu
└── Main
    ├── Overview / dashboard
    ├── Workspace Brain / Company Brain
    ├── Integrations
    ├── Agents
    ├── Workflows
    ├── Projects and goals
    ├── Decisions and approvals
    └── Activity and audit
```

Navigation labels use the glossary in `backend/TDD.md` §1.5: Company, Workspace, Member, Company Brain, Workspace Brain, Integration, AI Agent, Workflow, Decision, Project, Goal, Audit Log.

### 3.3 Frontend folder structure

```
frontend/src/
  main.tsx
  App.tsx
  styles/
    tokens.css          Colour, type, space, radius, shadow, motion
    globals.css         Reset, base elements, focus
    components.css      Shared component classes only
  components/           Reusable UI (button, input, card, badge, table)
  layouts/              MarketingLayout, AppShell
  pages/                Route-level screens
  pages/sections/       Landing sections only
```

A component does not define its own colour, font, or type size. It uses a token or a shared class.

---

## 4. Brand colour

### 4.1 Tokens

```css
:root {
  --brand-primary: #12EAEA;
  --brand-background: #F7FAFA;
  --brand-neutral: #64777D;
  --brand-accent: #12EAEA;
  --brand-danger: #BA1B1D;
  --brand-dark: #102B35;

  --surface-white: #FFFFFF;
  --text-primary: #102B35;
  --border-subtle: #D7E3E6;
}
```

| Token | Role |
|---|---|
| `--brand-primary` | Logo field, primary buttons, highlights, and accents on dark surfaces. Not used as text on a light background |
| `--brand-dark` | Dark surfaces, and the label colour on primary buttons |
| `--brand-background` | Page background for the website and the application |
| `--brand-neutral` | Secondary text, labels, icons, input borders |
| `--brand-accent` | Same cyan as primary. Highlights, chart series, selected markers |
| `--brand-danger` | Errors, destructive actions, failed sync, blocked workflow |
| `--surface-white` | Cards, menus, inputs, table rows, modals |
| `--text-primary` | Headings and body text. Same value as `--brand-dark` |
| `--border-subtle` | Card edges, dividers, table rules. Not the only boundary of a form control |

### 4.2 Contrast

Ratios below are measured against the token values. WCAG AA requires 4.5:1 for normal text and 3:1 for large text and non-text UI boundaries.

| Pair | Ratio | Use |
|---|---|---|
| Text primary on background | 14.10:1 | Body and headings |
| Text primary on white | 14.80:1 | Cards and inputs |
| Neutral on background | 4.47:1 | Secondary text. Just under 4.5:1, so keep muted copy at 14px or larger where possible |
| Neutral on white | 4.69:1 | Labels, metadata |
| Primary on background | 1.43:1 | Fails as text. Use primary only as a fill, underline, or mark |
| Dark on primary | 9.85:1 | Primary button label |
| Primary on dark | 9.85:1 | Accents and labels on dark surfaces |
| White on dark | 14.80:1 | Text on dark sections |
| Danger on white | 6.44:1 | Error text |
| White on danger | 6.44:1 | Destructive button label |
| Subtle border on white | decorative | Card edges and dividers only |

Rules that follow from the measurements:

- Primary buttons are `--brand-primary` fill with `--brand-dark` text.
- Destructive buttons are `--brand-danger` fill with white text.
- `--brand-primary` is never the colour of body copy, links, or 14px labels on a light background.
- Form controls use a `--brand-neutral` border so the boundary meets 3:1. `--border-subtle` is for cards and dividers.
- Focus ring is 2px `--brand-dark` with a 2px offset.

### 4.3 Derived roles

These are roles, not new brand colours. Implement them as aliases of the tokens above.

| Role | Value |
|---|---|
| Page | `--brand-background` |
| Surface | `--surface-white` |
| Text | `--text-primary` |
| Text muted | `--brand-neutral` |
| Link | `--brand-primary` |
| Link hover | `--brand-primary` with underline |
| Success / healthy | Text and icon in `--brand-primary`. Do not introduce green |
| Warning | `--brand-accent` for the icon or marker; the message text stays `--text-primary` |
| Error | `--brand-danger` |
| Disabled | `--brand-neutral` at reduced emphasis, with the control still labelled |

Status is never communicated by colour alone. Pair it with a word or an icon.

### 4.4 What is retired

Violet `#8B5CF6`, blue `#3B82F6`, orange `#FF4F00`, green `#86EFAC` / `#22c55e`, slate text colours, and the dark page background `#04050A` are not part of the brand. Remove them as each file is updated. Chart series use primary, accent, neutral, and danger only.

---

## 5. Typography

### 5.1 Families

| Use | Family |
|---|---|
| Website headings | Geist Sans |
| Website body | Geist Sans |
| Application UI | Geist Sans |
| Dashboards and metrics | Geist Sans, tabular numerals |
| Code, ids and logs | Geist Mono |

Fallbacks: Geist Sans → `system-ui, sans-serif`. Geist Mono → `ui-monospace, SFMono-Regular, Menlo, monospace`.

Load Geist Sans at weights 400, 500, and 600, and Geist Mono at 400 and 500. Do not load Inter, IBM Plex Mono, or Libre Baskerville.

Tabular numerals: `font-variant-numeric: tabular-nums` on metric values, table numeric columns, and dashboard figures.

### 5.2 Scale

| Style | Weight | Size | Line height | Colour |
|---|---|---|---|---|
| Hero heading | 600 | 56px | 1.1 | `--text-primary` |
| Page heading | 600 | 30px | 1.2 | `--text-primary` |
| Section heading | 600 | 20px | 1.3 | `--text-primary` |
| Card heading | 600 | 16px | 1.4 | `--text-primary` |
| Body | 400 | 14px | 1.5 | `--text-primary` |
| Navigation | 500 | 14px | 1.4 | `--text-primary`; active item `--brand-primary` |
| Metadata | 400 | 12px | 1.4 | `--brand-neutral` |
| Data values | 600 | 28px | 1.2 | `--text-primary`, tabular numerals |

Rules:

- Do not use weight 700. The heaviest weight in the system is 600.
- Do not introduce sizes outside this scale. A caption is metadata (12px). A button label is navigation weight and size (500, 14px).
- Hero heading is used once per page, on the marketing hero. Inner marketing pages and application pages start at the page heading (30px).
- On viewports below 768px the hero heading is 40px. Every other size stays the same.
- Measure: body text stays within about 70 characters per line.
- Geist Mono is only for code, identifiers, tokens, and log lines. Eyebrows and metadata stay Geist Sans.

---

## 6. Layout, space, and shape

| Token | Value | Use |
|---|---|---|
| Space unit | 4px | All padding, gaps, and margins are multiples of 4 |
| Content width, marketing | 1120px | Landing and marketing pages |
| Content width, reading | 720px | Legal and long-form pages |
| Page gutter | 24px; 16px below 768px | |
| Section gap | 64px desktop, 40px mobile | |
| Card padding | 24px | |
| Control height | 40px | Buttons, inputs, nav items |
| Radius, control | 8px | Buttons, inputs, badges that are not pills |
| Radius, card | 12px | Cards, menus, modals |
| Radius, pill | 999px | Status chips only |
| Border | 1px | |
| Shadow | `0 8px 24px rgba(16, 43, 53, 0.08)` | Menus and modals only. Cards use a border, not a shadow |

Breakpoints: 768px and 1120px. The marketing header collapses to a menu below 768px. The application sidebar becomes a drawer below 768px.

The marketing header sits on `--surface-white` with a `--border-subtle` bottom edge. It does not use a glass blur. The application shell uses the same surfaces: background `--brand-background`, sidebar and header `--surface-white`.

---

## 7. Components

### 7.1 Button

| Variant | Fill | Label | Border |
|---|---|---|---|
| Primary | `--brand-primary` | White | none |
| Secondary | `--surface-white` | `--text-primary` | `--brand-neutral` |
| Danger | `--brand-danger` | White | none |
| Ghost | transparent | `--brand-primary` | none |

Height 40px, horizontal padding 16px, radius 8px, label 500 / 14px. Disabled state keeps the label readable and sets `aria-disabled`. One primary button per view region.

### 7.2 Input

Height 40px, padding 0 12px, radius 8px, background white, border `--brand-neutral`, text 400 / 14px, placeholder `--brand-neutral`. Label sits above the field, 500 / 14px. Error text is 12px `--brand-danger` under the field, and the field border becomes `--brand-danger`.

### 7.3 Card

Background white, border `--border-subtle`, radius 12px, padding 24px. Title uses the card heading style. Supporting text uses body or metadata. Hover does not change the border to accent.

### 7.4 Navigation

Marketing links: 500 / 14px, `--text-primary`. Current page: `--brand-primary` with a 2px underline in `--brand-primary`.

Application sidebar: 14px labels, 40px row height. Current item: background a light wash is not defined as a token, so the current item uses `--brand-primary` text and a 2px left bar in `--brand-primary` on white.

### 7.5 Tables and metrics

Header row: metadata style, `--brand-neutral`. Body: 14px. Numeric cells: tabular numerals, right aligned. Dashboard metric: data-value style (600 / 28px) with a metadata label above it.

### 7.6 Status

A status chip uses Geist Sans 500 / 12px, a pill radius, and a text label. Healthy uses `--brand-primary`. Attention uses `--brand-accent` as the marker only. Failure uses `--brand-danger`.

### 7.7 Code, ids, and logs

Geist Mono, 12px for metadata-sized ids and 14px for log blocks. Background white, border `--border-subtle`, text `--text-primary`. Do not colour log lines with accent unless the line is an error, in which case use `--brand-danger`.

---

## 8. Motion and accessibility

- Transitions are 150ms for colour and 200ms for menus. No looping decorative animation on content.
- `prefers-reduced-motion: reduce` disables transform and scroll animation.
- Every interactive element is reachable by keyboard and shows the focus ring in §4.2.
- Icon-only buttons have an accessible name.
- Images have alt text. Decorative graphics are hidden from assistive technology.
- The document language is `en`. The page title names the screen and ends with `Aika`.

---

## 9. Voice

Product name is **Aika**. Write it as a proper noun. Do not use Apsara, ApsaraAI, Raycast, or MarketingPro.

Copy is specific and short. Name the thing the user can do: connect an integration, open a workspace, approve a workflow. Avoid claims the product does not yet support, including user counts and performance percentages, until they are real.

---

## 10. Implementation order

1. Replace `tokens.css` with the tokens in §4 and §5. Point Tailwind theme colours and font families at those tokens.
2. Load Geist Sans and Geist Mono. Remove the Inter, IBM Plex Mono, and Libre Baskerville imports.
3. Update `globals.css`: page background, text colour, heading weight 600, focus ring.
4. Restyle shared classes in `components.css` (button, card, nav). Rename `aksha-*` classes.
5. Update `Header`, footers, and landing sections to the type scale and palette.
6. Set `theme-color` to `#102B35` and the favicon to the Aika mark.
7. Build the application shell with the same tokens when application routes are added.

A screen is consistent when it uses only these tokens, only the type scale in §5.2, and the component rules in §7.
