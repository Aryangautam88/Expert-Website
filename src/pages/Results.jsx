import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TRADE_LEDGER } from '../data/siteData';

const trades = [...TRADE_LEDGER].reverse();
const gain = trade => Number(trade.net.replace(/[$,]/g,''));
const peak = Math.max(...trades.map(t=>Math.abs(gain(t))));

export function Results() {
  const [selected,select] = useState(trades.length-1);
  const trade = trades[selected];
  const net = gain(trade);
  const count = trades.length;
  return <>
    <section className="cover trade-record">
      <div className="wrap">
        <div className="record-heading">
          <div><span className="imprint">Performance　/　Sample ledger</span>
            <h1>Trading <em>results.</em></h1></div>
          <p>Explore {count} simulated trades, including losses. Select a bar to inspect the order. Verified live results are not available yet.</p>
        </div>
        <div className="record-spread">
          <div className="record-graph">
            <div className="record-key"><strong>Net result per trade</strong><span>USD</span></div>
            <div className="record-columns" role="group" aria-label="Inspect simulated trades">
              {trades.map((t,i)=><button key={t.id} aria-pressed={i===selected} className={gain(t)<0?'debit':''}
                onClick={()=>select(i)} aria-label={t.ea+' trade '+t.id+' net '+t.net}>
                <i style={{'--bar': (53*Math.abs(gain(t))/peak)+'%','--seq':i}}/>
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
            <div aria-live="polite">
              <h2>{trade.ea}</h2>
              <output key={trade.id} className={net<0?'debit':''}>{trade.net}</output>
              <dl>
                <div><dt>Order</dt><dd>{trade.side} · {trade.pair}</dd></div>
                <div><dt>Entry → Exit</dt><dd>{trade.entry} → {trade.exit}</dd></div>
                <div><dt>Position</dt><dd>{trade.lots} lots</dd></div>
              </dl>
            </div>
          </div>
        </div>
        <nav className="record-links" aria-label="Performance reports">
          <a href="#trading-history">Full sample ledger <ArrowUpRight/></a>
          <a href="#backtesting">Replay a backtest <ArrowUpRight/></a>
          <a href="#verified-records">Monthly examples <ArrowUpRight/></a>
        </nav>
      </div>
    </section>
    <section className="report-reading wrap">
      <span className="imprint">Reading a report</span>
      <h2>What a winning trade <em>can’t tell you.</em></h2>
      <div>
        <article><b>01</b><h3>How deep was the decline?</h3>
          <p>A profitable exit can hide a large open loss. Look at the equity curve between entry and exit and compare the largest decline with the account’s drawdown limit.</p></article>
        <article><b>02</b><h3>Which costs were included?</h3>
          <p>Check the spread, commission and overnight fees used in the test. A strategy that takes frequent, small trades can be especially sensitive to changes in execution costs.</p></article>
        <article><b>03</b><h3>What did the EA skip?</h3>
          <p>A trade ledger shows executed orders. The MetaTrader Experts log can also show when a spread filter, session rule or equity limit blocked a setup.</p></article>
      </div>
      <a className="tlink" href="#bots">Explore the advisors <ArrowUpRight size={18}/></a>
    </section>
  </>;
}
