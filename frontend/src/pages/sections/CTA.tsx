import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import LiquidMetalButton from "../../components/liquid-metal-button";

interface TrustIndicator {
  icon: string;
  text: string;
}

const CTA: React.FC = () => {
  const navigate = useNavigate();
  const trustIndicators: TrustIndicator[] = [
    { icon: '✓', text: 'No Credit Card Required' },
    { icon: '✓', text: '14-Day Free Trial' },
    { icon: '✓', text: 'Cancel Anytime' }
  ];

  return (
    <motion.section
      className="section-padding bg-transparent border-y border-violet-500/20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container-max">
        <motion.div whileHover={{ scale: 1.01, y: -5 }} className="text-center max-w-4xl mx-auto aksha-glass-dark rounded-2xl px-6 py-12 md:px-10 aksha-will-change">
          <h2 className="text-display heading-display mb-6">
            Ready to Transform Your
            <span className="gradient-text block">Marketing Strategy?</span>
          </h2>
          
          <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            Join thousands of successful businesses using AI-powered marketing to drive growth, 
            increase conversions, and maximize ROI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <LiquidMetalButton label="Start Free Trial" onClick={() => navigate('/get-started')} />
            <LiquidMetalButton label="Schedule Demo" onClick={() => navigate('/get-started')} />
          </div>

          <div>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-400 mb-6">
              {trustIndicators.map((indicator, index) => (
                <div key={index} className="flex items-center">
                  <svg className="w-5 h-5 text-violet-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {indicator.text}
                </div>
              ))}
            </div>
            
            <p className="text-slate-500 text-sm">
              Join 10,000+ teams already growing with ApsaraAI
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CTA;
