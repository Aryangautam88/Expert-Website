import React, { useState } from 'react';
import { ArrowUpRight, ChartNoAxesCombined } from 'lucide-react';
import { Reviews } from './Reviews';
import { DragonStories } from './DragonSections';
import { BotFinder, PricingExtras, ResultsExplorer, ReviewStudio } from './Features';
import { SessionDemo } from './SessionDemo';
import { Story } from './Editorial';
import { Projection } from './Projection';
import { BACKTEST_DATA, EA_PRODUCTS } from '../data/siteData';
import { PageHero } from './PageShared';

const plans = [
  { name: 'Single Advisor', price: '$290', scope: 'Gold Dragon EA or Jade Dragon EA', details: 'Choose a gold or major-currency strategy and confirm the correct MetaTrader version before licensing.' },
  { name: 'Advisor Suite', price: '$540', scope: 'All three Expert Advisors', details: 'Compare gold, major currencies and the Shadow Dragon strategy under one bundle.' },
  { name: 'Custom Build', price: 'By quote', scope: 'Strategy specification and development', details: 'Bring your entry, exit and exposure rules so we can scope a MetaTrader build.' },
];

function PerformancePreview({ planIndex }) {
  const [selected, setSelected] = useState(0);
  const reports = [BACKTEST_DATA.XAUUSD, BACKTEST_DATA.FX_MAJORS, BACKTEST_DATA.SHADOW_PROP];
  const report = reports[selected];
  const monthly = (report.curve.at(-1) / report.curve[0]) ** (1 / report.months) - 1;
  const metrics = [
    ['Win rate', report.winRate],
    ['Monthly return (compounded average)', (monthly * 100).toFixed(2) + '%'],
    ['Maximum equity drawdown', report.kpis[2][1]],
    ['Closed trades', report.kpis[3][1]],
  ];
  if (planIndex === 2) return <article className="sh-panel">
    <h3>Define your test criteria</h3>
    <p>Choose a date range, trading costs and risk settings before testing. Ask for the trade log alongside win rate, average monthly return and maximum drawdown.</p>
    <a className="btn btn-ghost" href="#how">How custom builds work</a>
  </article>;
  return <article className="sh-panel">
    <h3>Sample backtest</h3>
    <div className="sh-options" role="group" aria-label="Sample strategy">
      {Object.values(EA_PRODUCTS).slice(0, planIndex === 0 ? 2 : 3).map((product, i) =>
        <button key={product.id} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{product.name.replace(/ EA$/, '')}</button>
      )}
    </div>
    <dl className="sh-metrics" aria-live="polite">
      {metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <p>Illustrative {report.months}-month simulation for one advisor. Live performance can differ.</p>
    <a className="tlink" href="#backtesting">See sample reports <ArrowUpRight size={18} /></a>
  </article>;
}

export function PlanSelector() {
  const [index, setIndex] = useState(0);
  const plan = plans[index];
  return <section className="sec sh-store plan-section">
    <div className="wrap">
      <div className="sec-head">
        <h2>Choose your <span className="grad">plan.</span></h2>
        <p className="lede">Start with one advisor, explore all three or automate a strategy of your own.</p>
      </div>
      <div className="sh-options plan-tabs" role="group" aria-label="License plans">
        {plans.map((item, position) => <button key={item.name} type="button" aria-pressed={index === position} onClick={() => setIndex(position)}>{item.name}</button>)}
      </div>
      <div className="sh-split plan-layout">
        <article className="sh-panel plan-price" key={plan.name}>
          <h3>{plan.name}</h3>
          <strong className="sh-amount">{plan.price}</strong>
          <strong>{plan.scope}</strong>
          <p>{plan.details}</p>
          <a className="btn btn-gold" href="#relationship-manager">Ask about this plan <ArrowUpRight aria-hidden="true" /></a>
        </article>
        <PerformancePreview key={index} planIndex={index} />
      </div>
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
  results: {
    label: 'Results', title: 'Read beyond the', accent: 'win rate.',
    intro: 'A meaningful performance report pairs its returns with drawdown, sample size and realistic trading costs. Published live results are pending verification.',
    cards: [
      ['Win rate', 'The percentage of closed trades that finished in profit. Compare it with average win, average loss and the number of trades.'],
      ['Average return', 'A summary of gains and losses over a stated period. Look for the dates, currency, fee assumptions and whether the value is compounded.'],
      ['Maximum drawdown', 'The largest observed decline from an equity peak. Check whether the report includes open positions and how it handles gaps.'],
    ],
    link: ['#backtesting', 'Explore the sample backtests'],
  },
  testimonials: {
    label: 'Reviews', title: 'What makes a', accent: 'useful review?',
    intro: 'Browse illustrative reviews, explore why an order might be skipped and send us your own experience with a Dragon.',
    cards: [
      ['Setup experience', 'Tell us which MetaTrader version and broker you used and whether installation and symbol mapping went smoothly.'],
      ['Day-to-day operation', 'Describe what happened during normal sessions, volatile periods and any interruptions to your terminal.'],
      ['Support and follow-up', 'Share the questions you raised, what changed afterward and what future users should check first.'],
    ],
    link: ['#tutorials', 'Explore setup tutorials'],
  },
  terms: {
    label: 'Terms of service', title: 'Licensing and', accent: 'service terms.',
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
    <PageHero current="About" title="Our story begins" accent="with a question." lede="When would you skip a trade? At Shenron Global, the answer shapes how we build every Expert Advisor for MetaTrader." />
    <Story />
  </div>;
  if (page === 'pricing') {
    return <div className="page" data-page={page}>
      <PageHero current="Pricing" title="Find the right" accent="EA license." lede="Choose a single Dragon, license the full suite or commission a custom build. Estimate your first year with hosting and any eligible broker discount." />
      <PlanSelector />
      <PricingExtras plans={plans} />
    </div>;
  }
  if (page === 'bots') {
    return <div className="page" data-page={page}>
      <PageHero current="Bots" title="Meet the" accent="three Dragons." lede="Gold follows a single market, Jade tracks major currency pairs and Shadow watches account limits. Explore how each advisor makes a decision." />
      <BotFinder />
      <DragonStories />
      <SessionDemo />
    </div>;
  }
  const content = editorial[page];
  return <div className="page" data-page={page}>
    <PageHero current={content.label} title={content.title} accent={content.accent} lede={content.intro} />
    {page === 'testimonials' && <><Reviews standalone /><ReviewStudio /></>}
    {page === 'results' && <ResultsExplorer />}
    {page === 'results' && (
      <section className="sp-sec">
        <div className="wrap sh-split">
          <PerformancePreview planIndex={1} />
          <article className="sh-panel sh-offer">
            <ChartNoAxesCombined aria-hidden="true" />
            <h2>Look inside a trading month.</h2>
            <p>A green month can hide a difficult week. Compare monthly returns with individual entries and exits to see how the account moved between those dates.</p>
            <div className="row">
              <a className="btn btn-gold" href="#verified-records">Sample monthly returns</a>
              <a className="btn btn-ghost" href="#accuracy">Test win rates</a>
            </div>
          </article>
        </div>
      </section>
    )}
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
