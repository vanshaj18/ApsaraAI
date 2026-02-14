import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BookOpen, Check, Copy, Terminal } from "lucide-react";

const DeveloperPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState("");
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const typeLine = "const insights = await client.analytics.get({ campaignId: campaign.id, window: '7d' })";
  const codeSnippet = `import { AkshaClient } from "aksha-ai-sdk"

const client = new AkshaClient({
  apiKey: process.env.AKSHA_API_KEY
})

const campaign = await client.campaigns.create({
  channel: "meta_ads",
  budget: 1200,
  objective: "leads"
})

const analytics = await client.analytics.get({
  campaignId: campaign.id,
  window: "7d"
})`;

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    if (!isInView) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTyped(typeLine.slice(0, idx));
      if (idx >= typeLine.length) window.clearInterval(timer);
    }, 24);
    return () => window.clearInterval(timer);
  }, [isInView]);

  return (
    <div className="bg-white min-h-screen pt-20">
      <motion.section
        ref={sectionRef}
        className="relative overflow-hidden bg-[#0B0F19]"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="pointer-events-none absolute -top-24 -right-20 w-[520px] h-[520px] bg-gradient-to-br from-[#FF4F00]/10 to-purple-500/10 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-500 px-3 py-1 text-xs uppercase tracking-wider font-mono mb-6">
              // For Developers
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              The Marketing OS is now{" "}
              <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">programmable.</span>
            </h1>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
              Stop building custom ETL pipelines. Use our unified API to manage campaigns and retrieve normalized analytics.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button className="inline-flex items-center gap-2 bg-[#FF4F00] hover:bg-[#E64900] text-white px-6 py-3 rounded-lg shadow-[0_10px_30px_rgba(255,79,0,0.3)] transition-colors">
                <Terminal size={18} />
                View API Reference
              </button>
              <button className="inline-flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-slate-100 px-6 py-3 rounded-lg transition-colors">
                <BookOpen size={18} />
                Read Docs
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="flex items-center text-sm text-slate-500">
              <span>Python SDK</span>
              <span className="mx-3 w-1 h-1 rounded-full bg-slate-600" />
              <span>Node.js SDK</span>
              <span className="mx-3 w-1 h-1 rounded-full bg-slate-600" />
              <span>Go SDK</span>
            </div>
          </div>

          <div className="relative">
            <div className="perspective-1000">
              <div className="group rounded-xl border border-white/10 bg-[#1E1E1E] overflow-hidden shadow-2xl transition-all duration-700 [transform:rotateY(-10deg)_rotateX(5deg)] md:hover:[transform:rotateY(0deg)_rotateX(0deg)] [transform-style:preserve-3d] md:[transform:rotateY(-10deg)_rotateX(5deg)] [transform:rotateY(0deg)_rotateX(0deg)]">
                <div className="h-11 border-b border-white/10 px-4 flex items-center justify-between bg-black/25">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="ml-3 text-xs text-slate-400 font-mono">main.py</span>
                  </div>
                  <button
                    onClick={onCopy}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="relative p-5 md:p-6 font-mono text-sm leading-7 bg-[#111827] overflow-hidden">
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent mix-blend-screen opacity-50" />
                  <p><span className="text-purple-400">import</span> <span className="text-slate-200">{`{ AkshaClient }`}</span> <span className="text-purple-400">from</span> <span className="text-green-400">"aksha-ai-sdk"</span></p>
                  <p className="mt-4"><span className="text-purple-400">const</span> <span className="text-slate-200">client</span> <span className="text-slate-500">=</span> <span className="text-purple-400">new</span> <span className="text-yellow-400">AkshaClient</span><span className="text-slate-300">({`{`}</span></p>
                  <p className="pl-4 text-slate-200">apiKey: process.env.AKSHA_API_KEY</p>
                  <p><span className="text-slate-300">{`}`}</span>)</p>
                  <p className="mt-4"><span className="text-purple-400">const</span> <span className="text-slate-200">campaign</span> <span className="text-slate-500">=</span> <span className="text-purple-400">await</span> client.campaigns.<span className="text-yellow-400">create</span><span className="text-slate-300">({`{`}</span></p>
                  <p className="pl-4">channel: <span className="text-green-400">"meta_ads"</span>,</p>
                  <p className="pl-4">budget: <span className="text-orange-400">1200</span>,</p>
                  <p className="pl-4">objective: <span className="text-green-400">"leads"</span></p>
                  <p><span className="text-slate-300">{`}`}</span>)</p>
                  <p className="mt-4 text-slate-200">
                    {typed}
                    <motion.span className="text-orange-400 inline-block ml-1" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>|</motion.span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full leading-none">
          <svg viewBox="0 0 1440 120" className="w-full h-16 md:h-24" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#FFFFFF"
              d="M0,64L48,64C96,64,192,64,288,69.3C384,75,480,85,576,90.7C672,96,768,96,864,85.3C960,75,1056,53,1152,53.3C1248,53,1344,75,1392,85.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </motion.section>
    </div>
  );
};

export default DeveloperPage;
