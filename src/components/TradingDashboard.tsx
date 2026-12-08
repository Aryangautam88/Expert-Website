import React, { useState } from 'react';
import {
  Activity,
  TrendingUp,
  Cpu,
  ShieldCheck,
  BarChart3,
  PieChart,
  Layers,
  Clock,
  Power,
} from 'lucide-react';

const NAV_TABS = [
  'Overview',
  'Performance',
  'Strategies',
  'Backtesting',
  'Analytics',
  'Settings',
] as const;

type NavTab = (typeof NAV_TABS)[number];

const KPIS = [
  { label: 'Account Balance', value: '$148,920.40', sub: '+$4,218.50 today', positive: true },
  { label: 'Total Return', value: '+38.42%', sub: 'YTD Net', positive: true },
  { label: 'Win Rate', value: '68.4%', sub: '878 / 1,284 trades', positive: true },
  { label: 'Total Trades', value: '1,284', sub: 'Avg hold 42m', positive: true },
  { label: 'Profit Factor', value: '2.34', sub: 'Expectancy $32.8', positive: true },
  { label: 'Max Drawdown', value: '-4.18%', sub: 'Risk limit 8.0%', positive: false },
];

const EQUITY_POINTS = [
  100, 104, 103, 108, 112, 110, 116, 121, 119, 125, 130, 128, 134, 139, 143, 148.9,
];

const MONTHLY_PERF = [
  { month: 'Jan', pct: 4.2 },
  { month: 'Feb', pct: 3.1 },
  { month: 'Mar', pct: -1.2 },
  { month: 'Apr', pct: 5.8 },
  { month: 'May', pct: 6.4 },
  { month: 'Jun', pct: 4.9 },
  { month: 'Jul', pct: 7.2 },
  { month: 'Aug', pct: 8.0 },
];

const RECENT_TRADES = [
  {
    pair: 'XAUUSD',
    strategy: 'Momentum Alpha v4.2',
    side: 'BUY',
    entry: '2,731.40',
    exit: '2,742.85',
    profit: '+$1,431.25',
    status: 'OPEN',
  },
  {
    pair: 'NAS100',
    strategy: 'Volatility Breakout',
    side: 'BUY',
    entry: '20,340.00',
    exit: '20,418.50',
    profit: '+$942.00',
    status: 'OPEN',
  },
  {
    pair: 'EURUSD',
    strategy: 'Mean Reversion FX',
    side: 'SELL',
    entry: '1.0868',
    exit: '1.0842',
    profit: '+$520.00',
    status: 'CLOSED',
  },
  {
    pair: 'BTCUSD',
    strategy: 'StatArb Crypto',
    side: 'BUY',
    entry: '93,910.00',
    exit: '94,820.00',
    profit: '+$409.50',
    status: 'CLOSED',
  },
];

