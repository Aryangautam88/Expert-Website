import { Replay, ReturnsCalendar, AccuracyCover, TicketDesk } from './ReportCovers';
import React, { useMemo, useState } from 'react';
import {
  ACCURACY_SESSIONS,
  BACKTEST_DATA,
  REPORT_KEYS,
  MONTHLY_RETURNS,
  monthlyBalances,
  TRADE_LEDGER,
} from '../data/siteData';
import { DataTable } from './PageShared';

function selectedTest() {
  return REPORT_KEYS[window.location.hash.split('/')[1]] ?? 'XAUUSD';
}

export function BacktestingPage() {
  const [modelKey, setModelKey] = useState(selectedTest);
  React.useEffect(() => {
    const sync = () => {
      if (window.location.hash.startsWith('#backtesting')) setModelKey(selectedTest());
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function chooseModel(key) {
    setModelKey(key);
    const id = Object.keys(REPORT_KEYS).find(id => REPORT_KEYS[id] === key);
    window.history.replaceState(window.history.state, '', '#backtesting/' + id);
  }

  const active = BACKTEST_DATA[modelKey];

  return (
    <div className="page" data-page="backtesting">
      <Replay report={active} model={modelKey} onModel={chooseModel}/>
      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-toolbar">
            <div>
              <span className="eyebrow">{active.modeling} · 1% example risk</span>
              <h2 style={{fontSize:'clamp(24px,2.6vw,38px)', marginTop:10}}>{active.title}</h2>
            </div>
            <span>Final simulated balance <b>${active.curve.at(-1).toLocaleString('en-US')}</b></span>
          </div>
          <div className="sp-kpi-strip">
            {active.kpis.map(([k, v], i) => (
              <div key={k} className={`sp-kpi${i === 0 ? ' pos' : ''}`}>
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>

        </div>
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
      <ReturnsCalendar records={MONTHLY_RETURNS} months={months}/>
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
      <AccuracyCover wins={winRate} setWins={setWinRate} rr={rr} expectancy={expectancy}/>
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
              Slide below to see expected return per 1R risked across 100 example trades.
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
      <TicketDesk trades={TRADE_LEDGER}/>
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

          <DataTable
            headings={['Ticket', 'Timestamp (UTC)', 'Engine', 'Pair', 'Side', 'Lots', 'Entry → Exit', 'Result (R)', 'Net P&L', 'Exit Reason']}
            rows={filtered.map(t => ({
              id: t.id,
              cells: [
                t.id, t.date, t.ea, t.pair,
                <span key="side" className={'sp-pill ' + t.side.toLowerCase()}>{t.side}</span>,
                t.lots, t.entry + ' → ' + t.exit, t.rr,
                <span key="net" className={'sp-pill ' + (t.net.startsWith('+') ? 'win' : 'loss')}>{t.net}</span>,
                t.note,
              ],
            }))}
            emptyMessage={'No matching executions for “' + query + '”.'}
          />
        </div>
      </section>
    </div>
  );
}
