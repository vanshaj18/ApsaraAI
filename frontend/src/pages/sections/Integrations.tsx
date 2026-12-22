import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import BrandLogo from "../../components/BrandLogo";

type Logo = { name: string; domain: string };

type Source = { id: string; icon: string; title: string; sub: string; tags: (string | Logo)[] };

const sources: Source[] = [
  { id: "source-brand", icon: "B", title: "Brand & knowledge", sub: "Approved context and truth", tags: ["Guidelines", "Product docs", "Messaging"] },
  { id: "source-social", icon: "◎", title: "Social & community", sub: "Conversation and sentiment", tags: [{ name: "Instagram", domain: "instagram.com" }, { name: "LinkedIn", domain: "linkedin.com" }, "G2"] },
  { id: "source-content", icon: "✳", title: "Content & web", sub: "Assets and owned channels", tags: [{ name: "Canva", domain: "canva.com" }, { name: "Webflow", domain: "webflow.com" }, "CMS"] },
  { id: "source-ads", icon: "→", title: "Ads & analytics", sub: "Reach through conversion", tags: [{ name: "Google Ads", domain: "ads.google.com" }, { name: "Meta", domain: "meta.com" }, { name: "GA4", domain: "analytics.google.com" }] },
  { id: "source-crm", icon: "◉", title: "Customer & pipeline", sub: "Leads through revenue", tags: [{ name: "HubSpot", domain: "hubspot.com" }, { name: "Salesforce", domain: "salesforce.com" }, { name: "CleverTap", domain: "clevertap.com" }] },
  { id: "source-work", icon: "▤", title: "Work & operations", sub: "People, tasks and plans", tags: [{ name: "Asana", domain: "asana.com" }, { name: "Jira", domain: "jira.com" }, { name: "Sheets", domain: "sheets.google.com" }] },
];

const outcomes = [
  { id: "out-brand", icon: "✓", title: "Consistent brand", sub: "One source of truth across channels" },
  { id: "out-content", icon: "✳", title: "Content at scale", sub: "Generated, adapted and approved" },
  { id: "out-publish", icon: "◷", title: "Coordinated publishing", sub: "One calendar, connected channels" },
  { id: "out-insight", icon: "⌁", title: "Clearer decisions", sub: "Cross-platform, evidence-backed insight" },
  { id: "out-roi", icon: "→", title: "Visible pipeline & ROI", sub: "Campaign activity connected to value" },
];

type Kind = "source" | "outcome";
const edges: { from: string; to: string; kind: Kind }[] = [
  ...sources.map((s) => ({ from: s.id, to: "core", kind: "source" as Kind })),
  ...outcomes.map((o) => ({ from: "core", to: o.id, kind: "outcome" as Kind })),
];

type Pt = { x: number; y: number };
type Side = "left" | "right" | "top" | "bottom";

// Pick the sides that face each other, based on where the two nodes actually sit.
function anchor(el: Element, other: Element, base: DOMRect): Pt {
  const r = el.getBoundingClientRect();
  const o = other.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const ox = o.left + o.width / 2;
  const oy = o.top + o.height / 2;
  const dx = ox - cx;
  const dy = oy - cy;
  let side: Side;
  if (Math.abs(dx) > Math.abs(dy)) side = dx > 0 ? "right" : "left";
  else side = dy > 0 ? "bottom" : "top";
  const x = side === "left" ? r.left : side === "right" ? r.right : cx;
  const y = side === "top" ? r.top : side === "bottom" ? r.bottom : cy;
  return { x: x - base.left, y: y - base.top };
}

function curve(a: Pt, b: Pt): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let c1: Pt;
  let c2: Pt;
  if (Math.abs(dx) >= Math.abs(dy)) {
    const bend = Math.max(28, Math.abs(dx) * 0.42);
    const s = dx >= 0 ? 1 : -1;
    c1 = { x: a.x + bend * s, y: a.y };
    c2 = { x: b.x - bend * s, y: b.y };
  } else {
    const bend = Math.max(24, Math.abs(dy) * 0.42);
    const s = dy >= 0 ? 1 : -1;
    c1 = { x: a.x, y: a.y + bend * s };
    c2 = { x: b.x, y: b.y - bend * s };
  }
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

