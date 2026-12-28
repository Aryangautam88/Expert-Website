import { TradingPreview } from './TradingPreview';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import { advisors, RISK_LABEL } from '../data/siteData';
import { SocialLinks } from './SocialLinks';
import { AdvisorSymbol } from './AdvisorSymbol';
import { PriceRows } from './Pricing';

const support = 'support@shenronglobal.ae';

export function BotCatalog() {
  return <>
    <TradingPreview advisors={advisors}/>
    <section className="sg-section sg-paper">
      <div className="sg-width">
        <div className="sg-heading">
          <div><span className="imprint">Trading rules &amp; licenses</span><h2>Three <em>strategies.</em></h2></div>
          <a className="tlink" href="#compare-eas">Compare specifications <ArrowUpRight/></a>
        </div>
        <div className="sg-three">{advisors.map(p =>
          <article className="sg-bot" data-market={p.id} key={p.id}>
            <a href={'#'+p.id}>
              <AdvisorSymbol product={p}/>
              <span className="imprint">{p.market}　/　{p.interval}</span>
              <h3>{p.name} <ArrowUpRight/></h3>
            </a>
            <p>{p.summary}</p>
            <b>{p.platforms.join(' & ')} · {RISK_LABEL} risk per trade</b>
            <PriceRows product={p}/>
            <div className="sg-actions">
              <a className="btn btn-gold" href={'#'+p.id}>View strategy</a>
              <a className="tlink" href={'#pricing/'+p.id}>Plans <ArrowUpRight size={16}/></a>
            </div>
          </article>)}</div>
      </div>
    </section>
  </>;
}

export function ContactChannels() {
  return <section className="sec channel-list"><div className="wrap">
      <h2>Choose a channel.</h2>
      <a href={`mailto:${support}`}><Mail /><span><b>Email the support desk</b>{support}</span><ArrowUpRight /></a>
      <SocialLinks />
      <a href="#disclosure"><ShieldCheck /><span><b>Check a suspicious request</b>Review the risks before sharing account information.</span><ArrowUpRight /></a>
    </div></section>;
}
