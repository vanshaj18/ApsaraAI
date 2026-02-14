import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type ArchitectureStep = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
  details: string[];
};

const IconBase: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
    {children}
  </svg>
);

const DatabaseIcon = () => (
  <IconBase>
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v8c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
  </IconBase>
);

const LayersIcon = () => (
  <IconBase>
    <path d="M12 3l9 5-9 5-9-5 9-5z" />
    <path d="M3 12l9 5 9-5" />
  </IconBase>
);

const BrainIcon = () => (
  <IconBase>
    <path d="M9 4a3 3 0 0 0-3 3v1a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2v1a3 3 0 0 0 3 3h1v-3H9a1 1 0 0 1-1-1v-1a1 1 0 0 0 0-2v-1a1 1 0 0 1 1-1h1V4H9z" />
    <path d="M15 4a3 3 0 0 1 3 3v1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2v1a3 3 0 0 1-3 3h-1v-3h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 0-2v-1a1 1 0 0 0-1-1h-1V4h1z" />
  </IconBase>
);

const ZapIcon = () => (
  <IconBase>
    <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
  </IconBase>
);

const BarChartIcon = () => (
  <IconBase>
    <path d="M4 19h16" />
    <path d="M7 16V9" />
    <path d="M12 16V5" />
    <path d="M17 16v-3" />
  </IconBase>
);

const LockIcon = () => (
  <IconBase>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 1 1 8 0v3" />
  </IconBase>
);

const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#8B5CF6] mt-0.5 shrink-0">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12l2.5 2.5L16 9" />
  </svg>
);

const ARCHITECTURE_STEPS: ArchitectureStep[] = [
  {
    id: "ingestion",
    title: "01. Data Ingestion & Normalization",
    subtitle: "The Raw Intake",
    icon: <DatabaseIcon />,
    description: "We don't just connect. We flatten and normalize chaotic data streams into a unified schema.",
    details: [
      "Real-time Webhooks (Shopify/Meta)",
      "Batch ETL Pipelines (Midnight Sync)",
      "PII Redaction & Encryption",
      "Multi-Currency Normalization",
    ],
  },
  {
    id: "memory",
    title: "02. Vector Context & Memory",
    subtitle: "The Knowledge Graph",
    icon: <LayersIcon />,
    description: "Data is only useful with context. We embed interactions into a semantic vector memory layer.",
    details: [
      "Vector Embeddings (OpenAI/Cohere)",
      "Long-term Customer Memory",
      "Semantic Search Retrieval (RAG)",
      "Cross-Channel Identity Resolution",
    ],
  },
  {
    id: "brain",
    title: "03. The Reasoning Engine",
    subtitle: "The Agent Core",
    icon: <BrainIcon />,
    description: "The brain does not just predict. It plans and reasons through marketing strategy.",
    details: [
      "LLM Orchestration (GPT-4 / Claude 3)",
      "Predictive LTV Models",
      "Sentiment Analysis",
      "A/B Test Simulation",
    ],
  },
  {
    id: "action",
    title: "04. Autonomous Execution",
    subtitle: "The Hands",
    icon: <ZapIcon />,
    description: "Approved strategy is executed instantly via API, without manual handoffs.",
    details: [
      "Bid Management (Meta/Google Ads)",
      "Dynamic Creative Generation",
      "Email Sequence Triggering",
      "Budget Reallocation Rules",
    ],
  },
  {
    id: "analytics",
    title: "05. Feedback Loop & Learning",
    subtitle: "The Eyes",
    icon: <BarChartIcon />,
    description: "The system learns from every spend cycle and improves each next decision.",
    details: [
      "Real-time ROI Dashboards",
      "Attribution Modeling",
      "Anomaly Detection",
      "Automated Monthly Reporting",
    ],
  },
];

