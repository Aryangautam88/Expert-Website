import { useEffect, useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import './DeskArt.css';

export function Clocks() {
  const [now,setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);
  return <div className="clocks">
    {[['London','Europe/London'],['New York','America/New_York'],['Tokyo','Asia/Tokyo']].map(([city,timeZone]) => {
      const time = now.toLocaleTimeString('en-GB',{timeZone,hour:'2-digit',minute:'2-digit'});
      const [hour, min] = time.split(':').map(Number);
      return <div key={city}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" stroke="#b48a4e" fill="#fcfbf3"/>
          {Array.from({length:60},(_,i)=><path key={i} stroke="#255c46" strokeWidth={i%5 ? .5 : 2} d={i%5 ? 'M50 6V8' : 'M50 6V13'} transform={`rotate(${6*i} 50 50)`}/>)}
          <path d="M50 53V27" stroke="#174431" strokeWidth="4" transform={`rotate(${hour*30+min/2} 50 50)`}/>
          <path d="M50 55V16" stroke="#ac8044" strokeWidth="2" transform={`rotate(${min*6} 50 50)`}/>
          <circle cx="50" cy="50" r="3" fill="#174431"/>
        </svg>
        <strong>{city}</strong><time>{time}</time>
      </div>;
    })}
  </div>;
}

function Balance() {
  return <svg className="brass-scales" viewBox="0 0 430 235" aria-hidden="true">
    <ellipse cx="215" cy="214" rx="126" ry="9" fill="#18543612"/>
    <path d="M207 42H223V187Q228 202 278 202V212H152V202Q202 202 207 187Z" fill="#174e3a"/>
    <path stroke="#b88b42" strokeWidth="3" d="M215 20V195M168 201H262"/>
    <g className="weigh">
      <path d="M54 72Q126 59 215 44Q306 59 376 72" stroke="#b48645" fill="none" strokeWidth="7"/>
      {[66,364].map((x,i)=><g key={x} transform={`translate(${x},69)`}>
        <g className="pan">
          <circle r="7" fill="#164e37"/>
          <path d="M-55 83L0 0L55 83Z" fill="none" stroke="#9c7639" strokeWidth="2"/>
          <path d="M-60 82H60Q48 108 0 108T-60 82" fill={i ? '#b0803a' : '#216448'} />
        </g>
      </g>)}
    </g>
    <circle cx="215" cy="44" r="15" fill="#dbb573" stroke="#fff8da" strokeWidth="3"/>
    <circle cx="215" cy="44" r="6" fill="#183c2f"/>
  </svg>;
}

export function Coins() {
  return <div className="coin-stacks" aria-hidden="true">
    {[5,8,4].map((count,index)=><div key={index}>{Array.from({length:count},(_,n)=>
      <i key={n} style={{zIndex: count-n, '--delay': (count-n)*80+'ms'}} />)}</div>)}
  </div>;
}

export function DeskArt({ page }) {
  switch(page) {
    case 'Risk disclosure': return <Balance/>;
    case 'Terms of service':
      return <div className="license-folio" aria-hidden="true"><div>
        <small>Shenron Global</small><strong>EA License</strong>
        <i/><i/><i/><i/><BadgeCheck size={58}/></div></div>;
    default: return null;
  }
}
