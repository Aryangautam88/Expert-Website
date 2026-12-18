import { usd } from '../data/currency';
import { LicenseMatch, HostingCost } from './BuyerSections';
import { useState } from 'react';
import { ArrowUpRight, Plus, FileCode2, SlidersHorizontal, Monitor, Server, Layers, Code2, Box } from 'lucide-react';
import { LICENSE_PLANS, VPS_PLANS } from '../data/siteData';
import { PricingCover, Engraving } from './Covers';
import './Pricing.css';

const planIcons = [Box, Layers, Code2];
const licenseQuestions = [
  ['How many accounts can I connect?', 'The suite covers three strategies. Account activations are a separate part of the license. Tell the desk how many demo and live accounts you have so the written quote can specify each activation.'],
  ['Can I use my own computer?', 'Yes. Keep MetaTrader connected during trading hours and disable sleep. A VPS lets the terminal run while your computer is off. If you move to hosting, stop the local copy before starting the same EA on the server.'],
  ['What costs sit outside the license?', 'Spreads, commissions and overnight financing depend on your broker and the instruments you trade. Check those costs on a demo account. Trading capital stays with your broker.'],
  ['How does the broker discount work?', 'Eligible accounts can receive 50% off the Single Advisor license. The discount excludes hosting. Ask the desk to verify your region, account type and partner eligibility before changing brokers.'],
  ['What happens if I switch brokers or renew?', 'Ask for the transfer rules, any fees, the activation date and the cancellation window in writing. Confirm how open positions are handled if a license expires while the EA is running.'],
  ['What support comes with my build?', 'Your quote should specify installation help, software updates and the support period. For custom projects, agree on test cases, revision rounds and source code access before work begins.'],
];

function Estimate({ plan }) {
  const [hosting,setHosting] = useState(0);
  const [partner,setPartner] = useState(false);
  const single=plan.topic==='single';
  const saving=single && partner ? plan.monthly/2 : 0;
  const total=plan.monthly-saving+hosting;
  return <aside className="license-estimate">
    <Engraving count={36}/>
    <span className="imprint">{plan.monthly ? 'Monthly estimate　/　USD' : 'Custom development'}</span>
    {plan.monthly ? <>
      <div className="estimate-amount" aria-live="polite" aria-atomic="true">
        <strong key={total}>{usd.format(total)}</strong> / month
      </div>
      <dl>
        <div><dt>{plan.name}</dt><dd>{usd.format(plan.monthly)}</dd></div>
        {saving>0 && <div><dt>Partner discount</dt><dd>−{usd.format(saving)}</dd></div>}
        <div><dt>Monthly hosting</dt><dd>{usd.format(hosting)}</dd></div>
        <div><dt>12 months at this rate</dt><dd>{usd.format(total*12)}</dd></div>
      </dl>
      <label className="host-choice">
        {hosting ? <Server size={18}/> : <Monitor size={18}/>}
        <select aria-label="Optional VPS hosting" value={hosting} onChange={e=>setHosting(Number(e.target.value))}>
          <option value={0}>No added hosting</option>
          {VPS_PLANS.map(item=><option key={item.name} value={item.monthly}>{item.name} · {usd.format(item.monthly)}</option>)}
        </select>
      </label>
      {single && <label className="partner-toggle">
        <input type="checkbox" checked={partner} onChange={e=>setPartner(e.target.checked)}/>
        <span>Preview 50% off with an eligible partner broker</span>
      </label>}
      <p>Indicative rates exclude taxes and trading costs. Confirm your account limits and any discount before payment.</p>
    </> : <>
      <h3>Project quote</h3>
      <p>Describe one trade your EA should take and one it should ignore. Include entry, sizing and exit rules for both.</p>
      <dl>
        <div><dt>Platform</dt><dd>MT4 or MT5</dd></div>
        <div><dt>Scope</dt><dd>Markets and indicators</dd></div>
        <div><dt>Testing</dt><dd>Agreed demo scenarios</dd></div>
        <div><dt>Source files</dt><dd>Specify in your brief</dd></div>
      </dl>
      <p>The desk can price development, revisions and ongoing maintenance separately.</p>
    </>}
    <a href={'#contact/'+plan.topic}>{plan.monthly?'Request quote':'Discuss my strategy'} <ArrowUpRight size={19}/></a>
  </aside>;
}

function LicenseBuilder({index,onSelect}) {
  return <section className="license-builder">
    <div className="wrap">
      <div data-stagger>
        <span className="imprint">Monthly licenses　/　USD</span>
        <h2>Choose your <em>setup.</em></h2>
        <div role="group" data-stagger className="license-options" aria-label="Choose a license">
          {LICENSE_PLANS.map((plan,i)=>{
            const Icon=planIcons[i];
            return <button key={plan.topic} aria-pressed={index===i} onClick={()=>onSelect(i)}>
              <Icon aria-hidden="true" strokeWidth={1.5}/>
              <b>{plan.name}</b>
              <span className="license-rate">{plan.monthly ? <>{usd.format(plan.monthly)} <small>/ month</small></> : 'By quote'}</span>
              <span className="license-detail">{plan.details}</span>
            </button>;
          })}
        </div>
        <a className="tlink" href={index===2?'#how':'#compare-eas'}>
          {index===2?'How we build an EA':'Compare the three strategies'} <ArrowUpRight size={17}/>
        </a>
      </div>
      <Estimate plan={LICENSE_PLANS[index]}/>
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
          <p>{version===4?'Gold and Jade run on MT4. Shadow requires MT5.':'All three Dragons run on MT5. The suite includes Shadow for trading with account limits.'}</p>
          <ol>
            <li><b>Install the .ex{version} build</b>Use the Experts folder inside MQL{version}. Match the chart symbol to your broker’s spelling.</li>
            <li><b>Load the matching .set preset</b>Review trade size, session hours and the daily loss limit before enabling automation.</li>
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
        <a className="tlink" href="#vps">Compare VPS plans <ArrowUpRight size={17}/></a>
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
  const [index,setIndex]=useState(0);
  return <>
    <PricingCover onSelect={setIndex}/>
    <LicenseBuilder index={index} onSelect={setIndex}/>
    <LicenseMatch index={index} onSelect={setIndex}/>
    <TerminalKit/>
    <HostingCost/>
    <LicenseFAQ/>
  </>;
}
