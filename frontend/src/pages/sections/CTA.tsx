import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTA: React.FC = () => (
  <section className="lp-band lp-band-accent lp-cta" id="start">
    <div className="lp-shell lp-cta-card">
      <div>
        <span className="lp-kicker">The next era of business is connected</span>
        <h2>Think together. Move forward.</h2>
        <p>Connect human judgment, artificial intelligence, business knowledge and coordinated execution in one operating system.</p>
      </div>
      <Link to="/get-started" className="lp-btn lp-btn-primary">
        Get started <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export default CTA;
