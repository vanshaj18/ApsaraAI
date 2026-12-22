import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Hero: React.FC = () => (
  <section className="lp-hero lp-shell">
    <span className="lp-pill-tag">
      <span className="lp-dot" /> Human intelligence × Artificial intelligence
    </span>
    <h1>
      The future of business is <span className="lp-accent">human intelligence,</span> amplified by AI.
    </h1>
    <p className="lp-hero-copy">
      Bring human expertise and artificial intelligence together to understand your business, make better decisions and
      turn intelligence into meaningful action.
    </p>
    <div className="lp-hero-actions">
      <a href="#platform" className="lp-btn lp-btn-primary">
        Explore Aika <ArrowRight size={16} aria-hidden="true" />
      </a>
      <Link to="/architecture" className="lp-btn lp-btn-secondary">
        Discover how it works
      </Link>
    </div>
    <div className="lp-hero-art" aria-hidden="true">
      <span>Human judgment + machine capability</span>
    </div>
    <p className="lp-caption">Human judgment and machine capability, working together.</p>
  </section>
);

export default Hero;
