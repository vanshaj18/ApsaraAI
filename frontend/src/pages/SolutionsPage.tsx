import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { solutionSections } from "../data/navigation";

const SolutionsPage: React.FC = () => (
  <main>
    <header className="lp-band lp-band-base solutions-hero">
      <div className="lp-shell">
        <p className="lp-kicker">Solutions</p>
        <h1>Solutions for every team and industry.</h1>
        <p>One connected platform. Adaptable across industries and teams.</p>
      </div>
    </header>
    {solutionSections.map((section, index) => (
      <section key={section.label} className={`lp-band ${index % 2 === 0 ? "lp-band-white" : "lp-band-base"} lp-section`}>
        <div className="lp-shell">
          <div className="lp-head">
            <h2 className="lp-h2">{section.label}</h2>
          </div>
          <div className="solutions-grid">
            {section.items.map((item) => (
              <Link key={item.to} to={item.to} className="solutions-card">
                <strong>{item.label}</strong>
                <span>{item.description}</span>
                <em>
                  Explore <ArrowRight size={14} aria-hidden="true" />
                </em>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ))}
  </main>
);

export default SolutionsPage;
