import { usePrice } from '../session';
import { AdvisorSymbol } from './AdvisorSymbol';
import { ArrowDown, ArrowRight, Search } from 'lucide-react';
import { usd } from '../data/currency';
import { advisors } from '../data/siteData';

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

export function PricingCover({ onSelect, term, children }) {
  const priceFor = usePrice();
  return <section className="cover license-show">
    <div className="wrap">
      <div className="license-intro">
        <span className="imprint">Shenron Global　/　Licensing</span>
        <h1>Choose your <em>license.</em></h1>
        <p>Compare all three advisors for your billing period. Select an advisor to see your full estimate.</p>
        {children}
        <Explore>Build your plan <ArrowDown/></Explore>
      </div>
      <div className="price-printer">
        <div className="printer-slot" aria-hidden="true"><i/></div>
        <div className="price-sheet">
          <div className="sheet-heading">
            <strong>{term.label} plans</strong><span className="imprint">USD</span>
          </div>
          <div aria-live="polite" aria-atomic="true">
            {advisors.map((plan,i)=><Explore className="price-choice" key={plan.id} onSelect={()=>onSelect(i)}>
              <AdvisorSymbol product={plan}/>
              <span>{plan.name.slice(0,-3)}<small>{plan.market}</small></span>
              <strong>{usd.format(priceFor(plan,term.key))}</strong>
              <ArrowRight size={18}/>
            </Explore>)}
          </div>
          <div className="sheet-end"><i aria-hidden="true"/>Per advisor · {term.months} {term.months===1?'month':'months'}</div>
        </div>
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
