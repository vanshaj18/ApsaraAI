import React from "react";
import { motion } from "framer-motion";
import SimpleFooter from "./layout/SimpleFooter";

const GetStartedPage: React.FC = () => {
  return (
    <>
      <main className="pt-28 px-6">
        <motion.section
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <motion.div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 text-violet-300 text-xs font-mono uppercase tracking-wider mb-6" whileHover={{ scale: 1.02, y: -2 }}>
            <span className="w-2 h-2 rounded-full bg-violet-500"></span>
            Get Started
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-100 tracking-tight mb-4">Tell us about your goals.</h1>
          <p className="text-lg text-slate-400 mb-8">
            Fill out the form and our team will help you launch the right agent workflow.
          </p>

          <form className="aksha-glass-dark rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-slate-300 mb-2">Full Name</label>
              <input className="w-full px-4 py-3 bg-slate-950/60 border border-violet-400/25 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/35" placeholder="Jane Doe" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Work Email</label>
              <input type="email" className="w-full px-4 py-3 bg-slate-950/60 border border-violet-400/25 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/35" placeholder="jane@company.com" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Company</label>
              <input className="w-full px-4 py-3 bg-slate-950/60 border border-violet-400/25 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/35" placeholder="Acme Inc." />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Team Size</label>
              <select className="w-full px-4 py-3 bg-slate-950/60 border border-violet-400/25 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/35">
                <option>1-10</option>
                <option>11-50</option>
                <option>51-200</option>
                <option>200+</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-slate-300 mb-2">What do you want to automate?</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 bg-slate-950/60 border border-violet-400/25 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500/35"
                placeholder="Campaign creation, integrations, analytics, and publishing..."
              ></textarea>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <motion.button whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }} type="submit" className="bg-violet-600 hover:bg-violet-700 text-slate-100 px-8 py-3 rounded-lg font-semibold transition-colors aksha-will-change">
                Submit
              </motion.button>
            </div>
          </form>
        </motion.section>
      </main>
      <SimpleFooter />
    </>
  );
};

export default GetStartedPage;
