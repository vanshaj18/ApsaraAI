import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState(false);
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/architecture', label: 'Architecture' },
    { href: '/architecture#products', label: 'Products' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed top-0 z-50 w-full pt-4"
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
    >
      <nav
        className={`mx-auto px-6 border transition-[max-width,background-color,backdrop-filter,border-color,border-radius,box-shadow] duration-700 ease-out ${
          scrolled
            ? "w-[calc(100%-2rem)] max-w-7xl rounded-2xl bg-white/70 border-white/50 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
            : "w-[calc(100%-2rem)] max-w-xl rounded-full bg-white/60 border-white/40 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        }`}
      >
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link
                to="/"
                aria-label="ApsaraAI Home"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400/90 via-rose-400/80 to-violet-500/80 shadow-[0_10px_30px_rgba(0,0,0,0.08)] ring-1 ring-white/60"
              />
            </div>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-7">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-blue-600 hover:bg-white/60 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-violet-400"
              aria-expanded="false"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-white/30">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-600"
                  onClick={() => {
                    setIsMenuOpen(false);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;
