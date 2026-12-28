import { useSession, usePrice } from '../session';
import { estimate } from '../data/partners';
import { AdvisorHeading } from './AdvisorSymbol';
import { usd } from '../data/currency';
import { LicenseMatch } from './BuyerSections';
import { useRef, useState } from 'react';
import { ArrowUpRight, Plus, FileCode2, SlidersHorizontal, Monitor, ChartCandlestick, Coins, ChartNoAxesCombined, ChevronDown } from 'lucide-react';
import { advisors, TERMS, RISK_LABEL } from '../data/siteData';
import { PricingCover, Engraving } from './Covers';
import './Pricing.css';

const planIcons = [ChartCandlestick, Coins, ChartNoAxesCombined];
const licenseQuestions = [
  ['How many accounts can I connect?', 'Each license covers one advisor. Tell the desk how many demo and live accounts you have so the written quote can specify each activation.'],
  ['Can I use my own computer?', 'Yes. Keep MetaTrader connected during trading hours and disable sleep. A VPS lets the terminal run while your computer is off. If you move to hosting, stop the local copy before starting the same EA on the server.'],
  ['What costs sit outside the license?', 'Spreads, commissions and overnight financing depend on your broker and the instruments you trade. Check those costs on a demo account. Trading capital stays with your broker.'],
  ['How long does a license last?', 'Monthly covers one month, quarterly covers three months and yearly covers twelve months. The estimate shows the full fee for your chosen period.'],
  ['What happens if I switch brokers or renew?', 'Ask for the transfer rules, any fees, the activation date and the cancellation window in writing. Confirm how open positions are handled if a license expires while the EA is running.'],
  ['What support comes with my build?', 'Your quote should specify installation help, software updates and the support period. For custom projects, agree on test cases, revision rounds and source code access before work begins.'],
];

export function TermSwitch({ term, onChange }) {
  return <div className="sg-switch" role="group" aria-label="Billing period">
    {TERMS.map(item => <button type="button" key={item.key} aria-pressed={item === term}
      onClick={() => onChange(item)}>{item.label}</button>)}
  </div>;
}

export function PriceRows({ product }) {
  const priceFor = usePrice();
  return <dl className="sg-facts">
    {TERMS.map(term => <div key={term.key}>
      <dt>{term.label}</dt><dd>{usd.format(priceFor(product,term.key))}</dd>
    </div>)}
  </dl>;
}

