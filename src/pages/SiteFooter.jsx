import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { channels } from '../data/channels';
import './SiteFooter.css';

const year = new Date().getFullYear();

const columns = [
  ['Expert Advisors', [
    ['Gold Dragon', 'ea-01'], ['Jade Dragon', 'ea-02'], ['Shadow Dragon', 'ea-03'],
    ['Compare advisors', 'compare-eas'], ['Pricing', 'pricing'], ['How it works', 'how'],
  ]],
  ['Performance', [
    ['Results', 'results'], ['Backtests', 'backtesting'], ['Sample records', 'verified-records'],
    ['Return calculator', 'return-calculator'], ['Position sizing', 'calculator'], ['Risk controls', 'risk-management'],
  ]],
  ['Resources', [
    ['Trading hours', 'timeframes'], ['VPS services', 'vps'], ['Tutorials', 'tutorials'],
    ['Reviews', 'testimonials'], ['FAQ', 'faq'],
  ]],
  ['Shenron Global', [
    ['Our story', 'about'], ['Contact', 'relationship-manager'], ['Log in', 'login'], ['Register', 'register'],
    ['Risk disclosure', 'disclosure'], ['Terms of service', 'terms'],
  ]],
];

function Valley() {
  return <svg className="valley" viewBox="0 0 1440 300" aria-hidden="true" preserveAspectRatio="none">
    <defs>
      <linearGradient id="horizon-sun" x2="0" y2="1">
        <stop stopColor="#efba60" /><stop offset=".6" stopColor="#ffe6a4" />
      </linearGradient>
      <linearGradient id="lake" x2="0" y2="1">
        <stop stopColor="#d7eada" /><stop offset="1" stopColor="#f5faf5" />
      </linearGradient>
      <path id="spruce" d="M0 0v-13l-11 4 7-13-6 3 7-16-4 2 7-21 7 21-4-2 7 16-6-3 7 13-10-4V0Z" />
    </defs>
    <g className="evening">
      <circle cx="720" cy="189" r="87" fill="url(#horizon-sun)" />
      {[104,117,130].map(r=><circle key={r} cx="720" cy="189" r={r} fill="none" stroke="#c99942" opacity=".42" />)}
      <path d="M491 127h178m-105 7h42m153 13h175m-122-9h45" stroke="white" strokeWidth="3" />
    </g>
    <g className="geese" stroke="#285d48" fill="none" strokeWidth="2" strokeLinecap="round">
      <path d="M905 86q10-2 16 6 5-10 16-11m6-15q6-1 11 4 4-7 10-7m-65-12q6 0 10 5 4-6 10-7" />
    </g>
    <path fill="#c4ded0" d="M0 43 86 91 214 62 354 119 461 100 658 178 742 173 832 126 888 136 1057 70 1205 112 1331 69 1440 97V200H0Z" />
    <path fill="#8bbca4" d="M0 50 174 118 293 97 438 152 520 137 693 195 836 174 961 140 1075 148 1268 76 1440 110V200H0Z" />
    <path fill="url(#lake)" d="M0 194H1440V300H0Z" />
    {Array.from({length:12},(_,i)=><path key={i} stroke={i%3 ? '#fffbe9' : '#f6db9b'} strokeWidth="3" strokeLinecap="round"
      d={`M${650+i*5+16*Math.sin(i*4)} ${197+i*6}h${128-i*9}`} />)}
    {[false,true].map(flip=><g key={String(flip)} transform={flip ? 'translate(1440 0) scale(-1 1)' : undefined}>
      <path fill="#538d78" d="M0 90 119 88 283 138 364 131 469 163 568 182 623 202H0Z" />
      <g fill="#205843">
        <path d="M0 38Q142 133 246 147T510 219L0 253Z" />
        {Array.from({length:95},(_,i)=>{
          const x=i*5;
          const scale=(1-i/102)*(.62+.36*Math.sin(i*8.5)+.45*Math.cos(i*3.3))+.23;
          return <use key={i} href="#spruce" transform={`translate(${x} ${72+Math.sqrt(i)*15}) scale(${scale})`} />;
        })}
      </g>
      <path fill="#123e33" d="M0 133Q94 168 185 184T356 244L0 273Z" />
      {[0,40,70,85,121,159,188,209,227,253,270].map((x,i)=><use key={x} href="#spruce" fill="#123e33"
        transform={`translate(${x} ${170+x*.24}) scale(${(1-i/13)*(2.4+Math.cos(i*2.1))})`} />)}
    </g>)}
  </svg>;
}

const landscape = <Valley />;

export function SiteFooter({ onTop }) {
  return <footer className="site-end">
    <div className="end-invite">
      <h2>Let’s talk <em>strategy.</em></h2>
      <a href="#relationship-manager" className="btn btn-gold">Contact the team <ArrowUpRight /></a>
      {landscape}
    </div>
    <div className="wrap">
      <div className="end-directory">
        <div className="end-brand">
          <a href="#home" onClick={() => { if (!location.hash || location.hash === '#home') onTop(); }} className="logo" aria-label="Shenron Global home"><img src="/shenron-logo.png" alt="Shenron Global" width="940" height="302" /></a>
          <p>Expert Advisors for MetaTrader 4 and 5, built around your trading rules.</p>
          <a href="mailto:support@shenronglobal.ae">support@shenronglobal.ae</a>
          <div className="end-socials">{channels.map(([Icon,name,,url]) => <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}><Icon size={18} /></a>)}</div>
        </div>
        {columns.map(([heading,links])=><nav key={heading} aria-label={heading}>
          <h3>{heading}</h3>
          {links.map(([text,id])=><a key={id} href={`#${id}`} onClick={()=>{
            if (location.hash === '#' + id) onTop();
          }}>{text}</a>)}
        </nav>)}
      </div>
      <p className="end-warning"><strong>Risk warning.</strong> Trading forex, gold and CFDs on margin carries a high level of risk and may not be suitable for all investors. You could lose more than your initial deposit. Backtested or past performance does not guarantee future results. Expert Advisors follow programmed rules and cannot eliminate market risk.</p>
      <div className="end-base">
        <span>© {year} Shenron Global</span>
        <a href="https://www.shenronglobal.ae" target="_blank" rel="noopener noreferrer">www.shenronglobal.ae</a>
        <button onClick={onTop}>Back to top <ArrowUp size={16} /></button>
      </div>
    </div>
  </footer>;
}
