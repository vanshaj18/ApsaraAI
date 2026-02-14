import React from "react";
import { Link } from "react-router-dom";

const SimpleFooter: React.FC = () => {
  return (
    <footer className="relative bg-transparent border-t border-violet-500/20 py-10 mt-20">
      <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-24 bg-violet-500/20 opacity-35 blur-[80px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p className="text-slate-500">© 2026 ApsaraAI Inc. All rights reserved.</p>
        <div className="flex items-center gap-6 text-slate-500">
          <Link to="/privacy-policy" className="hover:text-violet-300 transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="hover:text-violet-300 transition-colors">
            Terms of Service
          </Link>
          <Link to="/contact" className="hover:text-violet-300 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default SimpleFooter;
