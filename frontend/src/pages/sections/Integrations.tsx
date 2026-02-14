import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type LogoItem = {
  name: string;
  color: string;
  path: string;
};

const LOGOS: LogoItem[] = [
  { name: "Shopify", color: "#16A34A", path: "M7 6h10l-1 12H8L7 6zm3 3h4v2h-4z" },
  { name: "Meta", color: "#2563EB", path: "M5 13c1.2-3.2 2.5-5 4-5 1.4 0 2.2 1.2 3 2.8.8-1.6 1.6-2.8 3-2.8 1.5 0 2.8 1.8 4 5h-2c-.8-2-1.6-3-2.2-3-.8 0-1.3 1.2-2.1 3h-1.4c-.8-1.8-1.3-3-2.1-3-.6 0-1.4 1-2.2 3H5z" },
  { name: "Google", color: "#EA4335", path: "M12 5a7 7 0 1 0 0 14c3.3 0 6.2-2.2 6.8-5.3H12v-2.6h9.5A9.5 9.5 0 1 1 12 2.5c2.6 0 4.8 1 6.5 2.6l-1.9 1.9A6.6 6.6 0 0 0 12 5z" },
  { name: "TikTok", color: "#111827", path: "M13 4h2c.2 1.1.9 2.1 2 2.6V9c-1.3 0-2.5-.4-3.5-1.2V14a4.5 4.5 0 1 1-4.5-4.5V12a2.5 2.5 0 1 0 2.5 2.5V4z" },
  { name: "Slack", color: "#7C3AED", path: "M9 4a2 2 0 1 0 0 4h2V6a2 2 0 1 0-2-2zm6 5a2 2 0 1 0-4 0v2h2a2 2 0 1 0 2-2zM9 13a2 2 0 1 0 0 4h2v-2a2 2 0 1 0-2-2zm6 0a2 2 0 1 0-4 0v2h2a2 2 0 1 0 2-2z" },
  { name: "HubSpot", color: "#F97316", path: "M12 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm0 6.5a4 4 0 0 0-3.7 2.4L5 13l-1 1.7 3.4 1.9A4 4 0 0 0 12 20a4 4 0 0 0 4-4v-1.2l3.2-1.8-1-1.7-3.1 1.7A4 4 0 0 0 12 12.5z" },
  { name: "Salesforce", color: "#0EA5E9", path: "M8 16h8a3 3 0 0 0 .2-6A3.7 3.7 0 0 0 9 8.8 2.7 2.7 0 0 0 8 14H7.8a2 2 0 1 0 .2 2z" },
  { name: "Zoho", color: "#EF4444", path: "M4 6h4v4H4zM10 6h4v4h-4zM16 6h4v4h-4zM4 12h4v4H4zM10 12h4v4h-4zM16 12h4v4h-4z" },
  { name: "Canva", color: "#06B6D4", path: "M12 4c4.4 0 8 3.6 8 8h-2.6A5.4 5.4 0 1 0 12 17.4V20a8 8 0 1 1 0-16z" },
  { name: "Google Sheets", color: "#22C55E", path: "M7 4h8l3 3v13H7V4zm8 1.8V8h2.2L15 5.8zM9 10h6v1.8H9V10zm0 3h6v1.8H9V13z" },
  { name: "Calendar", color: "#3B82F6", path: "M7 4v2M17 4v2M5 8h14M6 6h12a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1z" },
  { name: "Social", color: "#A855F7", path: "M7 12a2 2 0 1 0 0 .1zm10-5a2 2 0 1 0 0 .1zm0 10a2 2 0 1 0 0 .1zM9 12l6-4M9 12l6 4" },
  { name: "Facebook", color: "#1D4ED8", path: "M13.4 20v-7h2.4l.4-2.8h-2.8V8.5c0-.8.2-1.4 1.4-1.4h1.5V4.6c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.7v2H8.3V13h2.4v7h2.7z" },
  { name: "Instagram", color: "#EC4899", path: "M12 6.5A5.5 5.5 0 1 0 12 17.5 5.5 5.5 0 0 0 12 6.5zm0 9A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7zM17.5 6.2a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0zM12 3.8c2.6 0 2.9 0 3.9.1 1 .1 1.6.2 2 .4.5.2.9.4 1.3.8.4.4.6.8.8 1.3.2.4.3 1 .4 2 .1 1 .1 1.3.1 3.9s0 2.9-.1 3.9c-.1 1-.2 1.6-.4 2a3.7 3.7 0 0 1-.8 1.3c-.4.4-.8.6-1.3.8-.4.2-1 .3-2 .4-1 .1-1.3.1-3.9.1s-2.9 0-3.9-.1c-1-.1-1.6-.2-2-.4a3.7 3.7 0 0 1-1.3-.8 3.7 3.7 0 0 1-.8-1.3c-.2-.4-.3-1-.4-2-.1-1-.1-1.3-.1-3.9s0-2.9.1-3.9c.1-1 .2-1.6.4-2 .2-.5.4-.9.8-1.3.4-.4.8-.6 1.3-.8.4-.2 1-.3 2-.4 1-.1 1.3-.1 3.9-.1z" },
  { name: "WhatsApp", color: "#16A34A", path: "M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm4.8 12.8c-.2.5-1.1.9-1.5.9-.4 0-.8.1-2.7-.7-2.3-1-3.8-3.3-3.9-3.5-.1-.2-.9-1.1-.9-2.1s.5-1.5.7-1.7c.2-.2.4-.2.5-.2h.4c.2 0 .4 0 .6.5.2.5.7 1.7.8 1.8.1.1.1.3 0 .4-.1.2-.2.3-.3.4-.2.2-.3.4-.4.5-.1.1-.2.3 0 .6.2.3 1 1.6 2.2 2.5 1.5 1.2 2.7 1.5 3 1.7.2.1.4.1.5-.1.2-.2.7-.8.9-1.1.2-.3.3-.2.6-.1.3.1 1.8.8 2.1.9.3.2.5.2.6.3.1.2.1 1-.2 1.4z" },
];

