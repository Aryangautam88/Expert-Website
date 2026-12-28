import { Results } from './Results';
import { BotCatalog } from './Features';
import { Pricing, HomePricing } from './Pricing';
import { SetupGuide } from './SetupGuide';
import { SessionDemo } from './SessionDemo';
import { Story } from './Editorial';
import { Projection } from './Projection';
import { PageHero } from './PageShared';

export function PlanSelector() {
  return <HomePricing/>;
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
    intro: 'All three advisors are in development. A quote request records your interest and creates no order or payment obligation. We’ll supply full license terms before any sale.',
    cards: [
      ['License scope', 'Confirm which advisor, MetaTrader version, account and devices the license covers, and whether account transfers are available.'],
      ['Partner discount', 'Approved partner accounts receive 50% off each monthly, quarterly or yearly EA license. The discount excludes broker fees, trading costs and external hosting.'],
      ['Account data', 'We store your name, email, password hash and session records to run your account. Support requests and feedback are saved in our inbox. We use your broker, region and trading account ID to review eligibility. Contact support to request a correction or deletion.'],
      ['Delivery and support', 'Confirm what files and setup assistance are included, how updates are delivered and how to request help.'],
      ['Payments and refunds', 'The site does not collect payments. Confirm the final price, billing period and refund terms before purchasing.'],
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
    <SetupGuide/>
  </div>;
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
