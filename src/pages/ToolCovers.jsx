import { RISK_LABEL } from '../data/siteData';
import { useState } from 'react';
import { ArrowDown, ArrowRight, Minus, Plus } from 'lucide-react';
import { Explore } from './Covers';
import { Clocks, Coins } from './DeskArt';

export function RiskCover({ switches, toggle }) {
  const [index, setIndex]=useState(0);
  const current=switches[index];
  return <section className="cover vault">
    <div className="wrap">
      <div className="vault-wheel">
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <defs>
            <linearGradient id="metal" x2=".9" y2=".8"><stop stopColor="#ab7939"/><stop offset=".4" stopColor="#fff2ba"/><stop offset=".9" stopColor="#b99050"/></linearGradient>
          </defs>
          <circle cx="200" cy="200" r="192" fill="#154536" stroke="url(#metal)" strokeWidth="10"/>
          {Array.from({length:100},(_,i)=><path key={i} d={i%5?'M200 20V29':'M200 18V39'} transform={'rotate('+i*3.6+' 200 200)'} stroke="#ebcf90" strokeWidth={i%5?1:3}/>)}
          {switches.map((s,i)=><circle key={s.key} r="139" cx="200" cy="200" pathLength="100" fill="none" stroke={s.on?'url(#metal)':'#326653'} strokeDasharray="19 81" strokeWidth="14" transform={'rotate('+(72*i-88)+' 200 200)'}/>)}
          <g className="wheel-pointer" style={{rotate:index*72+'deg'}}><path d="M200 67l-12 22h24Z" fill="#fff2ba"/></g>
          <path d="M200 114Q222 135 267 141V205Q266 253 200 288Q134 253 133 205V141Q178 135 200 114Z" stroke="url(#metal)" fill="#10372c" strokeWidth="3"/>
          <text x="200" y="222" textAnchor="middle" fill="#fff2cc" fontSize="60" fontFamily="var(--f-hero-accent)">{switches.filter(s=>s.on).length}/5</text>
        </svg>
      </div>
      <div><span className="imprint">Risk management　/　Demo controls</span>
        <h1>Order <em>guards.</em></h1>
        <p>Explore the five checks an EA can use. These settings only change this preview.</p>
        <div className="guard-choices">{switches.map((s,i)=><button key={s.key} aria-label={s.title} aria-pressed={index===i} onClick={()=>setIndex(i)}>0{i+1}</button>)}</div>
        <button className="guard-toggle" role="switch" aria-checked={current.on} onClick={()=>toggle(current.key)}>
          <span><b>{current.title}</b>{current.desc}</span><strong>{current.on?'On':'Off'}</strong>
        </button>
        <a className="tlink" href="#calculator">Calculate position size <ArrowRight size={18}/></a>
      </div>
    </div>
  </section>;
}

export function SizingCover({ stats, stop, setStop, instrument }) {
  return <section className="cover sizing">
    <div className="wrap">
      <span className="imprint">Position sizing　/　{instrument}</span>
      <div className="size-top">
        <h1>Measure <em>your risk.</em></h1>
        <output>{stats.lot} <small>lots</small></output>
      </div>
      <p>Move the stop distance to see how the example lot size changes for {stats.amt} at risk. Change the balance below. Planned risk is {RISK_LABEL} per trade.</p>
      <div className="slide-rule">
        <button aria-label="Reduce distance" onClick={()=>setStop(Math.max(5,stop-1))}><Minus/></button>
        <div>
          <div className="rule-labels">{[5,44,83,122,161,200].map(n=><span key={n}>{n}</span>)}</div>
          <input aria-label="Stop distance in pips" type="range" value={stop} min="5" max="200" onChange={e=>setStop(+e.target.value)}/>
        </div>
        <button aria-label="Increase distance" onClick={()=>setStop(Math.min(200,stop+1))}><Plus/></button>
      </div>
      <div className="rule-footer"><b>{stop} pips</b><small>Illustration only · Confirm tick value and lot increments with your broker.</small></div>
    </div>
  </section>;
}

export function SessionCover({ utc }) {
  return <section className="cover world-time">
    <div className="wrap">
      <span className="imprint">Local clocks　/　{utc}</span>
      <h1>Trading <em>hours.</em></h1>
      <div className="desk-art"><Clocks/></div>
      <p>Match your local market clock to the UTC session windows below. Broker time and daylight saving can shift the overlap.</p>
    </div>
  </section>;
}

