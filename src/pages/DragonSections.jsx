import { usePrice } from '../session';
import { usd } from '../data/currency';
import { useState } from 'react';
import { ruleExamples } from '../data/ruleExamples';
import { ArrowUpRight } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { advisors } from '../data/siteData';
import { AdvisorSymbol } from './AdvisorSymbol';

export function OurBots({ deckRef }) {
  const priceFor = usePrice();
  return <section className="deck collection" ref={deckRef}>
    <div className="deck-pin">
      <div className="deck-text" aria-hidden="true">
        Gold Surge <em>· Jade Flow</em> ✦ Onyx Guard <em>· Three EAs</em> ✦
      </div>
      <div className="deck-head">
        <span className="eyebrow">Our bots</span>
        <h2>Meet the <span className="grad">advisors.</span></h2>
        <a className="tlink" href="#bots">Explore all three <ArrowUpRight size={18} /></a>
      </div>
      <div className="deck-cards">
        {advisors.map(product => (
          <a className="dragon-card" href={`#${product.id}`} key={product.id}>
            <AdvisorSymbol product={product} />
            <div className="dragon-caption">
              <h3>{product.name.replace(/ EA$/, '')} <ArrowUpRight /></h3>
              <p>{product.summary}</p>
              <strong>{product.market} · {usd.format(priceFor(product))} / month</strong>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>;
}

export function Community() {
  return <section className="sec community">
    <div className="wrap">
      <h2>Join the <span className="grad">community.</span></h2>
      <p className="lede">Follow Shenron Global for market updates, platform tips and conversations about automated trading.</p>
      <div className="sh-grid"><SocialLinks /></div>
    </div>
  </section>;
}

export function RuleExample() {
  const [selected, setSelected] = useState('ea-01');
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
        <div className="sh-options" role="group" aria-label="Example strategy">
          {advisors.map(product => <button key={product.id} aria-pressed={selected === product.id} onClick={() => {
            setSelected(product.id);
            setValue(ruleExamples[product.id].initial);
          }}>{product.name.replace(/ EA$/, '')}</button>)}
        </div>
        <label>{example.label} <strong>{value.toFixed(1)}{example.unit}</strong>
          <input type="range" min="0" max={selected === 'ea-02' ? 2 : 5} step="0.1" value={value} onChange={event => setValue(Number(event.target.value))} />
        </label>
        <div className="rule-response" aria-live="polite">
          <h3 key={String(skip)}>{skip ? 'Skip this entry' : 'Continue checking'}</h3>
          <p>{skip ? example.skip : example.pass}</p>
        </div>
      </div>
    </div>
  </section>;
}
