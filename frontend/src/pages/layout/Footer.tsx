import React from "react";
import { Link } from "react-router-dom";

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775 1.014-.608 1.794-1.57 2.163-2.724-.95.564-2.005.974-3.127 1.195-.897-.959-2.173-1.559-3.59-1.559-2.723 0-4.93 2.205-4.93 4.92 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.736-.666 1.594-.666 2.507 0 1.73.88 3.256 2.22 4.15-.816-.026-1.584-.25-2.254-.623v.062c0 2.417 1.72 4.432 4.004 4.893-.42.115-.864.176-1.32.176-.323 0-.637-.031-.945-.089.637 1.982 2.485 3.424 4.677 3.467-1.71 1.342-3.87 2.143-6.216 2.143-.404 0-.803-.024-1.197-.07 2.214 1.42 4.845 2.248 7.679 2.248 9.216 0 14.244-7.626 14.244-14.244 0-.217-.005-.432-.014-.646.975-.706 1.82-1.59 2.49-2.6z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M4.983 3.5C4.983 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.113 1 2.483 1s2.5 1.12 2.5 2.5zM.5 8h4V24h-4V8zm7 0h3.833v2.2h.055C11.92 9.2 13.6 8 16.2 8 21 8 22 11.1 22 15.1V24h-4v-7.7c0-1.8-.033-4.2-2.567-4.2-2.567 0-2.966 2-2.966 4.067V24h-4V8z" />
  </svg>
);

const Footer: React.FC = () => {

  return (
    <footer id="contact" className="relative bg-transparent pt-24 pb-20 overflow-hidden border-t border-violet-500/20">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-slate-100 font-bold text-lg">
                A
              </div>
              <span className="font-bold text-2xl tracking-tight text-slate-100">ApsaraAI</span>
            </div>

            <p className="text-lg text-slate-400 max-w-sm leading-relaxed">
              Next-gen performance marketing for your company. Automate the chaos.
            </p>

            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 border border-violet-400/35 rounded-lg flex items-center justify-center text-slate-300 hover:border-violet-400 hover:text-violet-300 transition-colors">
                <TwitterIcon />
              </a>
              <a href="#" className="w-10 h-10 border border-violet-400/35 rounded-lg flex items-center justify-center text-slate-300 hover:border-violet-400 hover:text-violet-300 transition-colors">
                <LinkedinIcon />
              </a>
            </div>

            <div className="flex items-center gap-6 mt-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-300/20 rounded-full"></div>
                <span className="text-xs font-semibold text-slate-500 max-w-[80px] leading-tight">GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-300/20 rounded-full"></div>
                <span className="text-xs font-semibold text-slate-500 max-w-[80px] leading-tight">SOC2 Certified</span>
              </div>
              <div className="h-8 w-px bg-slate-700"></div>
              <span className="text-xl italic text-slate-600">ISO</span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-slate-100 mb-6">Product</h4>
              <ul className="space-y-4">
                <li><Link to="/agents" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Market Research</Link></li>
                <li><Link to="/agents" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Ad Creation</Link></li>
                <li><Link to="/agents" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Landing Pages</Link></li>
                <li><Link to="/agents" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Campaign Launch</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-100 mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">About Us</Link></li>
                <li><Link to="/careers" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-100 mb-6">Resources</h4>
              <ul className="space-y-4">
                <li><Link to="/contact" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Help Center</Link></li>
                <li><Link to="/integrations" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">API Docs</Link></li>
                <li><Link to="/developer" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">Developer</Link></li>
                <li><Link to="/changelog" className="text-slate-400 hover:text-violet-300 text-sm transition-colors">System Status</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-violet-500/20 text-sm text-slate-500">
          <p>© 2026 ApsaraAI. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/privacy-policy" className="hover:text-slate-200 transition-colors">Privacy Policy</Link>
            <span className="text-slate-700">|</span>
            <a href="#" className="hover:text-slate-200 transition-colors">Cookie Settings</a>
            <span className="text-slate-700">|</span>
            <Link to="/terms-of-service" className="hover:text-slate-200 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[-14%] left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 mix-blend-overlay">
        <h1 className="text-[15vw] md:text-[22vw] font-bold leading-none tracking-tighter">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-violet-200/20 to-slate-900 drop-shadow-sm uppercase" style={{ WebkitTextStroke: "1px rgba(139,92,246,0.25)" }}>
            AKSHA
          </span>
        </h1>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#04050a] to-transparent z-0"></div>
    </footer>
  );
};

export default Footer;
