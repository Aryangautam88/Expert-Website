import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, CircleHelp, ListChecks, Ticket } from 'lucide-react';
import { chapters } from '../data/chapters';
import './Chapters.css';

function Decision({ item }) {
  const [choice, setChoice] = useState(null);
  return <div className="decision">
    <div className="choice-set" role="group" aria-label={item.title}>
      {item.answers.map((answer, i) => <button key={answer} aria-pressed={i === choice} onClick={() => setChoice(i)}>
        <span>{i ? 'B' : 'A'}</span>{answer}
      </button>)}
    </div>
    <div role="status">{choice !== null && <p key={choice}>
      <strong>{choice === item.correct ? 'Correct. ' : 'Take another look. '}</strong>{item.reason}
    </p>}</div>
  </div>;
}

function Checklist({ steps }) {
  const [done, setDone] = useState([]);
  return <div className="check-items">
    <div className="progress-rule"><progress value={done.length} max={steps.length} aria-label="Checklist progress" /><output>{done.length} / {steps.length}</output></div>
    {steps.map(step => <label key={step}>
      <input type="checkbox" checked={done.includes(step)} onChange={e => setDone(e.target.checked ? [...done,step] : done.filter(s => s !== step))} />
      <span><Check size={16}/></span>{step}
    </label>)}
  </div>;
}

function Content({ item }) {
  switch (item.kind) {
    case 'compare':
      return <div className="comparison">{[item.first, item.second].map(([heading, copy]) =>
        <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>)}</div>;
    case 'sequence':
      return <ol className="stages">{item.steps.map(([label, text], i) =>
        <li key={label}><span>0{i+1}</span><h3>{label}</h3><p>{text}</p></li>)}</ol>;
    case 'quiz':
      return <Decision item={item} />;
    case 'checks':
      return <Checklist steps={item.steps} />;
    case 'ticket':
      return <dl className="trade-slip">{item.rows.map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
    case 'terms':
      return <div className="term-list">{item.entries.map(([name, text]) =>
        <details key={name}><summary>{name}<ChevronDown size={20}/></summary><p>{text}</p></details>)}</div>;
    case 'note':
      return <div className="desk-quote"><blockquote>{item.quote}</blockquote><p>{item.detail}</p></div>;
    case 'equation':
      return <div className="math-note"><strong>{item.calculation}</strong><p>{item.explanation}</p></div>;
  }
}

const marks = { checks: ListChecks, quiz: CircleHelp, ticket: Ticket, sequence: ArrowRight };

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
      const Mark = marks[item.kind];
      return <section className={'lesson lesson-' + item.kind} key={item.title}>
        <div className="wrap">
          <div className="lesson-heading">
            {Mark && <Mark size={30} aria-hidden="true" strokeWidth={1.4} />}
            <h2>{item.title}</h2>
            {item.caption && <p>{item.caption}</p>}
          </div>
          <Content item={item} />
        </div>
      </section>;
    })}
  </div>;
}
