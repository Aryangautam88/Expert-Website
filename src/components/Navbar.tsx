import React, { useEffect, useState } from 'react';
import { Activity, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#090d11]/85 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'border-b border-transparent bg-gradient-to-b from-[#090d11]/60 to-transparent backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-400 group-hover:bg-teal-500/25 transition-colors">
            <Activity className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold tracking-tight text-white">
            Aether<span className="text-teal-400">Quant</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-200/90">
          <a href="#terminal" className="hover:text-white transition-colors">
            Terminal
          </a>
          <a href="#strategies" className="hover:text-white transition-colors">
            Strategies
          </a>
          <a href="#infrastructure" className="hover:text-white transition-colors">
            Infrastructure
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#login"
            className="hidden sm:inline-flex text-sm font-medium text-slate-200 hover:text-white transition-colors px-3 py-1.5"
          >
            Log in
          </a>
          <a
            href="#strategies"
            className="inline-flex items-center gap-1.5 rounded-full bg-teal-400 px-4 py-1.5 text-sm font-semibold text-slate-950 shadow-sm shadow-teal-500/25 hover:bg-teal-300 transition-all"
          >
            Launch Terminal
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
