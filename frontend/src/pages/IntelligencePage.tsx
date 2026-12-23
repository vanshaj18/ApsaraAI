import React from "react";
import Integrations from "./sections/Integrations";

const IntelligencePage: React.FC = () => (
  <main>
    <header className="lp-band lp-band-base intel-hero">
      <div className="lp-shell intel-hero-content">
        <p className="lp-kicker intel-load" style={{ "--delay": "0.05s" } as React.CSSProperties}>Platform · Intelligence</p>
        <h1 className="intel-load" style={{ "--delay": "0.22s" } as React.CSSProperties}>Intelligence</h1>
        <p className="intel-load" style={{ "--delay": "0.4s" } as React.CSSProperties}>Cross-system insights and analysis.</p>
      </div>
    </header>
    <Integrations />
  </main>
);

export default IntelligencePage;
