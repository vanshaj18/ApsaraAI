import React, { useState } from "react";
import { motion } from "framer-motion";

type Tier = {
  name: string;
  monthlyPrice: number;
  discountedMonthly: number;
  description: string;
  features: string[];
  cta: string;
  highlight: boolean;
  icon: React.ReactNode;
};

const IconBase = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-8 h-8 mb-4">
    {children}
  </svg>
);

const ZapIcon = () => (
  <IconBase>
    <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
  </IconBase>
);

const SparklesIcon = () => (
  <IconBase>
    <path d="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5L12 3z" />
    <path d="M18.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
    <path d="M5.5 14l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" />
  </IconBase>
);

const CrownIcon = () => (
  <IconBase>
    <path d="M3 7l4 4 5-6 5 6 4-4-2 12H5L3 7z" />
  </IconBase>
);

const CheckIcon = ({ highlight }: { highlight: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className={`w-5 h-5 flex-shrink-0 ${highlight ? "text-violet-400" : "text-slate-500"}`}
  >
    <path d="M5 12l4 4L19 6" />
  </svg>
);

const TagIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 text-violet-300">
    <path d="M20 10l-8 8-8-8V4h6l10 10z" />
    <circle cx="7.5" cy="7.5" r="1.2" />
  </svg>
);

const TrendingDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-violet-300 w-4 h-4">
    <path d="M3 7h6v6" />
    <path d="M3 13l7-7 4 4 7-7" />
  </svg>
);

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);
  const DISCOUNT_CODE = "LALIKA50";
  const YEARLY_DISCOUNT_PERCENT = 0.2;

  const tiers: Tier[] = [
    {
      name: "Draftsman",
      monthlyPrice: 0,
      discountedMonthly: 0,
      description: "Perfect for testing the waters and sparking your first chapter.",
      features: ["1,000 AI words/mo", "Standard Edit mode", "Basic Genre templates", "PDF Export only", "Email support"],
      cta: "Start Drafting",
      icon: <ZapIcon />,
      highlight: false,
    },
    {
      name: "Author",
      monthlyPrice: 40,
      discountedMonthly: 35,
      description: "Everything you need to complete a full-length Project.",
      features: ["100,000 AI words/mo", "Full Agent Orchestration", "Native Language Translation", "LaTeX & DOCX Exports", "Priority AI queue"],
      cta: "Get Writing",
      icon: <SparklesIcon />,
      highlight: true,
    },
    {
      name: "Publisher",
      monthlyPrice: 75,
      discountedMonthly: 45,
      description: "For researchers and power users building book empires.",
      features: ["Unlimited AI Generation", "Custom Agent Training", "Advanced LaTeX Styles", "Bulk Project Export", "1-on-1 Publishing Guide"],
      cta: "Go Publishing",
      icon: <CrownIcon />,
      highlight: false,
    },
  ];

  const getYearlyPerMonth = (price: number) => Math.floor(price * (1 - YEARLY_DISCOUNT_PERCENT));
  const getYearlyTotal = (price: number) => getYearlyPerMonth(price) * 12;
  const getSavings = (price: number) => price * 12 - getYearlyTotal(price);

  return (
    <motion.section
      id="pricing"
      className="py-24 bg-transparent"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center gap-2 mb-12 bg-slate-900/70 py-2 rounded-md w-fit mx-auto px-6 border border-violet-500/20 backdrop-blur">
          <TagIcon />
          <span className="text-xs font-bold text-violet-300 uppercase tracking-tight">
            Launch Offer: 50% OFF your first month with code {DISCOUNT_CODE}
          </span>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl heading-serif mb-6 tracking-tight">Invest in Your Story</h2>

          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm font-bold ${!isYearly ? "text-slate-100" : "text-slate-500"}`}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
                className="relative w-14 h-7 bg-slate-800 rounded-full p-1 transition-colors flex items-center"
              aria-label="Toggle yearly pricing"
            >
              <span
                className={`w-5 h-5 bg-slate-100 rounded-full shadow-md transition-transform duration-300 ${
                  isYearly ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-sm font-bold ${isYearly ? "text-slate-100" : "text-slate-500"}`}>Yearly</span>
              <span className="bg-violet-500/15 text-violet-300 border border-violet-500/30 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className={`relative p-7 rounded-lg border transition-colors duration-200 flex flex-col ${
                tier.highlight
                  ? "aksha-glass-dark border-violet-500 min-h-[640px] z-10"
                  : "aksha-glass-dark border-violet-500/20 hover:border-violet-400/40 min-h-[620px]"
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-600 text-slate-100 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider border border-violet-300/40">
                  Best Value
                </div>
              )}

              <div className="mb-8">
                <div className={tier.highlight ? "text-violet-400" : "text-slate-400"}>{tier.icon}</div>
                <h3 className="text-2xl heading-serif text-slate-100">{tier.name}</h3>

                <div className="mt-4 flex flex-col h-20 justify-center transition-all duration-300">
                  {!isYearly && tier.monthlyPrice > 0 ? (
                    <div className="transition-opacity duration-300">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold tracking-tight text-slate-100">${tier.discountedMonthly}</span>
                        <span className="text-slate-500 line-through text-lg font-medium">${tier.monthlyPrice}</span>
                      </div>
                      <p className="text-[10px] font-black text-violet-300 uppercase tracking-tight mt-1">First month only</p>
                    </div>
                  ) : (
                    <div className="transition-opacity duration-300">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold tracking-tight text-slate-100">
                          ${isYearly ? getYearlyPerMonth(tier.monthlyPrice) : tier.monthlyPrice}
                        </span>
                        <span className="text-slate-400 font-medium">/mo</span>
                      </div>
                      {isYearly && tier.monthlyPrice > 0 && (
                        <p className="text-[10px] font-bold text-violet-300 uppercase tracking-tight mt-1">
                          Billed as ${getYearlyTotal(tier.monthlyPrice)} / year
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm text-slate-400 leading-relaxed">{tier.description}</p>
              </div>

              {isYearly && tier.monthlyPrice > 0 && (
                <div className="mb-6 p-3 bg-slate-900/75 rounded-md border border-violet-500/25 flex items-center gap-3">
                  <TrendingDownIcon />
                  <span className="text-xs font-bold text-violet-300 uppercase tracking-tight">
                    Save ${getSavings(tier.monthlyPrice)} yearly
                  </span>
                </div>
              )}

              <ul className="space-y-4 mb-10 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <CheckIcon highlight={tier.highlight} />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className={`w-full py-3 rounded-md font-bold ${tier.highlight ? "btn-primary" : "btn-secondary"} aksha-will-change`}>
                {tier.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Pricing;
