import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { EA_PRODUCTS } from '../data/siteData';
import { ruleExamples } from '../data/ruleExamples';
import { AdvisorReport } from './AdvisorReport';
import { DragonArt } from './DragonSections';
import { Engraving, Explore } from './Covers';
import './StrategyStudy.css';

const scenarios = {
  'ea-01': { title:'A close above', accent:'the range.', symbol:'XAUUSD · M15', graphic:GoldBreakout },
  'ea-02': { title:'Two pairs,', accent:'one dollar.', symbol:'EURUSD + GBPUSD', graphic:CurrencyExposure },
  'ea-03': { title:'When equity', accent:'hits the floor.', symbol:'US30 · M5', graphic:EquityFloor },
};

function GoldBreakout() {
  const candles = [163,144,154,138,130,109,126,118,107,128,146,137,123,132,115,99,64,78,63,52,59,40,26];
  return <>
    <path d="M0 88H460" stroke="#f0ce8c" strokeDasharray="5 5"/>
    <text x="5" y="74">Morning high</text>
    {candles.slice(1).map((close,i)=>{
      const x=18+20*i;
      const y=Math.min(close,candles[i]);
      const height=Math.abs(close-candles[i]);
      return <g key={i} fill={close<candles[i]?'#98dbb5':'#f0ac87'}>
        <rect x={x-1} y={y-(i===4?28:9)} width="2" height={height+(i===4?37:18)}/>
        <rect x={x-5} y={y} width="10" height={height} rx="1.5"/>
      </g>;
    })}
    <circle cx="318" cy="64" r="11" fill="#f0ce8c44" stroke="#f0ce8c"/>
    <path d="M307 59L276 35H249" fill="none" stroke="#f0ce8c"/>
    <text x="240" y="40" textAnchor="end">M15 close</text>
  </>;
}

function CurrencyExposure({ value }) {
  return <g textAnchor="middle">
    {[['EURUSD',value],['GBPUSD',.4]].map(([pair,risk],i)=>
      <g key={pair} transform={'translate(0 '+(i?150:50)+')'}>
        <path d={'M115 0 C200 0 183 '+(i?-50:50)+' 286 '+(i?-50:50)} fill="none" stroke={i?'#f5d390':'#98dbb5'} strokeWidth={2+8*risk}/>
        <text x="52" y="-4">{pair}</text><text x="52" y="20">{risk.toFixed(1)}%</text>
      </g>)}
    <circle cx="350" cy="100" r="84" stroke="#fbde9a" fill="none" strokeDasharray="1 4" strokeWidth="6"/>
    <circle cx="350" cy="100" r="76" stroke="#f5d08c" fill="#14392f"/>
    <text x="350" y="88">USD risk</text>
    <text x="350" y="126" fontSize="32">{(value+.4).toFixed(1)}%</text>
  </g>;
}

function EquityFloor({ value }) {
  const y=20+32*value;
  return <>
    <rect x="0" y="100" width="460" height="100" fill="#efa77e15"/>
    <path d="M0 100H460" stroke="#f1cb8b" strokeDasharray="5 5"/>
    <text x="5" y="125">$9,750 floor</text>
    <path d={'M0 20L36 43L68 28L104 59L156 45L192 78L224 60L267 68L321 50L391 '+y} fill="none" stroke="#aedade" strokeWidth="3"/>
    <circle cx="391" cy={y} r="6" fill="#efcd91" stroke="#fff"/>
    <text x="445" y={y<90?y+27:y-16} textAnchor="end">{'$'+(10000-value*100).toLocaleString('en-US')}</text>
  </>;
}

function StrategyStudy({product}) {
  const {title,accent,symbol,graphic:Graphic}=scenarios[product.id];
  const example=ruleExamples[product.id];
  const [value,setValue]=useState(example.initial);
  const max=product.id==='ea-02'?1:5;
  const skip=value>=example.limit;
  const reading=value.toFixed(1)+example.unit;
  return <section className="strategy-study">
    <div className="wrap study-grid">
      <div className="study-copy">
        <span className="imprint">{product.market}　/　{product.interval}</span>
        <h2>{title} <em>{accent}</em></h2>
        <p>{product.desc}</p>
        <div className="strategy-notes">
          {product.highlights.map(([question,answer])=>
            <details name={product.id+'-notes'} key={question}>
              <summary>{question}<Plus size={18} aria-hidden="true"/></summary><p>{answer}</p>
            </details>)}
        </div>
      </div>
      <div className="trade-study">
        <div className="study-key"><b>{symbol}</b><span>Interactive example</span></div>
        <svg className="study-plot" viewBox="0 0 460 200" aria-hidden="true">
          <Graphic value={value}/>
        </svg>
        <p>{example.context}</p>
        <label>{example.label}<strong>{reading}</strong>
          <input aria-valuetext={reading} type="range" min="0" max={max} step="0.1" value={value}
            style={{'--p':value/max*100+'%'}} onChange={event=>setValue(Number(event.target.value))}/>
        </label>
        <div className="study-response" role="status" data-skip={skip}>
          <b key={String(skip)}>{skip?'Skip this entry':'Continue checking'}</b>
          <p>{skip?example.skip:example.pass}</p>
        </div>
      </div>
    </div>
  </section>;
}

