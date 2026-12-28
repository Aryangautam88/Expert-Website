import { useEffect, useState } from 'react';
import { ArrowDown, Clock3 } from 'lucide-react';
import { Explore } from './Covers';
import './ContactCover.css';

function Tower({ x, h, width, type=0 }) {
  const roof = type===0 ? 'L0 0H'+width : type===1 ? 'L0 23L'+width+' 0' :
    'L0 18H'+width*.2+'V7H'+width*.36+'V0H'+width*.7+'V15H'+width;
  const outline='M0 '+h+roof+'V'+h+'Z';
  return <g transform={'translate('+x+' '+(450-h)+')'}>
    <path d={outline} fill="currentColor"/>
    <path d={outline} fill={type===0?'url(#glass)':'url(#panes)'}/>
    <path d={'M0 '+h+'V24L'+width*.34+' 12V'+h+'Z'} fill="#ffdd932e"/>
    {type===2 && <path d={'M'+width*.5+' 0v-16'} stroke="currentColor" strokeWidth="2"/>}
  </g>;
}

// Each layer has its own scroll distance. All scene coordinates meet at the waterline.
function Dubai() {
  return <svg className="creek" viewBox="0 0 1440 600" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="creek-water" x2="0" y2="1"><stop stopColor="#bbd9bf"/><stop offset="1" stopColor="#5ca08d"/></linearGradient>
      <linearGradient id="creek-sun" x2="0" y2="1"><stop stopColor="#edaa55"/><stop offset="1" stopColor="#fff3ae"/></linearGradient>
      <pattern id="glass" width="10" height="8" patternUnits="userSpaceOnUse"><path fill="#ffeac84a" d="M1 1h8v1H1Z"/></pattern>
      <pattern id="panes" width="8" height="9" patternUnits="userSpaceOnUse"><path fill="#f3eab343" d="M1 0h2v4H1Z"/></pattern>
      <pattern id="ribs" width="5" height="7" patternUnits="userSpaceOnUse"><path d="M0 0V7M0 0H5" stroke="#aae1c887" strokeWidth="1.5"/></pattern>
      <g id="sail">
        <path fill="#164c40" d="M-30 0H30L20 6H-20Z"/>
        <path fill="#fff7df" d="M-3 -63L-24 -3H-3ZM0 -53L25 -3H0Z"/>
        <path stroke="#144737" strokeWidth="1.5" d="M-2 -66V1"/>
      </g>
      <path id="spire" d="M-60 450V398H-51V356H-44V314H-35V260H-27V207H-19V150H-12V119H-7V91H-3V54H2V113H7V154H13V210H19V247H26V286H33V344H43V376H52V422H62V450Z"/>
    </defs>
    <g className="creek-light">
      <circle cx="1016" cy="312" r="167" fill="url(#creek-sun)"/>
      {[183,195].map(r=><circle key={r} cx="1016" cy="312" r={r} fill="none" stroke="#d29e51" opacity=".55"/>)}
      <path d="M715 244h217m-80 9h115m115-69h182m-106 8h71m-480 86h103" stroke="#fff9e2" strokeWidth="4" strokeLinecap="round"/>
    </g>
    <g className="creek-distance" color="#86b59e">
      {Array.from({length:38},(_,i)=><Tower key={i} x={430+i*28} h={38+Math.round((1+Math.sin(i*2.61))*44*Math.min(1,i/10))} width={22+i%3*10} type={i%3}/>)}
      <path d="M0 450Q350 376 652 437H1440V480H0Z" fill="#86b59e"/>
    </g>
    <g className="creek-center">
      <g color="#468774">
        {[[722,86,50],[778,127,40],[832,182,42],[884,98,45],[942,157,36],[986,110,57],[1154,183,54],[1214,244,45],[1266,195,49],[1360,266,70]].map(([x,h,w],i)=>
          <Tower key={x} x={x} h={h} width={w} type={(i+2)%3}/>)}
      </g>
      <g transform="translate(1090)">
        <path stroke="#305f52" strokeWidth="2.5" d="M0 24V126"/>
        <use href="#spire" fill="#235b4f"/>
        <use href="#spire" fill="url(#ribs)"/>
        {[-44,-35,-27,-19,-12,-7,-3].map((x,i)=><path key={x} stroke="#ebcf8a" strokeWidth={i===6?2:4} d={'M'+x+' '+[314,260,207,150,119,91,54][i]+'V450'}/>)}
      </g>
    </g>
    <g color="#184d40">
      <Tower x={818} h={65} width={82}/><Tower x={962} h={90} width={64} type={2}/>
      <Tower x={1140} h={120} width={80} type={1}/><Tower x={1274} h={235} width={72} type={1}/>
      <Tower x={1357} h={170} width={84}/>
      <path d="M0 450V426Q183 391 379 433Q600 454 764 424T1100 422T1440 373V450Z" fill="currentColor"/>
      <path d="M0 449H1440" stroke="#f3cb7f" strokeWidth="4"/>
    </g>
    <path d="M0 450H1440V640H0Z" fill="url(#creek-water)"/>
    <g className="creek-reflection">
      {Array.from({length:125},(_,i)=><path key={i} d={'M'+i*12+' 450v'+(13+Math.cos(i*.58)*32+(i>66?60:20))} stroke="#38665930" strokeWidth={5+i%4*3}/>)}
      {Array.from({length:32},(_,i)=><path key={i} stroke="#ffe5a2" strokeWidth={i%3+1} d={'M'+(927+39*Math.cos(i*3.4))+' '+(451+i*4.6)+'h'+(126-i*2)}/>)}
      {Array.from({length:130},(_,i)=><path key={i} d={'M'+((i*419)%1440)+' '+(454+i%36*4)+'h'+(6+i%26)} stroke={i%3?'#f5ffe384':'#437f7166'} strokeWidth="2"/>)}
    </g>
    <g className="creek-boat"><use href="#sail" transform="translate(831 517) scale(1.12)"/></g>
    <g className="creek-shore" fill="#0d392f">
      <path d="M0 495Q109 487 245 526T575 599V640H0ZM865 600Q1044 555 1195 547T1440 505V640H865Z"/>
      <path d="M1226 576q8-70 29-105l6 2q-16 44-21 105ZM1365 547q11-125-36-209l5-6q56 97 48 218Z"/>
      {[ [1257,474,.62],[1330,335,1.05],[1430,414,.86] ].map(([x,y,k])=><g key={x} transform={'translate('+x+' '+y+') scale('+k+')'}>
        {[-43,-22,0,30,58,97,134,161,192,214].map(a=><path key={a} transform={'rotate('+a+')'} d="M0 0Q47 -42 108 8Q83 -3 74 -1L68 -9L68 -2L49 -6L38 -12L40 -5Q17 -4 0 0Z"/>)}
      </g>)}
    </g>
  </svg>;
}

export function ContactCover() {
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{
    const timer=setInterval(()=>setNow(new Date()),15000);
    return ()=>clearInterval(timer);
  },[]);
  return <section className="cover waterfront">
    <Dubai/>
    <div className="wrap">
      <span className="imprint">Shenron Global　/　Contact</span>
      <h1>Let’s talk<br/><em>trading.</em></h1>
      <p>Request an advisor demo, check your MetaTrader setup or talk through the rules for your own EA.</p>
      <div className="cover-links">
        <Explore>Start a message <ArrowDown/></Explore>
        <Explore className="contact-other" target=".channel-list">Other channels</Explore>
      </div>
      <div className="local-desk"><Clock3 size={17}/>Dubai　·　{now.toLocaleTimeString('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit'})} GST</div>
    </div>
  </section>;
}
