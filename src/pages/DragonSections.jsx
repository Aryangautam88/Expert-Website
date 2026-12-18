import { useState } from 'react';
import { ruleExamples } from '../data/ruleExamples';
import { ArrowUpRight } from 'lucide-react';
import { AdvisorReport } from './AdvisorReport';
import { SocialLinks } from './SocialLinks';
import { EA_PRODUCTS, LICENSE_PLANS, VPS_PLANS } from '../data/siteData';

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
              <p>{product.summary}</p>
              <AdvisorReport product={product} compact/>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>;
}

function BrokerSeal() {
  return <svg className="broker-seal" viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2=".8">
        <stop stopColor="#b98b43"/><stop offset=".24" stopColor="#fff3c0"/>
        <stop offset=".5" stopColor="#d5a454"/><stop offset=".74" stopColor="#fce7ab"/><stop offset="1" stopColor="#bd914e"/>
      </linearGradient>
      <path id="seal-arc" d="M 24,100 A 76,76 0 0 1 176,100"/>
    </defs>
    <circle cx="100" cy="104" r="96" fill="#986328"/>
    <circle cx="100" cy="99" r="96" fill="url(#seal-gold)" stroke="#fff8c8" strokeWidth="2"/>
    <g fill="none" stroke="#673e17">
      <circle cx="100" cy="99" r="90" strokeWidth="5" strokeDasharray="1 3"/>
      <circle cx="100" cy="99" r="70"/>
      <circle cx="100" cy="99" r="66" strokeDasharray="1 2"/>
    </g>
    <g fill="#653d13" textAnchor="middle">
      <text fontSize="11" letterSpacing="3" fontWeight="700"><textPath href="#seal-arc" startOffset="50%">SINGLE ADVISOR</textPath></text>
      <text x="100" y="113" fontFamily="var(--f-hero-accent)" fontSize="66">50%</text>
      <text x="101" y="138" fontSize="12" letterSpacing="3" fontWeight="700">OFF</text>
      <text x="100" y="184" fontSize="16">✦</text>
    </g>
  </svg>;
}

export function PartnerSections() {
  const [node, setNode] = useState(0);
  const single = LICENSE_PLANS[0].monthly;
  const server = VPS_PLANS[node];
  return <section className="sec partner-studio">
    <div className="wrap">
      <div className="sec-head">
        <h2>Broker &amp; VPS <span className="grad">partners.</span></h2>
      </div>
      <div className="partner-pair">
        <article className="broker-showcase">
          <div className="partner-art"><BrokerSeal/></div>
          <div className="partner-copy">
            <span className="imprint">Partner broker · Single Advisor</span>
            <h3>Half the license fee.</h3>
            <p>Gold or Jade is available at the partner rate for eligible broker accounts. Your region and account type determine whether the offer applies.</p>
            <div className="partner-quote"><s>${single}</s><b>${(single/2).toFixed(2)}</b> / month</div>
            <p className="partner-fine">The discount applies to software only. Broker spreads and commissions are separate.</p>
            <a href="#contact/single" className="tlink">Check my eligibility <ArrowUpRight size={17}/></a>
          </div>
        </article>
        <article className="vps-showcase">
          <div className="partner-art" aria-hidden="true">
            <div className="server-stack">{VPS_PLANS.map((item,i)=>
              <div className="server-unit" data-on={i<=node} key={item.name}><i/><i/><i/></div>)}</div>
          </div>
          <div className="partner-copy">
            <span className="imprint">VPS partner · MetaTrader hosting</span>
            <h3>Close your laptop.</h3>
            <p>A virtual private server keeps MetaTrader running while your computer sleeps. The EA can still read prices and adjust trailing stops.</p>
            <div className="sh-options" role="group" aria-label="Hosting capacity">
              {VPS_PLANS.map((item,i)=><button key={item.name} aria-pressed={node===i} onClick={()=>setNode(i)}>{item.hardware.split(' · ')[0]}</button>)}
            </div>
            <div aria-live="polite" key={server.name} className="server-terms">
              <div className="partner-quote"><b>${server.monthly}</b> / month</div>
              <p className="partner-fine">{server.hardware.split(' · ')[1]} · {server.use}</p>
            </div>
            <a href="#vps" className="tlink">Compare VPS locations <ArrowUpRight size={17}/></a>
          </div>
        </article>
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
          {dragons.map(product => <button key={product.id} aria-pressed={selected === product.id} onClick={() => {
            setSelected(product.id);
            setValue(ruleExamples[product.id].initial);
          }}>{product.name.replace(/ EA$/, '')}</button>)}
        </div>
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
