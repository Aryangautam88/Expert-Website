import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const guide = 'https://www.metatrader5.com/en/terminal/help/algotrading/';

function ForwardPeriod() {
  const [fraction, setFraction] = useState(3);
  const reserved = 24 / fraction;
  const first = 24 - reserved;
  return <section className="sec test-window">
    <div className="wrap">
      <div>
        <span className="imprint">MT5 Strategy Tester</span>
        <h2>How does it handle <em>unseen data?</em></h2>
        <p>A setting that works on familiar prices may struggle in a different market. A forward test keeps the last part of the price history separate while the EA’s settings are chosen.</p>
        <p>Imagine you have two years of prices to test Jade’s entry filter. Change how much history you reserve to see which months the filter hasn’t seen.</p>
        <a className="tlink" href={guide+'testing'} target="_blank" rel="noreferrer">Forward testing in MT5 <ArrowUpRight size={16}/></a>
      </div>
      <div className="window-print">
        <div className="imprint">Reserve for forward testing</div>
        <div className="sh-options" role="group" aria-label="Fraction to reserve">
          {[2,3,4].map(n=><button key={n} aria-pressed={fraction===n} onClick={()=>setFraction(n)}>1 / {n}</button>)}
        </div>
        <div className="month-blocks" aria-hidden="true">
          {Array.from({ length:24 },(_,i)=><span key={i} data-reserve={i>=first}>{i+1}</span>)}
        </div>
        <div className="month-key" aria-live="polite">
          <div><b>Months 1–{first}</b>Compare settings</div>
          <div><b>Months {first+1}–24</b>Forward test</div>
        </div>
        <p>Keep the filter unchanged for the final {reserved} months. If you use those months to tune it again, you’ll need a fresh period to test it.</p>
      </div>
    </div>
  </section>;
}

function ProfitFactor() {
  const [loss,setLoss] = useState(90);
  const grossWin = 6 * 80;
  const grossLoss = 4 * loss;
  const net = grossWin - grossLoss;
  return <section className="sec factor-study">
    <div className="wrap">
      <div>
        <span className="imprint">Reading a report</span>
        <h2>Six winners. <em>A loss?</em></h2>
        <p>In this example, six trades earn $80 each. Four lose money. Move the average loss and watch the outcome change while the win rate stays at 60%.</p>
        <p>Profit factor divides gross profits by the size of gross losses. At 1.00 they cancel out. This illustration excludes fees.</p>
        <a className="tlink" href={guide+'testing_report'} target="_blank" rel="noreferrer">MT5 report definitions <ArrowUpRight size={16}/></a>
      </div>
      <div className="factor-sheet">
        <label>Average loss per losing trade <b>${loss}</b>
          <input type="range" min="30" max="200" step="5" value={loss} style={{'--p': (loss-30)/170*100+'%'}} onChange={e=>setLoss(Number(e.target.value))}/>
        </label>
        <div className="factor-bars">
          <div>Gross profit <b>${grossWin}</b></div>
          <i style={{width:grossWin/8+'%'}}/>
          <div>Gross loss <b>${grossLoss}</b></div>
          <i style={{width:grossLoss/8+'%'}}/>
        </div>
        <div className="factor-total" aria-live="polite">
          <div>Profit factor<strong>{(grossWin/grossLoss).toFixed(2)}</strong></div>
          <div>Net result<strong>{net<0?'−':net>0?'+':''}${Math.abs(net)}</strong></div>
        </div>
      </div>
    </div>
  </section>;
}

export function StrategyTesting() {
  return <><ForwardPeriod/><ProfitFactor/></>;
}
