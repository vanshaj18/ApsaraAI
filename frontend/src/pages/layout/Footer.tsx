import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

type FooterLink = { label: string; to: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Platform",
    links: [
      { label: "Overview", to: "/architecture" },
      { label: "Company Brain", to: "/p/company-brain" },
      { label: "Workspace Intelligence", to: "/p/workspace-intelligence" },
      { label: "AI Workforce", to: "/agents" },
      { label: "Decision & Governance", to: "/p/decision-and-governance" },
      { label: "Financial Intelligence", to: "/p/financial-intelligence" },
      { label: "Integrations & MCP", to: "/integrations" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Aika Marketing", to: "/products/marketing" },
      { label: "Aika GTM", to: "/products/gtm" },
      { label: "Aika Customer Success", to: "/products/customer" },
      { label: "Aika Market", to: "/products/market" },
      { label: "Aika AI", to: "/products/ai" },
      { label: "Aika Business", to: "/products/business" },
      { label: "Aika Connect", to: "/products/connect" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", to: "/p/documentation" },
      { label: "API Reference", to: "/p/api-reference" },
      { label: "MCP Infrastructure", to: "/p/mcp-infrastructure" },
      { label: "SDKs", to: "/p/sdks" },
      { label: "Integrations", to: "/integrations" },
      { label: "GitHub", to: "/p/github" },
      { label: "Community", to: "/p/community" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About Aika", to: "/about" },
      { label: "Insights", to: "/p/insights" },
      { label: "Blog", to: "/blog" },
      { label: "Changelog", to: "/changelog" },
      { label: "Help Center", to: "/p/help-center" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Philosophy", to: "/p/our-philosophy" },
      { label: "Careers", to: "/careers" },
      { label: "Partners", to: "/p/partners" },
      { label: "Security", to: "/p/security" },
      { label: "Privacy", to: "/privacy-policy" },
      { label: "Terms", to: "/terms-of-service" },
    ],
  },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter backend is not wired yet; confirm locally.
    setSubscribed(true);
  };

  return (
    <footer className="lp-footer">
      <div className="lp-shell">
        <div className="lp-footer-top">
          <div>
            <span className="lp-kicker">Human Intelligence × Artificial Intelligence</span>
            <h2>From intelligence to action.</h2>
          </div>
          <Link to="/get-started" className="lp-btn lp-btn-secondary">
            Get started <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="lp-fcols">
          <div className="lp-fbrand">
            <Link to="/" className="lp-fname">
              <span className="lp-fmark">A</span>Aika
            </Link>
            <p>One connected operating system for business knowledge, decisions and intelligent execution.</p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} className="lp-fcol" aria-label={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((l) => (
                <Link key={l.label} to={l.to}>{l.label}</Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="lp-news">
          <div>
            <h3>Stay connected with the future of business intelligence.</h3>
            <p>Subscribe for product updates, developer releases and insights.</p>
          </div>
          {subscribed ? (
            <p role="status">Thanks, you are subscribed.</p>
          ) : (
            <form className="lp-sub" onSubmit={onSubmit}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your work email"
                aria-label="Your work email"
              />
              <button type="submit">
                Subscribe <ArrowRight size={14} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>

        <div className="lp-fbottom">
          <span>© 2026 Aika. All rights reserved.</span>
          <div className="lp-flegal">
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-of-service">Terms</Link>
            <Link to="/p/security">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
