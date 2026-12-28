import { useRef, useState } from 'react';
import { ArrowUpRight, Eye, EyeOff, BadgeCheck, Clock3 } from 'lucide-react';
import { useSession } from '../session';
import { brokers } from '../data/partners';
import { EA_PRODUCTS, advisors, TERMS } from '../data/siteData';
import { usd } from '../data/currency';
import './Account.css';

function Status({review}) {
  const {refresh,offline} = useSession();
  if (!review) return <a href="#brokers" className="tlink">Check my eligibility <ArrowUpRight size={16}/></a>;
  const approved = review.status === 'approved';
  const pending = review.status === 'pending';
  return <div className="review-state" role="status">
    <strong>{approved ? <BadgeCheck/> : <Clock3/>}{review.broker} · •••{review.suffix}</strong>
    <p>{approved ? 'Approved. Your 50% discount applies automatically to every EA license.' : pending ?
      'Under review. We’ll check your trading account with the broker. Refresh here after approval to see your status.' :
      'This account was ' + review.status + '. Check the account details or contact support before applying again.'}</p>
    {pending ? <button className="tlink" onClick={refresh}>Refresh status</button> :
      <a className="tlink" href="#contact">Contact support ↗</a>}
    {offline && <p role="alert">Couldn’t refresh your status. Try again.</p>}
  </div>;
}

function Dashboard({user}) {
  const {submit} = useSession();
  const [error,setError] = useState('');
  async function logout() {
    try { await submit('logout',{}); location.hash='login'; }
    catch (e) { setError(e.message); }
  }
  return <div className="account-sheet">
    <span className="imprint">My account</span>
    <h1>{user.name}</h1>
    <p>{user.email}</p>
    <h2>Partner broker</h2>
    <Status review={user.review}/>
    {['declined','revoked'].includes(user.review?.status) && <a href="#brokers" className="tlink">Apply again ↗</a>}
    <h2>Recent quote requests</h2>
    {user.quotes.length === 0 && <p>You haven’t requested a quote yet.</p>}
    {user.quotes.map(q=><div className="quote-row" key={q.id}>
      <span>#{q.id} · {EA_PRODUCTS[q.planId].name} · {q.period}
        <small>{q.created.slice(0,10)} · {q.discount ? '50% off license' : 'Standard rate'}</small>
      </span>
      <b>{usd.format(q.total)}</b>
    </div>)}
    <p>Quotes are free. Checkout and EA downloads are unavailable until release.</p>
    <div className="sg-actions"><a href="#pricing" className="btn btn-gold">View pricing</a>
      <button className="tlink" onClick={logout}>Log out</button></div>
    {error && <p role="alert">{error}</p>}
  </div>;
}

