import { useState } from 'react';
import { ChevronDown, Ticket } from 'lucide-react';
import { chapters } from '../data/chapters';
import './Chapters.css';

const dollars = new Intl.NumberFormat('en-US', { style:'currency', currency:'USD', trailingZeroDisplay:'stripIfInteger' });

function Scenario({ item }) {
  const [value,setValue] = useState(item.initial);
  const amount = item.calculate(value);
  const label = item.unit==='$' ? dollars.format(value) : value+item.unit;
  return <div className="cost-example">
    <div className="dial">
      <svg viewBox="0 0 320 166" fill="none" aria-hidden="true">
        {Array.from({length:61},(_,i)=><path key={i} d={i%5?'M160 6v7':'M160 3v13'}
          transform={'rotate('+(3*i-90)+' 160 160)'} stroke="#56775d" strokeWidth={i%5?1:2}/>)}
        <path d="M28 160a132 132 0 0 1 264 0" stroke="#d2dfce" strokeWidth="10"/>
        <path className="dial-arc" d="M28 160a132 132 0 0 1 264 0" pathLength="100" stroke="currentColor"
          strokeWidth="10" strokeDasharray="100" strokeDashoffset={100-100*value/item.max}/>
        <g className="dial-marker" style={{rotate:(180*value/item.max-90)+'deg'}}>
          <circle cx="160" cy="28" r="9" fill="#d29c48" stroke="#fffaf0" strokeWidth="3"/>
        </g>
      </svg>
      <output aria-live="polite"><span>{item.output}</span>{dollars.format(amount)}</output>
    </div>
    <label><span>{item.control}<b>{label}</b></span>
      <input type="range" min="0" max={item.max} value={value} aria-valuetext={label} style={{'--p':100*value/item.max+'%'}}
        onChange={event=>setValue(Number(event.target.value))}/>
    </label>
  </div>;
}

function Content({ item }) {
  switch (item.kind) {
    case 'compare':
      return <div className="comparison">{[item.first, item.second].map(([heading, copy]) =>
        <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>)}</div>;
    case 'scenario':
      return <Scenario item={item}/>;
    case 'ticket':
      return <dl className="trade-slip">{item.rows.map(([k,v],i) => <div key={k} style={{'--row':i}}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
    case 'terms':
      return <div className="term-list">{item.entries.map(([name, text]) =>
        <details key={name}><summary>{name}<ChevronDown size={20}/></summary><p>{text}</p></details>)}</div>;
    case 'note':
      return <div className="desk-quote"><blockquote>{item.quote}</blockquote><p>{item.detail}</p></div>;
    case 'equation':
      return <div className="math-note"><strong>{item.calculation}</strong><p>{item.explanation}</p></div>;
  }
}

export function Chapters({ page }) {
  const items = chapters[page];
  if (!items) return null;
  if (page.startsWith('ea-')) return <section className="chapters advisor-notes" data-for={page}>
    <div className="wrap">
      <h2>Strategy <em>notes.</em></h2>
      {items.map((item,i)=><details name={page+'-lessons'} key={item.title}>
        <summary><span>0{i+1}</span>{item.title}<ChevronDown size={22}/></summary>
        <div className="lesson">
          {item.caption && <p>{item.caption}</p>}
          <Content item={item}/>
        </div>
      </details>)}
    </div>
  </section>;
  return <div className="chapters" data-for={page}>
    {items.map(item => {
      return <section className={'lesson lesson-' + item.kind} key={item.title}>
        <div className="wrap">
          <div className="lesson-heading">
            {item.kind==='scenario' && <span className="imprint">Interactive example</span>}
            {item.kind==='ticket' && <Ticket size={30} aria-hidden="true" strokeWidth={1.4} />}
            <h2>{item.title}</h2>
            {item.caption && <p>{item.caption}</p>}
          </div>
          <Content item={item} />
        </div>
      </section>;
    })}
  </div>;
}
