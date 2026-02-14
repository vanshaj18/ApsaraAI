import React from "react";
import { motion } from "framer-motion";

interface Feature {
  icon: string;
  title: string;
  description: string;
  colorClass: string;
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: '🤖',
      title: 'AI-Powered Analytics',
      description: 'Advanced machine learning algorithms analyze your data to provide actionable insights and predictions.',
      colorClass: 'bg-violet-500/15 border border-violet-400/30'
    },
    {
      icon: '📊',
      title: 'Real-Time Dashboard',
      description: 'Monitor your campaigns, track performance, and make data-driven decisions with our intuitive dashboard.',
      colorClass: 'bg-emerald-300/15 border border-emerald-200/25'
    },
    {
      icon: '🎯',
      title: 'Smart Targeting',
      description: 'Reach the right audience at the right time with precision targeting powered by AI algorithms.',
      colorClass: 'bg-violet-500/15 border border-violet-400/30'
    },
    {
      icon: '⚡',
      title: 'Automation Tools',
      description: 'Streamline your workflow with intelligent automation that saves time and increases efficiency.',
      colorClass: 'bg-emerald-300/15 border border-emerald-200/25'
    },
    {
      icon: '📱',
      title: 'Multi-Channel',
      description: 'Manage all your marketing channels from one platform - social media, email, ads, and more.',
      colorClass: 'bg-violet-500/15 border border-violet-400/30'
    },
    {
      icon: '🔒',
      title: 'Enterprise Security',
      description: 'Bank-level security ensures your data and campaigns are protected with advanced encryption.',
      colorClass: 'bg-emerald-300/15 border border-emerald-200/25'
    }
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      id="features"
      className="section-padding bg-transparent"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="container-max">
        {/* Section Header */}
        <motion.div variants={item} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-100 mb-4">
            Powerful Features for <span className="gradient-text">Modern Marketing</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-5">
            Everything you need to create, manage, and optimize your marketing campaigns 
            with the power of artificial intelligence.
          </p>
          <div className="agent-status mx-auto w-fit">
            <span className="agent-status-dot"></span>
            AGENT STATUS: ACTIVE
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="aksha-glass-light rounded-2xl p-6 hover:border-orange-500/20 transition-colors aksha-will-change"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${feature.colorClass}`}>
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 max-w-xl mx-auto chart-grid">
          <svg viewBox="0 0 320 90" className="w-full h-24">
            <path className="chart-fill" d="M0 82 L40 70 L80 72 L120 56 L160 46 L200 38 L240 28 L280 20 L320 12 L320 90 L0 90 Z" />
            <path className="chart-line" d="M0 82 L40 70 L80 72 L120 56 L160 46 L200 38 L240 28 L280 20 L320 12" />
          </svg>
        </div>

        {/* Bottom CTA */}
        <motion.div variants={item} className="text-center mt-16">
          <motion.button whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="btn-primary text-lg px-8 py-4 aksha-will-change">
            Explore All Features
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Features;
