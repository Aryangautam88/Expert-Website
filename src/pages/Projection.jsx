import { useState } from 'react';
import { Forecast } from './Forecast';
import { EA_PRODUCTS } from '../data/siteData';
import { PageHero } from './PageShared';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function Projection() {
  const [advisor, setAdvisor] = useState('ea-01');
  const [rates, setRates] = useState({ 'ea-01': '1', 'ea-02': '1', 'ea-03': '1' });
  const [capital, setCapital] = useState('10000');
  const [duration, setDuration] = useState('24');
  const [compound, setCompound] = useState(true);
  const months = Number(duration);
  const principal = Number(capital);
  const rate = Number(rates[advisor]);
  const valid = principal >= 1 && principal <= 1e8 && Number.isInteger(months) && months >= 1 && months <= 120 &&
    rates[advisor] !== '' && rate >= -100 && rate <= 100;
  function project(percent) {
    return Array.from({ length: months + 1 }, (_, month) => {
      // Withdrawing positive gains leaves the original balance at work. Losses reduce it.
      const factor = compound || percent < 0 ? (1 + percent / 100) ** month : 1 + percent / 100 * month;
      return principal * factor;
    });
  }
  return <div className="projection">
    <div className="scenario">
      <h3>Build your scenario</h3>
      <div className="sh-options advisor-choice" role="group" aria-label="Advisor scenario">
        {Object.values(EA_PRODUCTS).map(product => <button key={product.id} type="button" aria-pressed={advisor === product.id} onClick={() => setAdvisor(product.id)}><i data-advisor={product.id} />{product.name.split(' ')[0]}</button>)}
      </div>
      <label>Starting capital (USD)
        <input type="number" min="1" max="100000000" value={capital} onChange={event => setCapital(event.target.value)} />
      </label>
      <div className="sh-options capital-options" role="group" aria-label="Starting capital presets">
        {[500, 1000, 5000, 10000, 25000].map(value => <button type="button" key={value} aria-pressed={principal === value} onClick={() => setCapital(String(value))}>{money.format(value)}</button>)}
      </div>
      <div className="scenario-pair">
        <label>Monthly return (%)
          <input type="number" min="-100" max="100" step="0.1" value={rates[advisor]} onChange={event => setRates({ ...rates, [advisor]: event.target.value })} />
        </label>
        <label>Months
          <input type="number" min="1" max="120" value={duration} onChange={event => setDuration(event.target.value)} />
        </label>
      </div>
      <input type="range" min="1" max="120" aria-label="Duration in months" style={{ '--p': `${Math.max(0, Math.min(1, (months - 1) / 119)) * 100}%` }} value={months || 1} onChange={event => setDuration(event.target.value)} />
      <div className="sh-options treatment" role="group" aria-label="Profit treatment">
        <button type="button" aria-pressed={compound} onClick={() => setCompound(true)}>Reinvest gains</button>
        <button type="button" aria-pressed={!compound} onClick={() => setCompound(false)}>Withdraw monthly</button>
      </div>
      <p>Each Dragon starts at an example rate of 1%. Change it to compare your own assumptions, including losses.</p>
    </div>
    {valid ? <Forecast
      key={[advisor, principal, rate, months, compound].join('/')}
      values={project(rate)} comparison={project(rate / 2)} compound={compound}
    /> : <div className="forecast"><p role="alert">Use $1 to $100 million, a monthly return of −100% to 100%, and 1 to 120 whole months.</p></div>}
  </div>;
}

export function ReturnCalculator() {
  return <div className="page" data-page="return-calculator">
    <PageHero current="Return calculator" title="Where could your" accent="profits take you?" lede="Compare reinvesting with monthly withdrawals. These hypothetical scenarios assume a constant rate and exclude taxes, fees and trading costs." />
    <section className="sp-sec sh-store"><div className="wrap"><Projection /></div></section>
    <section className="sp-sec sh-store"><div className="wrap sh-split">
      <article className="sh-panel"><h2>What changes when you withdraw?</h2><p>At 1% a month, $10,000 earns $100 in the first month. Reinvest it and the next month starts at $10,100. Withdraw it and the next month starts at $10,000. The chart includes cash already withdrawn.</p></article>
      <article className="sh-panel"><h2>What happens in a losing month?</h2><p>A 20% loss takes $10,000 down to $8,000. Getting back to the starting balance takes a 25% gain. Try a loss scenario before planning around any projected profit.</p><a className="tlink" href="#calculator">Explore position sizing →</a></article>
    </div></section>
  </div>;
}