export function Account({mode}) {
  const {user,offline,refresh,submit} = useSession();
  const [visible,setVisible] = useState(false);
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const reset = mode === 'reset';
  const register = mode === 'register';
  const next = location.hash.split('/').slice(1).join('/');
  const suffix = next ? '/'+next : '';
  async function authenticate(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await submit(reset?'reset':register?'register':'login',Object.fromEntries(new FormData(event.currentTarget)));
      location.hash = next || 'account';
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <div className="page portal" data-page={mode}>
    {offline ? <button className="btn btn-gold" onClick={refresh}>Reconnect to your account</button> :
      user === undefined ? <p role="status">Loading account…</p> :
      user ? <Dashboard user={user}/> :
      <form className="account-sheet" onSubmit={authenticate}>
        <span className="imprint">Shenron Global</span>
        <h1>{reset ? 'Reset password' : 'Your account'}</h1>
        {!reset && <nav className="account-tabs" aria-label="Account access">
          <a href={'#login'+suffix} aria-current={register?undefined:'page'}>Log in</a>
          <a href={'#register'+suffix} aria-current={register?'page':undefined}>Register</a>
        </nav>}
        {!reset && <p>{register ? 'Create a Shenron account to save quotes and verify your broker.' : 'Log in with your email and password to view your quotes and broker status.'}
          {next.startsWith('brokers') && ' You’ll return to your selected broker.'}</p>}
        {reset && <p><a href="#contact/recovery">Request a code from support</a> using your registered email address. Enter the code within 15 minutes of issue.</p>}
        {register && <label>Full name<input name="name" required maxLength={80} autoComplete="name"/></label>}
        <label>Email address<input name="email" required type="email" maxLength={254} autoComplete="email"/></label>
        {reset && <label>Reset code<input name="code" required autoComplete="one-time-code" maxLength={64}/></label>}
        <label>{reset?'New password':'Password'}
          <span className="password-input">
            <input name="password" required type={visible?'text':'password'} minLength={12} maxLength={128} autoComplete={register||reset?'new-password':'current-password'}/>
            <button type="button" aria-label={visible?'Hide password':'Show password'} onClick={()=>setVisible(!visible)}>{visible?<EyeOff/>:<Eye/>}</button>
          </span>
        </label>
        {(register || reset) && <small>Use at least 12 characters. <a href="#terms">Account data and terms ↗</a></small>}
        {error && <p role="alert">{error}</p>}
        <button className="btn btn-gold" disabled={busy}>{busy?'Please wait…':reset?'Reset password':register?'Create account':'Log in'}</button>
        {!reset && !register && <p><a href="#reset">Forgot password?</a></p>}
        {reset && <p><a href="#login">Back to login</a></p>}
      </form>}
  </div>;
}

export function Brokers() {
  const {user,submit,offline,refresh} = useSession();
  const [,planId,period,choice] = location.hash.split('/');
  const plan = advisors.find(p=>p.id===planId) || advisors[0];
  const term = TERMS.find(t=>t.key===period) || TERMS[0];
  const [selected,setSelected] = useState(brokers[Number(choice)] ? Number(choice) : 0);
  const [broker] = brokers[selected];
  const application = useRef(null);
  function chooseBroker(index) {
    setSelected(index);
    if (window.matchMedia('(max-width:880px)').matches) {
      application.current?.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  const active = ['pending','approved'].includes(user?.review?.status);
  const next = '/brokers/'+plan.id+'/'+term.key+'/'+selected;
  async function apply(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try { await submit('reviews',{broker,...Object.fromEntries(new FormData(event.currentTarget))}); }
    catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <div className="page" data-page="brokers">
    <section className="sg-section sg-top broker-directory">
      <div className="sg-width">
        <span className="imprint">Partner brokers</span>
        <h1>Save <em>50%</em> on your license.</h1>
        <p>Verify your trading account for half off every EA, billed monthly, quarterly or yearly. Trading costs are separate.</p>
        <div className="broker-layout">
          <div>
            <h2>{active?'Our partners':'Choose your broker'}</h2>
            <div className="broker-list">
              {brokers.map(([name,url,initials,color],i)=><div key={name} data-selected={active?name===user.review.broker:selected===i}>
                <button disabled={active} aria-pressed={active?name===user.review.broker:selected===i} onClick={()=>chooseBroker(i)}>
                  <span style={{background:color,color:[1,2].includes(i)?'#152913':'white'}}>{initials}</span>{name}
                </button>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={'Visit '+name}>Visit broker <ArrowUpRight size={14}/></a>
              </div>)}
            </div>
            <p>Broker links open public websites. Check availability in your region.</p>
          </div>
          <div className="account-sheet" ref={application}>
            <span className="imprint">{plan.name} · {term.label}</span>
            <div className="partner-quote"><s>{usd.format(plan.prices[term.key])}</s><b>{usd.format(plan.prices[term.key]/2)}</b></div>
            <h2>{active?'Eligibility status':'Verify '+broker}</h2>
            {offline ? <button className="tlink" onClick={refresh}>Reconnect to check eligibility</button> :
              user === undefined ? <p>Checking your account…</p> :
              !user ? <>
                <p>Use a Shenron account to submit your trading ID and track approval. You’ll never need your broker password.</p>
                <a className="btn btn-gold" href={'#login'+next}>Log in to Shenron</a>
                <p>New here? <a href={'#register'+next}>Create an account</a></p>
              </> : <>
                {user.review && <Status review={user.review}/>}
                {!active && <form onSubmit={apply}>
                  <label>Trading account ID<input key={broker} name="account" inputMode="numeric" pattern="[0-9]{4,20}" maxLength={20} required autoComplete="off"/></label>
                  <label>Country or region<input name="region" autoComplete="country-name" maxLength={80} required/></label>
                  <small>We use these details to check your trading activity with {broker}. Never share a password or one-time code.</small>
                  <button className="btn btn-gold" disabled={busy}>{busy?'Submitting…':'Submit for review'}</button>
                </form>}
              </>}
            {error && <p role="alert">{error}</p>}
            <a className="tlink" href={'#pricing/'+plan.id+'/'+term.key}>View my estimate <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </div>
    </section>
  </div>;
}
