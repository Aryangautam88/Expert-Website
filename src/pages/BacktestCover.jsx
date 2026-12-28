import { useEffect, useState } from 'react';
import { ArrowDown, Pause, Play, RotateCcw } from 'lucide-react';
import { Explore } from './Covers';
import './BacktestCover.css';

function MarketWatch({ market, rows, cursor }) {
  const low = Math.min(...market.prices);
  const range = Math.max(...market.prices) - low || 1;
  const point = rows[cursor];
  const positions = rows.map((row,i) => [
    -155 + 310*i/(rows.length-1), 72 - (row.price-low)/range*90,
  ]);
  const [x,y] = positions[cursor];
  const dates = [1,5,10,15,20,25,31];
  const angle = day => (day-1)*9 - 135;
  const price = point.price.toLocaleString('en-US', {minimumFractionDigits:market.precision, maximumFractionDigits:market.precision});
  return <figure className="bt-watch">
    <svg viewBox="-320 -346 640 664" role="img" aria-label={market.label+', January '+point.day+', 2024, '+price+' '+market.unit}>
      <defs>
        <linearGradient id="bt-metal" x2=".83" y2=".85">
          {['#906137','#fff1b9','#b68446','#ffecb3','#bd843c','#fce8ab','#986335'].map((c,i)=>
            <stop key={i} offset={i/6} stopColor={c}/>)}
        </linearGradient>
        <radialGradient id="bt-enamel" cx=".34" cy=".18" r=".86">
          <stop stopColor="#256550"/><stop offset=".7" stopColor="#0d402f"/><stop offset="1" stopColor="#072921"/>
        </radialGradient>
        <linearGradient id="bt-haze" x2="0" y2="1">
          <stop stopColor="#9de5b6" stopOpacity=".45"/><stop offset="1" stopColor="#9de5b6" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <g className="bt-case" fill="url(#bt-metal)">
        <circle cy="-290" r="44" fill="none" stroke="url(#bt-metal)" strokeWidth="11"/>
        <rect x="-20" y="-290" width="40" height="55" rx="5"/>
        <rect x="-32" y="-296" width="64" height="31" rx="8" stroke="#856233"/>
        {Array.from({length:16},(_,i)=><path key={i} d={'M'+(i*3.5-26)+' -294v27'} stroke="#83531c" opacity=".66"/>)}
        <circle r="263" cy="7" fill="#906538"/>
        <circle r="264" stroke="#fff2bd" strokeWidth="2"/>
        <circle r="254" stroke="#8d5b24" strokeWidth="8" strokeDasharray="1 3" fill="none"/>
        <circle r="244" fill="url(#bt-enamel)" stroke="#fbebc9" strokeWidth="2"/>
        <circle r="235" stroke="#bc935a" fill="none"/>
        <circle r="189" stroke="#f5d994" opacity=".44" fill="none"/>
        <g fill="none" stroke="#e9cc88" opacity=".1">
          {Array.from({length:54},(_,i)=><ellipse key={i} rx="185" ry="152" transform={'rotate('+i*180/54+')'}/>)}
        </g>
        {Array.from({length:121}, (_,i)=>
          <path key={i} d={i%4?'M0 -230v6':'M0 -230v13'} transform={'rotate('+(i*2.25-135)+')'}
            stroke={i%4?'#b5bba1':'#f8dc9a'} strokeWidth={i%4?1:2.5}/>)}
        {dates.map(day=><text key={day} y="-198" fontSize="18" fill="#fae3b1" textAnchor="middle" transform={'rotate('+angle(day)+')'}>{day}</text>)}
        <g transform={'rotate('+angle(point.day)+')'} className="bt-pointer">
          <path d="M-9 -240H9L0 -217Z" stroke="#7f572e" fill="#ffde86"/>
          <path d="M0 -191V-178" stroke="#ffe4a0" strokeWidth="3"/>
        </g>
        <g fill="#ffe8b2" textAnchor="middle">
          <text y="-131" letterSpacing="4" fontSize="15">SHENRON</text>
          <path d="M-45 -113h35m20 0h35" stroke="currentColor" color="#ded29f"/>
          <path d="M0 -119l5 6-5 6-5-6Z"/>
          <text y="-66" fontSize="26" className="bt-date">January {point.day}, 2024</text>
        </g>
        <g fill="none" stroke="#e8f6dc" strokeOpacity=".16">
          {[-18,12,42,72].map(n=><path key={n} d={'M-157 '+n+'h314'}/>)}
        </g>
        <polyline points={positions.join(' ')} fill="none" stroke="#accab9" strokeWidth="2" strokeDasharray="4 6"/>
        <polygon points={'-155,83 '+positions.slice(0,cursor+1).join(' ')+' '+x+',83'} fill="url(#bt-haze)"/>
        <polyline points={positions.slice(0,cursor+1).join(' ')} fill="none" stroke="#b5f1c6" strokeWidth="4" strokeLinejoin="round"/>
        <path d={'M'+x+' -26V81'} stroke="#ffde95" strokeDasharray="3 4"/>
        <circle cx={x} cy={y} r="10" fill="#f3cf7436" stroke="#f9df92"/>
        <circle cx={x} cy={y} r="5" fill="#ffe699"/>
        <text y="122" textAnchor="middle" fontSize="33" fill="#fffbdd" fontWeight="550">{price}</text>
        <text y="151" textAnchor="middle" fontSize="14" fill="#c1dacf">{market.unit}</text>
        <text y="211" textAnchor="middle" fontSize="17" letterSpacing="2" fill="#f7e0ad">{market.label.toUpperCase()}</text>
      </g>
    </svg>
  </figure>;
}

export function BacktestCover({ market, rows }) {
  const last = rows.length-1;
  const [cursor,setCursor] = useState(last);
  const [playing,setPlaying] = useState(false);
  useEffect(()=>{
    if (!playing) return;
    const timer = setTimeout(()=>{
      setCursor(cursor+1);
      if (cursor+1 === last) setPlaying(false);
    },700);
    return ()=>clearTimeout(timer);
  },[cursor,last,playing]);
  return <section className="cover bt-cover">
    <div className="wrap">
      <div>
        <span className="imprint">Shenron　/　Historical data</span>
        <h1>Backtests <em>in motion.</em></h1>
        <p>Replay 21 daily prices for {market.label === 'Gold futures' ? 'gold futures' : market.label} from January 2024. Then see how a simple trading rule performed across three markets.</p>
        <div className="cover-links">
          <Explore>View backtests <ArrowDown/></Explore>
          <button className="bt-play" onClick={()=>{
            if (cursor === last) setCursor(0);
            setPlaying(!playing);
          }}>
            {playing ? <Pause/> : cursor === last ? <RotateCcw/> : <Play/>}
            {playing ? 'Pause' : cursor === last ? 'Replay prices' : 'Resume'}
          </button>
        </div>
      </div>
      <MarketWatch market={market} rows={rows} cursor={cursor}/>
    </div>
  </section>;
}
