import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';
import { BACKTEST_DATA } from '../data/siteData';

function LeafThrough({ label, change, children }) {
  return <div className="leaf-through">
    <button aria-label={'Previous ' + label} onClick={()=>change(-1)}><ArrowLeft/></button>
    <span aria-live="polite">{children}</span>
    <button aria-label={'Next ' + label} onClick={()=>change(1)}><ArrowRight/></button>
  </div>;
}

const testMarkets = { XAUUSD:'XAUUSD', FX_MAJORS:'FX majors', SHADOW_PROP:'Gold & indices' };
const balanceText = amount => '$' + amount.toLocaleString('en-US');

export function Replay({ report, model, onModel }) {
  const [cursor,setCursor] = useState(4);
  const [playing,setPlaying] = useState(false);
  const {curve, labels} = report;
  const last = curve.length - 1;
  const end = cursor === last;
  const date = i => labels[i] === 'Now' ? 'Test end' : '20' + labels[i];
  const balance = balanceText(curve[cursor]);
  const change = 100 * (curve[cursor] / curve[0] - 1);
  const points = curve.map((amount,i) => [600 * i / last, 248 - amount / 200]);
  const [x,y] = points[cursor];
  const history = points.slice(0,cursor+1).join(' ');

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setCursor(cursor+1);
      if (cursor+1 === last) setPlaying(false);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [playing, cursor, last]);

  function seek(i) {
    setPlaying(false);
    setCursor(i);
  }

  return <section className="cover replay">
    <div className="wrap">
      <div className="test-selection">
        <span className="imprint">Strategy tester　/　Simulation</span>
        <h1>Backtests <em>in motion.</em></h1>
        <p>Choose a Dragon, then play through its simulated balance history. Each test starts with {balanceText(curve[0])}.</p>
        <div className="replay-switch" role="group" aria-label="Select a backtest">
          {Object.entries(testMarkets).map(([key,market],i)=><button key={key} aria-pressed={key===model} onClick={()=>{
            if (model!==key) { seek(4); onModel(key); }
          }}>
            <span>0{i+1}</span>{BACKTEST_DATA[key].title.split(' EA')[0]}<small>{market}</small><ChevronRight size={17}/>
          </button>)}
        </div>
      </div>
      <div className="test-player">
        <div className="replay-result">
          <div>
            <span>Simulated balance · USD</span>
            <output>{balance}</output>
          </div>
          <div>
            <span>{date(cursor)}</span>
            <b>{change>0?'+':''}{change.toFixed(1)}%</b>
            <small>since start</small>
          </div>
        </div>
        <div className="film">
          <div className="balance-ticks" aria-hidden="true">
            {[40,30,20,10].map(value=><span key={value} style={{top:(248-value*5)/2.48+'%'}}>${value}k</span>)}
          </div>
          <svg viewBox="0 0 600 248" preserveAspectRatio="none" aria-hidden="true" key={model}>
            <defs><linearGradient id="replay-light" x2="0" y2="1">
              <stop stopColor="#4baf7f" stopOpacity=".46"/><stop offset="1" stopColor="#85c19b" stopOpacity=".04"/>
            </linearGradient></defs>
            {points.map(([a],i)=><path key={i} stroke="#31795a2e" strokeDasharray="3 6" d={'M'+a+' 0V248'}/>)}
            {[48,98,148,198,247].map(row=><path key={row} stroke="#31795a28" d={'M0 '+row+'H600'}/>)}
            <polyline points={points.join(' ')} fill="none" stroke="#729988" strokeDasharray="6 5" strokeWidth="2"/>
            <polygon points={'0,248 '+history+' '+x+',248'} fill="url(#replay-light)"/>
            <polyline points={history} fill="none" stroke="#116747" strokeWidth="3.5" strokeLinejoin="round"/>
            {points.slice(0,cursor).map(([cx,cy],i)=><circle key={i} cx={cx} cy={cy} r="4" fill="#16704f" stroke="white" strokeWidth="1.5"/>)}
            <path d={'M'+x+' '+y+'V248'} stroke="#986b35" strokeWidth="1.8"/>
          </svg>
          <i style={{left:x/6+'%',top:y/2.48+'%'}}/>
          <input type="range" min="0" max={last} value={cursor} onChange={event=>seek(+event.target.value)}
            aria-label="Sample balance history" aria-valuetext={date(cursor)+' · '+balance}/>
        </div>
        <div className="film-ends"><span>{date(0)}</span><span>{date(Math.floor(last/2))}</span><span>{date(last)}</span></div>
        <div className="film-actions">
          <button onClick={()=>{if(end) setCursor(0); setPlaying(!playing)}}>
            {playing?<Pause size={16}/>:end?<RotateCcw size={16}/>:<Play size={16}/>}
            {playing?'Pause':end?'Replay':'Play test'}
          </button>
          <div>
            <button aria-label="Previous balance" disabled={cursor===0} onClick={()=>seek(cursor-1)}><ArrowLeft size={17}/></button>
            <span>{cursor+1} / {curve.length}</span>
            <button aria-label="Next balance" disabled={end} onClick={()=>seek(cursor+1)}><ArrowRight size={17}/></button>
          </div>
        </div>
        <small>Drag across the chart to inspect a sample. Live results may differ.</small>
      </div>
    </div>
  </section>;
}

