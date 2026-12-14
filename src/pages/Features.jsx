import { useEffect, useState } from 'react';
import { ArrowUpRight, FileCheck2, SlidersHorizontal, ChartCandlestick, Clock3, Mail, Send, ShieldCheck } from 'lucide-react';
import { EA_PRODUCTS, MONTHLY_RETURNS, monthlyBalances, VPS_PLANS } from '../data/siteData';
import { DragonArt } from './DragonSections';

const products = Object.values(EA_PRODUCTS);
const support = 'support@shenronglobal.ae';

function Panorama({ scene, label, children }) {
  return <section className={`panorama ${scene}`}>
    <div className="panorama-photo" aria-hidden="true" />
    <div className="wrap"><span>{label}</span>{children}</div>
  </section>;
}

const markets = [
  ['Spot gold', 'A fast move in gold can look very different by the time the candle closes. Check how the spread changes around the opening bell.'],
  ['Major currencies', 'A long EURUSD trade and a long GBPUSD trade both lean against the dollar. Compare their combined exposure before adding another position.'],
  ['Indices & gold', 'Open losses count toward many account limits. Compare the platform clock with your daily reset time before the first session.'],
];

export function BotFinder() {
  const [index, setIndex] = useState(0);
  const product = products[index];
  return <>
    <section className="sec feature finder">
      <div className="wrap">
        <div className="feature-intro">
          <span className="eyebrow">Strategy finder</span>
          <h2>Start with the market you know.</h2>
          <p>Pick the instruments you follow to see which Dragon covers them and what to check in your first demo session.</p>
          <div className="sh-options" role="group" aria-label="Select market">
            {markets.map(([label], i) => <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
          </div>
        </div>
        <article className="finder-choice" key={product.id} aria-live="polite">
          <DragonArt product={product} />
          <div>
            <h3>{product.name}</h3>
            <p>{product.specs[0][1]} · {product.specs[2][1]}</p>
            <p>{markets[index][1]}</p>
            <a className="tlink" href={`#${product.id}`}>See settings <ArrowUpRight size={17} /></a>
          </div>
        </article>
      </div>
    </section>
    <section className="sec platform-strip"><div className="wrap">
      <h2>What changes between platforms?</h2>
      <div className="platform-row"><strong>MT4</strong><p>Gold Dragon and Jade Dragon run on MetaTrader 4. Use the .ex4 build and check your broker’s symbol names in Market Watch.</p></div>
      <div className="platform-row"><strong>MT5</strong><p>All three Dragons support MetaTrader 5. Use the .ex5 build and test the matching preset in Strategy Tester before attaching it to a demo chart.</p></div>
      <a className="tlink" href="#compare-eas">Compare every specification <ArrowUpRight size={18} /></a>
    </div></section>
  </>;
}

export function PricingExtras({ plans }) {
  const [suite, setSuite] = useState(false);
  const [discount, setDiscount] = useState(false);
  const [hosting, setHosting] = useState(0);
  const license = Number(plans[suite ? 1 : 0].price.slice(1));
  const saving = !suite && discount ? license / 2 : 0;
  const annualHosting = hosting * 12;
  return <>
    <section className="sec feature budget"><div className="wrap">
      <div className="feature-intro">
        <span className="eyebrow">Cost planner · USD</span>
        <h2>Budget for the first year.</h2>
        <p>See the license fee alongside twelve months of optional hosting. Broker fees, spreads and taxes vary separately.</p>
        <div className="sh-options" role="group" aria-label="License for cost estimate">
          <button aria-pressed={!suite} onClick={() => setSuite(false)}>Single advisor</button>
          <button aria-pressed={suite} onClick={() => setSuite(true)}>Advisor suite</button>
        </div>
        <label>Hosting per month
          <select value={hosting} onChange={event => setHosting(Number(event.target.value))}>
            <option value={0}>My own computer · $0</option>
            {VPS_PLANS.map(plan => <option key={plan.name} value={plan.price.slice(1)}>{plan.name} · {plan.price}</option>)}
          </select>
        </label>
        {!suite && <label className="discount-line"><input type="checkbox" checked={discount} onChange={event => setDiscount(event.target.checked)} />Preview the 50% partner discount</label>}
      </div>
      <article className="receipt" aria-live="polite">
        <span className="eyebrow">Estimated first-year cost</span>
        <strong key={license - saving + annualHosting}>${license - saving + annualHosting}</strong>
        <dl className="sh-metrics">
          <div><dt>One-time license</dt><dd>${license}</dd></div>
          <div><dt>Partner saving</dt><dd>{saving ? '−' : ''}${saving}</dd></div>
          <div><dt>12 months of hosting</dt><dd>${annualHosting}</dd></div>
        </dl>
        <p>Example pricing. Confirm hosting availability and broker eligibility before you pay.</p>
        <a className="btn btn-gold" href="#contact">Request a quote <ArrowUpRight /></a>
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

export function ResultsExplorer() {
  const [report, setReport] = useState(MONTHLY_RETURNS[0]);
  const { year } = report;
  const [loss, setLoss] = useState(20);
  const returns = report.months.filter(value => value !== null).map(Number);
  const balances = monthlyBalances(returns);
  const low = Math.min(...balances);
  const high = Math.max(...balances);
  const points = balances.map((balance, i) => `${10 + i * 580 / returns.length},${186 - 166 * (balance - low) / (high - low)}`);
  return <>
    <section className="sec feature results-lab"><div className="wrap">
      <div className="feature-intro">
        <span className="eyebrow">Illustrative account · USD</span>
        <h2>Follow the balance month by month.</h2>
        <p>Start each example at $10,000. Apply the sample monthly returns in order and reinvest each gain. Every dip in the line marks a losing month.</p>
        <div className="sh-options" role="group" aria-label="Sample year">
          {MONTHLY_RETURNS.map(row => <button key={row.year} aria-pressed={year === row.year} onClick={() => setReport(row)}>{row.year}</button>)}
        </div>
        <a className="tlink" href="#verified-records">Inspect monthly figures <ArrowUpRight size={18} /></a>
      </div>
      <figure className="balance-plot" key={year} aria-live="polite">
        <figcaption>Ending balance <b>{balances.at(-1).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</b></figcaption>
        <svg viewBox="0 0 600 206" role="img" aria-label={`Sample account for ${year} with ${returns.filter(n => n < 0).length} losing months`}>
          {[20,75,130,186].map(y => <path key={y} d={`M10 ${y} H590`} stroke="#c6d8cd" strokeDasharray="4 6" />)}
          <polyline pathLength="1" points={points.join(' ')} fill="none" stroke="#24704e" strokeWidth="4" strokeLinejoin="round" />
          {points.map((point, i) => <circle key={i} cx={point.split(',')[0]} cy={point.split(',')[1]} r="5" fill={returns[i-1] < 0 ? '#b75d39' : '#24704e'} />)}
        </svg>
        <div><span>January · $10,000</span><span>{returns.length === 12 ? 'December' : 'November'} {year}</span></div>
        <p>Worst month {Math.min(...returns)}% · Best month +{Math.max(...returns)}%</p>
      </figure>
    </div></section>
    <section className="sec recovery"><div className="wrap">
      <div><span className="eyebrow">Drawdown simulator</span><h2>How far back to break even?</h2></div>
      <div>
        <label>Account decline <strong>{loss}%</strong>
          <input type="range" min="1" max="80" value={loss} onChange={event => setLoss(Number(event.target.value))} />
        </label>
        <p>After a {loss}% loss, $10,000 falls to <b>${(10000 - loss * 100).toLocaleString('en-US')}</b>. To recover, the remaining balance needs to grow by <b>{(loss / (100 - loss) * 100).toFixed(1)}%</b>.</p>
      </div>
    </div></section>
  </>;
}

const journal = [
  ['Gold Dragon', 'A breakout without an order', 'The candle closed above the morning high, but the spread was wider than the preset allowed.', 'Compare the timestamp on the chart with the spread recorded in the Experts log. A price signal is only one part of the decision.'],
  ['Jade Dragon', 'Two charts, one currency', 'EURUSD and GBPUSD both signaled a long entry. The second position would have added to an existing dollar exposure.', 'Review all open positions together. Check the direction of each pair before changing a portfolio limit.'],
  ['Shadow Dragon', 'A pause at the London open', 'The account still had open losses when a new breakout appeared. The example daily limit had already been reached.', 'Check floating equity as well as closed trades. Confirm when the broker resets its trading day.'],
];

export function ReviewStudio() {
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState('');
  const [account, setAccount] = useState('Demo');
  const [bot, title, observation, check] = journal[index];
  const body = `Advisor: ${bot}\nAccount: ${account}\n\n${note.trim()}`;
  return <>
    <section className="sec notebook"><div className="wrap">
      <div className="feature-intro">
        <span className="eyebrow">Example field notes</span>
        <h2>Behind a skipped trade.</h2>
        <p>Select an advisor to follow a common question from the chart to the order log.</p>
        <div className="sh-options" role="group" aria-label="Review advisor">
          {journal.map(([name], i) => <button key={name} aria-pressed={i === index} onClick={() => setIndex(i)}>{name}</button>)}
        </div>
      </div>
      <article key={bot} className="journal-entry">
        <h3>{title}</h3><p>{observation}</p>
        <strong>What to check</strong><p>{check}</p>
      </article>
    </div></section>
    <section className="sec feature review-draft"><div className="wrap">
      <div className="feature-intro">
        <h2>Write about your own session.</h2>
        <p>Tell us what you expected and what happened. Include any setting you changed. Leave out passwords and account numbers.</p>
        <p>Your draft opens in your email app for you to review and send.</p>
      </div>
      <div>
        <label>Advisor<select value={index} onChange={event => setIndex(Number(event.target.value))}>{journal.map(([name], i) => <option value={i} key={name}>{name}</option>)}</select></label>
        <div className="sh-options" role="group" aria-label="Account type">{['Demo', 'Live'].map(type => <button key={type} aria-pressed={account === type} onClick={() => setAccount(type)}>{type}</button>)}</div>
        <label>Your experience<textarea value={note} maxLength={1000} onChange={event => setNote(event.target.value)} placeholder="During the London session, I noticed…" /></label>
        <a className="btn btn-gold" href={`mailto:${support}?subject=${encodeURIComponent(bot + ' review')}&body=${encodeURIComponent(body)}`}>Open email draft <Mail /></a>
      </div>
    </div></section>
  </>;
}

export function ContactChannels() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);
  return <>
    <Panorama scene="dubai" label="Shenron Global · Dubai">
      <h2>Talk to the desk.</h2>
      <p>Include the trading server time with your question so the team can match the session in your chart.</p>
      <strong><Clock3 size={19} /> Dubai local time · {now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit' })}</strong>
    </Panorama>
    <section className="sec channel-list"><div className="wrap">
      <h2>Choose a channel.</h2>
      <a href={`mailto:${support}`}><Mail /><span><b>Email the support desk</b>{support}</span><ArrowUpRight /></a>
      <a href="https://t.me/shenronglobal" target="_blank" rel="noreferrer"><Send /><span><b>Follow market updates</b>Telegram · @shenronglobal</span><ArrowUpRight /></a>
      <a href="#disclosure"><ShieldCheck /><span><b>Check a suspicious request</b>Review the risks before sharing account information.</span><ArrowUpRight /></a>
    </div></section>
  </>;
}
