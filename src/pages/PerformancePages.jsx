import React, { useMemo, useState } from 'react';
import {
  ACCURACY_SESSIONS,
  BACKTEST_DATA,
  MONTHLY_RETURNS,
  monthlyBalances,
  TRADE_LEDGER,
} from '../data/siteData';
import { NextPageBridge, PageHero } from './PageShared';

export function BacktestingPage() {
  const [modelKey, setModelKey] = useState('XAUUSD');
  const active = BACKTEST_DATA[modelKey];

  const { linePath, areaPath, pts } = useMemo(() => {
    const vals = active.curve;
    const min = Math.min(...vals) * 0.94;
    const max = Math.max(...vals) * 1.03;
    const w = 680;
    const h = 220;
    const padX = 28;
    const padY = 20;
    const coords = vals.map((v, i) => {
      const x = padX + (i / (vals.length - 1)) * (w - padX * 2);
      const y = h - padY - ((v - min) / (max - min)) * (h - padY * 2);
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), v, lbl: active.labels[i] };
    });
    const lp = coords.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const ap = `${lp} L ${coords[coords.length - 1].x} ${h - 12} L ${coords[0].x} ${h - 12} Z`;
    return { linePath: lp, areaPath: ap, pts: coords };
  }, [active]);

  return (
    <div className="page" data-page="backtesting">
      <PageHero
        group="Performance"
        current="Backtesting Results"
        title="How to read"
        accent="a backtest report."
        lede="Explore sample backtest charts and learn what to check in a strategy report. Figures on this page are illustrative and unverified."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-toolbar">
            <div className="sp-tabs" role="tablist" aria-label="Select backtest engine">
              {[
                ['XAUUSD', 'EA 01 · Gold Dragon'],
                ['FX_MAJORS', 'EA 02 · Jade Dragon'],
                ['SHADOW_PROP', 'EA 03 · Shadow Dragon'],
              ].map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={modelKey === k}
                  className={`sp-tab${modelKey === k ? ' on' : ''}`}
                  onClick={() => setModelKey(k)}
                >
                  {label}
                </button>
              ))}
            </div>
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>{active.modeling}</span>
          </div>

          <div className="sp-kpi-strip">
            {active.kpis.map(([k, v], i) => (
              <div key={k} className={`sp-kpi${i === 0 ? ' pos' : ''}`}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>

          <div className="sp-panel tinted">
            <div className="ui-row">
              <div>
                <span className="eyebrow" style={{ color: 'var(--em2)' }}>
                  Compounded growth ($10,000 start · 1.0% risk)
                </span>
                <h3 style={{ marginTop: 4, color: 'var(--fg)' }}>{active.title}</h3>
              </div>
              <b style={{ fontSize: 22, color: 'var(--em2)', fontVariantNumeric: 'tabular-nums' }}>
                ${active.curve[active.curve.length - 1].toLocaleString('en-US')}
              </b>
            </div>

            <div className="sp-chart-box">
              <svg viewBox="0 0 680 236" className="sp-chart-svg" role="img" aria-label={active.title}>
                <defs>
                  <linearGradient id="btFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(70, 207, 142, 0.36)" />
                    <stop offset="100%" stopColor="rgba(70, 207, 142, 0.02)" />
                  </linearGradient>
                </defs>
                {[40, 95, 150, 205].map((y) => (
                  <line
                    key={y}
                    x1="28"
                    y1={y}
                    x2="652"
                    y2={y}
                    stroke="var(--line)"
                    strokeDasharray="4 4"
                  />
                ))}
                <path d={areaPath} fill="url(#btFill)" />
                <path d={linePath} fill="none" stroke="#1f6a47" strokeWidth="3" strokeLinecap="round" />
                {pts.map((pt, idx) => (
                  <g key={pt.lbl}>
                    <circle cx={pt.x} cy={pt.y} r={idx === pts.length - 1 ? 5.5 : 3.2} fill="#ffffff" stroke="#1f6a47" strokeWidth="2" />
                    {idx % 2 === 0 && (
                      <text
                        x={pt.x}
                        y="228"
                        textAnchor="middle"
                        style={{ fill: 'var(--muted)', fontSize: 10 }}
                      >
                        {pt.lbl}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
        <NextPageBridge small="Next in Performance" label="Sample Trading Records" href="#verified-records" />
      </section>
    </div>
  );
}

const percentFormat = new Intl.NumberFormat('en-US', {
  style: 'percent', signDisplay: 'exceptZero', maximumFractionDigits: 2,
});

function compoundedReturn(values) {
  return percentFormat.format(monthlyBalances(values, 1).at(-1) - 1);
}

export function VerifiedRecordsPage() {
  const recorded = MONTHLY_RETURNS.flatMap(row => row.months).filter(value => value !== null).map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="page" data-page="verified-records">
      <PageHero
        group="Performance"
        current="Sample Trading Records"
        title="A monthly"
        accent="performance example."
        lede="This example shows how a monthly performance breakdown can surface both gains and losses. Figures are illustrative and unverified."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-kpi-strip">
            <div className="sp-kpi pos">
              <span>Sample cumulative return</span>
              <b>{compoundedReturn(recorded)}</b>
            </div>
            <div className="sp-kpi">
              <span>Winning Months</span>
              <b>{recorded.filter(value => value > 0).length} / {recorded.length}</b>
            </div>
            <div className="sp-kpi">
              <span>Best Month</span>
              <b>+{Math.max(...recorded)}%</b>
            </div>
            <div className="sp-kpi">
              <span>Worst Month</span>
              <b>{Math.min(...recorded)}%</b>
            </div>
            <div className="sp-kpi">
              <span>Losing months</span>
              <b>{recorded.filter(value => value < 0).length}</b>
            </div>
          </div>

          <div className="sp-panel">
            <div className="ui-row" style={{ marginBottom: 16 }}>
              <div>
                <h3>Monthly net performance heatmap</h3>
                <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 4 }}>
                  Balanced risk profile (1.0% per setup · hard daily loss cap at 3.0%).
                </p>
              </div>
              <a href="#trading-history" className="tlink">
                Inspect full trade ledger →
              </a>
            </div>
            <div className="sp-heat-wrap">
              <table className="sp-heat-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    {months.map((m) => (
                      <th key={m}>{m}</th>
                    ))}
                    <th>YTD</th>
                  </tr>
                </thead>
                <tbody>
                  {MONTHLY_RETURNS.map((row) => (
                    <tr key={row.year}>
                      <td className="sp-heat-yr">{row.year}</td>
                      {row.months.map((val, idx) => {
                        if (!val) {
                          return (
                            <td key={idx} className="sp-heat-empty">
                              —
                            </td>
                          );
                        }
                        const num = parseFloat(val);
                        const cls = num < 0 ? 'sp-heat-neg' : num >= 5.5 ? 'sp-heat-strong' : 'sp-heat-pos';
                        return (
                          <td key={idx} className={cls}>
                            {val}%
                          </td>
                        );
                      })}
                      <td className="sp-heat-ytd">{compoundedReturn(row.months)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <NextPageBridge small="Next in Performance" label="Accuracy & Win Rate" href="#accuracy" />
      </section>
    </div>
  );
}

export function AccuracyPage() {
  const [winRate, setWinRate] = useState(58);
  const [rr, setRr] = useState(2.1);
  const expectancy = ((winRate / 100) * rr - (1 - winRate / 100)).toFixed(2);

  return (
    <div className="page" data-page="accuracy">
      <PageHero
        group="Performance"
        current="Accuracy & Win Rate"
        title="Win rate meets"
        accent="the size of each loss."
        lede="Use this illustrative dataset to compare session win rates and reward-to-risk ratios. Published live performance is pending verification."
      />

      <section className="sp-sec">
        <div className="wrap sp-grid-2" style={{ alignItems: 'start' }}>
          <div className="sp-panel">
            <span className="chip">
              <i />
              Session edge breakdown
            </span>
            <h3 style={{ marginTop: 14, marginBottom: 16 }}>Accuracy by market session</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {ACCURACY_SESSIONS.map((s) => (
                <div key={s.session}>
                  <div className="ui-row">
                    <strong style={{ fontSize: 14.5 }}>{s.session}</strong>
                    <span style={{ fontWeight: 700, color: 'var(--em2)' }}>{s.winRate}</span>
                  </div>
                  <div className="sp-bar-track">
                    <div className="sp-bar-fill" style={{ width: `${s.fillPct}%` }} />
                  </div>
                  <div className="ui-row" style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                    <span>Avg Reward: {s.avgRR}</span>
                    <span>{s.setups}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sp-panel tinted">
            <span className="eyebrow" style={{ color: 'var(--em2)' }}>
              Expectancy simulator
            </span>
            <h3 style={{ marginTop: 6, color: 'var(--fg)' }}>Test Win Rate vs. Risk:Reward</h3>
            <p style={{ marginTop: 6, fontSize: 14 }}>
              Slide below to see expected return per 1R risked across 100 disciplined trades.
            </p>
            <div className="field" style={{ marginTop: 18 }}>
              <label style={{ color: 'var(--muted)' }}>
                Win Rate <output style={{ color: 'var(--em2)' }}>{winRate}%</output>
              </label>
              <input
                type="range"
                min="35"
                max="80"
                step="1"
                value={winRate}
                style={{ '--p': `${((winRate - 35) / 45) * 100}%` }}
                onChange={(e) => setWinRate(Number(e.target.value))}
              />
            </div>
            <div className="field" style={{ marginTop: 14 }}>
              <label style={{ color: 'var(--muted)' }}>
                Reward to Risk (R:R) <output style={{ color: 'var(--em2)' }}>1 : {rr}</output>
              </label>
              <input
                type="range"
                min="1"
                max="3.5"
                step="0.1"
                value={rr}
                style={{ '--p': `${((rr - 1) / 2.5) * 100}%` }}
                onChange={(e) => setRr(Number(e.target.value))}
              />
            </div>
            <div className="sp-preset-grid" style={{ marginTop: 18 }}>
              <div className="sp-preset-box">
                <span>Expectancy / Trade</span>
                <b style={{ color: 'var(--em2)' }}>{expectancy > 0 ? "+" : ""}{expectancy}R</b>
              </div>
              <div className="sp-preset-box">
                <span>100-Trade Net @ 1%</span>
                <b>+{(Number(expectancy) * 100).toFixed(0)}%</b>
              </div>
              <div className="sp-preset-box">
                <span>Break-Even Win Rate</span>
                <b>{Math.round((1 / (1 + rr)) * 100)}%</b>
              </div>
            </div>
          </div>
        </div>
        <NextPageBridge small="Next in Performance" label="Trading History Ledger" href="#trading-history" />
      </section>
    </div>
  );
}

export function TradingHistoryPage() {
  const [eaFilter, setEaFilter] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TRADE_LEDGER.filter((row) => {
      if (eaFilter !== 'All' && row.ea !== eaFilter) return false;
      if (!q) return true;
      return `${row.id} ${row.ea} ${row.pair} ${row.note}`.toLowerCase().includes(q);
    });
  }, [eaFilter, query]);

  return (
    <div className="page" data-page="trading-history">
      <PageHero
        group="Performance"
        current="Trading History"
        title="Follow each entry"
        accent="through its exit."
        lede="Filter sample trade tickets by advisor, market or exit rule to see how a trade ledger records wins and losses."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-toolbar">
            <div className="sp-tabs" role="group" aria-label="Filter trade history by EA">
              {['All', 'Gold Dragon', 'Jade Dragon', 'Shadow Dragon'].map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`sp-tab${eaFilter === k ? ' on' : ''}`}
                  onClick={() => setEaFilter(k)}
                >
                  {k}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="sp-search"
              placeholder="Search pair, ticket, or note..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search trading history"
            />
          </div>

          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Ticket</th>
                  <th>Timestamp (UTC)</th>
                  <th>Engine</th>
                  <th>Pair</th>
                  <th>Side</th>
                  <th>Lots</th>
                  <th>Entry → Exit</th>
                  <th>Result (R)</th>
                  <th>Net P&amp;L</th>
                  <th>Exit Reason</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => {
                  const isWin = t.net.startsWith('+');
                  return (
                    <tr key={t.id}>
                      <td style={{ fontWeight: 600 }}>{t.id}</td>
                      <td style={{ color: 'var(--muted)' }}>{t.date}</td>
                      <td>{t.ea}</td>
                      <td style={{ fontWeight: 600 }}>{t.pair}</td>
                      <td>
                        <span className={`sp-pill ${t.side === 'BUY' ? 'buy' : 'sell'}`}>{t.side}</span>
                      </td>
                      <td>{t.lots}</td>
                      <td>
                        {t.entry} → {t.exit}
                      </td>
                      <td>{t.rr}</td>
                      <td>
                        <span className={`sp-pill ${isWin ? 'win' : 'loss'}`}>{t.net}</span>
                      </td>
                      <td style={{ color: 'var(--muted)', fontSize: 12.5 }}>{t.note}</td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={10} style={{ textAlign: 'center', padding: 28, color: 'var(--muted)' }}>
                      No matching executions for &ldquo;{query}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <NextPageBridge small="Next category" label="Tools · Risk Management" href="#risk-management" />
      </section>
    </div>
  );
}
