import { TradeBreakdown, LogReader } from './BuyerSections';
import { useState } from 'react';
import { ArrowUpRight, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Feedback } from './Feedback';
import { Engraving, Explore } from './Covers';
import { trades } from '../data/sampleTrades';

const signedUSD = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', signDisplay: 'always' });
const peak = Math.max(...trades.map(t=>Math.abs(t.net)));

function JournalCover() {
  const trade = trades.at(-1);
  return <section className="cover journal-cover">
    <div className="wrap">
      <div className="journal-title">
        <span className="imprint">Shenron　/　Trading journal</span>
        <h1>Results &amp;<br/><em>feedback.</em></h1>
        <p>Explore simulated EA trades, then share what you saw in your own MetaTrader session.</p>
        <div className="cover-links">
          <Explore>Explore sample trades <ArrowDown/></Explore>
          <Explore target="#session-review" className="write-review">Share feedback <ArrowDown/></Explore>
        </div>
      </div>
      <div className="dispatch" aria-hidden="true">
        <div className="envelope">
          <div className="dispatch-note">
            <span>EA</span>
            <svg viewBox="0 0 200 40" fill="none" stroke="currentColor"><path pathLength="1" d="M3 29 Q30 -9 37 6 T21 25 Q52 11 38 25 T77 16 T92 21 L152 8 Q108 30 181 22"/></svg>
          </div>
          <div className="dispatch-slip">
            <div>Sample trade <span>{trade.id}</span></div>
            <strong>{trade.ea}</strong>
            <p>{trade.pair}　/　{trade.side}　/　{trade.lots} lots</p>
            <div className="dispatch-prices">
              <span>Entry<b>{trade.entry}</b></span>
              <span>Exit<b>{trade.exit}</b></span>
            </div>
          </div>
          <div className="dispatch-fold"><Engraving count={48}/></div>
          <div className="dispatch-seal">S</div>
        </div>
      </div>
    </div>
  </section>;
}

export function Results() {
  const [selected,select] = useState(trades.length-1);
  const trade = trades[selected];
  const net = trade.net;
  const count = trades.length;
  return <>
    <JournalCover/>
    <section className="trade-record">
      <div className="wrap">
        <div className="record-heading">
          <div><span className="imprint">Sample ledger　/　USD</span>
            <h2>Inside a <em>trade.</em></h2></div>
          <p>Choose a bar to see how the entry and exit shaped each result. All {count} trades are simulated. Verified live results are unavailable.</p>
        </div>
        <div className="record-spread">
          <div className="record-graph">
            <div className="record-key"><strong>Net result per trade</strong><span>USD</span></div>
            <div className="record-columns" role="group" aria-label="Inspect simulated trades">
              {trades.map((t,i)=><button key={t.id} aria-pressed={i===selected} className={t.net<0?'debit':''}
                onClick={()=>select(i)} aria-label={t.ea+' trade '+t.id+' net '+signedUSD.format(t.net)}>
                <i style={{'--bar': (53*Math.abs(t.net)/peak)+'%','--seq':i}}/>
                <span>{String(i+1).padStart(2,'0')}</span>
              </button>)}
            </div>
          </div>
          <div className="record-detail">
            <div className="record-key">
              <span>Trade {String(selected+1).padStart(2,'0')} / {String(count).padStart(2,'0')}</span>
              <div><button aria-label="Previous trade" onClick={()=>select((selected+count-1)%count)}><ChevronLeft/></button>
                <button aria-label="Next trade" onClick={()=>select((selected+1)%count)}><ChevronRight/></button></div>
            </div>
            <div key={trade.id} aria-live="polite">
              <h3>{trade.ea}</h3>
              <output key={trade.id} className={net<0?'debit':''}>{signedUSD.format(net)}</output>
              <dl>
                <div><dt>Order</dt><dd>{trade.side} · {trade.pair}</dd></div>
                <div><dt>Entry → Exit</dt><dd>{trade.entry} → {trade.exit}</dd></div>
                <div><dt>Position</dt><dd>{trade.lots} lots</dd></div>
              </dl>
              <p>{trade.side==='SELL'?'A sell order gains when the exit is below the entry.':'A buy order gains when the exit is above the entry.'}</p>
            </div>
          </div>
        </div>
        <nav className="record-links" aria-label="Performance reports">
          <a href={'#'+trade.productId}>View {trade.ea} <ArrowUpRight/></a>
          <a href={'#backtesting/'+trade.productId}>Market backtest <ArrowUpRight/></a>
          <a href="#compare-eas">Compare advisors <ArrowUpRight/></a>
        </nav>
      </div>
    </section>
    <TradeBreakdown/>
    <LogReader/>
    <Feedback/>
  </>;
}
