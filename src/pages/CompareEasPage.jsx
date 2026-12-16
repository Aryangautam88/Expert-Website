import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EA_PRODUCTS, LICENSE_PLANS } from '../data/siteData';
import { advisorReport } from '../data/advisorReport';
import { Explore } from './Covers';
import { MarketEngraving } from './MarketEngraving';
import './CompareEas.css';

const advisors = Object.values(EA_PRODUCTS);
const presets = Object.keys(advisors[0].presets);
const usd = new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', trailingZeroDisplay:'stripIfInteger' });

function PlatformFilter({ platform, onChange }) {
  return <div className="compare-platform" role="group" aria-label="Filter by MetaTrader platform">
    {['All', 'MT4', 'MT5'].map(option =>
      <button type="button" key={option} aria-pressed={option === platform} onClick={()=>onChange(option)}>
        {option === 'All' ? 'All platforms' : option}
      </button>
    )}
  </div>;
}

function StrategyPrint({ advisor }) {
  return <a className="strategy-print" data-ea={advisor.id} href={'#'+advisor.id} aria-label={'View '+advisor.name}>
    <div className="print-border">
      <span className="print-number">EA {advisor.id.slice(-2)}</span>
      <MarketEngraving id={advisor.id}/>
      <strong>{advisor.name.split(' ')[0]}</strong>
      <span className="print-caption">{advisor.entry}</span>
      <span className="print-base">{advisor.interval}<ArrowUpRight/></span>
    </div>
  </a>;
}

function ComparisonCover({ products, platform, onChange }) {
  return <section className="cover compare-cover">
    <div className="wrap">
      <div className="compare-intro">
        <span className="imprint">MetaTrader Expert Advisors</span>
        <h1>Compare the <em>Dragons.</em></h1>
        <p>{platform==='MT4' ? 'On MT4, compare gold breakouts with pullbacks in major currency pairs.' :
          platform==='MT5' ? 'On MT5, compare all three strategies across gold, forex and indices.' :
          'Choose your platform to compare entry signals, markets and risk limits.'}</p>
      </div>
      <div className="print-fan" data-count={products.length}>
        {products.map(advisor=><StrategyPrint key={advisor.id} advisor={advisor}/>)}
      </div>
      <div className="compare-controls">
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