export const TradingDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('Overview');
  const [eaRunning, setEaRunning] = useState<boolean>(true);

  const eqWidth = 520;
  const eqHeight = 140;
  const eqMin = 96;
  const eqMax = 154;

  const eqPoints = EQUITY_POINTS.map((v, i) => {
    const x = 10 + (i / (EQUITY_POINTS.length - 1)) * (eqWidth - 20);
    const y = eqHeight - 12 - ((v - eqMin) / (eqMax - eqMin)) * (eqHeight - 24);
    return `${x},${y}`;
  }).join(' ');

  const eqArea = `10,${eqHeight} ${eqPoints} ${eqWidth - 10},${eqHeight}`;

  return (
    <div className="flex h-full w-full flex-col bg-[#0a0f15] text-slate-200 select-none overflow-hidden">
      {/* Top EA Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0d141d] px-3 sm:px-4 py-2">
        <div className="flex items-center gap-3 sm:gap-5">
          {/* EA Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-teal-500/20 border border-teal-400/30 text-teal-400">
              <Activity className="h-3.5 w-3.5" />
            </div>
            <span className="text-xs font-bold tracking-tight text-white">
              Aether<span className="text-teal-400">EA</span>
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* EA Status & Market Telemetry */}
        <div className="flex items-center gap-2 sm:gap-3 text-[11px]">
          <div className="hidden lg:flex items-center gap-2 text-slate-400 border-r border-white/10 pr-3">
            <span>Pair: <strong className="text-white font-mono">XAUUSD</strong></span>
            <span>·</span>
            <span>Strategy: <strong className="text-teal-300">Momentum Alpha v4.2</strong></span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-teal-400" />
              <strong className="text-slate-200">MARKET OPEN</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setEaRunning((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase cursor-pointer transition-colors ${
              eaRunning
                ? 'border-teal-500/40 bg-teal-500/15 text-teal-300'
                : 'border-slate-600/40 bg-slate-800 text-slate-400'
            }`}
          >
            <Power className="h-2.5 w-2.5" />
            {eaRunning ? 'EA Running' : 'EA Paused'}
          </button>
        </div>
      </div>

      {/* Main Dashboard Body */}
      <div className="flex-1 flex flex-col gap-2.5 p-2.5 sm:p-3.5 overflow-y-auto custom-scrollbar min-h-0">
        {/* Performance Overview KPI Grid (6 metrics) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-lg border border-white/10 bg-[#0e151f] px-3 py-2 flex flex-col justify-between"
            >
              <span className="text-[10px] uppercase tracking-wider text-slate-400">
                {kpi.label}
              </span>
              <div
                className={`mt-0.5 font-mono text-sm sm:text-base font-bold ${
                  kpi.positive ? 'text-white' : 'text-amber-400'
                }`}
              >
                {kpi.value}
              </div>
              <span
                className={`text-[10px] font-mono ${
                  kpi.positive ? 'text-teal-400' : 'text-slate-400'
                }`}
              >
                {kpi.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 flex-1 min-h-[175px]">
          {/* Equity Curve */}
          <div className="lg:col-span-6 rounded-lg border border-white/10 bg-[#0e151f] p-3 flex flex-col">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5 text-teal-400" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Equity Curve
                </span>
              </div>
              <span className="font-mono text-[11px] text-teal-400">+38.42% All-Time</span>
            </div>
            <div className="flex-1 rounded bg-[#080c12] border border-white/5 p-1.5 min-h-[120px]">
              <svg
                viewBox={`0 0 ${eqWidth} ${eqHeight}`}
                className="h-full w-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((r) => (
                  <line
                    key={r}
                    x1={0}
                    y1={r * eqHeight}
                    x2={eqWidth}
                    y2={r * eqHeight}
                    stroke="rgba(148,163,184,0.08)"
                    strokeDasharray="4 4"
                  />
                ))}
                <polygon points={eqArea} fill="url(#eqGrad)" />
                <polyline
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="2.2"
                  points={eqPoints}
                />
              </svg>
            </div>
          </div>

          {/* Monthly Performance Bar Chart */}
          <div className="hidden sm:flex lg:col-span-3 rounded-lg border border-white/10 bg-[#0e151f] p-3 flex-col">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-1.5">
                <BarChart3 className="h-3.5 w-3.5 text-teal-400" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Monthly Perf
                </span>
              </div>
              <span className="font-mono text-[10px] text-slate-400">2026</span>
            </div>
            <div className="flex-1 flex items-end justify-between gap-1.5 pt-2 px-1">
              {MONTHLY_PERF.map((m) => {
                const isPos = m.pct >= 0;
                const hPct = Math.max(Math.abs(m.pct) * 9, 14);
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <span className="font-mono text-[9px] text-slate-400">
                      {isPos ? `+${m.pct}` : m.pct}
                    </span>
                    <div
                      className={`w-full rounded-t ${
                        isPos ? 'bg-teal-400/80' : 'bg-rose-400/80'
                      }`}
                      style={{ height: `${hPct}%` }}
                    />
                    <span className="text-[9px] text-slate-500">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Winning vs Losing Donut + Profit Distribution */}
          <div className="hidden lg:flex lg:col-span-3 rounded-lg border border-white/10 bg-[#0e151f] p-3 flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <PieChart className="h-3.5 w-3.5 text-teal-400" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  Win / Loss Ratio
                </span>
              </div>
              <Layers className="h-3.5 w-3.5 text-slate-400" />
            </div>

            <div className="flex items-center gap-3 my-auto py-1">
              {/* SVG Donut Chart */}
              <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0 -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="24"
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="8"
                  strokeOpacity="0.35"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="24"
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="8"
                  strokeDasharray="103 151"
                  strokeLinecap="round"
                />
              </svg>
              <div className="space-y-1 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-teal-400" />
                  <span className="text-slate-300">Wins: <strong className="font-mono text-white">68.4%</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                  <span className="text-slate-300">Loss: <strong className="font-mono text-white">31.6%</strong></span>
                </div>
                <div className="text-[10px] text-slate-400 pt-0.5">
                  Avg RR: <strong className="text-teal-300 font-mono">1 : 2.15</strong>
                </div>
              </div>
            </div>

            {/* Trading Activity Mini Strip */}
            <div className="border-t border-white/5 pt-1.5 flex items-center justify-between text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Cpu className="h-3 w-3 text-teal-400" /> Latency <strong className="font-mono text-slate-200">1.4ms</strong>
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-teal-400" /> Guardrail ON
              </span>
            </div>
          </div>
        </div>

        {/* Bottom: Recent Trade History */}
        <div className="rounded-lg border border-white/10 bg-[#0e151f] p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Recent Trade History & Active Execution
            </span>
            <span className="text-[10px] font-mono text-slate-400">DEMO ACCOUNT · LIVE TELEMETRY</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase tracking-wider text-slate-500">
                  <th className="pb-1 pr-3">Pair</th>
                  <th className="pb-1 pr-3 hidden sm:table-cell">Active Strategy</th>
                  <th className="pb-1 pr-3">Side</th>
                  <th className="pb-1 pr-3">Entry</th>
                  <th className="pb-1 pr-3">Current / Exit</th>
                  <th className="pb-1 pr-3 hidden md:table-cell">Status</th>
                  <th className="pb-1 text-right">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono text-[11px]">
                {RECENT_TRADES.map((t) => (
                  <tr key={t.pair} className="hover:bg-white/[0.02]">
                    <td className="py-1 pr-3 font-sans font-semibold text-white">{t.pair}</td>
                    <td className="py-1 pr-3 font-sans text-slate-300 hidden sm:table-cell">
                      {t.strategy}
                    </td>
                    <td className="py-1 pr-3">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          t.side === 'BUY'
                            ? 'bg-teal-500/15 text-teal-300'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {t.side}
                      </span>
                    </td>
                    <td className="py-1 pr-3 text-slate-300">{t.entry}</td>
                    <td className="py-1 pr-3 text-slate-200">{t.exit}</td>
                    <td className="py-1 pr-3 hidden md:table-cell">
                      <span
                        className={`text-[10px] ${
                          t.status === 'OPEN' ? 'text-teal-400' : 'text-slate-400'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="py-1 text-right font-semibold text-teal-400">{t.profit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
