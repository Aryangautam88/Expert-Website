import { Milestones } from './Forecast';
import React, { useEffect, useState } from 'react';
import {
  TIMEFRAME_GUIDE,
  TRADING_SESSIONS,
  VPS_NODES,
  VPS_PLANS,
} from '../data/siteData';
import { NextPageBridge, PageHero } from './PageShared';

export function RiskManagementPage({ switches, onToggleSwitch }) {
  const activeCount = switches.filter((s) => s.on).length;
  const pillars = [
    ['01 · Hard Stop Loss', 'Every market or pending order transmits with a broker-side Stop Loss. No naked exposure.'],
    ['02 · Equity Floor Protection', 'Monitors live floating P&L tick-by-tick; closes exposure automatically at your equity guardrail.'],
    ['03 · Spread & Rollover Gate', 'Blocks fills during illiquid market opens or abnormally wide broker spreads (> 2.5 pips).'],
    ['04 · High-Impact News Freeze', 'Halts new order triggers ahead of FOMC, NFP, and CPI releases to prevent gap slippage.'],
  ];

  return (
    <div className="page" data-page="risk-management">
      <PageHero
        group="Tools"
        current="Risk Management"
        title="Protection,"
        accent="coded into every tick."
        lede="Shenron EAs evaluate spread, account drawdown limits, and news windows before transmitting a single lot."
        actions={
          <a href="#calculator" className="btn btn-gold">
            Open Risk &amp; Profit Calculator{' '}
            <svg>
              <use href="#arr" />
            </svg>
          </a>
        }
      />

      <section className="sp-sec">
        <div className="wrap sp-grid-2" style={{ alignItems: 'start' }}>
          <div className="sp-panel">
            <h3>Live guard switches inside your EA</h3>
            <p style={{ marginTop: 6, color: 'var(--muted)' }}>
              Toggle any switch below to preview the exact safety rules inside Gold Dragon, Jade Dragon, and Shadow Dragon.
            </p>
            <div className="toggles">
              {switches.map((s) => (
                <div className="tg" key={s.key}>
                  <div>
                    <b>{s.title}</b>
                    <span>{s.desc}</span>
                  </div>
                  <button
                    type="button"
                    className={`sw${s.on ? ' on' : ''}`}
                    role="switch"
                    aria-checked={s.on}
                    aria-label={s.title}
                    onClick={() => onToggleSwitch(s.key)}
                  />
                </div>
              ))}
            </div>
            <div className="shield">
              <span>Protection level</span>
              <b>
                {activeCount} of {switches.length} guards active
              </b>
            </div>
          </div>

          <div className="sp-grid-2" style={{ gap: 14 }}>
            {pillars.map(([title, body]) => (
              <div key={title} className="sp-panel" style={{ padding: 20 }}>
                <span className="eyebrow">{title}</span>
                <p style={{ marginTop: 10, fontSize: 14, color: 'var(--muted)', lineHeight: 1.55 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
        <NextPageBridge small="Next in Tools" label="Risk & Profit Calculator" href="#calculator" />
      </section>
    </div>
  );
}

export function CalculatorPage({
  instrument,
  setInstrument,
  bal,
  setBal,
  rsk,
  setRsk,
  sl,
  setSl,
  calcStats,
}) {
  const [winRate, setWinRate] = useState(58);
  const [rr, setRr] = useState(2.0);
  const [tradesPerMo, setTradesPerMo] = useState(24);

  const avgExpectancyR = (winRate / 100) * rr - (1 - winRate / 100);
  const monthlyPct = avgExpectancyR * rsk * tradesPerMo;
  const estMonthlyUsd = (bal * monthlyPct) / 100;
  const qtrBalance = bal * Math.pow(Math.max(0, 1 + monthlyPct / 100), 3);

  return (
    <div className="page" data-page="calculator">
      <PageHero
        group="Tools"
        current="Risk & Profit Calculator"
        title="Size your lots &"
        accent="project growth."
        lede="Explore position sizing with example contract assumptions. Confirm tick value, lot increments and account currency with your broker before placing an order."
      />

      <section className="sp-sec">
        <div className="wrap sp-grid-2" style={{ alignItems: 'start' }}>
          <div className="card calc">
            <div className="ui-row">
              <h3>Position size calculator</h3>
              <span className="eyebrow">Live Lot Formula</span>
            </div>
            <div className="seg" role="group" aria-label="Instrument">
              {['XAUUSD', 'EURUSD', 'GBPUSD'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  aria-pressed={instrument === sym}
                  onClick={() => setInstrument(sym)}
                >
                  {sym}
                </button>
              ))}
            </div>
            <div className="field">
              <label htmlFor="calc-bal">
                Account balance <output>${bal.toLocaleString('en-US')}</output>
              </label>
              <input
                id="calc-bal"
                type="range"
                min="500"
                max="100000"
                step="500"
                value={bal}
                style={{ '--p': `${((bal - 500) / (100000 - 500)) * 100}%` }}
                onChange={(e) => setBal(Number(e.target.value))}
              />
            </div>
            <div className="field">
              <label htmlFor="calc-rsk">
                Risk per trade <output>{rsk}%</output>
              </label>
              <input
                id="calc-rsk"
                type="range"
                min="0.25"
                max="5"
                step="0.25"
                value={rsk}
                style={{ '--p': `${((rsk - 0.25) / (5 - 0.25)) * 100}%` }}
                onChange={(e) => setRsk(Number(e.target.value))}
              />
            </div>
            <div className="field">
              <label htmlFor="calc-sl">
                Stop loss distance <output>{sl} pips</output>
              </label>
              <input
                id="calc-sl"
                type="range"
                min="5"
                max="200"
                step="1"
                value={sl}
                style={{ '--p': `${((sl - 5) / (200 - 5)) * 100}%` }}
                onChange={(e) => setSl(Number(e.target.value))}
              />
            </div>
            <div className="result">
              <div>
                <span>Amount at risk</span>
                <b>{calcStats.amt}</b>
              </div>
              <div className="lot">
                <span>Lot size</span>
                <b>{calcStats.lot}</b>
              </div>
            </div>
            <div className="field">
              <label>
                Risk band <output>{calcStats.level}</output>
              </label>
              <div className="meter">
                <i style={{ width: calcStats.widthPct, background: calcStats.bg }} />
              </div>
            </div>
          </div>

          <div className="sp-panel tinted">
            <span className="eyebrow" style={{ color: 'var(--em2)' }}>
              Profit &amp; Compounding Projector
            </span>
            <h3 style={{ marginTop: 6, color: 'var(--fg)' }}>Monthly expectancy model</h3>
            <p style={{ marginTop: 6, fontSize: 13.5 }}>
              Uses your ${bal.toLocaleString('en-US')} balance and {rsk}% risk/trade from the calculator on the left.
            </p>
            <div className="field" style={{ marginTop: 18 }}>
              <label style={{ color: 'var(--muted)' }}>
                Strategy win rate <output style={{ color: 'var(--em2)' }}>{winRate}%</output>
              </label>
              <input
                type="range"
                min="35"
                max="75"
                step="1"
                value={winRate}
                style={{ '--p': `${((winRate - 35) / 40) * 100}%` }}
                onChange={(e) => setWinRate(Number(e.target.value))}
              />
            </div>
            <div className="field" style={{ marginTop: 14 }}>
              <label style={{ color: 'var(--muted)' }}>
                Target Reward : Risk <output style={{ color: 'var(--em2)' }}>1 : {rr}</output>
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
            <div className="field" style={{ marginTop: 14 }}>
              <label style={{ color: 'var(--muted)' }}>
                Setups per month <output style={{ color: 'var(--em2)' }}>{tradesPerMo} trades</output>
              </label>
              <input
                type="range"
                min="8"
                max="60"
                step="2"
                value={tradesPerMo}
                style={{ '--p': `${((tradesPerMo - 8) / 52) * 100}%` }}
                onChange={(e) => setTradesPerMo(Number(e.target.value))}
              />
            </div>
            <div className="sp-preset-grid">
              <div className="sp-preset-box">
                <span>Est. Monthly Return</span>
                <b style={{ color: monthlyPct >= 0 ? 'var(--em2)' : '#a33a32' }}>
                  {monthlyPct >= 0 ? '+' : ''}
                  {monthlyPct.toFixed(1)}%
                </b>
              </div>
              <div className="sp-preset-box">
                <span>Est. Monthly Profit</span>
                <b>
                  {estMonthlyUsd >= 0 ? '+' : ''}${Math.round(estMonthlyUsd).toLocaleString('en-US')}
                </b>
              </div>
              <div className="sp-preset-box">
                <span>90-Day Compounded</span>
                <b>${Math.round(qtrBalance).toLocaleString('en-US')}</b>
              </div>
            </div>
            <p className="note" style={{ color: 'var(--muted)', marginTop: 14 }}>
              This example uses the monthly profit above. Market volatility, spreads and execution costs can change actual returns.
            </p>
            <Milestones profit={estMonthlyUsd} />
            <a className="tlink" href="#return-calculator">Explore longer scenarios →</a>
          </div>
        </div>
        <NextPageBridge small="Next in Tools" label="Trading Timeframe & Sessions" href="#timeframes" />
      </section>
    </div>
  );
}

export function TimeframesPage() {
  const [utcTime, setUtcTime] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setUtcTime(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const utcHour = utcTime.getUTCHours();
  const formattedUtc = utcTime.toISOString().slice(11, 16) + ' UTC';

  return (
    <div className="page" data-page="timeframes">
      <PageHero
        group="Tools"
        current="Trading Timeframe"
        title="Trade only the"
        accent="cleanest hours."
        lede={`Current market reference: ${formattedUtc}. Shenron EAs gate entries strictly around institutional London & New York liquidity.`}
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-grid-2" style={{ marginBottom: 28 }}>
            {TRADING_SESSIONS.map((s) => {
              const activeNow = utcHour >= s.utcStart && utcHour < s.utcEnd;
              return (
                <div key={s.name} className={`sp-panel${activeNow ? ' tinted' : ''}`}>
                  <div className="ui-row">
                    <h3 style={{ color: 'var(--fg)' }}>{s.name}</h3>
                    <span className={`sp-pill ${activeNow ? 'win' : 'buy'}`}>
                      {activeNow ? 'Open Now' : 'Scheduled'}
                    </span>
                  </div>
                  <p style={{ marginTop: 8, fontSize: 13.5, fontWeight: 600 }}>{s.hours}</p>
                  <p style={{ marginTop: 6, fontSize: 13.5 }}>{s.pairs}</p>
                  <p style={{ marginTop: 10, fontSize: 13, opacity: 0.9 }}>{s.eaNote}</p>
                </div>
              );
            })}
          </div>

          <h2 style={{ marginBottom: 16, fontSize: 'clamp(24px, 3vw, 34px)' }}>Timeframe execution matrix</h2>
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Chart Bar</th>
                  <th>EA Assignment</th>
                  <th>Avg Hold Time</th>
                  <th>Core Strength</th>
                  <th>Operational Note</th>
                </tr>
              </thead>
              <tbody>
                {TIMEFRAME_GUIDE.map((tf) => (
                  <tr key={tf.tf}>
                    <td>
                      <span className="sp-pill buy">{tf.tf}</span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{tf.role}</td>
                    <td>{tf.avgHold}</td>
                    <td>{tf.pros}</td>
                    <td style={{ color: 'var(--muted)' }}>{tf.cons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <NextPageBridge small="Next in Tools" label="VPS Hosting Services" href="#vps" />
      </section>
    </div>
  );
}

export function VpsServicesPage() {
  const [selectedNode, setSelectedNode] = useState(VPS_NODES[0].id);
  const activeNode = VPS_NODES.find((n) => n.id === selectedNode) || VPS_NODES[0];

  return (
    <div className="page" data-page="vps">
      <PageHero
        group="Tools"
        current="VPS Services"
        title="Keep MetaTrader"
        accent="connected on a VPS."
        lede="Compare example hosting configurations and ask about confirmed providers, pricing and availability. A VPS can keep your terminal online when your computer is off."
      />

      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-panel" style={{ marginBottom: 28 }}>
            <div className="sp-grid-2" style={{ alignItems: 'center' }}>
              <div>
                <span className="chip">
                  <i />
                  Latency selector
                </span>
                <h3 style={{ marginTop: 12 }}>Check colocated Equinix data centers</h3>
                <p style={{ marginTop: 8, color: 'var(--muted)', fontSize: 14.5 }}>
                  Choose the datacenter closest to your broker&apos;s trade server. Our team installs MT4/MT5 and applies your EA presets directly.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
                  {VPS_NODES.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`sp-vps-node${selectedNode === n.id ? ' on' : ''}`}
                      onClick={() => setSelectedNode(n.id)}
                    >
                      <div>
                        <strong style={{ display: 'block', fontSize: 14.5 }}>{n.city}</strong>
                        <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{n.brokers}</span>
                      </div>
                      <span className="sp-ping">{n.ping}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="sp-panel tinted">
                <span className="eyebrow" style={{ color: 'var(--em2)' }}>
                  Example server configuration
                </span>
                <h3 style={{ marginTop: 8, color: 'var(--fg)' }}>{activeNode.city}</h3>
                <div className="sp-preset-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 18 }}>
                  <div className="sp-preset-box">
                    <span>Example broker ping</span>
                    <b style={{ color: 'var(--em2)' }}>{activeNode.ping}</b>
                  </div>
                  <div className="sp-preset-box">
                    <span>Uptime SLA</span>
                    <b>Ask provider</b>
                  </div>
                  <div className="sp-preset-box">
                    <span>OS Stack</span>
                    <b>Windows Server NVMe</b>
                  </div>
                  <div className="sp-preset-box">
                    <span>Auto Recovery</span>
                    <b>Terminal Watchdog</b>
                  </div>
                </div>
                <p style={{ marginTop: 16, fontSize: 13 }}>
                  Example broker names: <strong style={{ color: 'var(--fg)' }}>{activeNode.brokers}</strong>
                </p>
              </div>
            </div>
          </div>

          <div className="sp-grid-3">
            {VPS_PLANS.map((plan) => (
              <div key={plan.name} className={`sp-panel${plan.best ? ' tinted' : ''}`} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <span className="eyebrow" style={{ color: plan.best ? 'var(--em2)' : 'var(--dim)' }}>
                  {plan.best ? 'Example multi-terminal plan' : 'Example hosting plan'}
                </span>
                <h3 style={{ color: 'var(--fg)' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <b style={{ fontFamily: 'var(--f-display)', fontSize: 38 }}>{plan.price}</b>
                  <span style={{ fontSize: 13, opacity: 0.78 }}>{plan.period}</span>
                </div>
                <ul className="ticks" style={{ flex: 1 }}>
                  {plan.specs.map((sp) => (
                    <li key={sp}>{sp}</li>
                  ))}
                </ul>
                <a
                  href="#relationship-manager"
                  className={`btn ${plan.best ? 'btn-ghost' : 'btn-gold'}`}
                  style={
                    plan.best
                      ? { background: '#ffffff', color: '#0c271a', borderColor: '#ffffff', marginTop: 8 }
                      : { marginTop: 8 }
                  }
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
        <NextPageBridge small="Next category" label="Resources · How It Works" href="#how" />
      </section>
    </div>
  );
}
