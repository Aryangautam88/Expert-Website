import { PricingCover } from './Covers';
import { TradingPreview } from './TradingPreview';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileCheck2, SlidersHorizontal, ChartCandlestick, Mail, ShieldCheck } from 'lucide-react';
import { EA_PRODUCTS, LICENSE_PLANS, VPS_PLANS } from '../data/siteData';
import { AdvisorReport } from './AdvisorReport';
import { MarketEngraving } from './MarketEngraving';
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
              <div className="listing-index">
                <div>
                  <span className="imprint">EA 0{i+1}　/　{product.market}</span>
                  <h2>{name} <em>Dragon</em></h2>
                </div>
                <MarketEngraving id={product.id}/>
              </div>
              <p>{product.summary}</p>
              <dl>
                <div><dt>Markets</dt><dd>{product.specs[0][1].split(' (')[0]}</dd></div>
                <div><dt>Platform</dt><dd>{shadow?'MT5 native':'MT4 & MT5'}</dd></div>
                <div><dt>Timeframe</dt><dd>{product.interval}</dd></div>
                <div><dt>Risk per trade</dt><dd>{product.presets.Balanced.risk} · Balanced</dd></div>
              </dl>
              <a className="listing-price" href="#pricing"><span><b>${plan.monthly}</b> / month</span> {plan.name} <ArrowUpRight size={16}/></a>
              <div className="listing-actions">
                <a className="btn btn-gold" href={'#contact/'+product.id}>Request demo <ArrowUpRight size={17}/></a>
                <a className="tlink" href={'#'+product.id}>View strategy <ArrowUpRight size={17}/></a>
              </div>
            </div>
            <AdvisorReport product={product}/>
          </article>;
        })}
      </div>
      <div className="catalog-compare">
        <a className="tlink" href="#compare-eas">Compare all three advisors <ArrowUpRight size={18}/></a>
      </div>
    </section>
  </>;
}

export function Pricing() {
  const [index, setIndex] = useState(0);
  const [discount, setDiscount] = useState(false);
  const [hosting, setHosting] = useState(0);
  const plan = LICENSE_PLANS[index];
  const saving = index === 0 && discount ? plan.monthly / 2 : 0;
  const total = plan.monthly - saving + hosting;
  return <>
    <PricingCover onSelect={setIndex}/>
    <section className="sec feature budget"><div className="wrap">
      <div className="feature-intro">
        <span className="eyebrow">EA pricing · USD</span>
        <h2 className="estimator-title">Plan your setup.</h2>
        <div className="sh-options" role="group" aria-label="Choose a plan">
          {LICENSE_PLANS.map((item, i) => <button key={item.name} aria-pressed={i === index} onClick={() => setIndex(i)}>{item.name}</button>)}
        </div>
        <h2>{plan.scope}</h2>
        <p>{plan.details}</p>
        {plan.monthly ? <>
          <label>Optional VPS hosting
            <select value={hosting} onChange={event => setHosting(Number(event.target.value))}>
              <option value={0}>Use my own computer</option>
              {VPS_PLANS.map(item => <option key={item.name} value={item.monthly}>{item.name} · ${item.monthly} / month</option>)}
            </select>
          </label>
          {index === 0 && <label className="discount-line"><input type="checkbox" checked={discount} onChange={event => setDiscount(event.target.checked)} />Preview the 50% partner broker discount</label>}
          <a className="tlink" href="#vps">Compare hosting options <ArrowUpRight size={16} /></a>
        </> : <a className="tlink" href="#how">See the development process <ArrowUpRight size={16} /></a>}
      </div>
      <article className="receipt" aria-live="polite">
        <span className="eyebrow"><ChartCandlestick size={19} /> {plan.name}</span>
        {plan.monthly ? <>
          <strong key={total}>${total} <small>/ month</small></strong>
          <dl className="sh-metrics">
            {(saving > 0 || hosting > 0) && <div><dt>EA license</dt><dd>${plan.monthly}</dd></div>}
            {saving > 0 && <div><dt>Partner saving</dt><dd>−${saving}</dd></div>}
            {hosting > 0 && <div><dt>Hosting</dt><dd>${hosting}</dd></div>}
            <div><dt>12 months at this rate</dt><dd>${(total * 12).toLocaleString('en-US')}</dd></div>
          </dl>
          <p>Estimate excludes trading costs and taxes. Confirm hosting rates and any broker offer before purchase.</p>
        </> : <>
          <strong>By quote</strong>
          <p>Project pricing depends on the number of markets, custom indicators and test cases. Include your preferred platform and whether you need source code.</p>
        </>}
        <a className="btn btn-gold" href={'#contact/' + plan.topic}>Request a quote <ArrowUpRight /></a>
      </article>
    </div></section>
    <section className="sec handoff"><div className="wrap">
      <h2>From your order to <span className="grad">a demo chart.</span></h2>
      <ol>{[
        [FileCheck2, 'Confirm the build', 'Send the platform version, account type and exact market symbol so the installation matches your terminal.'],
        [SlidersHorizontal, 'Load the preset', 'Place the advisor in the Experts folder. Open a demo chart and check the risk, trading window and account limits.'],
        [ChartCandlestick, 'Review the first session', 'Compare the Experts log with the chart. A skipped order should have an explanation you can trace to a rule.'],
      ].map(([Icon, title, text]) => <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </div></section>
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