export function ReturnsCalendar({ records, months }) {
  const [index,setIndex]=useState(0);
  const record=records[index];
  return <section className="cover almanac">
    <div className="wrap">
      <div className="bound-calendar">
        <div className="binding" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i}/>)}</div>
        <LeafThrough label="sample year" change={step=>setIndex((index-step+records.length)%records.length)}>{record.year}</LeafThrough>
        <div className="calendar-grid" key={record.year}>{record.months.map((value,i)=>
          <div key={months[i]} className={Number(value)<0?'negative-month':''}>
            {months[i]}<b>{value===null?'—':value+'%'}</b></div>)}</div>
      </div>
      <div><span className="imprint">Sample trading records</span><h1>Month by<br/><em>month.</em></h1>
        <p>Turn the page to compare sample years. Amber marks losing months. A dash means the record is incomplete.</p>
      </div>
    </div>
  </section>;
}

export function AccuracyCover({ wins, setWins, rr, expectancy }) {
  return <section className="cover hundred">
    <div className="wrap">
      <div><span className="imprint">Win rate simulator</span><h1>Out of <em>100 trades.</em></h1>
        <p>Each bead represents one trade. Change the number of wins and see what happens when each win earns {rr} times the amount risked.</p></div>
      <div className="beads" aria-hidden="true">
        {Array.from({length:100},(_,i)=><i key={i} className={i<wins?'win-bead':''}/>)}
      </div>
      <div className="win-scale">
        <label htmlFor="hit-count">{wins} wins</label><b>{100-wins} losses</b>
        <input id="hit-count" type="range" min="35" max="80" value={wins} onChange={e=>setWins(+e.target.value)} aria-label="Number of winning trades"/>
        <output>Average per trade <strong>{expectancy}R</strong></output>
        <small>1R is the amount risked on a trade. This example excludes costs.</small>
      </div>
    </div>
  </section>;
}

export function TicketDesk({ trades }) {
  const [index,setIndex]=useState(0);
  const t=trades[index];
  return <section className="cover ticket-desk">
    <div className="wrap">
      <div className="ledger-title"><span className="imprint">Trading history　/　Sample ledger</span>
        <h1>Inside <em>a trade.</em></h1>
        <LeafThrough label="sample ticket" change={step=>setIndex((index+step+trades.length)%trades.length)}>Ticket {t.id}</LeafThrough>
      </div>
      <div className="paper-ticket" key={t.id}>
        <div><small>{t.ea}</small><b>{t.pair}</b>{t.side} · {t.lots} lots</div>
        <div><small>{t.date} UTC</small><b>{t.entry} → {t.exit}</b>{t.note}</div>
        <div><small>Net P&amp;L</small><b>{t.net}</b><i/></div>
      </div>
      <p>Browse individual example tickets or search the journal below.</p>
    </div>
  </section>;
}
