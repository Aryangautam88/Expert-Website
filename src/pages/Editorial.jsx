import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PocketCompass } from './PocketCompass';
import { Signature } from './HeroArt';
import { Explore } from './Covers';

function DesignExample() {
  const [close, setClose] = useState(true);
  return <section className="desk-story">
    <div className="wrap">
      <div className="story-text">
        <span className="imprint">A note from development</span>
        <h2>What counts as a <em>breakout?</em></h2>
        <p>“Buy above the morning high” sounds precise until the price crosses that level for a few seconds. One trader wants the first touch. Another wants the bar to close above it.</p>
        <p>That’s where our work starts. We take a trade like this one and write down exactly what the advisor should do. Then we replay the same prices with the rule in place.</p>
        <a className="tlink" href="#how">How we build an EA <ArrowUpRight size={18}/></a>
      </div>
      <figure className="story-proof">
        <figcaption>One price move, two rules <small>M15 · Example</small></figcaption>
        <div className="sh-options" role="group" aria-label="Breakout rule">
          <button aria-pressed={!close} onClick={()=>setClose(false)}>First touch</button>
          <button aria-pressed={close} onClick={()=>setClose(true)}>Bar close</button>
        </div>
        <svg viewBox="0 0 420 192" role="img" aria-label="Price crosses the morning high, then ends below it.">
          <path d="M0 74H420" stroke="#997335" strokeDasharray="4 4"/>
          <text x="0" y="63" fill="#85632b">Morning high</text>
          <path d="M0 168L40 153L63 163L108 109L130 121L163 90L187 105L216 74L263 22L289 64L318 52L348 103L377 93L410 121" stroke="#1b7150" strokeWidth="3" fill="none" strokeLinejoin="round"/>
          <g className="proof-marker" style={{transform: close ? 'translate(410px,121px)' : 'translate(216px,74px)'}}>
            <circle r="16" fill="#c69846" opacity=".22"/><circle r="6" fill="#a77b34" stroke="white" strokeWidth="2"/>
          </g>
        </svg>
        <div className="proof-comment" aria-live="polite"><strong>{close?'No signal':'Entry signal'}</strong>
          {close?'The 15-minute bar ends below the high. The EA waits.':'The first touch triggers the rule. The later reversal comes after the signal.'}
        </div>
      </figure>
    </div>
  </section>;
}

export function Story() {
  return <div className="about-story">
    <section className="cover atelier">
      <div className="wrap">
        <div className="atelier-copy">
          <span className="imprint">About Shenron Global　 /　 Dubai</span>
          <h1>Behind the<br/><em>Expert Advisors.</em></h1>
          <p>At Shenron, we turn trading decisions into rules you can test on MetaTrader 4 and 5.</p>
          <div className="cover-links">
            <Explore>Our process <ArrowDown size={17}/></Explore>
            <a href="#bots">Meet the EAs <ArrowUpRight size={17}/></a>
          </div>
        </div>
        <div className="atelier-ink">
          <svg className="ink-engraving" viewBox="-360 -360 720 720" aria-hidden="true">
            <defs>
              <clipPath id="ink-window"><circle r="243"/></clipPath>
              <pattern id="print-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                <path d="M0 0V4" stroke="#fff9eb" strokeWidth="1"/>
              </pattern>
            </defs>
            <g clipPath="url(#ink-window)">
              <circle r="248" fill="#fff3d3"/>
              <circle cx="-74" cy="-68" r="73" fill="#edc375"/>
              {Array.from({length:35},(_,i)=><path key={i} d={'M-245 '+(i*8-234)+'h490'} stroke="#d29838" strokeWidth=".65"/>)}
              <path fill="#9bb7a0" d="M-250-10l105-52 46 28 18-7 67 43 112-68 42 18 73-57 75 33V254H-250Z"/>
              <path fill="#508672" d="M-250 61l75-19 71 14 54-23 90 36 138-82 29 18 63-24V250H-250Z"/>
              <path fill="#1c5542" d="M-250 53l65 20 97 50 93-18 61 34 106-56 52-7 51-35V250H-250Z"/>
              <circle r="245" fill="url(#print-hatch)"/>
            </g>
            {Array.from({length:88},(_,i)=><ellipse key={i} rx="339" ry="249" transform={'rotate('+i*180/88+')'} fill="none" stroke="#af8646" strokeWidth=".8"/>)}
            <circle r="349" fill="none" stroke="#b48f54" strokeWidth=".8"/>
          </svg>
          <Signature/>
        </div>
      </div>
    </section>
    <DesignExample/>
    <section className="story-handover wrap">
      <PocketCompass/>
      <div className="story-text">
        <span className="imprint">Working with Shenron</span>
        <h2>You keep <em>control.</em></h2>
        <p>We supply the software. Your funds stay with your broker, and you decide which account runs the EA, what limits to set and when to pause it.</p>
        <p>If a trade surprises you, share the symbol, server time and a redacted journal entry. We can trace the decision without your account password.</p>
        <a className="tlink" href="#risk-management">Explore risk controls <ArrowUpRight size={18}/></a>
      </div>
    </section>
    <section className="story-letter">
      <div className="wrap">
        <span className="imprint">Custom development</span>
        <h2>Have a strategy <em>on paper?</em></h2>
        <p>Bring two examples from your trading journal. Show us a setup you took and a similar one you skipped. We’ll use the difference to define the first rule together.</p>
        <a className="btn btn-gold" href="#how">See how custom development works <ArrowUpRight size={18}/></a>
      </div>
    </section>
  </div>;
}
