import { AdvisorSymbol } from './AdvisorSymbol';
import { usd } from '../data/currency';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { advisors as products } from '../data/siteData';
import { Panel, Choices } from './Studio';
import { trades } from '../data/sampleTrades';

const names = products.map(p=>p.name.slice(0,-3));
const combined = rows=>rows.reduce((n,t)=>n+t.net,0);

export function TradeBreakdown() {
  const [index,setIndex] = useState(0);
  const rows = trades.filter(t=>t.productId===products[index].id);
  const winners = rows.filter(row=>row.net>0);
  const losses = rows.filter(row=>row.net<0);
  const up = combined(winners), down = combined(losses);
  const percent = 100*winners.length/rows.length;
  return <Panel kind="result-mix" kicker="Sample trades by advisor" title="What drove" accent="the result?"
    visual={<div className="result-split" key={index} aria-live="polite">
      <div className="mix-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" strokeWidth="10">
          <circle cx="60" cy="60" r="53" stroke="#d79771"/>
          <circle cx="60" cy="60" r="53" stroke="#1c6b4a" pathLength="100" strokeDasharray="100" strokeDashoffset={100-percent} transform="rotate(-90 60 60)"/>
        </svg>
        <span><b>{winners.length} / {rows.length}</b>Profitable trades</span>
      </div>
      <dl>{[['Winning trades',up],['Losing trades',down],['Sample net',up+down]].map(([key,val])=>
        <div key={key}><dt>{key}</dt><dd>{usd.format(val)}</dd></div>)}</dl>
    </div>}>
    <p>Select one advisor in the sample ledger to see how much the winners added and the losses took away. These few trades can’t establish a typical win rate.</p>
    <Choices label="Choose an advisor" options={names} index={index} onSelect={setIndex}/>
    <a className="tlink" href={'#backtesting/'+products[index].id}>View the market backtest <ArrowUpRight size={16}/></a>
  </Panel>;
}

const observations = [
  ['No entry', '09:15', 'Spread 2.8 · Limit 2.5', 'Spread above limit', 'A signal appeared, but the quoted spread was wider than this example allows. The order never reached the broker.', 'Which symbol and spread did your terminal show at the close?'],
  ['Late entry', '10:00', 'H1 close · M15 signal', 'Hourly filter confirmed', 'An M15 pullback appeared at 09:45. In this example the EA waited for the hourly candle to finish before it acted.', 'What were the chart timeframe and server time of the signal?'],
  ['Trading paused', '11:32', 'Equity $9,790 · Floor $9,800', 'Equity below floor', 'An open position pushed equity below the example floor. Closed trades alone wouldn’t explain the pause.', 'Did the Experts log mention an equity limit or a cooldown?'],
];

export function LogReader() {
  const [index,setIndex] = useState(0);
  const [,time,event,reason,copy,prompt] = observations[index];
  return <Panel kind="log-reader" kicker="Example Experts log" title="Why did the EA" accent="wait?"
    visual={<div className="log-paper" aria-live="polite" key={index}>
      <div className="imprint">MetaTrader　/　{time}</div>
      <strong>{reason}</strong>
      <div className="log-event">{event}</div>
      <p>{copy}</p>
    </div>}>
    <p>Choose something you saw on a chart. Each example connects a decision to a log entry and suggests a detail to include in your feedback.</p>
    <Choices label="Session observation" options={observations.map(o=>o[0])} index={index} onSelect={setIndex}/>
    <p className="studio-hint" aria-live="polite">{prompt}</p>
  </Panel>;
}

export function LicenseMatch({index,onSelect}) {
  const plan = products[index];
  return <Panel kind="license-match" kicker="License finder" title="What do you want" accent="to automate?"
    visual={<div className="license-fold" key={index} aria-live="polite">
      <div className="imprint"><AdvisorSymbol product={plan}/>{plan.name}</div>
      <strong>{plan.market}</strong>
      <p>{plan.summary}</p>
      <a className="tlink" href={'#'+plan.id}>View this strategy <ArrowUpRight size={16}/></a>
    </div>}>
    <p>Choose what you’d like to run. Your selection updates the estimate above. Account activations depend on the terms of your quote.</p>
    <Choices label="Strategy coverage" options={products.map(p=>p.market)} index={index} onSelect={onSelect}/>
  </Panel>;
}
