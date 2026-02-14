import React from "react";
import { motion } from "framer-motion";
import SimpleFooter from "./layout/SimpleFooter";

type ContentPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

const ContentPage: React.FC<ContentPageProps> = ({ eyebrow, title, description }) => {
  return (
    <>
      <main className="pt-28 px-6">
        <motion.section
          className="max-w-4xl mx-auto aksha-glass-dark rounded-2xl p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 text-violet-300 text-xs font-mono uppercase tracking-wider mb-6">
            {eyebrow}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight mb-5">{title}</h1>
          <p className="text-lg text-slate-400 leading-relaxed">{description}</p>
        </motion.section>
      </main>
      <SimpleFooter />
    </>
  );
};

export default ContentPage;
