import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EA_PRODUCTS, LICENSE_PLANS } from '../data/siteData';
import { advisorReport } from '../data/advisorReport';
import { Explore } from './Covers';
import { PlatformFilter } from './PlatformFilter';
import './CompareEas.css';

const advisors = Object.values(EA_PRODUCTS);
const presets = Object.keys(advisors[0].presets);
const usd = new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', trailingZeroDisplay:'stripIfInteger' });

function RiskDial({ advisor, metric }) {
  const settings=advisor.presets.Balanced;
  const value=settings[metric];
  const angle=parseFloat(value)/5*260-130;
  return <a className="risk-watch" data-ea={advisor.id} href={'#'+advisor.id}
    aria-label={advisor.name+' · '+(metric==='risk'?'Risk per trade':'Daily loss cap')+' '+value}>
    <div className="watch-face">
      <svg viewBox="-110 -110 220 220" aria-hidden="true">
        {Array.from({length:51},(_,i)=><path key={i} d={i%10?'M0 -75v6':'M0 -75v12'} stroke="currentColor"
          strokeWidth={i%10?1:2.5} transform={'rotate('+(-130+i*5.2)+')'}/>)}
        {[0,1,2,3,4,5].map(n=>{
          const theta=(52*n-130)*Math.PI/180;
          return <text key={n} x={87*Math.sin(theta)} y={5-87*Math.cos(theta)}>{n}</text>;
        })}
        <g className="watch-hand" style={{'--bearing':angle+'deg'}}>
          <path d="M-3 16L0 -76L4 16Z" fill="currentColor"/>
          <path d="M0 16V-76L4 16Z" fill="#854710" opacity=".55"/>
        </g>
        <circle r="8" fill="#b78840" stroke="#fff3c7" strokeWidth="2"/>
        <circle r="3" fill="#594525"/>
      </svg>
      <strong>{value}</strong>
    </div>
    <span>{advisor.name.split(' ')[0]} <ArrowUpRight size={18}/></span>
  </a>;
}

function ComparisonCover({ products, platform, onChange }) {
  const [metric,setMetric]=useState('risk');
  return <section className="cover compare-cover">
    <div className="wrap">
      <span className="imprint">Balanced preset　/　Example limits</span>
      <h1>Compare the <em>Dragons.</em></h1>
      <div className="watch-switch" role="group" aria-label="Compare risk limits">
        <button aria-pressed={metric==='risk'} onClick={()=>setMetric('risk')}>Risk per trade</button>
        <button aria-pressed={metric==='dailyCap'} onClick={()=>setMetric('dailyCap')}>Daily loss cap</button>
      </div>
      <div className="watch-row" aria-live="polite">
        {products.map(item=><RiskDial key={item.id} advisor={item} metric={metric}/>)}
      </div>
      <div className="watch-controls">
        <PlatformFilter platform={platform} onChange={onChange}/>
        <Explore>Compare {products.length} advisors <ArrowDown size={18}/></Explore>
      </div>
    </div>
  </section>;
}

function RiskControls({ preset, setPreset, balance, setBalance }) {
  return <div className="compare-risk">
    <div>
      <h3>Risk settings</h3>
      <p>Change the preset or demo balance to see the amounts behind each limit. Actual losses can exceed these amounts.</p>
    </div>
    <div className="risk-inputs">
      <label>Preset
        <select value={preset} onChange={event=>setPreset(event.target.value)}>
          {presets.map(value=><option key={value}>{value}</option>)}
        </select>
      </label>
      <label>Demo balance
        <select value={balance} onChange={event=>setBalance(Number(event.target.value))}>
          {[1000,5000,10000,25000,50000,100000].map(value=>
            <option value={value} key={value}>{usd.format(value)}</option>
          )}
        </select>
      </label>
    </div>
  </div>;
}

function Limit({ rate, balance }) {
  return <><strong>{usd.format(balance * parseFloat(rate) / 100)}</strong> <small>{rate}</small></>;
}

