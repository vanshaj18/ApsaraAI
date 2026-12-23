import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const faqs = [
  { q: "What is Aika?", a: "Aika is being designed as a business decision and execution platform that connects company knowledge, people, AI agents and business applications." },
  { q: "Does Aika replace our existing tools?", a: "No. The goal is to connect and coordinate the systems your business already uses, while providing a shared intelligence and execution layer." },
  { q: "Can we use our own AI providers?", a: "The proposed architecture supports bring-your-own-key connections alongside a managed AI consumption option." },
  { q: "How does human oversight work?", a: "Organizations define permissions, approval requirements and execution boundaries for users, agents and workflows." },
  { q: "Will Aika support developers and MCP?", a: "MCP support, developer interfaces and an extensible integration foundation are core architectural goals." },
];

// FAQ section (file name kept from the previous Testimonials section).
const Testimonials: React.FC = () => (
  <section className="lp-band lp-band-white">
  <div className="lp-section lp-shell lp-faq">
    <div className="lp-faq-intro">
      <span className="lp-kicker">Questions, answered</span>
      <h2 className="lp-h2">Clarity before you begin.</h2>
      <p>Learn how Aika brings human intelligence, AI capabilities and business systems together.</p>
      <Link to="/get-started" className="lp-btn lp-btn-primary">
        Talk to us <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
    <div className="lp-faq-list">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  </div>
  </section>
);

export default Testimonials;
