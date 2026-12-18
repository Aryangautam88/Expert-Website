import { usd } from '../data/currency';
import { useState } from 'react';
import { ArrowUpRight, Mail, FileCode2, BookOpen, Settings2 } from 'lucide-react';
import { advisorReport } from '../data/advisorReport';
import { EA_PRODUCTS, LICENSE_PLANS } from '../data/siteData';
import { Panel, Choices, Scale } from './Studio';
import './FieldNotes.css';

function CandleClose() {
  const [index,select] = useState(0);
  const prices = [99.7,100,100.3];
  return <Panel kind="rule-close" kicker="Signal timing · Illustration" title="Did the breakout" accent="hold?"
    visual={<div className="close-sketch">
      <svg viewBox="0 0 420 185" aria-hidden="true" fill="none">
        <path d="M0 94H420" stroke="#bf863e" strokeDasharray="5 6"/>
        <text x="8" y="80" fill="#77531d" fontSize="14">Range high · 100</text>
        <path key={index} pathLength="1" stroke="#166349" strokeWidth="3" strokeLinejoin="round"
          d={'M4 165L38 145 70 150 104 120 141 143 178 106 205 129 240 110 268 119 312 28 352 48 402 '+(134-40*index)}/>
        <circle cx="402" cy={134-40*index} r="7" fill="#196347" stroke="white" strokeWidth="2"/>
      </svg>
      <div aria-live="polite">Close {prices[index].toFixed(2)}<b>{index===2?'Signal passes':'No signal'}</b></div>
    </div>}>
    <p>In this example the rule requires a 15-minute close above 100. The price crosses that level in all three cases. Change the close to see which one qualifies.</p>
    <Choices label="Closing price relative to 100" options={['Below','At level','Above']} index={index} onSelect={select}/>
  </Panel>;
}

function RuleLog() {
  const [spread,setSpread] = useState(18);
  const allowed = spread < 25;
  return <Panel kind="rule-log" kicker="Inside the EA" title="A signal can still" accent="be skipped."
    visual={<div className="rule-code">
      <span>Example rule　/　Spread filter</span>
      <code>spread &lt; 2.5 pips</code>
      <code>{(spread/10).toFixed(1)} &lt; 2.5　→　{allowed?'true':'false'}</code>
      <strong aria-live="polite" key={String(allowed)}>{allowed?'Next → position sizing':'Skipped · spread limit'}</strong>
    </div>}>
    <p>The example uses a strict limit. A spread of exactly 2.5 pips blocks the setup. A narrower spread lets the EA calculate the size of the proposed trade.</p>
    <Scale label="Quoted spread" value={spread} display={(spread/10).toFixed(1)+' pips'} min={5} max={40} onChange={setSpread}/>
  </Panel>;
}

function TestWindow() {
  const [months,setMonths] = useState(18);
  return <Panel kind="bench-window" kicker="Testing method" title="Leave room for" accent="unseen data."
    visual={<div className="window-plot">
      <div className="window-marks">{Array.from({length:24},(_,i)=>
        <i key={i} style={{'--i':i}} className={i<months?'training':''}>{i%6===0?i+1:''}</i>)}</div>
      <div aria-live="polite"><span>Development <b>{months} months</b></span><span>Unseen <b>{24-months} months</b></span></div>
    </div>}>
    <p>Split a hypothetical two-year history. A longer development window leaves fewer months to see how the same settings behave on fresh data.</p>
    <Scale label="Development period" value={months} min={6} max={21} display={months+' months'} onChange={setMonths}/>
  </Panel>;
}

const strategies = Object.values(EA_PRODUCTS).map(p=>({name:p.name.split(' ')[0], ...advisorReport(p.id)}));
const measures = [
  ['Win rate','winRate','Share of closed trades that finished in profit. A high win rate alone says little about the size of a loss.'],
  ['Drawdown','drawdown','Largest equity decline from a peak. Bar length shows the size of the decline, irrespective of sign.'],
  ['Profit factor','profitFactor','Gross trading gains divided by gross losses. A value of 2 represents two dollars gained for each dollar lost.'],
];

function CompareTests() {
  const [index,select] = useState(0);
  const [,field,description] = measures[index];
  const numbers = strategies.map(p=>Math.abs(parseFloat(p[field])));
  const ceiling = index===0 ? 100 : Math.max(...numbers);
  return <Panel kind="bench-race" kicker="Simulated comparisons" title="One metric" accent="at a time."
    visual={<div key={field} className="metric-bars" aria-live="polite">
      {strategies.map((p,i)=><a key={p.name} href={p.url} style={{'--i':i}}
        onClick={event => {
          if (!event.ctrlKey && !event.metaKey && window.location.hash === p.url) {
            event.preventDefault();
            window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
          }
        }}>
        <span>{p.name} · {p.months} months <ArrowUpRight size={15}/></span><b>{p[field]}</b>
        <i><span style={{width:(numbers[i]/ceiling)*100+'%'}}/></i>
      </a>)}
    </div>}>
    <p>{description}</p>
    <Choices label="Compare simulations by" options={measures.map(m=>m[0])} index={index} onSelect={select}/>
    <p className="studio-hint">These tests cover different periods. Select a Dragon’s bar to open its report.</p>
  </Panel>;
}