function RiskStudy({product}) {
  const [preset,setPreset]=useState('Balanced');
  const settings=product.presets[preset];
  const ratio=parseFloat(settings.risk)/parseFloat(settings.dailyCap);
  return <section className="risk-study">
    <div className="wrap">
      <div className="risk-heading">
        <div>
          <span className="imprint">{product.name}　/　Presets</span>
          <h2>Risk <em>settings.</em></h2>
        </div>
        <div className="preset-choice" role="group" aria-label="Risk preset">
          {Object.keys(product.presets).map(key=>
            <button key={key} type="button" aria-pressed={key===preset} onClick={()=>setPreset(key)}>{key}</button>)}
        </div>
      </div>
      <div className="preset-body" aria-live="polite">
        <div className="risk-dial">
          <svg viewBox="-130 -130 260 260" aria-hidden="true" fill="none">
            <circle r="118" stroke="currentColor" strokeWidth="8" strokeDasharray="1 3" pathLength="400"/>
            <circle r="101" stroke="currentColor" strokeWidth="12" opacity=".13"/>
            <circle r="101" stroke="currentColor" strokeWidth="12" strokeLinecap="round" pathLength="100" strokeDasharray={ratio*100+' 100'} transform="rotate(-90)"/>
          </svg>
          <div><strong>{settings.risk}</strong>Risk per trade</div>
        </div>
        <div className="preset-rules">
          <h3>{preset} preset</h3>
          <p>One trade uses {Math.round(ratio*100)}% of the daily loss cap at the configured risk. Actual losses can exceed these limits.</p>
          <dl><div><dt>Daily loss cap</dt><dd>{settings.dailyCap}</dd></div>
            <div><dt>Trailing mode</dt><dd>{settings.trail}</dd></div></dl>
        </div>
        <div className="preset-results">
          <h3>Simulated results</h3>
          <dl><div><dt>Profit factor</dt><dd>{settings.pf}</dd></div>
            <div><dt>Max drawdown</dt><dd>{settings.dd}</dd></div>
            <div><dt>Annualized average</dt><dd>{settings.yr}</dd></div></dl>
        </div>
      </div>
    </div>
  </section>;
}

function TradingSpecs({product}) {
  return <section className="trading-specs">
    <div className="wrap study-grid">
      <div className="study-copy">
        <span className="imprint">{product.name}　/　Specifications</span>
        <h2>Trading <em>setup.</em></h2>
        <dl>{product.specs.map(([key,value])=>
          <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        <div className="cover-links">
          <a className="cover-action" href={'#contact/'+product.id}>Request demo <ArrowUpRight/></a>
          <a href="#compare-eas">Compare EAs <ArrowUpRight/></a>
        </div>
      </div>
      <AdvisorReport product={product}/>
    </div>
  </section>;
}

export function ProductDetailPage({ productId }) {
  const product = EA_PRODUCTS[productId] || EA_PRODUCTS['ea-01'];

  return (
    <div className="page" data-page={product.id}>
      <section className={'cover profile ' + product.id}>
        <div className="wrap">
          <div className="portrait">
            {product.id === 'ea-01' && <Engraving count={48}/>}
            {product.id === 'ea-03' && <svg className="lunar-orbits" viewBox="-300 -300 600 600" aria-hidden="true" fill="none" stroke="#c6dcc37a">
              {Array.from({length:18},(_,i)=><circle key={i} r={205+6*i} cx={i*3}/>)}
            </svg>}
            <DragonArt product={product}/>
          </div>
          <div className="profile-copy">
            <span className="imprint">{product.id === 'ea-01' ? 'XAUUSD　/　MT4 + MT5' : product.id === 'ea-02' ? 'FX majors　/　MT4 + MT5' : 'Gold & indices　/　MT5'}</span>
            <h1>{product.name.split(' ')[0]} <em>Dragon</em></h1>
            <p>{product.tagline}</p>
            <div className="cover-links">
              <a className="cover-action" href={'#contact/'+product.id}>Request demo <ArrowUpRight/></a>
              <Explore className="strategy-link">How it trades <ArrowDown size={17}/></Explore>
            </div>
          </div>
          {product.id === 'ea-02' && <div className="currency-loop">{['EURUSD','GBPUSD','USDJPY'].map(pair=><span key={pair}>{pair}</span>)}</div>}
        </div>
      </section>

      <div className="ea-studies" data-dragon={product.id} key={product.id}>
        <StrategyStudy product={product}/>
        <RiskStudy product={product}/>
        <TradingSpecs product={product}/>
      </div>
    </div>
  );
}
