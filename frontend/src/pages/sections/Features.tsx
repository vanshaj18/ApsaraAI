import React from "react";
import Products from "./Products";

const features = [
  { tag: "01 / Knowledge", title: "Company Brain", body: "Shared organizational knowledge, strategy, policies and institutional memory." },
  { tag: "02 / Workspaces", title: "Workspace Intelligence", body: "Specialized context, knowledge and operating environments for every team." },
  { tag: "03 / AI workforce", title: "Intelligent Agents", body: "Agents that research, analyse, monitor and execute authorized work." },
  { tag: "04 / Connectivity", title: "MCP & Integrations", body: "Connect business applications, AI models, data sources and external tools." },
  { tag: "05 / Governance", title: "Decision & Governance", body: "Human approvals, policies, permissions and accountability at every step." },
  { tag: "06 / Financial", title: "Financial Intelligence", body: "Understand usage, allocate shared budgets and govern consumption." },
];

const cycle = [
  { t: "01 — Observe", b: "Bring together signals from your business, customers, teams and applications." },
  { t: "02 — Understand", b: "Connect information, investigate patterns and uncover opportunities." },
  { t: "03 — Decide", b: "Evaluate options and trade-offs with human judgment and AI-supported insight." },
  { t: "04 — Execute", b: "Coordinate people, agents, workflows and connected applications." },
  { t: "05 — Learn", b: "Measure outcomes and improve future decisions with organizational learning." },
];

const Features: React.FC = () => (
  <>
    <section className="lp-band lp-band-white">
    <div className="lp-about lp-section lp-shell" id="company">
      <div className="lp-head" style={{ marginBottom: 20 }}>
        <span className="lp-kicker">A different way to work</span>
      </div>
      <p className="lp-statement">
        Businesses don't need more disconnected tools. They need a better way to connect{" "}
        <span>what they know, what they decide and what they do.</span>
      </p>
      <div className="lp-split">
        <article className="lp-card-int">
          <div className="lp-icon" aria-hidden="true">◎</div>
          <h3>Human Intelligence</h3>
          <p>Experience, judgment, creativity and context. The ability to understand complexity, set direction and take responsibility for consequential decisions.</p>
          <div className="lp-tags">
            {["Experience", "Judgment", "Strategy", "Accountability"].map((t) => <span key={t} className="lp-tag">{t}</span>)}
          </div>
        </article>
        <article className="lp-card-int ai">
          <div className="lp-icon" aria-hidden="true">✳</div>
          <h3>Artificial Intelligence</h3>
          <p>Analysis, research, pattern recognition and automation. The ability to process information, coordinate work and scale business capabilities.</p>
          <div className="lp-tags">
            {["Analysis", "Research", "Automation", "Execution"].map((t) => <span key={t} className="lp-tag">{t}</span>)}
          </div>
        </article>
      </div>
    </div>
    </section>

    <section className="lp-band lp-band-dark lp-platform" id="platform">
      <div className="lp-shell">
      <div className="lp-head">
        <span className="lp-kicker">One connected ecosystem</span>
        <h2 className="lp-h2">Everything your business needs to move forward.</h2>
        <p className="lp-copy">A unified operating system connecting organizational knowledge, business intelligence, AI capabilities and governed execution.</p>
      </div>
      <div className="lp-feature-grid">
        {features.map((f) => (
          <article key={f.title} className="lp-feature">
            <small>{f.tag}</small>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </article>
        ))}
      </div>
      </div>
    </section>

    <Products />

    <section className="lp-band lp-band-base">
    <div className="lp-section lp-shell" id="how">
      <div className="lp-head">
        <span className="lp-kicker">The intelligence-to-action cycle</span>
        <h2 className="lp-h2">Insight is only the beginning.</h2>
        <p className="lp-copy">Aika connects the full journey from understanding what is happening to learning from what happens next.</p>
      </div>
      <div className="lp-cycle">
        {cycle.map((s) => (
          <article key={s.t} className="lp-step">
            <b>{s.t}</b>
            <p>{s.b}</p>
          </article>
        ))}
      </div>
    </div>
    </section>
  </>
);

export default Features;
