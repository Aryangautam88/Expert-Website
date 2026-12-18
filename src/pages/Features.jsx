import { TradingPreview } from './TradingPreview';
import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import { EA_PRODUCTS, LICENSE_PLANS } from '../data/siteData';
import { StrategyReport } from './AdvisorReport';
import { SocialLinks } from './SocialLinks';

const products = Object.values(EA_PRODUCTS);
const support = 'support@shenronglobal.ae';

export function BotCatalog() {
  const shelf = useRef(null);

  useLayoutEffect(() => {
    if (!window.ResizeObserver) return;
    const observer = new ResizeObserver(entries => {
      for (const { target, borderBoxSize } of entries) {
        const height = borderBoxSize?.[0]?.blockSize ?? target.offsetHeight;
        target.style.setProperty('--card-height', height + 'px');
      }
    });
    for (const card of shelf.current.children) observer.observe(card, { box: 'border-box' });
    return () => observer.disconnect();
  }, []);

  return <>
    <TradingPreview advisors={products}/>
    <section className="catalog wrap" aria-label="Advisor strategies">
      <div className="bot-shelf" ref={shelf}>
        {products.map((product, i) => {
          const shadow = product.id === 'ea-03';
          const name = product.name.split(' ')[0];
          const plan = LICENSE_PLANS[shadow ? 1 : 0];
          return <article id={'strategy-'+product.id} className="bot-listing" key={product.id} data-dragon={product.id}>
            <div className="listing-copy">
              <span className="imprint">0{i+1}　/　{product.market}</span>
              <h2>{name} <em>Dragon</em></h2>
              <p>{product.summary}</p>
              <dl className="listing-terminal">
                <div><dt>Markets</dt><dd>{product.specs[0][1].split(' (')[0]}</dd></div>
                <div><dt>Platform</dt><dd>{product.platforms.join(' & ')} · {product.interval}</dd></div>
                <div><dt>Balanced preset</dt><dd>{product.presets.Balanced.risk} risk per trade</dd></div>
              </dl>
              <a className="listing-price" href="#pricing"><b>${plan.monthly}</b> / month · {plan.name} <ArrowUpRight size={16}/></a>
              <div className="listing-actions">
                <a className="btn btn-gold" href={'#contact/'+product.id}>Request demo <ArrowUpRight size={17}/></a>
                <a className="tlink" href={'#'+product.id}>View strategy <ArrowUpRight size={17}/></a>
              </div>
            </div>
            <StrategyReport product={product}/>
          </article>;
        })}
      </div>
      <div className="catalog-compare">
        <a className="tlink" href="#compare-eas">Compare all three advisors <ArrowUpRight size={18}/></a>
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
