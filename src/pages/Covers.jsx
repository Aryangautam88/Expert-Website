import { ArrowRight, Search } from 'lucide-react';
import { LICENSE_PLANS } from '../data/siteData';

// Keep section navigation separate from the hash-based page router.
export function Explore({ children, onSelect, className = 'cover-action', target }) {
  function move(event) {
    const section = event.currentTarget.closest('section');
    const destination = target ? document.querySelector(target) : section.nextElementSibling;
    onSelect?.();
    if (!destination) return;
    requestAnimationFrame(() => {
      const header = document.getElementById('nav').offsetHeight;
      window.scrollBy({top: destination.getBoundingClientRect().top - header,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
      destination.setAttribute('tabindex', '-1');
      destination.focus({preventScroll:true, focusVisible:false});
    });
  }
  return <button className={className} onClick={move}>{children}</button>;
}

export function Engraving({ count = 48 }) {
  return <svg className="engraving" viewBox="-180 -180 360 360" fill="none" stroke="currentColor" strokeWidth=".7" aria-hidden="true">
    {Array.from({length:count},(_,i)=><ellipse key={i} rx="172" ry="85" transform={'rotate('+180*i/count+')'}/>)}
    {[77,82,178].map(r=><circle key={r} r={r}/>)}
  </svg>;
}

export function PricingCover({ onSelect }) {
  return <section className="cover license-show">
    <div className="wrap">
      <span className="imprint">Shenron Global　/　Licensing</span>
      <h1>Choose your <em>license.</em></h1>
      <p>Select a plan to see your monthly cost or request a custom quote.</p>
      <div className="license-tray">
        {LICENSE_PLANS.map((plan,i)=><Explore className="license-card" key={plan.name} onSelect={()=>onSelect(i)}>
          <Engraving/><span>SHENRON <small>0{i+1}</small></span>
          <strong>{plan.name}</strong>
          <span>{['Gold or Jade','All three Dragons','Your own rules'][i]}<ArrowRight/></span>
        </Explore>)}
      </div>
    </div>
  </section>;
}

export function HelpCover({ query, setQuery }) {
  return <section className="cover help-counter">
    <div className="wrap">
      <span className="imprint">Shenron help desk　/　FAQ</span>
      <h1>How can we <em>help?</em></h1>
      <label className="help-field"><Search/>
        <input type="search" aria-label="Search frequently asked questions" placeholder="Search all questions" value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
      <div className="popular">{['MT5','VPS','license','broker'].map(q=><button key={q} aria-pressed={q===query} onClick={()=>setQuery(q===query?'':q)}>{q}</button>)}</div>
    </div>
    <div className="file-shelf" aria-hidden="true">{['Orders','Licenses','VPS','MT4','Demo','Risk','Equity','EA','Server','FX','MT5','Logs','Setup','Gold','Inputs','Code','Risk','Hours','Login','Preset','Pair','MT4','Trade','Costs','Margin','Orders','EA','MT5','Time','Gold','VPS','FX'].map((label,i)=><span key={i} style={{'--h':(i*13)%7,'--n': i%9}}>{label}</span>)}</div>
  </section>;
}