const Integrations: React.FC = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [running, setRunning] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const draw = useCallback((drawn: boolean) => {
    const grid = gridRef.current;
    const svg = svgRef.current;
    if (!grid || !svg) return;
    const base = grid.getBoundingClientRect();
    if (!base.width || !base.height) return;
    svg.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
    const ns = "http://www.w3.org/2000/svg";
    svg.replaceChildren();
    edges.forEach((edge, i) => {
      const from = grid.querySelector(`[data-node="${edge.from}"]`);
      const to = grid.querySelector(`[data-node="${edge.to}"]`);
      if (!from || !to) return;
      const d = curve(anchor(from, to, base), anchor(to, from, base));
      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      if (edge.kind === "outcome") path.setAttribute("class", "signal");
      const delay = edge.kind === "source" ? 0.15 + i * 0.055 : 0.9 + i * 0.08;
      path.style.animationDelay = `${delay}s`;
      if (drawn) path.classList.add("drawn");
      svg.appendChild(path);

      const dot = document.createElementNS(ns, "circle");
      dot.setAttribute("r", edge.kind === "outcome" ? "2.3" : "2");
      dot.style.animationDuration = `${2.7 + (i % 4) * 0.35}s`;
      dot.style.animationDelay = `${0.4 + (i % 5) * 0.22}s`;
      const motion = document.createElementNS(ns, "animateMotion");
      motion.setAttribute("dur", `${2.7 + (i % 4) * 0.35}s`);
      motion.setAttribute("begin", `${0.4 + (i % 5) * 0.22}s`);
      motion.setAttribute("repeatCount", "indefinite");
      motion.setAttribute("path", d);
      dot.appendChild(motion);
      svg.appendChild(dot);
    });
  }, []);

  // Start the flow the first time the panel scrolls into view.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (reduced || !("IntersectionObserver" in window)) {
      setRunning(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRunning(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(panel);
    return () => io.disconnect();
  }, [reduced]);

  // Redraw whenever the layout changes size: resize, orientation, fonts, agent grid reflow.
  useLayoutEffect(() => {
    draw(running);
    const grid = gridRef.current;
    if (!grid) return;
    let t: number | undefined;
    const schedule = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => draw(running), 60);
    };
    const ro = new ResizeObserver(schedule);
    ro.observe(grid);
    grid.querySelectorAll("[data-node]").forEach((n) => ro.observe(n));
    window.addEventListener("resize", schedule);
    document.fonts?.ready.then(schedule);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", schedule);
      window.clearTimeout(t);
    };
  }, [draw, running]);

  const replay = () => {
    setRunning(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setRunning(true)));
  };

  return (
    <section id="developers" className="lp-band lp-band-white lp-integrations lp-section">
      <div className="lp-shell">
        <div className="lp-head">
          <span className="lp-kicker">Open by foundation. Connected by design.</span>
          <h2 className="lp-h2">Your business ecosystem, working together.</h2>
          <p className="lp-copy">
            Connect the systems your teams already rely on, and extend Aika through MCP, APIs and developer-built integrations.
          </p>
        </div>

        <div className="al-head">
          <div>
            <h3 className="al-title" id="landscape-heading">The Aika agent landscape</h3>
            <p className="al-sub">Sources connect to shared context. Aika turns that context into coordinated work and measurable outcomes.</p>
          </div>
          <div className="al-actions">
            <button type="button" className="al-btn" onClick={replay}>↻ Replay connection flow</button>
            <a href="#how" className="al-btn">How it works →</a>
          </div>
        </div>

        <div ref={panelRef} className={`al-panel${running ? " al-running" : ""}`} aria-labelledby="landscape-heading">
          <div className="al-legend" aria-label="Connection legend">
            <span className="al-legend-item"><i className="al-legend-dot" /> Connected sources</span>
            <span className="al-legend-item"><i className="al-legend-dot agent" /> Work moving forward</span>
            <span className="al-legend-item"><i className="al-legend-dot outcome" /> Outcomes</span>
          </div>

          <div ref={gridRef} className="al-grid">
            <svg ref={svgRef} className="al-lines" aria-hidden="true" />

            <aside className="al-col al-sources" aria-label="Connected sources">
              <div className="al-col-head"><span>01 · Connected sources</span><b>Input</b></div>
              <div className="al-stack">
                {sources.map((s, i) => (
                  <article key={s.id} className="al-source" data-node={s.id} style={{ "--delay": `${0.08 + i * 0.07}s` } as React.CSSProperties}>
                    <div className="al-source-top">
                      <span className="al-icon" aria-hidden="true">{s.icon}</span>
                      <div><h3>{s.title}</h3><p>{s.sub}</p></div>
                    </div>
                    <div className="al-tags">
                      {s.tags.map((t) =>
                        typeof t === "string" ? (
                          <span key={t} className="al-tag">{t}</span>
                        ) : (
                          <span key={t.name} className="al-tag"><BrandLogo name={t.name} domain={t.domain} />{t.name}</span>
                        ),
                      )}
                    </div>
                  </article>
                ))}
              </div>
              <div className="al-access">
                <div className="al-access-top"><strong>External AI access · MCP</strong><span className="al-soon">Coming soon</span></div>
                <p>Use approved Aika knowledge and actions from your preferred AI assistants, with scoped permissions.</p>
              </div>
            </aside>

            <section className="al-col al-core-col" aria-label="Aika shared intelligence">
              <div className="al-core" data-node="core">
                <div className="al-core-top">
                  <div className="al-core-brand">
                    <span className="al-core-mark">A</span>
                    <div><strong>Aika</strong><small>Shared business intelligence</small></div>
                  </div>
                  <span className="al-status"><i /> Human-led · AI-powered</span>
                </div>
                <p className="al-core-copy">One shared context for knowledge, work, customers and outcomes. Every workflow uses the same connected record, evidence and permissions.</p>
                <div className="al-pillars">
                  <div className="al-pillar"><b>Company Brain</b><span>Knowledge, facts, strategy</span></div>
                  <div className="al-pillar"><b>Workspace Brain</b><span>Team context and work</span></div>
                  <div className="al-pillar"><b>Integrity & evidence</b><span>Consistency and provenance</span></div>
                  <div className="al-pillar"><b>Governed actions</b><span>Approvals and audit trail</span></div>
                </div>
              </div>
            </section>

            <aside className="al-col al-outcomes" aria-label="Outcomes">
              <div className="al-col-head"><span>02 · What moves forward</span><b>Outcomes</b></div>
              <div className="al-stack">
                {outcomes.map((o, i) => (
                  <article key={o.id} className="al-outcome" data-node={o.id} style={{ "--delay": `${1.35 + i * 0.08}s` } as React.CSSProperties}>
                    <span className="al-icon" aria-hidden="true">{o.icon}</span>
                    <div><h3>{o.title}</h3><p>{o.sub}</p></div>
                  </article>
                ))}
              </div>
              <div className="al-note"><strong>↺ A learning system</strong><p>Results and decisions feed the next brief, so future work starts with better context.</p></div>
            </aside>
          </div>

          <div className="al-bottom">
            <span><strong>One record</strong> connects brief → work → publishing → performance → pipeline.</span>
            <span>Human approvals · source evidence · execution history</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;
