import { MarketEngraving } from './MarketEngraving';
import { PlatformFilter } from './PlatformFilter';
import './BotDiscovery.css';
import { useState } from 'react';
import { ArrowUpRight, ArrowRight, ArrowDown, RotateCcw, Shield, Coins, Gem } from 'lucide-react';
import { DragonArt } from './DragonSections';
import { Explore } from './Covers';

const emblems = [Gem, Coins, Shield];
const setups = [
  {
    symbol:'XAUUSD', tf:'M15', rule:'Morning high', decision:'Breakout confirmed',
    reason:'A 15-minute candle closed above the range. Gold now checks the spread.',
    path:[36,45,41,34,39,48,43,52,58,47,50,42,46,40,33,44,49,54,50,61,71,66,73,83,76,80,74,70,77,87,91,86,93],
    event:20, level:64,
  },
  {
    symbol:'EURUSD', tf:'M15', rule:'Pullback zone', decision:'Exposure check',
    reason:'The hourly trend fits. Jade checks for trades already selling USD.',
    path:[23,29,25,39,42,35,48,39,44,53,51,62,71,64,70,83,75,68,74,65,59,52,56,65,71,67,78,83,79,89,96,86,91],
    event:22, level:53,
  },
  {
    symbol:'US30', tf:'M5', rule:'London range', decision:'Entry paused',
    reason:'The daily loss limit blocks this breakout trade.',
    path:[46,37,48,52,62,58,50,53,47,41,55,64,59,55,58,46,40,49,44,53,60,57,62,79,83,75,89,74,63,52,42,55,47],
    event:23, level:71,
  },
];

const y = price=>280-price*2.45;
const x = index=>18+index*17;

function ExamplePlot({ setup }) {
  const {path, event, level, rule} = setup;
  const spot = x(event);
  return <svg className="decision-chart" viewBox="0 0 580 303" aria-hidden="true">
    <defs><pattern id={setup.symbol+"-grid"} width="68" height="48" patternUnits="userSpaceOnUse">
      <path d="M68 0H0V48" fill="none" stroke="#e6fff51c"/>
    </pattern></defs>
    <rect width="580" height="288" fill={'url(#'+setup.symbol+'-grid)'}/>
    <rect y={y(level)} width={spot} height="25" fill="#e4b75910"/>
    <path d={'M0 '+y(level)+'H'+spot} stroke="#e6c786" strokeDasharray="5 5"/>
    <text x="9" y={y(level)-12} fill="#f6d38c" fontSize="23">{rule}</text>
    {path.slice(1).map((v,i)=>{
      const a=y(path[i]),b=y(v),cx=x(i+1);
      const color=b<a?'#81dcb0':'#df997c';
      return <g className="price-bar" key={i} style={{'--seq':i}} fill={color}>
        <path d={'M'+cx+' '+(Math.min(a,b)-5-i%5*2)+'V'+(Math.max(a,b)+7+i%4*3)} stroke={color} strokeWidth="1.6"/>
        <rect x={cx-5} width="10" rx="1.4" y={Math.min(a,b)} height={Math.max(3,Math.abs(a-b))}/>
      </g>;
    })}
    <g className="event-marker">
      <path d={'M'+spot+' 14V261'} stroke="#f3e3b7" strokeDasharray="3 5"/>
      <circle cx={spot} cy={y(path[event])} r="18" fill="#eab75345" stroke="#f9dba2"/>
      <circle cx={spot} cy={y(path[event])} r="5" fill="#fff3ca"/>
    </g>
    {Array.from({length:5},(_,i)=><text key={i} fill="#afc8bc" fontSize="21" x={8+i*129} y="291">
      {new Date(Date.UTC(2000,0,1,6,i*(setup.tf==='M5'?40:120))).toISOString().slice(11,16)}
    </text>)}
  </svg>;
}

