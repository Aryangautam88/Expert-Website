import { AdvisorHeading } from './AdvisorSymbol';
import { ArrowUpRight } from 'lucide-react';
import { advisors, RISK_LABEL } from '../data/siteData';
import { PriceRows } from './Pricing';

export function CompareEasPage() {
  return <div className="page" data-page="compare-eas">
    <section className="sg-section sg-top sg-paper"><div className="sg-width">
      <span className="imprint">All markets · USD</span><h1>Compare <em>advisors.</em></h1>
      <p>All three use {RISK_LABEL} risk per trade. Choose by market, trading rules and platform.</p>
      <div className="sg-three">
        {advisors.map(p => <article key={p.id} className="sg-price" data-market={p.id}>
          <AdvisorHeading product={p}/>
          <dl className="sg-facts">
            <div><dt>Symbols</dt><dd>{p.symbols}</dd></div>
            <div><dt>Platform</dt><dd>{p.platforms.join(' & ')}</dd></div>
            <div><dt>Charts</dt><dd>{p.interval}</dd></div>
            <div><dt>Entry</dt><dd>{p.entry}</dd></div>
            <div><dt>Filter</dt><dd>{p.filter}</dd></div>
          </dl>
          <PriceRows product={p}/>
          <a className="btn btn-gold" href={'#pricing/'+p.id}>Review plan <ArrowUpRight size={17}/></a>
        </article>)}
      </div>
    </div></section>
  </div>;
}
