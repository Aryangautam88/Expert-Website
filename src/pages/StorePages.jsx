import React, { useState } from 'react';
import { Results } from './Results';
import { ArrowUpRight } from 'lucide-react';
import { Feedback } from './Feedback';
import { BotCatalog, Pricing } from './Features';
import { StrategyTesting } from './StrategyTesting';
import { SessionDemo } from './SessionDemo';
import { Story } from './Editorial';
import { Projection } from './Projection';
import { DragonArt } from './DragonSections';
import { advisorReport } from '../data/advisorReport';
import { EA_PRODUCTS, LICENSE_PLANS as plans } from '../data/siteData';
import { PageHero } from './PageShared';

const advisors = Object.values(EA_PRODUCTS);

function PlanDetails({ product }) {
  if (!product) return <article className="sh-panel">
    <span className="imprint">Custom development</span>
    <h3>Bring your trading rules</h3>
    <p>A custom quote depends on the number of symbols, timeframes, indicators and order types the EA needs to handle.</p>
    <p>Send an annotated chart with the rules for sizing and closing a position. Include your preferred MetaTrader version so the desk can scope the build.</p>
    <a className="tlink" href="#how">Explore the process <ArrowUpRight size={18}/></a>
  </article>;
  const report = advisorReport(product.id);
  const rows = [
    ['Avg. monthly return', report.monthly],
    ['Win rate', report.winRate],
    ['Max. equity drawdown', report.drawdown],
    ['Minimum capital', report.capital],
    ['Risk per trade', product.presets.Balanced.risk + ' · Balanced'],
    ['Markets', product.specs[0][1].split(' (')[0]],
    ['Timeframe', product.interval],
    ['Platforms', product.specs[2][1]],
  ];
  return <article className="sh-panel plan-details">
    <div className="plan-identity">
      <div><span className="imprint">{product.market}</span><h3>{product.name}</h3></div>
      <DragonArt product={product}/>
    </div>
    <div className="simulation-label">Sample backtest · {report.months} months</div>
    <dl className="sh-metrics">{rows.map(([label,value])=>
      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <a href={report.url} className="tlink">See simulation details <ArrowUpRight size={17}/></a>
  </article>;
}

export function PlanSelector() {
  const [index, setIndex] = useState(0);
  const [suite, setSuite] = useState(false);
  const product = advisors[index];
  const suiteOnly = product?.id === 'ea-03';
  const plan = !product ? plans[2] : plans[Number(suiteOnly || suite)];
  return <section className="sec sh-store plan-section">
    <div className="wrap">
      <div className="sec-head">
        <h2>Choose your <span className="grad">plan.</span></h2>
        <p className="lede">Select an advisor to compare its trading rules, sample results and monthly license options.</p>
      </div>
      <div className="sh-options plan-tabs" role="group" aria-label="Select an advisor">
        {[...advisors.map(item=>item.name.replace(/ EA$/, '')),plans[2].name].map((name,i)=>
          <button key={name} aria-pressed={index===i} onClick={()=>setIndex(i)}>{name}</button>)}
      </div>
      <div className="sh-split plan-layout" aria-live="polite">
        <PlanDetails key={index} product={product}/>
        <article className="sh-panel plan-price">
          {product && !suiteOnly && <div className="sh-options" role="group" aria-label="License coverage">
            {plans.slice(0,2).map((item,i)=><button key={item.topic} aria-pressed={plan===item} onClick={()=>setSuite(i===1)}>{item.name}</button>)}
          </div>}
          <div className="price-body" key={plan.topic}>
            <span className="imprint">{plan.monthly ? plan.name + ' · USD' : 'Custom development'}</span>
            <strong className="sh-amount">{plan.monthly ? <>${plan.monthly} <small>/ month</small></> : 'By quote'}</strong>
            {plan.topic==='single' && <p className="partner-rate"><b>${plan.monthly/2} / month</b> with the eligible partner broker discount</p>}
            <h3>{plan.topic==='single' ? product.name : plan.scope}</h3>
            <p>{plan.topic==='single' ? 'Choose MT4 or MT5 for your selected advisor. Hosting is optional and billed separately.' : plan.details}</p>
            <p className="price-note">Ask the desk to confirm account limits, setup support and update terms before payment.</p>
          </div>
          <a className="btn btn-gold" href={'#contact/'+plan.topic}>{plan.monthly?'Request license':'Request a quote'} <ArrowUpRight size={18}/></a>
        </article>
      </div>
      {product && <p className="catalog-note">Simulated returns use a compounded monthly average. Live trading involves risk and can result in losses.</p>}
    </div>
  </section>;
}

export function HomeCalculator() {
  return (
    <section className="sec sh-store">
      <div className="wrap">
        <div className="sec-head">
          <h2>Return <span className="grad">calculator.</span></h2>
          <p className="lede">Play through a scenario or drag across the chart to see when each milestone unlocks. Returns are hypothetical and exclude fees and taxes.</p>
        </div>
        <Projection />
      </div>
    </section>
  );
}

const editorial = {
  terms: {
    label: 'Terms of service', title: 'Terms of', accent: 'service.',
    intro: 'Final terms are pending publication. Request written terms for your license, support and any promotion before paying.',
    cards: [
      ['License scope', 'Confirm which advisor, MetaTrader version, account and devices the license covers, and whether account transfers are available.'],
      ['Delivery and support', 'Confirm what files and setup assistance are included, how updates are delivered and how to request help.'],
      ['Payments and promotions', 'Confirm the final price, refund terms and any broker-offer eligibility in writing before making a payment.'],
    ],
    link: ['#relationship-manager', 'Request written terms'],
  },
};

export function StorePage({ page }) {
  if (page === 'about') return <div className="page" data-page={page}>
    <Story />
  </div>;
  if (page === 'pricing') return <div className="page" data-page={page}><Pricing /></div>;
  if (page === 'bots') return <div className="page" data-page={page}>
    <BotCatalog />
    <SessionDemo />
    <StrategyTesting/>
  </div>;
  if (page === 'testimonials') return <div className="page" data-page={page}><Feedback /></div>;
  if (page === 'results') return <div className="page" data-page={page}>
    <Results/>
  </div>;
  const content = editorial[page];
  return <div className="page" data-page={page}>
    <PageHero current={content.label} title={content.title} accent={content.accent} lede={content.intro} />
    <section className="sp-sec sh-store">
      <div className="wrap">
        <div className="sh-grid">
          {content.cards.map(([title, detail]) => (
            <article className="sh-panel" key={title} data-r>
              <h2>{title}</h2>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        {content.link && <a className="btn btn-gold sh-follow" href={content.link[0]}>{content.link[1]}</a>}
      </div>
    </section>
  </div>;
}