function SavingPath() {
  const [deposit,setDeposit] = useState(150);
  const principal = 10000+12*deposit;
  let value = 10000;
  for(let i=0;i<12;i++) value = value*1.01+deposit;
  return <Panel kind="cash-source" kicker="Illustrative cash flows" title="Growth or" accent="new deposits?"
    visual={<div className="source-bar" aria-live="polite">
      <span>Illustrative balance after 12 months</span><strong>{usd.format(value)}</strong>
      <div className="source-track" aria-hidden="true">
        {[10000,12*deposit,value-principal].map((v,i)=><i key={i} style={{width:100*v/value+'%'}}/>)}
      </div>
      <dl>{[['Starting balance',10000],['Added cash',12*deposit],['Modelled gain',value-principal]].map(([k,v])=>
        <div key={k}><dt>{k}</dt><dd>{usd.format(v)}</dd></div>)}</dl>
    </div>}>
    <p>Start with $10,000 and model a fixed 1% monthly return before costs. Add a deposit at each month’s end and see how much of the final balance came from you.</p>
    <Scale label="Monthly deposit" value={deposit} display={usd.format(deposit)} max={1000} step={25} onChange={setDeposit}/>
  </Panel>;
}

function WithdrawalOrder() {
  const [withdraw,setWithdraw] = useState(500);
  return <Panel kind="cash-order" kicker="Illustrative withdrawals" title="Does the order" accent="matter?"
    visual={<div className="two-paths" aria-live="polite">
      {[.2,-.2].map((rate,i)=>{
        const middle = 10000*(1+rate)-withdraw;
        const end = middle*(1-rate)-withdraw;
        return <div key={i}>
          <span>{i?'−20% then +20%':'+20% then −20%'}</span><b>{usd.format(end)}</b>
          <svg viewBox="0 0 250 90" aria-hidden="true">
            <path d={'M0 30L125 '+(130-middle/100)+' 250 '+(130-end/100)} fill="none" stroke="currentColor" strokeWidth="3" pathLength="1"/>
          </svg>
        </div>;
      })}
    </div>}>
    <p>Two hypothetical accounts start with $10,000 and see the same two returns in reverse order. Take out the same amount after each period, then try zero to see the difference disappear.</p>
    <Scale label="Withdrawal per period" value={withdraw} display={usd.format(withdraw)} max={2000} step={100} onChange={setWithdraw}/>
  </Panel>;
}

const files = [
  [FileCode2,'.ex4 / .ex5','EA program','The compiled program runs inside MetaTrader. Its extension has to match the terminal version.'],
  [Settings2,'.set','Saved inputs','This file holds parameters such as the session and risk limit. Loading the file changes the inputs for a compatible program.'],
  [BookOpen,'Experts','Runtime log','The Experts tab records messages from the running EA. Look near the broker time of the order when investigating a trade.'],
];

function Files() {
  const [index,select] = useState(0);
  const [Icon,mark,title,copy] = files[index];
  return <Panel kind="help-files" kicker="MetaTrader reference" title="Which file" accent="do I need?"
    visual={<div className="file-print" key={mark} aria-live="polite">
      <span><Icon size={36} strokeWidth={1.4}/>{mark}</span><strong>{title}</strong><p>{copy}</p>
    </div>}>
    <p>Installing a strategy, restoring your settings and investigating a trade involve different parts of the terminal. Pick the one you’re looking at.</p>
    <Choices label="Terminal reference" options={['Program','Preset','Log']} index={index} onSelect={select}/>
  </Panel>;
}

const routes = [
  ['Choose an EA','Compare the advisors','See the instruments, timeframes and platforms each Dragon supports.','#compare-eas'],
  ['Test a strategy','Replay a sample test','Inspect the assumptions and balance history for your preferred Dragon.','#backtesting'],
  ['Change devices','Ask the desk about a transfer','Include the terminal version and whether the old installation is still active. Keep credentials private.','#relationship-manager'],
];

