import React from 'react';
import { Cpu, ShieldCheck, BarChart3, Zap, Globe, Lock, ArrowRight } from 'lucide-react';

const FEATURES = [
  {
    icon: Cpu,
    title: 'Sub-Millisecond Execution',
    description:
      'Co-located execution engines in NY4, LD4, and TY3 ensure your algorithmic orders hit the book with minimal slippage.',
  },
  {
    icon: ShieldCheck,
    title: 'Automated Risk Guardrails',
    description:
      'Built-in drawdown circuit breakers, dynamic position sizing, and real-time margin monitoring protect capital 24/7.',
  },
  {
    icon: BarChart3,
    title: 'Walk-Forward Backtesting',
    description:
      'Validate strategies against tick-level historical data with realistic spread, commission, and latency modeling.',
  },
  {
    icon: Zap,
    title: 'Multi-Asset Routing',
    description:
      'Trade XAUUSD, major FX pairs, equity indices, and digital assets simultaneously from one unified API and terminal.',
  },
  {
    icon: Globe,
    title: 'Cloud & Local Hybrid',
    description:
      'Run strategies on our redundant cloud clusters or connect your own Python/C++ models via WebSocket and FIX.',
  },
  {
    icon: Lock,
    title: 'Institutional Custody',
    description:
      'Your capital remains in segregated tier-1 prime brokerage accounts with encrypted API key permissions.',
  },
];

export const PlatformSections: React.FC = () => {
  return (
    <div className="relative z-10 bg-[#090d11] border-t border-white/10">
      {/* Architecture & Strategies Section */}
      <section id="strategies" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-400">
            Execution Architecture
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Built for systematic traders who demand zero compromise.
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Every component of AetherQuant is engineered for deterministic performance,
            transparent telemetry, and continuous uptime.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="group rounded-2xl border border-white/10 bg-[#0e141c] p-6 hover:border-teal-500/30 transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 group-hover:bg-teal-500/20 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{feat.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Infrastructure Metrics Strip */}
      <section id="infrastructure" className="border-y border-white/10 bg-[#0c1118]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <div className="font-mono text-3xl font-bold text-white">1.4ms</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                Median Order Latency
              </div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-teal-400">99.99%</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                Engine Uptime SLA
              </div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-white">$4.2B+</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                Monthly Volume Routed
              </div>
            </div>
            <div>
              <div className="font-mono text-3xl font-bold text-white">24/7</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate-400">
                Automated Risk Monitoring
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-teal-500/20 bg-gradient-to-br from-[#0f1722] via-[#0b1016] to-[#0a191a] p-8 sm:p-14 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to automate your edge?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Start with a paper-trading sandbox or connect your live brokerage account in
            under five minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#terminal"
              className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-400 transition-colors"
            >
              Launch Live Terminal
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#strategies"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Explore Documentation
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 AetherQuant Technologies Inc. All rights reserved.</span>
          <span>Algorithmic trading involves substantial risk of loss.</span>
        </div>
      </footer>
    </div>
  );
};
