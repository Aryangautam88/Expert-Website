import { useState } from 'react';
import { ArrowUpRight, Server, MapPin, MonitorCheck, Wifi } from 'lucide-react';
import { channels } from '../data/channels';
import { EA_PRODUCTS } from '../data/siteData';

const dragons = Object.values(EA_PRODUCTS);

export function DragonArt({ product }) {
  return <div className="dragon-frame" data-dragon={product.id} aria-hidden="true">
    <div className="dragon-art" />
  </div>;
}

export function OurBots({ deckRef }) {
  return <section className="deck collection" ref={deckRef}>
    <div className="deck-pin">
      <div className="deck-text" aria-hidden="true">
        Gold Dragon <em>· Jade Dragon</em> ✦ Shadow Dragon <em>· Three EAs</em> ✦
      </div>
      <div className="deck-head">
        <span className="eyebrow">Our bots</span>
        <h2>Meet the <span className="grad">Dragons.</span></h2>
        <a className="tlink" href="#bots">Explore all three <ArrowUpRight size={18} /></a>
      </div>
      <div className="deck-cards">
        {dragons.map(product => (
          <a className="dragon-card" href={`#${product.id}`} key={product.id}>
            <DragonArt product={product} />
            <div className="dragon-caption">
              <h3>{product.name.replace(/ EA$/, '')} <ArrowUpRight /></h3>
              <strong>{product.traits}</strong>
              <p>{product.tagline}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>;
}

export function DragonStories() {
  return <div className="dragon-stories wrap">
    {dragons.map(product => (
      <section className="dragon-slide" key={product.id} data-dragon={product.id}>
        <DragonArt product={product} />
        <div>
          <span className="eyebrow">{product.badge}</span>
          <h2>{product.name.replace(/ EA$/, '')}</h2>
          <strong>{product.traits}</strong>
          <p className="dragon-meaning">{product.meaning}</p>
          <p>{product.desc}</p>
          <a className="btn btn-gold" href={`#${product.id}`}>Explore {product.name.replace(/ EA$/, '')} <ArrowUpRight /></a>
        </div>
      </section>
    ))}
  </div>;
}

const locations = [
  ['London', 'Europe', 'Check the server name for your European trading account. Compare London with the other regions your broker offers.'],
  ['New York', 'North America', 'For an account routed through New York, check the response time during the US session and again near rollover.'],
  ['Singapore', 'Asia Pacific', 'Confirm where your broker hosts the account. An Asian office can still route orders through a European server.'],
];

export function PartnerSections() {
  const [region, setRegion] = useState(0);
  const [city, zone, description] = locations[region];
  return <>
    <section className="sec broker-offer">
      <div className="wrap">
        <div className="offer-landscape">
          <div className="offer-content">
            <span className="eyebrow">Partner broker offer</span>
            <h2>Save <span className="grad">50%</span> on your EA.</h2>
            <p>Trade with our recommended broker to qualify for half off an eligible Expert Advisor license. Confirm your region, account type and offer terms before you sign up.</p>
            <a className="btn btn-gold" href="#contact">Check eligibility <ArrowUpRight /></a>
          </div>
          <div className="offer-math" data-r>
            <span>Example single license</span>
            <s>$290</s><strong>$145</strong>
            <span>With the partner discount</span>
          </div>
        </div>
      </div>
    </section>
    <section className="sec partner-hosting">
      <div className="wrap sh-split">
        <div>
          <span className="eyebrow">VPS partners</span>
          <h2>Close your laptop.<br /><span className="grad">Keep the terminal on.</span></h2>
          <p className="lede">A virtual private server can keep MetaTrader connected while you’re away. Start by matching the server region to your broker’s trading infrastructure.</p>
          <a className="tlink" href="#vps">Compare VPS options <ArrowUpRight size={18} /></a>
        </div>
        <div className="sh-panel region-panel">
          <div className="region-title"><Server /><h3>Explore hosting regions</h3></div>
          <div className="sh-options" role="group" aria-label="Hosting region">
            {locations.map(([name], index) => <button key={name} aria-pressed={region === index} onClick={() => setRegion(index)}>{name}</button>)}
          </div>
          <div className="region-detail" key={city} aria-live="polite">
            <strong><MapPin size={18} />{city} · {zone}</strong>
            <p>{description}</p>
            <span><Wifi size={18} />Test broker latency</span>
            <span><MonitorCheck size={18} />Confirm terminal capacity</span>
          </div>
        </div>
      </div>
    </section>
  </>;
}

export function Community() {
  return <section className="sec community">
    <div className="wrap">
      <h2>Join the <span className="grad">community.</span></h2>
      <p className="lede">Follow Shenron Global for market updates, platform tips and conversations about automated trading.</p>
      <div className="sh-grid">{channels.map(([Icon, name, handle, url]) => (
        <a key={name} href={url} rel="noopener noreferrer" target="_blank" data-r>
          <Icon /><span><strong>{name}</strong>{handle}</span><ArrowUpRight />
        </a>
      ))}</div>
    </div>
  </section>;
}

const ruleExamples = {
  'ea-01': {
    label: 'Current spread in pips',
    context: 'Gold has just closed above the morning range. In this example, Gold Dragon only considers an entry when the quoted spread is below 2.5 pips.',
    limit: 2.5, unit: ' pips', initial: 1.8,
    skip: 'The spread is too wide. Wait for a new quote before checking the signal again.',
    pass: 'The spread is inside the limit. The advisor can now check the trading session and the size of the position.',
  },
  'ea-02': {
    label: 'Existing dollar exposure',
    context: 'Jade Dragon sees a GBPUSD pullback while EURUSD is already open. Here, the new trade needs 0.4% of risk and the combined budget is 1%.',
    limit: 0.7, unit: '%', initial: 0.8,
    skip: 'The two positions would exceed the shared dollar budget. The new entry is skipped.',
    pass: 'There is room in the shared budget. The advisor can check the hourly trend before entering.',
  },
  'ea-03': {
    label: 'Loss so far today',
    context: 'A breakout appears near the London open. This Shadow Dragon example pauses new orders once the account reaches a 2.5% daily loss.',
    limit: 2.5, unit: '%', initial: 2.7,
    skip: 'The daily limit has been reached. The breakout is skipped until the next session.',
    pass: 'The daily pause is inactive. The advisor still needs to check how much risk the next order would add.',
  },
};

export function RuleExample({ productId }) {
  const [selected, setSelected] = useState(productId || 'ea-01');
  const example = ruleExamples[selected];
  const [value, setValue] = useState(example.initial);
  const skip = value >= example.limit;
  return <section className="sec rule-example">
    <div className="wrap sh-split">
      <div>
        <span className="eyebrow">Interactive example</span>
        <h2>Would the trade <span className="grad">go ahead?</span></h2>
        <p className="lede">{example.context}</p>
      </div>
      <div className="sh-panel">
        {!productId && <div className="sh-options" role="group" aria-label="Example strategy">
          {dragons.map(product => <button key={product.id} aria-pressed={selected === product.id} onClick={() => {
            setSelected(product.id);
            setValue(ruleExamples[product.id].initial);
          }}>{product.name.replace(/ EA$/, '')}</button>)}
        </div>}
        <label>{example.label} <strong>{value.toFixed(1)}{example.unit}</strong>
          <input type="range" min="0" max={selected === 'ea-02' ? 1 : 5} step="0.1" value={value} onChange={event => setValue(Number(event.target.value))} />
        </label>
        <div className="rule-response" aria-live="polite">
          <h3 key={String(skip)}>{skip ? 'Skip this entry' : 'Continue checking'}</h3>
          <p>{skip ? example.skip : example.pass}</p>
        </div>
      </div>
    </div>
  </section>;
}
