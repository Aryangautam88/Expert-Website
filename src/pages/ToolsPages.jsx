import { RiskCover, SizingCover, SessionCover, HostingCover } from './ToolCovers';
import { RadioTower } from 'lucide-react';
import { Milestones } from './Forecast';
import React, { useEffect, useState } from 'react';
import {
  TIMEFRAME_GUIDE,
  TRADING_SESSIONS,
  VPS_PLANS,
} from '../data/siteData';
import { DataTable } from './PageShared';

export function RiskManagementPage({ switches, onToggleSwitch }) {
  const activeCount = switches.filter((s) => s.on).length;
  const pillars = [
    ['01 · Stop loss', 'Check the stop distance on each order. A gap can cause the actual fill to differ from the requested level.'],
    ['02 · Equity floor', 'Equity includes the running profit or loss on open trades. Check whether the account limit is fixed or follows the highest equity reached.'],
    ['03 · Spread filter', 'Even if a candle closes beyond the entry level, a wide gap between the bid and ask can block the order.'],
    ['04 · News window', 'The pause applies to new entries around scheduled events. Check the broker time zone and how the preset treats open positions.'],
  ];

  return (
    <div className="page" data-page="risk-management">
      <RiskCover switches={switches} toggle={onToggleSwitch}/>
      <section className="sp-sec">
        <div className="wrap sp-grid-2" style={{ alignItems: 'start' }}>
          <div className="sp-panel">
            <h3>Example EA settings</h3>
            <p style={{ marginTop: 6, color: 'var(--muted)' }}>
              These switches change the preview here. Your MetaTrader settings stay the same.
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
      <SizingCover stats={calcStats} stop={sl} setStop={setSl} instrument={instrument}/>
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
      <SessionCover utc={formattedUtc}/>
      <section className="sp-sec">
        <div className="wrap">
          <div className="sp-grid-2" style={{ marginBottom: 28 }}>
            {TRADING_SESSIONS.map((s) => {
              const activeNow = utcHour >= s.utcStart && utcHour < s.utcEnd;
              return (
                <div key={s.name} className={`sp-panel${activeNow ? ' tinted' : ''}`}>
                  <div className="session-window" aria-hidden="true">
                    <span style={{left: s.utcStart / 24 * 100 + '%', width: (s.utcEnd - s.utcStart) / 24 * 100 + '%'}} />
                    <i style={{left: (utcHour + utcTime.getUTCMinutes() / 60) / 24 * 100 + '%'}} />
                  </div>
                  <div className="ui-row">
                    <h3 style={{ color: 'var(--fg)' }}>{s.name}</h3>
                    <span className={`sp-pill ${activeNow ? 'win' : 'buy'}`}>
                      {activeNow ? 'In window' : 'Outside window'}
                    </span>
                  </div>
                  <p style={{ marginTop: 8, fontSize: 13.5, fontWeight: 600 }}>{s.hours}</p>
                  <p style={{ marginTop: 6, fontSize: 13.5 }}>{s.pairs}</p>
                  <p style={{ marginTop: 10, fontSize: 13, opacity: 0.9 }}>{s.eaNote}</p>
                </div>
              );
            })}
          </div>

          <h2 style={{ marginBottom: 16, fontSize: 'clamp(24px, 3vw, 34px)' }}>How the advisors use each timeframe</h2>
          <DataTable
            headings={['Chart Bar', 'EA Assignment', 'Avg Hold Time', 'Core Strength', 'Operational Note']}
            rows={TIMEFRAME_GUIDE.map(tf => ({
              id: tf.tf,
              cells: [<span key="bar" className="sp-pill buy">{tf.tf}</span>, tf.role, tf.avgHold, tf.pros, tf.cons],
            }))}
          />
        </div>
      </section>
    </div>
  );
}

const regions = ['London', 'New York', 'Singapore'];

function LatencyComparison() {
  const [readings, setReadings] = useState({});
  const measured = regions.filter(city => readings[city] && Number(readings[city]) > 0 && Number.isFinite(Number(readings[city])));
  const lowest = Math.min(...measured.map(city => Number(readings[city])));
  const best = measured.filter(city => Number(readings[city]) === lowest);
  return <section className="sh-panel latency">
    <div className="region-title"><RadioTower aria-hidden="true" /><h2>Compare server latency</h2></div>
    <p>Enter the ping from each VPS region to the same broker server. Use readings from the same trading session.</p>
    <div className="latency-readings">
      {regions.map(city => <label key={city}>{city}
        <span><input type="number" min="0" step="any" inputMode="decimal" placeholder="—" value={readings[city] ?? ''}
          onChange={event => setReadings({ ...readings, [city]: event.target.value })} />ms</span>
      </label>)}
    </div>
    <p role="status">{measured.length < 2 ? 'Enter at least two positive readings in milliseconds to compare regions.' :
      <>Lowest measured ping <strong>{best.join(' and ')} · {lowest} ms</strong>. Repeat the test at busier times to check for spikes.</>}</p>
  </section>;
}

export function VpsServicesPage() {
  return <div className="page" data-page="vps">
    <HostingCover/>
    <section className="sec wrap sh-split hosting-intro">
      <div>
        <span className="eyebrow">MT4 &amp; MT5 · Windows VPS</span>
        <h2>Keep the terminal connected.</h2>
        <p className="lede">Install MetaTrader and the EA on the remote desktop. Disconnect from the desktop when you leave. Signing out of Windows can close your terminal and interrupt the EA.</p>
      </div>
      <LatencyComparison />
    </section>
    <section className="sp-sec">
      <div className="wrap">
        <h2>Compare example configurations.</h2>
        <p className="lede">These monthly estimates cover hosting only. Confirm server location, backups, support and current rates with the provider.</p>
        <div className="sh-grid hosting-plans">
          {VPS_PLANS.map(plan => <article key={plan.name} className="sh-panel">
            <span className="eyebrow">{plan.hardware}</span>
            <h3>{plan.name}</h3>
            <b className="hosting-price">${plan.monthly} <small>/ month</small></b>
            <strong>{plan.use}</strong>
            <p>{plan.check}</p>
            <a className="tlink" href="#contact/vps">Ask about {plan.name} →</a>
          </article>)}
        </div>
      </div>
    </section>
  </div>;
}