const LogoSvg: React.FC<{ logo: LogoItem }> = ({ logo }) => (
  <svg viewBox="0 0 24 24" className="w-9 h-9 transition-all duration-500 opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0" fill={logo.color}>
    <path d={logo.path} />
  </svg>
);

const Integrations: React.FC = () => {
  const featurePoints = ["One-click OAuth", "Real-time Sync", "Read/Write Access"];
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
      id="integrations"
      className="w-full py-24 bg-white"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div variants={item} className="relative h-[420px] sm:h-[500px] flex items-center justify-center order-2 lg:order-1">
          <div className="perspective-1000 w-full flex items-center justify-center">
            <div className="group [transform-style:preserve-3d] transition-all duration-700 ease-out [transform:rotateY(12deg)_rotateX(6deg)_scale(.9)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1)]">
              <div className="grid grid-cols-4 gap-4 md:gap-5">
                {LOGOS.slice(0, 16).map((logo) => (
                  <motion.div
                    key={logo.name}
                    title={logo.name}
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-20 h-20 md:w-24 md:h-24 bg-white/40 backdrop-blur-md border border-white/60 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:bg-white/90 hover:shadow-[0_0_24px_rgba(255,79,0,0.2)] transition-all duration-500 flex items-center justify-center aksha-will-change"
                  >
                    <LogoSvg logo={logo} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(circle,rgba(255,255,255,0)_20%,rgba(255,255,255,0.88)_100%)]" />
        </motion.div>

        <motion.div variants={item} className="order-1 lg:order-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 text-[#FF4F00] text-xs font-mono uppercase tracking-wider mb-6">
            // Integrations
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-6">
            Connect Agents with
            <br />
            the tools you use.
          </h2>

          <p className="text-lg text-gray-500 leading-relaxed max-w-xl mb-8">
            Stop switching tabs. Our Agents connect directly to your ad accounts, analytics, and creative tools in one click.
          </p>

          <ul className="space-y-3 mb-10">
            {featurePoints.map((point) => (
              <motion.li key={point} variants={item} className="flex items-center gap-3 text-gray-700">
                <CheckCircle2 size={18} className="text-[#FF4F00]" />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-4">
            <motion.button whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="bg-[#FF4F00] hover:bg-[#E84A00] text-white px-8 py-3.5 rounded-lg font-medium transition-colors aksha-will-change">
              Explore Solution
            </motion.button>
            <motion.button whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} className="bg-white/70 border border-white/70 backdrop-blur-md text-gray-700 hover:border-gray-300 px-8 py-3.5 rounded-lg font-medium transition-all inline-flex items-center gap-2 aksha-will-change">
              View All Integrations <ArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Integrations;