function HelpRoute() {
  const [index,select] = useState(0);
  const [,title,copy,href]=routes[index];
  return <Panel kind="help-route" kicker="Find an answer" title="Where should I" accent="start?"
    visual={<div className="route-arrow" key={title} aria-live="polite">
      <svg viewBox="0 0 400 66" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="48" r="8"/><path pathLength="1" d="M20 48H132C205 48 185 14 246 14H388M378 4L388 14 378 24"/>
      </svg>
      <a className="tlink" href={href}>{title} <ArrowUpRight size={20}/></a><p>{copy}</p>
    </div>}>
    <p>Pick the task you’re working on to go straight to the right tool or reach the desk.</p>
    <Choices label="What would you like to do?" options={routes.map(r=>r[0])} index={index} onSelect={select}/>
  </Panel>;
}

function RiskGap() {
  const [gap,setGap] = useState(3);
  return <Panel kind="risk-gap" kicker="Execution example" title="When a price" accent="gaps."
    visual={<div className="gap-print" aria-live="polite">
      <div>Stop trigger <b>100.00</b></div>
      <div className="gap-ruler" style={{'--gap':gap*10+'%'}}><i/></div>
      <div>Example fill <b>{(100-gap).toFixed(2)}</b></div>
      <p>Difference across 10 units <b>{usd.format(gap*10)}</b></p>
    </div>}>
    <p>Imagine a long position of ten units, each worth $1 per price point. Change the distance between a stop at 100 and the next available price. The difference is additional loss beyond the trigger, excluding fees.</p>
    <Scale label="Gap below the stop" value={gap} display={gap.toFixed(1)+' points'} max={10} step={.5} onChange={setGap}/>
  </Panel>;
}

function Overlap() {
  const [index,select] = useState(0);
  return <Panel kind="risk-overlap" kicker="Currency exposure" title="Two pairs," accent="one currency."
    visual={<div className="overlap-print" aria-live="polite" key={index}>
      <div><span>Buy EUR</span><strong>USD</strong><span>{index?'Sell JPY':'Buy GBP'}</span></div>
      <p>{index?'EURUSD sells dollars and USDJPY buys them. These exposures can partially offset, but the sizes may differ.':'Both trades sell USD to buy another currency. Two different symbols can carry the same dollar exposure.'}</p>
    </div>}>
    <p>Start with a long EURUSD position. Add a second trade and look at which side of the dollar each order takes. The actual exposure depends on the size of both positions.</p>
    <Choices label="Second currency position" options={['Buy GBPUSD','Buy USDJPY']} index={index} onSelect={select}/>
  </Panel>;
}

function LicenseScope() {
  const [index,select] = useState(0);
  const plan = LICENSE_PLANS[index];
  return <Panel kind="terms-scope" kicker="Reading a quote" title="What does the" accent="license cover?"
    visual={<div className="terms-paper" key={index} aria-live="polite">
      <span className="imprint">Example only　/　0{index+1}</span><strong>{plan.name}</strong>
      <dl><div><dt>Software</dt><dd>{plan.scope}</dd></div><div><dt>Billing</dt><dd>{plan.monthly?'Monthly':'Project quote'}</dd></div>
        <div><dt>{index===2?'Source files':'Account slots'}</dt><dd>Confirm in writing</dd></div></dl>
    </div>}>
    <p>A product name tells you which software you’re discussing. The written quote should also specify the permitted accounts, delivery format and any restrictions on use.</p>
    <Choices label="Example license" options={['Single','Suite','Custom']} index={index} onSelect={select}/>
  </Panel>;
}

const questions = [
  ['Renewal','When does my current term end, and what notice is required to renew or cancel?'],
  ['Transfer','Can I move my license to another account or broker, and are there fees or a waiting period?'],
  ['Support','Which updates and installation services are included, and when does support end?'],
];

function TermsMail() {
  const [index,select] = useState(0);
  const [topic,body] = questions[index];
  const draft='mailto:support@shenronglobal.ae?subject='+encodeURIComponent('License terms · '+topic)+'&body='+encodeURIComponent(body);
  return <Panel kind="terms-mail" kicker="Written confirmation" title="Ask before" accent="you commit."
    visual={<div className="brief-letter" key={topic} aria-live="polite">
      <div className="imprint">To　/　Shenron desk</div><blockquote>{body}</blockquote>
      <a className="tlink" href={draft}>Open email draft <Mail size={17}/></a>
    </div>}>
    <p>Select a topic to prepare a question for the desk. You can edit it in your email app before sending. The examples here don’t establish your contract terms.</p>
    <Choices label="Question topic" options={questions.map(q=>q[0])} index={index} onSelect={select}/>
  </Panel>;
}

const additions = {
  how:[CandleClose,RuleLog],
  backtesting:[TestWindow,CompareTests],
  'return-calculator':[SavingPath,WithdrawalOrder],
  faq:[Files,HelpRoute],
  disclosure:[RiskGap,Overlap],
  terms:[LicenseScope,TermsMail],
};

export function FieldNotes({page}) {
  const pair = additions[page];
  if (!pair) return null;
  const [First,Second] = pair;
  return <><First/><Second/></>;
}