function SpecificationSheet({ products, platform, onChange }) {
  const [preset,setPreset] = useState('Balanced');
  const [balance,setBalance] = useState(10000);

  const columns = products.map(product=>({
    ...product,
    shortName: product.name.split(' ')[0],
    settings: product.presets[preset],
    report: advisorReport(product.id),
    plan: LICENSE_PLANS[product.id === 'ea-03' ? 1 : 0],
  }));
  const span = columns.length + 1;

  function row(label, render) {
    return <tr className="spec-line">
      <th scope="row">{label}</th>
      {columns.map(advisor=><td key={advisor.id}>{render(advisor)}</td>)}
    </tr>;
  }

  return <section className="spec-sheet">
    <div className="wrap">
      <div className="spec-heading">
        <h2>Trading <em>rules.</em></h2>
        <PlatformFilter platform={platform} onChange={onChange}/>
      </div>
      <p className="compatibility" role="status">
        {platform==='MT4' ? 'Gold and Jade run on MT4. Shadow requires MT5.' :
          platform==='MT5' ? 'All three advisors run on MT5.' : 'Gold and Jade run on both platforms. Shadow runs on MT5.'}
      </p>
      <table className="ea-matrix" style={{'--count':columns.length}} aria-label="Expert Advisor comparison">
        <thead>
          <tr>
            <th scope="col">Expert Advisor</th>
            {columns.map(item=><th scope="col" key={item.id} data-ea={item.id}>
              <a href={'#'+item.id} aria-label={'View '+item.name}>{item.shortName}<ArrowUpRight size={16}/></a>
            </th>)}
          </tr>
        </thead>
        <tbody>
          {row('Markets', item=>item.specs[0][1].split(' (')[0].split(' · ').map(symbol=>
            <span className="compare-symbol" key={symbol}>{symbol}</span>))}
          {row('Entry signal', item=>item.entry)}
          {row('Timeframe', item=>item.interval)}
          {row('Entry filter', item=>item.filter)}
          {row('Sample setups per week', item=>item.weeklySetups)}
          {row('Platform', item=>item.platforms.join(' & '))}
          {row('Prop firm mode', item=>item.id==='ea-03'?'Built in':'Supported')}
          {row('Grid or martingale', ()=>'Neither')}
        </tbody>
        <tbody>
          <tr><td colSpan={span} className="matrix-band">
            <RiskControls preset={preset} setPreset={setPreset} balance={balance} setBalance={setBalance}/>
          </td></tr>
          {row('Risk per trade', item=><Limit rate={item.settings.risk} balance={balance}/>)}
          {row('Daily loss cap', item=><Limit rate={item.settings.dailyCap} balance={balance}/>)}
          {row('Protection', item=>item.id==='ea-03'?'Equity floor':'Hard stop loss')}
        </tbody>
        <tbody>
          <tr><td colSpan={span} className="matrix-band">
            <h3>Sample backtests</h3>
            <p>These simulations cover different periods. The controls above change the risk examples only.</p>
          </td></tr>
          {row('Test period', item=>item.report.period)}
          {row('Win rate', item=>item.report.winRate)}
          {row('Profit factor', item=>item.report.profitFactor)}
          {row('Maximum equity drawdown', item=>item.report.drawdown)}
          {row('Full report', item=><a href={item.report.url} aria-label={'View '+item.shortName+' backtest'}>Backtest <ArrowUpRight size={15}/></a>)}
        </tbody>
        <tbody>
          <tr><td colSpan={span} className="matrix-band">
            <h3>Monthly license</h3>
            <p>Single Advisor covers Gold or Jade. The suite includes all three advisors.</p>
          </td></tr>
          {row('Starting price', item=><><strong>{usd.format(item.plan.monthly)}</strong> <small>/ month</small></>)}
          {row('License', item=>item.plan.name)}
          {row('Try an advisor', item=><a className="compare-demo" href={'#contact/'+item.id} aria-label={'Request a '+item.shortName+' demo'}>Demo <ArrowUpRight size={15}/></a>)}
        </tbody>
      </table>
    </div>
  </section>;
}

export function CompareEasPage() {
  const [platform, setPlatform] = useState('All');
  const products = advisors.filter(item=>platform==='All' || item.platforms.includes(platform));
  return <div className="page" data-page="compare-eas">
    <ComparisonCover products={products} platform={platform} onChange={setPlatform}/>
    <SpecificationSheet products={products} platform={platform} onChange={setPlatform}/>
  </div>;
}
