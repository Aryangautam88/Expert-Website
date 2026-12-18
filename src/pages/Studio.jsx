import { useId } from 'react';
import './Studio.css';

export function Panel({ kind, kicker, title, accent, children, visual }) {
  const titleId = useId();
  return <section className={'studio '+kind} aria-labelledby={titleId}>
    <div className="wrap">
      <div className="studio-copy">
        <span className="imprint">{kicker}</span>
        <h2 id={titleId}>{title} <em>{accent}</em></h2>
        {children}
      </div>
      <div className="studio-art">{visual}</div>
    </div>
  </section>;
}

export function Choices({ label, options, index, onSelect }) {
  return <div role="group" className="studio-choices" aria-label={label}>
    {options.map((name,i)=><button type="button" key={name} aria-pressed={index===i} onClick={()=>onSelect(i)}>{name}</button>)}
  </div>;
}

export function Scale({ label, value, display, onChange, min=0, max=100, step=1 }) {
  return <label className="studio-scale">
    <span>{label}<b>{display}</b></span>
    <input type="range" value={value} aria-valuetext={display} min={min} max={max} step={step}
      style={{'--p':100*(value-min)/(max-min)+'%'}} onChange={e=>onChange(Number(e.target.value))}/>
  </label>;
}
