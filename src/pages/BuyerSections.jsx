import { usd } from '../data/currency';
import { useState } from 'react';
import { ArrowUpRight, Monitor, Server } from 'lucide-react';
import { EA_PRODUCTS, LICENSE_PLANS, TRADE_LEDGER, VPS_PLANS } from '../data/siteData';
import { Panel, Choices, Scale } from './Studio';

const products = Object.values(EA_PRODUCTS);
const names = products.map(p=>p.name.split(' ')[0]);
const net = row=>Number(row.net.replace(/[$,]/g,''));
const combined = rows=>rows.reduce((n,t)=>n+net(t),0);

export function TradeBreakdown() {
  const [index,setIndex] = useState(0);
  const rows = TRADE_LEDGER.filter(t=>t.ea===names[index]+' Dragon');
  const winners = rows.filter(row=>net(row)>0);
  const losses = rows.filter(row=>net(row)<0);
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
    <p>Isolate one Dragon in the sample ledger to see how much the winners added and the losses took away. These few trades can’t establish a typical win rate.</p>
    <Choices label="Choose a Dragon" options={names} index={index} onSelect={setIndex}/>
    <a className="tlink" href={'#backtesting/'+products[index].id}>Open the longer simulation <ArrowUpRight size={16}/></a>
  </Panel>;
}

const observations = [
  ['No entry', '09:15', 'Spread 2.8 · Limit 2.5', 'Spread above limit', 'A signal appeared, but the quoted spread was wider than this example allows. The order never reached the broker.', 'Which symbol and spread did your terminal show at the close?'],
  ['Late entry', '10:00', 'H1 close · M15 signal', 'Hourly filter confirmed', 'An M15 pullback appeared at 09:45. In this example the EA waited for the hourly candle to finish before it acted.', 'What were the chart timeframe and server time of the signal?'],
  ['Trading paused', '11:32', 'Equity $9,690 · Floor $9,700', 'Equity below floor', 'An open position pushed equity below the example floor. Closed trades alone wouldn’t explain the pause.', 'Did the Experts log mention an equity limit or a cooldown?'],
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

const planChoices = [
  ['One strategy','Gold or Jade', 'One advisor for MT4 or MT5. The single license covers your chosen strategy.'],
  ['Multiple strategies','All three Dragons','Gold and Jade work on both platforms. Shadow needs MT5, even if you only want to run that one strategy.'],
  ['My own rules','Custom EA','A new entry rule or proprietary indicator needs a project estimate. Include a sample entry and an exit when you contact the desk.'],
];

export function LicenseMatch({index,onSelect}) {
  const plan = LICENSE_PLANS[index];
  return <Panel kind="license-match" kicker="License finder" title="What do you want" accent="to automate?"
    visual={<div className="license-fold" key={index} aria-live="polite">
      <div className="imprint">Shenron　/　{plan.name}</div>
      <strong>{planChoices[index][1]}</strong>
      <p>{planChoices[index][2]}</p>
      <a className="tlink" href={'#contact/'+plan.topic}>Ask about this license <ArrowUpRight size={16}/></a>
    </div>}>
    <p>Choose what you’d like to run. Your selection updates the estimate above. Account activations depend on the terms of your quote.</p>
    <Choices label="Strategy coverage" options={planChoices.map(c=>c[0])} index={index} onSelect={onSelect}/>
  </Panel>;
}

export function HostingCost() {
  const [index,setIndex] = useState(0);
  const [months,setMonths] = useState(6);
  const monthly = index ? VPS_PLANS[index-1].monthly : 0;
  return <Panel kind="hosting-cost" kicker="Optional running costs" title="Where will the EA" accent="run?"
    visual={<div className="cost-ribbon" aria-live="polite">
      <div>{index?<Server/>:<Monitor/>} Hosting only · {months} {months===1?'month':'months'}</div>
      <strong>{usd.format(months*monthly)}</strong>
      <div className="month-strip" aria-hidden="true">{Array.from({length:12},(_,i)=>
        <i key={i} className={i<months?'filled':''} style={{'--i':i}}/>)}</div>
      <p>{index?VPS_PLANS[index-1].hardware+' · '+VPS_PLANS[index-1].use:'No extra hosting charge from Shenron. Your computer needs to stay connected while the EA runs.'}</p>
    </div>}>
    <p>Compare using your own machine with renting a VPS. This shows the hosting cost separately from the EA license, taxes and broker charges.</p>
    <Choices label="Computer or server" options={['My PC',...VPS_PLANS.map(v=>v.name)]} index={index} onSelect={setIndex}/>
    <Scale label="Time on this setup" value={months} min={1} max={12} display={months+(months===1?' month':' months')} onChange={setMonths}/>
  </Panel>;
}
