import React, { useEffect, useRef, useState } from "react";

const ArrowDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-slate-300">
    <path d="M12 5v14" />
    <path d="M7 14l5 5 5-5" />
  </svg>
);

const LiftCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border border-violet-500/20 bg-slate-900/70 shadow-[0_12px_36px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:-translate-y-1 ${className}`}
  >
    {children}
  </div>
);

const FadeInSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
    >
      {children}
    </div>
  );
};

type LayerItem = {
  title: string;
  body: string;
};

const LAYERS: LayerItem[] = [
  { title: "Data Sources", body: "Connected inputs from CRM, ad platforms, analytics, and commerce tools." },
  { title: "Data Foundation", body: "ETL pipelines, warehousing, and governance with stable schema controls." },
  { title: "Personalization Engine", body: "Adaptive modeling for audience, timing, and message relevance." },
  { title: "Automation & Orchestration", body: "Execution workflows that coordinate channels, triggers, and budgets." },
  { title: "Business Configuration Layer", body: "Industry-specific policy controls and KPI logic." },
];

type AccordionItem = {
  title: string;
  content: string;
};

const ACCORDION_ITEMS: AccordionItem[] = [
  {
    title: "Security & Governance",
    content: "Enterprise controls include role-based access, audit trails, encryption at rest, and policy enforcement.",
  },
  {
    title: "Deployment Options",
    content: "Deploy in cloud, hybrid, or private environments with modular services and integration-ready interfaces.",
  },
  {
    title: "Data Privacy",
    content: "Data handling follows strict privacy boundaries with tenant-level segmentation and configurable retention.",
  },
  {
    title: "API & Integrations",
    content: "REST and event-based interfaces connect with your stack for ingestion, orchestration, and reporting.",
  },
];

const ArchitecturePage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="bg-[#04050A] text-slate-100 min-h-screen">
      <main className="scroll-smooth">
        <section id="home" className="pt-24 pb-20">
          <FadeInSection className="max-w-3xl mx-auto px-6 text-center">
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-slate-100 mb-6">
              Marketing Infrastructure. Built in Layers.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-10">
              Apsara connects your data, personalizes at scale, and automates execution without disrupting your existing
              stack.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#demo" className="rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] text-white px-6 py-3 font-medium transition-colors">
                Schedule Architecture Demo
              </a>
              <button className="rounded-lg border border-violet-400/30 bg-slate-900/70 px-6 py-3 font-medium text-slate-200 hover:bg-violet-500/10 transition-colors">
                Download Technical Overview
              </button>
            </div>
          </FadeInSection>
        </section>

        <section id="about" className="py-20">
          <FadeInSection className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_260px] gap-10 items-start">
            <div className="relative">
              <div className="max-w-xl mx-auto">
                {LAYERS.map((item, index) => (
                  <div key={item.title} className="flex flex-col items-center">
                    <LiftCard className="w-full border-transparent bg-gradient-to-r from-white via-[#F3F6FF] to-[#EEF2FF] p-[1px]">
                      <div className="rounded-2xl bg-slate-900/80 p-6">
                        <h3 className="font-semibold text-lg text-slate-100 mb-2">{item.title}</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">{item.body}</p>
                      </div>
                    </LiftCard>
                    {index < LAYERS.length - 1 && (
                      <div className="h-10 flex items-center justify-center">
                        <ArrowDownIcon />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <aside className="hidden lg:block sticky top-24">
              <p className="text-sm text-slate-500 uppercase tracking-wider font-medium mb-3">System View</p>
              <p className="text-slate-300 leading-relaxed">Unified system from data to decision.</p>
            </aside>
          </FadeInSection>
        </section>

        <section id="products" className="py-20">
          <FadeInSection className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-[#3B82F6] mb-3">Data Foundation</p>
              <h2 className="text-4xl font-semibold text-slate-100 mb-2">Data Foundation</h2>
              <p className="text-xl text-slate-500 mb-6">Unified. Governed. Reliable.</p>
              <ul className="space-y-3 text-slate-300">
                <li>CRM and ad platform integrations</li>
                <li>ETL normalization</li>
                <li>Metadata governance ready</li>
                <li>Role-based access</li>
              </ul>
            </div>
            <LiftCard className="p-8">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="px-3 py-2 rounded-lg bg-slate-900 border border-violet-500/20">Sources</span>
                <span>→</span>
                <span className="px-3 py-2 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#1E3A8A]">Warehouse</span>
                <span>→</span>
                <span className="px-3 py-2 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700">Governance Layer</span>
              </div>
            </LiftCard>
          </FadeInSection>
        </section>

        <section className="py-20">
          <FadeInSection className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <LiftCard className="p-8">
              <div className="space-y-4 text-sm">
                <div className="rounded-lg border border-violet-500/20 p-3 flex justify-between">
                  <span className="text-slate-600">Behavioral Segments</span>
                  <span className="text-[#3B82F6]">Adaptive</span>
                </div>
                <div className="rounded-lg border border-violet-500/20 p-3 flex justify-between">
                  <span className="text-slate-600">LTV Signals</span>
                  <span className="text-[#3B82F6]">Predictive</span>
                </div>
                <div className="rounded-lg border border-violet-500/20 p-3 flex justify-between">
                  <span className="text-slate-600">Funnel Detection</span>
                  <span className="text-[#3B82F6]">Realtime</span>
                </div>
              </div>
            </LiftCard>
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-[#3B82F6] mb-3">Personalization Engine</p>
              <h2 className="text-4xl font-semibold text-slate-100 mb-2">Personalization Engine</h2>
              <p className="text-xl text-slate-500 mb-6">Predictive. Adaptive. Scalable.</p>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li>Behavioral segmentation</li>
                <li>LTV prediction</li>
                <li>Funnel stage detection</li>
                <li>Channel response modeling</li>
              </ul>
              <div className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] px-5 py-4 text-[#1E3A8A]">
                “Every campaign adapts to the customer, not the other way around.”
              </div>
            </div>
          </FadeInSection>
        </section>

        <section id="pricing" className="py-20">
          <FadeInSection className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-semibold text-slate-100 mb-4">Automation & Orchestration</h2>
            <p className="text-lg text-slate-600 mb-10">From insight to execution without manual overhead.</p>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                "Campaign generation",
                "A/B testing engine",
                "Budget reallocation",
                "Kill/scale automation",
              ].map((item) => (
                <LiftCard key={item} className="p-6">
                  <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] mb-4"></div>
                  <h3 className="font-medium text-slate-100">{item}</h3>
                </LiftCard>
              ))}
            </div>
          </FadeInSection>
        </section>

        <section className="py-20">
          <FadeInSection className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-[#3B82F6] mb-3">Business Configuration Layer</p>
              <h2 className="text-4xl font-semibold text-slate-100 mb-2">Business Configuration Layer</h2>
              <p className="text-xl text-slate-500 mb-6">Adapted to your industry.</p>
              <ul className="space-y-3 text-slate-300 mb-6">
                <li>Compliance rules</li>
                <li>Brand voice logic</li>
                <li>KPI weighting</li>
                <li>Budget constraints</li>
                <li>Offer structures</li>
              </ul>
              <p className="text-sm text-slate-500">
                The core engine remains abstract. Your business logic defines behavior.
              </p>
            </div>
            <LiftCard className="p-6">
              <div className="space-y-4">
                {["Compliance Mode", "Budget Guardrails", "Channel Mix Override"].map((item, idx) => (
                  <div key={item} className="flex items-center justify-between rounded-lg border border-violet-500/20 px-4 py-3">
                    <span className="text-slate-300 text-sm">{item}</span>
                    <button className={`w-10 h-6 rounded-full p-1 ${idx !== 1 ? "bg-[#3B82F6]" : "bg-slate-300"}`}>
                      <span className={`block w-4 h-4 rounded-full bg-slate-100 ${idx !== 1 ? "ml-auto" : ""}`}></span>
                    </button>
                  </div>
                ))}
                <div className="rounded-lg border border-violet-500/20 px-4 py-3">
                  <p className="text-xs text-slate-500 mb-2">KPI Priority</p>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 w-2/3 rounded-full bg-[#3B82F6]"></div>
                  </div>
                </div>
              </div>
            </LiftCard>
          </FadeInSection>
        </section>

        <section className="py-24 bg-[#0F172A] text-white">
          <FadeInSection className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-semibold mb-4">Continuous Optimization</h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-10">
              Marketing performance improves through iteration, not guesswork.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10 text-sm">
              {["Measure", "Learn", "Adapt", "Execute"].map((step, index, arr) => (
                <React.Fragment key={step}>
                  <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/10">{step}</span>
                  {index < arr.length - 1 && <span className="text-slate-500">→</span>}
                </React.Fragment>
              ))}
            </div>
            <a href="#demo" className="inline-flex rounded-lg bg-[#3B82F6] hover:bg-[#2563EB] px-6 py-3 font-medium transition-colors">
              Book a Demo
            </a>
          </FadeInSection>
        </section>

        <section id="blogs" className="py-20">
          <FadeInSection className="max-w-5xl mx-auto px-6">
            <h2 className="text-3xl font-semibold text-slate-100 mb-8 text-center">Enterprise Details</h2>
            <div className="space-y-4">
              {ACCORDION_ITEMS.map((item, index) => (
                <div key={item.title} className="rounded-xl border border-violet-500/20 bg-slate-900/70 overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left"
                  >
                    <span className="font-medium text-slate-100">{item.title}</span>
                    <span className={`text-slate-400 transition-transform ${openIndex === index ? "rotate-45" : ""}`}>+</span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-slate-600 text-sm leading-relaxed">{item.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeInSection>
        </section>
      </main>

      <footer id="demo" className="bg-transparent border-t border-violet-500/20">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-lg">Raycast</h3>
            <p className="text-sm text-slate-500 mt-2">Infrastructure for adaptive marketing systems.</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200 mb-3">Navigation</p>
            <div className="space-y-2 text-sm text-slate-500">
              <a href="#home" className="block hover:text-slate-100">Home</a>
              <a href="#about" className="block hover:text-slate-100">About</a>
              <a href="#products" className="block hover:text-slate-100">Products</a>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200 mb-3">Company</p>
            <div className="space-y-2 text-sm text-slate-500">
              <a href="#blogs" className="block hover:text-slate-100">Blogs</a>
              <a href="#demo" className="block hover:text-slate-100">Contact</a>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200 mb-3">Legal</p>
            <div className="space-y-2 text-sm text-slate-500">
              <a href="#" className="block hover:text-slate-100">Privacy</a>
              <a href="#" className="block hover:text-slate-100">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ArchitecturePage;