function TradeExample({ index, name }) {
  const [replay, setReplay] = useState(0);
  const setup = setups[index];
  return <div className="trade-machine">
    <div className="preview-plot">
      <div><strong>{setup.symbol} · {setup.tf}</strong>
        <button onClick={()=>setReplay(n=>n+1)} aria-label="Replay price example"><RotateCcw size={18}/></button>
      </div>
      <ExamplePlot key={replay} setup={setup}/>
    </div>
    <div className="trade-verdict">
      <span className="imprint">Example · {name}</span>
      <b>{setup.decision}</b>
      <span>{setup.reason}</span>
    </div>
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

const markets = ['Spot gold','Major currencies','Indices & gold'];
const demoNotes = [
  'Watch how the spread changes around the open. Gold waits for a 15-minute close above the range.',
  'Compare the hourly trend with the 15-minute pullback. Look for positions that already share dollar exposure.',
  'Check the daily reset time against your broker’s clock. Open losses count toward Shadow’s equity limit.',
];

function MarketFinder({ advisors }) {
  const [index, choose] = useState(0);
  const advisor = advisors[index];
  return <section className="finder">
    <div className="wrap">
      <div className="finder-intro">
        <span className="imprint">Strategy finder</span>
        <h2>Start with the market <em>you know.</em></h2>
        <p>Pick the instruments you follow to see which Dragon covers them and what to watch in a demo session.</p>
        <div className="machine-tabs" role="group" aria-label="Choose a market">
          {advisors.map((item,i)=>{
            const Emblem=emblems[i];
            return <button type="button" key={item.id} data-dragon={item.id} aria-pressed={index===i} onClick={()=>choose(i)}>
              <span className="advisor-coin"><Emblem aria-hidden="true" strokeWidth={1.65}/></span>
              <span>{markets[i]}<small>{item.name.replace(' EA','')}</small></span>
              <ArrowRight size={18} aria-hidden="true"/>
            </button>;
          })}
        </div>
      </div>
      <div className="finder-preview" aria-live="polite">
        <div className="finder-match" key={advisor.id}>
          <DragonArt product={advisor}/>
          <div>
            <h3>{advisor.name}</h3>
            <b>{advisor.specs[0][1]} <span>· {advisor.platforms.join(' & ')}</span></b>
            <p>{demoNotes[index]}</p>
            <a className="tlink" href={'#'+advisor.id}>See settings <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <TradeExample key={index} index={index} name={advisor.name.replace(' EA','')}/>
      </div>
    </div>
  </section>;
}

function PlatformGuide({advisors}) {
  return <section className="platform-guide">
    <div className="wrap">
      <span className="imprint">MetaTrader compatibility</span>
      <h2>What changes <em>between platforms?</em></h2>
      {['MT4','MT5'].map((name,i)=><div className="platform-row" key={name}>
        <h3>{name}</h3>
        <div className="terminal-file" aria-hidden="true">.ex{i+4}</div>
        <p>{i===0 ? 'Gold and Jade run on MetaTrader 4. Use the .ex4 file and check your broker’s symbol names in Market Watch.' :
          'All three Dragons run on MetaTrader 5. Use the .ex5 file and test the matching preset in Strategy Tester before attaching it to a demo chart.'}</p>
        <div className="platform-advisors">
          {advisors.filter(item=>item.platforms.includes(name)).map(item=>
            <a key={item.id} href={'#'+item.id} data-dragon={item.id}>{item.name.split(' ')[0]} <ArrowUpRight size={14}/></a>)}
        </div>
      </div>)}
      <a className="tlink" href="#compare-eas">Compare every specification <ArrowUpRight size={18}/></a>
    </div>
  </section>;
}

export function TradingPreview({ advisors }) {
  const [platform, setPlatform] = useState('All');
  const products=advisors.filter(item=>platform==='All'||item.platforms.includes(platform));
  return <>
    <section className="cover collection-cover">
      <div className="wrap">
        <div className="collection-intro">
          <span className="imprint">MetaTrader Expert Advisors</span>
          <h1>Meet the <em>Dragons.</em></h1>
          <p aria-live="polite">{platform==='MT4' ? 'Gold and Jade bring gold breakouts and currency pullbacks to MT4.' :
            platform==='MT5' ? 'All three advisors support MT5, including Shadow’s daily equity controls.' :
            'Explore three trading strategies for gold, major currencies and indices on MetaTrader.'}</p>
        </div>
        <div className="print-fan" data-count={products.length}>
          {products.map(advisor=><StrategyPrint key={advisor.id} advisor={advisor}/>)}
        </div>
        <div className="collection-controls">
          <PlatformFilter platform={platform} onChange={setPlatform}/>
          <div className="collection-links">
            <Explore>Find your strategy <ArrowDown size={18}/></Explore>
            <a href="#compare-eas">Compare EAs <ArrowUpRight size={17}/></a>
          </div>
        </div>
      </div>
    </section>
    <MarketFinder advisors={advisors}/>
    <PlatformGuide advisors={advisors}/>
  </>;
}