function Estimate({ plan, term }) {
  const {user,submit,offline,refresh} = useSession();
  const guestDialog = useRef(null);
  const [receipt,setReceipt] = useState(null);
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  const [preview,setPreview] = useState(false);
  const approved = user?.review?.status === 'approved';
  const previewing = preview && !approved;
  const {fee,discount,total} = estimate(plan.id,term.key,approved || previewing);
  const selection = plan.id+'/'+term.key;
  const guest = !user;

  async function request(event) {
    event.preventDefault();
    setError('');
    if (previewing) return;
    if (guest && !guestDialog.current.open) {
      guestDialog.current.showModal();
      return;
    }
    const email = guest ? new FormData(event.currentTarget).get('email') : undefined;
    setBusy(true);
    try {
      const result = await submit('quotes',{planId:plan.id,period:term.key,total,email});
      guestDialog.current?.close();
      setReceipt({selection,id:result.id,total,guest});
    } catch(e) {
      if (e.status === 409) refresh();
      setError(e.message);
    } finally { setBusy(false); }
  }
  return <aside className="license-estimate">
    <Engraving count={36}/>
    <span className="imprint">{term.label} estimate　/　USD</span>
    <div className="estimate-amount" aria-live="polite" aria-atomic="true">
      <strong key={total}>{usd.format(total)}</strong> / {term.unit}
    </div>
    <dl>
      <div><dt>{plan.name}</dt><dd>{usd.format(fee)}</dd></div>
      {discount>0 && <div><dt>Partner discount · 50%</dt><dd>−{usd.format(discount)}</dd></div>}
      <div><dt>Monthly hosting</dt><dd>$0</dd></div>
      <div><dt>12 months at this rate</dt><dd>{usd.format(total * (12 / term.months))}</dd></div>
    </dl>
    <label className="host-choice">
      <Monitor size={18}/>
      <select aria-label="Hosting" defaultValue="none">
        <option value="none">No added hosting</option>
        <option value="existing">Use existing hosting · $0</option>
      </select>
    </label>
    {approved ? <div className="partner-toggle">50% partner discount applied · {user.review.broker}</div> :
      <label className="partner-toggle">
        <input type="checkbox" checked={preview} onChange={e=>setPreview(e.target.checked)}/>
        <span>Preview 50% off with an eligible partner broker</span>
      </label>}
    <p>{previewing ? 'This rate requires broker approval. Clear the preview to request a standard quote.' :
      'Rates exclude taxes and trading costs. A free quote won’t start a subscription or charge you.'}</p>
    {error && !guest && <div role="alert">{error}</div>}
    {previewing ? <a href={'#brokers/'+selection}>{user?.review?.status==='pending'?'Check review status':'Check my eligibility'} <ArrowUpRight size={19}/></a> :
      receipt?.selection === selection && receipt.total === total && receipt.guest === guest ?
      <div className="quote-receipt" role="status">Quote request #{receipt.id} received.{user && <a href="#account"> View account ↗</a>}</div> :
      <button className="request-quote" disabled={busy || (user===undefined && !offline)} onClick={offline ? refresh : request}>
        {offline?'Reconnect':busy?'Sending…':'Request quote'} <ArrowUpRight size={19}/>
      </button>}
    <dialog ref={guestDialog} className="guest-quote" aria-labelledby="guest-quote-title" data-lenis-prevent="">
      <form onSubmit={request}>
        <h3 id="guest-quote-title">Request a quote</h3>
        <p>{plan.name} · {term.label} · {usd.format(total)}</p>
        <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email"/></label>
        <small>We’ll reply by email. No account or payment needed.</small>
        {error && <div role="alert">{error}</div>}
        <div className="sg-actions">
          <button className="btn btn-gold" disabled={busy}>{busy?'Sending…':'Send request'}</button>
          <button type="button" disabled={busy} onClick={()=>guestDialog.current.close()}>Cancel</button>
        </div>
      </form>
    </dialog>
  </aside>;
}

