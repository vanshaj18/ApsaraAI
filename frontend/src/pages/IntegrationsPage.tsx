import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Layers, Search, Workflow } from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import { integrationFilters, integrations, type IntegrationCategory } from "../data/integrations";

const features = [
  { title: "Connect", copy: "Bring information from the tools and platforms you already use.", icon: <Layers size={18} aria-hidden="true" /> },
  { title: "Unify", copy: "Connect fragmented records, identities and relationships.", icon: <Compass size={18} aria-hidden="true" /> },
  { title: "Understand", copy: "Reveal patterns, gaps and opportunities across your business.", icon: <Search size={18} aria-hidden="true" /> },
  { title: "Orchestrate", copy: "Make connected intelligence useful across your existing workflows.", icon: <Workflow size={18} aria-hidden="true" /> },
];

const methods = [
  { title: "Native integrations", copy: "Connect supported applications directly." },
  { title: "APIs & webhooks", copy: "Bring in data from custom systems and services." },
  { title: "Files & data imports", copy: "Start with CSV, Excel and existing documents." },
  { title: "Databases & warehouses", copy: "Connect your existing data infrastructure." },
  { title: "AI & MCP connections", copy: "Make business context available to authorized AI systems." },
];

const faqs = [
  {
    q: "What is Aika Connect?",
    a: "Aika Connect is the connectivity layer that brings information from applications, databases, AI systems and other business platforms into Aika.",
  },
  {
    q: "Can I connect my own data sources?",
    a: "Aika is designed to support native integrations, APIs, webhooks, database connections and file imports. Availability depends on the source and access permissions.",
  },
  {
    q: "Does Aika replace my existing software?",
    a: "No. Aika is designed to work alongside your existing systems, unifying information and providing intelligence across them.",
  },
  {
    q: "Can Aika connect AI assistants and agents?",
    a: "The platform vision includes authorized connections to AI assistants, voice systems, agents and agent frameworks, subject to available integration capabilities.",
  },
  {
    q: "Can I request a new integration?",
    a: "Yes. You can request an integration for a platform that is not currently listed.",
  },
];

const IntegrationsPage: React.FC = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | IntegrationCategory>("All");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return integrations.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesSearch = `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  return (
    <main>
      <header className="lp-band lp-band-base ig-hero">
        <div className="lp-shell ig-hero-content">
          <span className="lp-kicker">Aika Connect</span>
          <h1>Everything your business uses. Connected.</h1>
          <p>
            Connect your apps, data platforms, AI assistants, agents and business systems. Aika brings fragmented
            information together to power connected business intelligence.
          </p>
          <a href="#integrations" className="lp-btn lp-btn-primary">
            Explore integrations <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="ig-hero-note">One connected intelligence layer across your business.</p>
        </div>
      </header>

      <section className="lp-band lp-band-white lp-section" id="integrations">
        <div className="lp-shell">
          <div className="lp-head">
            <span className="lp-kicker">The Aika ecosystem</span>
            <h2 className="lp-h2">Find your tools. Connect your ecosystem.</h2>
            <p className="lp-copy">
              Discover the platforms and systems that can become part of your connected business intelligence.
            </p>
          </div>

          <div className="ig-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search apps, platforms and tools..."
              aria-label="Search integrations"
            />
          </div>

          <div className="ig-filters" role="group" aria-label="Filter integrations by category">
            {integrationFilters.map((filter) => (
              <button
                key={filter.category}
                type="button"
                className={`ig-filter${category === filter.category ? " is-active" : ""}`}
                aria-pressed={category === filter.category}
                onClick={() => setCategory(filter.category)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="ig-results">
            <strong>Explore integrations</strong>
            <span>{filtered.length} integrations</span>
          </div>

          {filtered.length > 0 ? (
            <div className="ig-grid">
              {filtered.map((item) => (
                <article key={item.name} className="ig-card">
                  <div className="ig-card-top">
                    <span className="ig-logo">
                      <BrandLogo name={item.name} domain={item.domain} />
                    </span>
                    <h3>{item.name}</h3>
                  </div>
                  <p>{item.description}</p>
                  <span className="ig-category">{item.category}</span>
                </article>
              ))}
            </div>
          ) : (
            <p className="ig-empty">No matching integrations found. Try another search.</p>
          )}

          <p className="ig-note">
            Integration availability depends on platform permissions, API access and connector development.
          </p>
        </div>
      </section>

      <section className="lp-band lp-band-base lp-section">
        <div className="lp-shell">
          <div className="lp-head">
            <span className="lp-kicker">Beyond connections</span>
            <h2 className="lp-h2">It's not just about connecting apps.</h2>
            <p className="lp-copy">
              It's about connecting what they know, understanding how everything relates and putting that intelligence to work.
            </p>
          </div>
          <div className="ig-features">
            {features.map((feature) => (
              <article key={feature.title} className="ig-feature">
                <span className="ig-feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-band lp-band-white lp-section">
        <div className="lp-shell ig-methods">
          <div>
            <span className="lp-kicker">Flexible connectivity</span>
            <h2 className="lp-h2">Connect your way. Scale as you grow.</h2>
            <p className="lp-copy ig-methods-copy">
              From everyday business applications to custom-built systems, Aika supports different ways of bringing
              your business information together.
            </p>
            <Link to="/contact" className="lp-btn lp-btn-primary">
              Request an integration <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="ig-method-list">
            {methods.map((method) => (
              <div key={method.title} className="ig-method">
                <strong>{method.title}</strong>
                <span>{method.copy}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-band lp-band-accent ig-request">
        <div className="lp-shell">
          <span className="lp-kicker">Your ecosystem. Your way.</span>
          <h2>Don't see your platform?</h2>
          <p>
            Your business doesn't have to fit into a predefined list of tools. Tell us what you use and help shape
            the Aika integration ecosystem.
          </p>
          <Link to="/contact" className="lp-btn lp-btn-primary">
            Request an integration <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="lp-band lp-band-base lp-section">
        <div className="lp-shell">
          <div className="lp-head">
            <span className="lp-kicker">FAQ</span>
            <h2 className="lp-h2">Frequently asked questions.</h2>
          </div>
          <div className="lp-faq-list ig-faq">
            {faqs.map((item, index) => (
              <details key={item.q} open={index === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default IntegrationsPage;
