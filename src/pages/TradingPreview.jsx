import { useState } from 'react';
import { ArrowUpRight, ArrowDown, RotateCcw, Shield, Coins, Gem } from 'lucide-react';
import { DragonArt } from './DragonSections';
import { Explore } from './Covers';

const emblems = [Gem, Coins, Shield];
const setups = [
  {
    intro:'Trade gold breakouts in London and New York.',
    symbol:'XAUUSD', tf:'M15', rule:'Morning high', decision:'Breakout confirmed',
    reason:'A 15-minute candle closed above the range. Gold now checks the spread.',
    path:[36,45,41,34,39,48,43,52,58,47,50,42,46,40,33,44,49,54,50,61,71,66,73,83,76,80,74,70,77,87,91,86,93],
    event:20, level:64,
  },
  {
    intro:'Follow pullbacks across three major forex pairs.',
    symbol:'EURUSD', tf:'M15', rule:'Pullback zone', decision:'Exposure check',
    reason:'The hourly trend fits. Jade checks for trades already selling USD.',
    path:[23,29,25,39,42,35,48,39,44,53,51,62,71,64,70,83,75,68,74,65,59,52,56,65,71,67,78,83,79,89,96,86,91],
    event:22, level:53,
  },
  {
    intro:'Trade London breakouts within daily loss limits.',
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

export function TradingPreview({ advisors }) {
  const [index, choose] = useState(0);
  const advisor = advisors[index];
  const setup = setups[index];
  return <section className="cover market-preview" data-dragon={advisor.id}>
    <div className="wrap">
      <div className="market-intro">
        <span className="imprint">MetaTrader 4 &amp; 5</span>
        <h1>Find your<br/><em>Expert Advisor.</em></h1>
        <div className="machine-tabs" role="group" aria-label="Choose a trading bot">
          {advisors.map((item,i)=>{
            const Emblem = emblems[i];
            return <button type="button" key={item.id} data-dragon={item.id} aria-pressed={index===i} onClick={()=>choose(i)}>
              <span className="advisor-coin"><Emblem aria-hidden="true" strokeWidth={1.65}/></span>
              {item.name.split(' ')[0]}
            </button>;
          })}
        </div>
        <p className="market-line" aria-live="polite">{setup.intro}</p>
        <div className="cover-links">
          <Explore target={'#strategy-'+advisor.id}>Explore {advisor.name.split(' ')[0]} <ArrowDown/></Explore>
          <a href={'#contact/'+advisor.id}>Request demo <ArrowUpRight/></a>
        </div>
      </div>
      <div className="market-stage">
        <div className="market-sculpture" key={advisor.id}>
          <DragonArt product={advisor}/>
        </div>
        <TradeExample key={index} index={index} name={advisor.name.replace(/ EA$/, '')}/>
      </div>
    </div>
  </section>;
}