export function HostingCover() {
  return <section className="cover cable">
    <div className="wrap">
      <div><span className="imprint">Windows VPS　/　MT4 + MT5</span>
        <h1>Where your<br/> <em>EA runs.</em></h1>
        <p>A virtual server keeps MetaTrader running when your laptop is closed. Compare the connection from each location to your broker.</p>
        <Explore>Check latency <ArrowDown/></Explore>
      </div>
      <div className="network">
        <svg viewBox="0 0 600 490" aria-hidden="true">
          <defs><pattern id="network-dots" patternUnits="userSpaceOnUse" width="7" height="7"><circle cx="3.5" cy="3.5" r="2.7" fill="#a7cfb6"/></pattern></defs>
          <g fill="none" stroke="#97c2ac55">
            {[50,100,150,200,245].map(r=><circle key={r} cx="300" cy="245" r={r}/>)}
            <path d="M0 245H600M300 0V490M88 33L512 457M88 457 512 33"/>
          </g>
          <path fill="url(#network-dots)" d="M26 146L8 116 84 101 146 122 197 106 201 147 160 189 144 228 99 221 126 263 170 274 194 255 248 301 181 397 182 421 146 375 152 332 117 281 73 231 46 168Z M192 76L259 53 244 107 213 133Z M275 182L309 136 355 145 424 105 570 138 509 171 504 219 466 249 488 305 441 276 425 242 397 279 367 220 313 203 301 180Z M292 201L350 218 380 278 327 375 311 339 304 293 271 290 249 248Z M473 344L527 320 552 366 484 383Z"/>
          <g fill="none" stroke="#ffda8c" strokeWidth="2"><path d="M139 199Q189 50 292 162T458 289"/><path className="network-flow" d="M139 199Q189 50 292 162T458 289" stroke="#fff" strokeWidth="6" strokeDasharray="10 240"/></g>
          {[[139,199,'New York'],[292,162,'London'],[458,289,'Singapore']].map(([x,y,city])=><g key={city} transform={'translate('+x+' '+y+')'}>
            <circle r="16" fill="none" stroke="#fff3a5"/><circle r="8" fill="#ffd885"/>
            <text y="-29" textAnchor="middle" fill="white" stroke="#173e36" strokeWidth="6" paintOrder="stroke" fontSize="24">{city}</text>
          </g>)}
        </svg>
      </div>
    </div>
  </section>;
}

export function GrowthCover() {
  return <section className="cover growth">
    <div className="wrap">
      <span className="imprint">Return calculator</span>
      <h1>Reinvest <em>or</em> withdraw?</h1>
      <div className="fork">
        <p><b>Reinvest</b>Each month starts with the previous month’s gains or losses included.</p>
        <div className="desk-art"><Coins/></div>
        <p><b>Withdraw</b>The example sets aside monthly gains and tracks the cash separately.</p>
      </div>
      <Explore>Model a scenario <ArrowDown/></Explore>
    </div>
  </section>;
}

function Cog({ x, y, radius, teeth, reverse }) {
  return <g transform={'translate('+x+' '+y+')'}>
    <g className={reverse?'cog reverse':'cog'} style={{'--turn': (reverse?-1:1)*360*5/teeth+'deg'}}>
      {Array.from({length:teeth},(_,i)=><rect key={i} fill="currentColor" x="-7" y={-radius-12} width="14" height="19" rx="2" transform={'rotate('+360*i/teeth+')'}/>)}
      <circle r={radius-4} fill="none" stroke="currentColor" strokeWidth="14"/>
      <circle r={radius*.27} fill="none" stroke="currentColor" strokeWidth="10"/>
      {Array.from({length:6},(_,i)=><path key={i} d={'M0 -'+radius*.26+'V-'+(radius-7)} stroke="currentColor" strokeWidth="13" transform={'rotate('+60*i+')'}/>)}
    </g>
  </g>;
}

export function WorksCover() {
  return <section className="cover blueprint">
    <div className="wrap">
      <div><span className="imprint">How it works　/　MQL4 + MQL5</span>
        <h1>How an EA<br/> <em>works.</em></h1>
        <p>An Expert Advisor reads prices in MetaTrader, checks your trading rules and sends orders to your broker when the conditions match. Learn how to install one and test it on a demo account.</p>
        <Explore>See installation steps <ArrowDown/></Explore>
      </div>
      <svg viewBox="0 0 530 420" aria-hidden="true">
        <g fill="none" stroke="#43835a" strokeDasharray="5 4" opacity=".65"><path d="M153 0V420M359 0V420M398 0V420M0 225H530M0 124H530M0 310H530"/><circle cx="153" cy="225" r="157"/><circle cx="359" cy="124" r="101"/><circle cx="398" cy="310" r="99"/></g>
        <Cog x={153} y={225} radius={144} teeth={30}/>
        <g color="#b98a43"><Cog x={359} y={124} radius={78} teeth={16} reverse/></g>
        <Cog x={398} y={310} radius={96} teeth={20}/>
      </svg>
    </div>
  </section>;
}
