import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Pause, Search, Telescope } from 'lucide-react';
import './SessionDemo.css';

const moments = [
  {
    time: '07:45', title: 'Mark the range', action: 'Watching', icon: Telescope,
    text: 'Gold Dragon marks the morning high. The next candle briefly crosses it, then closes below. In this example, the advisor waits for a close above the line.',
  },
  {
    time: '08:15', title: 'Check the cost', action: 'Skipped', icon: Pause,
    text: 'A candle closes above the high. The spread is 3.1 pips, wider than the example limit of 2.5. The advisor skips the entry even though the price signal qualifies.',
  },
  {
    time: '09:00', title: 'Check the size', action: 'Checking', icon: Search,
    text: 'Another breakout appears with a spread of 1.8 pips. The advisor checks the proposed position size against the remaining daily risk budget before sending an order.',
  },
  {
    time: '10:30', title: 'Review the log', action: 'Recorded', icon: BookOpen,
    text: 'The trading window ends. The journal shows which candles qualified, which check blocked the first entry and when the second order was submitted. Compare those times with your demo chart.',
  },
];

const prices = [35,41,28,37,46,56,47,52,62,51,49,60,67,77,88,74,95,110,131,115,99,117,106,87,93,81,92,100,112,121,117,138,149,132,144,123,117,102,108,98,115,106,111,122,126,116,127,115,101,110,105,97,116,125,140,133,137,123,112,108,117,128,115,131,124];
const markers = [8, 24, 40, 56];
const x = i => i * 16;
const y = i => 178 - prices[i];
const trace = prices.map((_,i) => [x(i), y(i)]).join(' ');

export function SessionDemo() {
  const [step, setStep] = useState(0);
  const moment = moments[step];
  const Icon = moment.icon;
  const active = markers[step];
  return <section className="sec session-demo">
    <div className="wrap">
      <span className="eyebrow">Gold Dragon · Interactive example</span>
      <h2>One morning <em>in the market.</em></h2>
      <p className="lede">Follow four decisions on a sample gold chart. Choose a time to see what the advisor checks.</p>
      <div className="session-plot">
        <svg viewBox="0 0 1024 186" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="session-wash" x2="0" y2="1">
              <stop stopColor="#41ac80" stopOpacity=".42" /><stop offset="1" stopColor="#9bd3a4" stopOpacity=".03" />
            </linearGradient>
          </defs>
          {[42,88,134].map(row => <path key={row} d={`M0 ${row}h1024`} stroke="#1f6a4738" strokeDasharray="4 6" />)}
          <polygon points={`0,186 ${trace} 1024,186`} fill="url(#session-wash)" />
          <polyline points={trace} fill="none" stroke="#77a690" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <polyline className="session-trace" points={trace} fill="none" stroke="#17613e" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{clipPath: `inset(0 ${100 - x(active) / 10.24}% 0 0)`}} />
          {markers.map(i=><path key={i} d={`M${x(i)} ${y(i)}V186`} stroke={i===active ? '#1f6a47' : '#83ac99'} strokeDasharray="4 4" />)}
        </svg>
        {markers.map((i,index)=><button key={i} type="button" aria-pressed={index===step} onClick={()=>setStep(index)}
          style={{'--top': y(i) / 1.86 + '%'}}>
          <i aria-hidden="true" />
          <span>{moments[index].time}</span>
        </button>)}
      </div>
      <div className="session-log">
        <div key={step} aria-live="polite">
          <span><Icon size={18} />{moment.action}</span>
          <h3>{moment.title}</h3>
          <p>{moment.text}</p>
        </div>
        <div className="session-controls">
          <button aria-label="Previous decision" onClick={()=>setStep((step+3)%4)}><ArrowLeft /></button>
          <button aria-label="Next decision" onClick={()=>setStep((step+1)%4)}><ArrowRight /></button>
        </div>
      </div>
      <div className="session-caption"><small>Illustrative prices and settings · Broker time</small><a className="tlink" href="#ea-01">Explore Gold Dragon <ArrowUpRight size={17}/></a></div>
    </div>
  </section>;
}
