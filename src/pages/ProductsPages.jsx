import { usePrice } from '../session';
import { usd } from '../data/currency';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import { EA_PRODUCTS, RISK_LABEL } from '../data/siteData';
import { PriceRows } from './Pricing';
import { AdvisorSymbol } from './AdvisorSymbol';
import { TradeExample } from './TradingPreview';

export function ProductDetailPage({ productId }) {
  const priceFor = usePrice();
  const p = EA_PRODUCTS[productId];
  return <div className="page" data-page={p.id} data-market={p.id}>
    <section className="sg-section sg-top sg-tint advisor-intro">
      <div className="sg-width sg-pair">
        <div className="advisor-copy">
          <a className="imprint" href="#bots">← All bots　/　{p.market} · In development</a>
          <h1>{p.name.slice(0,-3)} <em>EA</em></h1>
          <p>{p.summary}</p>
          <dl className="sg-facts">
            <div><dt>Symbols</dt><dd>{p.symbols}</dd></div>
            <div><dt>Platform</dt><dd>{p.platforms.join(' & ')}</dd></div>
            <div><dt>Charts</dt><dd>{p.interval}</dd></div>
            <div><dt>Risk per trade</dt><dd>{RISK_LABEL}</dd></div>
          </dl>
          <div className="sg-actions">
            <a className="btn btn-gold" href={'#pricing/'+p.id}>Monthly plan · {usd.format(priceFor(p))} <ArrowUpRight size={18}/></a>
            <a className="tlink" href={'#backtesting/'+p.id}>Market backtest <MoveRight/></a>
          </div>
        </div>
        <AdvisorSymbol product={p}/>
      </div>
    </section>
    <section className="sg-section"><div className="sg-width">
      <span className="imprint">{p.entry}</span>
      <h2>How it <em>trades.</em></h2>
      <div className="sg-three">{p.steps.map(([title, text], i) =>
        <article className="sg-step" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      <TradeExample index={Number(productId.at(-1))-1} name={p.name}/>
    </div></section>
    <section className="sg-section sg-paper"><div className="sg-width sg-pair">
      <div><span className="imprint">{p.market} · USD</span><h2>License <em>options.</em></h2>
        <p>Compare the full fee for each period. Your trading balance stays separate from your license payment.</p>
        <a className="tlink" href="#compare-eas">Compare advisors <ArrowUpRight/></a></div>
      <div><PriceRows product={p}/><a className="btn btn-gold" href={'#pricing/'+p.id}>Choose a plan <ArrowUpRight size={17}/></a></div>
    </div></section>
  </div>;
}
