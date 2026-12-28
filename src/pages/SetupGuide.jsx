import { usePrice } from '../session';
import { BrokerTerminal } from './BrokerTerminal';
import { useState } from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { advisors, RISK_LABEL, RISK_PERCENT, TERMS, VPS_PLANS } from '../data/siteData';
import { usd } from '../data/currency';

function MarketSwitch({ product, choose }) {
  return <div className="sg-switch" role="group" aria-label="Market">
    {advisors.map(p => <button key={p.id} aria-pressed={product === p}
      onClick={() => choose(p)}>{p.market}</button>)}
  </div>;
}


export function SetupGuide() {
  const [node, setNode] = useState(0);
  const [plan, setPlan] = useState(advisors[0]);
  const server = VPS_PLANS[node];
  return <section className="sec partner-studio">
    <div className="wrap">
      <div className="sec-head">
        <h2>Brokers <span className="grad">&amp; VPS guide.</span></h2>
      </div>
      <div className="partner-pair">
        <article className="broker-showcase">
          <div className="partner-art">
            <BrokerTerminal product={plan}/>
          </div>
          <div className="partner-copy">
            <span className="imprint">Partner broker · All plans</span>
            <h3>50% off your license.</h3>
            <p>Verify your partner broker account to save on every EA and billing period.</p>
            <div className="sh-options" role="group" aria-label="Broker license">
              {advisors.map(product =>
                <button type="button" key={product.id} aria-pressed={plan === product} onClick={() => setPlan(product)}>
                  {product.name.slice(0,-3)}
                </button>)}
            </div>
            <div className="partner-quote" aria-live="polite" aria-atomic="true">
              <s>{usd.format(plan.prices.monthly)}</s>
              <b>{usd.format(plan.prices.monthly / 2)}</b> / month
            </div>
            <p className="partner-fine">Broker spreads and commissions are separate.</p>
            <a className="tlink" href={'#brokers/'+plan.id}>
              Check my eligibility <ArrowUpRight size={17}/>
            </a>
          </div>
        </article>
        <article className="vps-showcase">
          <div className="partner-art" aria-hidden="true">
            <div className="server-stack">{VPS_PLANS.map((item,i)=>
              <div className="server-unit" data-on={i<=node} key={item.name}><i/><i/><i/></div>)}</div>
          </div>
          <div className="partner-copy">
            <span className="imprint">Optional VPS · Sizing guide</span>
            <h3>Keep MetaTrader online.</h3>
            <p>Run your EA on a virtual private server while your computer is off. Compare sample configurations.</p>
            <div className="sh-options" role="group" aria-label="Hosting capacity">
              {VPS_PLANS.map((item,i)=><button key={item.name} aria-pressed={node===i} onClick={()=>setNode(i)}>{item.hardware.split(' · ')[0]}</button>)}
            </div>
            <div aria-live="polite" key={server.name} className="server-terms">
              <div className="partner-quote"><b>{server.hardware.split(' · ')[1]}</b></div>
              <p className="partner-fine">{server.use} · Choose your own provider</p>
            </div>
            <a href="#vps" className="tlink">Explore the VPS guide <ArrowUpRight size={17}/></a>
          </div>
        </article>
      </div>
    </div>
  </section>;
}

export function RiskExample() {
  const priceFor = usePrice();
  const [p, choose] = useState(advisors[0]);
  const [balance, setBalance] = useState('5000');
  const valid = Number(balance) > 0 && Number(balance) <= 1e8;
  return <section className="sg-section sg-paper">
    <div className="sg-width sg-pair">
      <div>
        <span className="imprint">Account risk</span>
        <h2>What does <em>{RISK_LABEL} mean?</em></h2>
        <p>Choose a bot to check its license fees. Enter your trading balance separately to see how much you would risk on one trade.</p>
        <MarketSwitch product={p} choose={choose}/>
        <dl className="sg-facts" aria-live="polite">{TERMS.map(term =>
          <div key={term.key}><dt>{p.name} · {term.label}</dt><dd>{usd.format(priceFor(p,term.key))}</dd></div>)}</dl>
        <a href={'#pricing/'+p.id} className="tlink">See license options <ArrowUpRight size={17}/></a>
      </div>
      <div className="sg-dark">
        <ShieldCheck size={32}/>
        <label>Trading balance (USD)
          <input type="number" min="0.01" step="0.01" max="100000000" inputMode="decimal" value={balance} onChange={e => setBalance(e.target.value)}/>
        </label>
        <span className="sg-caption">Planned risk per trade · {RISK_LABEL}</span>
        <output aria-live="polite">{valid ? usd.format(Number(balance) * RISK_PERCENT / 100) : '—'}</output>
        <p>{valid ? 'This is the planned loss at the stop. Gaps and slippage can make the actual loss larger.' : 'Enter a positive balance up to $100 million.'}</p>
        <a href="#risk-management" className="sg-light">Explore risk controls <ArrowUpRight size={17}/></a>
      </div>
    </div>
  </section>;
}