const ArchitectureVisual: React.FC<{ activeIndex: number }> = ({ activeIndex }) => {
  const topPct = 80 - activeIndex * 18;

  return (
    <div className="relative w-full h-[500px] bg-slate-900/70 rounded-2xl border border-violet-500/20 overflow-hidden flex flex-col items-center justify-center p-8 architecture-3d-stage">
      <div
        className="absolute inset-0 z-0 opacity-[0.08]"
        style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      ></div>

      <div className="absolute left-1/2 top-10 bottom-10 w-0.5 bg-slate-700 -translate-x-1/2 z-0"></div>

      <div className="absolute left-1/2 top-12 bottom-12 w-px -translate-x-1/2 z-10 pointer-events-none">
        <span className="architecture-flow-dot" style={{ animationDelay: "0s" }}></span>
        <span className="architecture-flow-dot" style={{ animationDelay: "1s" }}></span>
        <span className="architecture-flow-dot" style={{ animationDelay: "2s" }}></span>
      </div>

      <div
        className="absolute left-1/2 w-4 h-4 bg-[#8B5CF6] rounded-full shadow-[0_0_20px_rgba(139,92,246,0.7)] z-10 transition-all duration-500"
        style={{ top: `${topPct}%`, transform: "translateX(-50%)" }}
      />

      <div className="relative z-10 flex flex-col-reverse gap-4 w-full max-w-sm architecture-stack">
        {ARCHITECTURE_STEPS.map((step, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;
          const depth = isActive ? 48 : isPast ? 22 : 0;
          const tilt = isActive ? -1.5 : -0.5;
          return (
            <motion.div
              key={step.id}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className={`relative p-4 rounded-xl transition-all duration-500 flex items-center gap-4 glass-edge-border ${
                isActive ? "shadow-lg shadow-violet-500/20 scale-[1.03] bg-slate-900/85" : "bg-slate-900/60"
              } ${isActive ? "opacity-100" : isPast ? "opacity-60" : "opacity-40"}`}
              style={{
                transform: `translateZ(${depth}px) rotateX(${tilt}deg)`,
              }}
            >
              <div className={`w-3 h-3 rounded-full ${isActive ? "bg-[#8B5CF6] animate-pulse" : isPast ? "bg-slate-400" : "bg-slate-600"}`} />
              <div className={`p-2 rounded-lg ${isActive ? "bg-violet-500/15 text-[#8B5CF6]" : "bg-slate-800 text-slate-400"}`}>{step.icon}</div>
              <div className="flex-1">
                <div className={`text-xs font-mono uppercase tracking-wider ${isActive ? "text-[#8B5CF6]" : "text-slate-500"}`}>
                  Layer 0{index + 1}
                </div>
                <div className={`${isActive ? "text-slate-100" : "text-slate-400"} font-semibold`}>{step.subtitle}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const Architecture: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      const centerY = window.innerHeight * 0.45;
      let closestIndex = 0;
      let closestDistance = Number.MAX_SAFE_INTEGER;

      cardRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const distance = Math.abs(elCenter - centerY);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
      setScrolled(window.scrollY > 120);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <motion.section
      id="architecture"
      className="bg-transparent py-24 relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <span className="text-[#8B5CF6] font-mono text-sm uppercase tracking-wider">// System Architecture</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mt-4">Under the Hood.</h2>
          <p className="text-lg text-slate-400 mt-6 leading-relaxed">
            A full transparency look at how we transform raw signals into profitable actions. No black boxes. Just engineered intelligence.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-2 gap-16 items-start">
          <div className="hidden lg:block sticky top-32 h-fit">
            <div className={`transition-transform duration-500 ${scrolled ? "scale-[1.01]" : "scale-100"}`}>
              <ArchitectureVisual activeIndex={activeIndex} />
            </div>
            <div className="mt-6 p-4 aksha-glass-dark rounded-lg flex items-start gap-3">
              <div className="text-slate-400 mt-0.5">
                <LockIcon />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-100">Enterprise Grade Security:</span> All data in transit is encrypted via TLS 1.3. Data at rest is AES-256 encrypted. We are SOC2 Type II compliant.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-32 pb-32">
            {ARCHITECTURE_STEPS.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`min-h-[50vh] flex flex-col justify-center transition-all duration-500 ${
                  activeIndex === index ? "scale-100 opacity-100" : "scale-[0.95] opacity-60"
                }`}
              >
                <div className="lg:hidden mb-6 p-4 bg-slate-900/70 rounded-xl border border-violet-500/20">
                  <div className="flex items-center gap-3 text-[#8B5CF6]">
                    {step.icon} <span className="font-bold">{step.subtitle}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono text-[#8B5CF6] text-sm bg-violet-500/10 px-2 py-1 rounded border border-violet-500/20">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-100">{step.title}</h3>
                </div>

                <p className="text-lg text-slate-300 leading-relaxed mb-8">{step.description}</p>

                <motion.div whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="aksha-glass-dark rounded-xl p-6 shadow-sm aksha-will-change">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 border-b border-violet-500/20 pb-2">
                    Technical Specifications
                  </h4>
                  <ul className="space-y-3">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <CheckCircleIcon />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Architecture;