function LicenseBuilder({index,onSelect,term,onChange}) {
  const priceFor = usePrice();
  return <section className="license-builder" data-direct={location.hash.includes('/')}>
    <div className="wrap">
      <div data-stagger>
        <div className="imprint license-period">
          <label>
            {term.label} <ChevronDown size={14} aria-hidden="true"/>
            <select aria-label="Billing period" value={term.key} onChange={e=>onChange(TERMS.find(t=>t.key===e.target.value))}>
              {TERMS.map(t=><option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </label> licenses　/　USD
        </div>
        {location.hash.includes('/') ? <h1>Choose your <em>setup.</em></h1> : <h2>Choose your <em>setup.</em></h2>}
        <div role="group" data-stagger className="license-options" aria-label="Choose a license">
          {advisors.map((plan,i)=>{
            const Icon = planIcons[i];
            return <button key={plan.id} aria-pressed={index===i} onClick={()=>onSelect(i)}>
              <Icon aria-hidden="true" strokeWidth={1.5}/>
              <b>{plan.name.slice(0,-3)}</b>
              <span className="license-rate">{usd.format(priceFor(plan,term.key))} <small>/ {term.unit}</small></span>
              <span className="license-detail">{plan.summary}</span>
            </button>;
          })}
        </div>
        <a className="tlink" href="#compare-eas">
          Compare the three strategies <ArrowUpRight size={17}/>
        </a>
      </div>
      <Estimate plan={advisors[index]} term={term}/>
    </div>
  </section>;
}

function TerminalKit() {
  const [version,setVersion]=useState(5);
  return <section className="terminal-kit">
    <div className="wrap">
      <div className="kit-illustration" aria-hidden="true">
        <div className="kit-folder">
          <div className="kit-sheet kit-code" key={version}>
            <FileCode2/><strong>.ex{version}</strong><span>MetaTrader {version}</span>
          </div>
          <div className="kit-sheet kit-preset">
            <SlidersHorizontal/><strong>.set</strong><span>Risk preset</span>
          </div>
          <div className="kit-front"><Engraving count={32}/><span>SHENRON</span><b>MT{version}</b></div>
        </div>
      </div>
      <div>
        <span className="imprint">Platform guide</span>
        <h2>Your first <em>demo chart.</em></h2>
        <div className="kit-switch" role="group" aria-label="MetaTrader version">
          {[4,5].map(n=><button key={n} aria-pressed={n===version} onClick={()=>setVersion(n)}>MetaTrader {n}</button>)}
        </div>
        <div className="kit-description" aria-live="polite">
          <p>{version===4?'Gold Surge and Jade Flow run on MT4. Onyx Guard requires MT5.':'All three advisors run on MT5. Use the file for your selected market.'}</p>
          <ol>
            <li><b>Install the .ex{version} build</b>Use the Experts folder inside MQL{version}. Match the chart symbol to your broker’s spelling.</li>
            <li><b>Load the matching .set preset</b>Review the {RISK_LABEL} risk per trade, session hours and the daily loss limit before enabling automation.</li>
            <li><b>Review a demo session</b>Compare the Experts log with the chart to see why the EA took or skipped a trade.</li>
          </ol>
        </div>
      </div>
    </div>
  </section>;
}

function LicenseFAQ() {
  return <section className="license-faq">
    <div className="wrap">
      <div>
        <span className="imprint">Before you subscribe</span>
        <h2>License <em>questions.</em></h2>
        <a className="tlink" href="#vps">Read the VPS guide <ArrowUpRight size={17}/></a>
      </div>
      <div>
        {licenseQuestions.map(([question,answer])=>
          <details name="pricing-faq" key={question}>
            <summary>{question}<Plus size={19} aria-hidden="true"/></summary><p>{answer}</p>
          </details>)}
      </div>
    </div>
  </section>;
}

export function Pricing() {
  const [, id, period] = location.hash.split('/');
  const [index,setIndex] = useState(Math.max(0,advisors.findIndex(p=>p.id===id)));
  const [term,setTerm] = useState(TERMS.find(t=>t.key===period) || TERMS[0]);
  return <>
    {!id && <PricingCover onSelect={setIndex} term={term}>
      <TermSwitch term={term} onChange={setTerm}/>
    </PricingCover>}
    <LicenseBuilder index={index} onSelect={setIndex} term={term} onChange={setTerm}/>
    <LicenseMatch index={index} onSelect={setIndex}/>
    <TerminalKit/>
    <LicenseFAQ/>
  </>;
}

export function HomePricing() {
  const priceFor = usePrice();
  const [term,setTerm] = useState(TERMS[0]);
  return <section className="sg-section sg-prices">
      <div className="sg-width">
        <div className="sg-heading">
          <div><span className="imprint">Expert Advisor licenses · USD</span>
            <h2>Choose your <em>plan.</em></h2></div>
          <TermSwitch term={term} onChange={setTerm}/>
        </div>
        <div className="sg-three" aria-live="polite">
          {advisors.map(p => {
            const price = priceFor(p,term.key);
            return <article className="sg-price" key={p.id} data-market={p.id}>
              <AdvisorHeading product={p}/>
              <div className="sg-money">{usd.format(price)} <small>/ {term.unit}</small></div>
              <p>{term.months === 1 ? 'One month of access' : usd.format(price / term.months) + ' per month on average'}</p>
              <dl className="sg-facts">
                <div><dt>Platform</dt><dd>{p.platforms.join(' & ')}</dd></div>
                <div><dt>Entry</dt><dd>{p.entry}</dd></div>
                <div><dt>Risk per trade</dt><dd>{RISK_LABEL}</dd></div>
              </dl>
              <a className="btn btn-gold" href={'#pricing/'+p.id+'/'+term.key}>View pricing <ArrowUpRight size={17}/></a>
            </article>;
          })}
        </div>
        <p className="sg-note">Each price covers the full period. <a href="#brokers">Check the 50% partner offer ↗</a> · <a href="#compare-eas">Compare all nine prices ↗</a></p>
      </div>
    </section>;
}
