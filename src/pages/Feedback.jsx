import { api } from '../session';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole, Mail } from 'lucide-react';
import { EA_PRODUCTS } from '../data/siteData';
import './Feedback.css';

const ratings = ['Poor', 'Below expectations', 'As expected', 'Good', 'Excellent'];
const topics = ['Installation', 'Entry or exit', 'Risk controls', 'Platform support', 'Other'];

function Horizon() {
  return <svg className="review-horizon" viewBox="0 0 1500 340" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="ridge-ink" x2="0" y2="1">
        <stop stopColor="#41785d"/><stop offset="1" stopColor="#aac5ae"/>
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#ridge-ink)" strokeWidth=".85">
      {Array.from({length:60}, (_,i) => <path key={i} d={`M-10 ${65+i*3}C140 ${10+i*6} 205 ${246+i*3} 360 ${180+i*3}
        S578 ${20+i*4} 730 ${118+i*4} S1080 ${364-i} 1510 ${22+i*5}`}/>)}
    </g>
    <g fill="none" stroke="#628c7a" strokeWidth=".8">
      {Array.from({length:36}, (_,i) => <path key={i} d={`M-10 ${126+i*7}C260 ${351+i*3} 358 ${96+i*5} 526 ${185+i*6}
        S816 ${385-i} 1023 ${220+i*4} S1282 ${62+i*7} 1510 ${186+i*5}`}/>)}
    </g>
  </svg>;
}

export function Feedback() {
  const [rating, setRating] = useState(0);
  const [topic, setTopic] = useState(topics[0]);
  const [advisor, setAdvisor] = useState('');
  const [account, setAccount] = useState('Demo');
  const [note, setNote] = useState('');
  const [step, setStep] = useState(0);
  const score = rating + '/5 · ' + ratings[rating - 1];
  const body = ['Advisor: ' + advisor, 'Account: ' + account, 'Experience: ' + score, 'Topic: ' + topic, '', note.trim()].join('\n');
  const [receipt,setReceipt] = useState('');
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  async function send() {
    setBusy(true);
    setError('');
    try { setReceipt((await api('feedback',{message:body})).id); }
    catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }

  function move(next) {
    setStep(next);
    requestAnimationFrame(() => {
      const panel = document.querySelector('.review-sheet');
      panel.querySelector('h2').focus({ preventScroll:true });
      const bounds = panel.getBoundingClientRect();
      if (bounds.top < document.getElementById('nav').offsetHeight || bounds.bottom > window.innerHeight) {
        panel.scrollIntoView({ block:'start', behavior:'instant' });
      }
    });
  }

  return <section id="session-review" className="cover response-flow">
    <Horizon/>
    <div className="wrap">
      <div className="review-intro">
        <span className="imprint">Private feedback</span>
        <h2>Notes from<br/><em>your session.</em></h2>
        <p>Tell us about an unexpected entry, a skipped trade or a setting you’d change. You can review your feedback before you send it.</p>
        <a href="#relationship-manager">Need help with a trade? <ArrowUpRight size={17}/></a>
      </div>
      <div className="review-sheet">
        <div className="review-index">
          <span className="imprint">Session review</span>
          <span>0{step+1} / 03</span>
        </div>
        <div className="review-track" aria-hidden="true"><i style={{width:(step+1)*100/3+'%'}}/></div>
        {step===0 && <form key="rating" onSubmit={event=>{event.preventDefault();move(1)}}>
          <h2 tabIndex="-1">Rate your experience</h2>
          <div className="experience-settings">
            <label>Expert Advisor<select required value={advisor} onChange={event=>setAdvisor(event.target.value)}>
              <option value="">Select an advisor</option>
              {Object.values(EA_PRODUCTS).map(product=><option key={product.id}>{product.name}</option>)}
            </select></label>
            <label>Account<select value={account} onChange={event=>setAccount(event.target.value)}>
              <option>Demo</option><option>Live</option>
            </select></label>
          </div>
          <fieldset className="rating-scale">
            <legend>Overall rating</legend>
            <div>{ratings.map((label,i)=><label key={label}>
              <input type="radio" name="rating" aria-label={i+1+' out of 5, '+label} required checked={rating===i+1} onChange={()=>setRating(i+1)}/>
              <span>{i+1}</span>
            </label>)}</div>
            <div className="scale-labels"><span>Poor</span><span>Excellent</span></div>
          </fieldset>
          <div className="response-actions">
            <span aria-live="polite">{ratings[rating-1]}</span>
            <button className="cover-action">Add notes <ArrowRight/></button>
          </div>
        </form>}
        {step===1 && <form key="notes" onSubmit={event=>{event.preventDefault();move(2)}}>
          <h2 tabIndex="-1">What did you notice?</h2>
          <label>Topic<select value={topic} onChange={event=>setTopic(event.target.value)}>
            {topics.map(t=><option key={t}>{t}</option>)}
          </select></label>
          <label>Session notes<textarea required maxLength={900} value={note} onChange={event=>setNote(event.target.value)}
            placeholder="What did you expect the EA to do? What happened instead?"/></label>
          <small>Leave out names, passwords, account numbers and balances.</small>
          <div className="response-actions">
            <button type="button" onClick={()=>move(0)}><ArrowLeft size={16}/>Back</button>
            <button className="cover-action" disabled={!note.trim()}>Review <ArrowRight/></button>
          </div>
        </form>}
        {step===2 && <div className="review-summary">
          <h2 tabIndex="-1">Review your notes</h2>
          <strong>{advisor} · {account}</strong>
          <div>{score} · {topic}</div>
          <p>{note}</p>
          {receipt ? <strong role="status">Feedback #{receipt} received. Thank you.</strong> : <>
            {error && <p role="alert">{error}</p>}
            <div className="response-actions">
              <button disabled={busy} onClick={()=>move(1)}><ArrowLeft size={16}/>Edit</button>
              <button className="cover-action" disabled={busy} onClick={send}>{busy?'Sending…':'Send feedback'} <Mail/></button>
            </div>
          </>}
        </div>}
        <small className="private-line"><LockKeyhole size={14}/>Private feedback for the Shenron team</small>
      </div>
    </div>
  </section>;
}
