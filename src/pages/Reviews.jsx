import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import './Reviews.css';

const landmarks = {
  Paris: <g>
    <path d="M148 38h4v25h-4zM141 63h18v10h-18z" />
    <path d="M145 70Q140 164 80 213H110C122 175 178 175 190 213H220Q160 164 155 70ZM150 95L167 165H133Z" fillRule="evenodd" />
    <path d="M128 126h44v7h-44zM107 164h86v10h-86z" />
    <path d="M141 134l23 29m-5-29-23 29" stroke="currentColor" strokeWidth="3" />
    <path d="M129 128h42m-63 39h84" stroke="#eac587" strokeWidth="2" />
  </g>,
  Amsterdam: <g>
    {[49,90,131,172,213].map((x,i)=><g key={x} transform={`translate(${x} ${123+(i%3)*10})`}>
      <path d={i%2 ? 'M0 100V15H6V6H13V-8H25V6H32V15H38V100Z' : 'M0 100V7L19-14L38 7V100Z'} />
      {[21,42,63].map(y=><path key={y} transform={`translate(7 ${y})`} d="M0 0h7v12H0zm17 0h7v12h-7z" fill="#ffe6ac" />)}
    </g>)}
  </g>,
  'Dubai, UAE': <g>
    <path d="M117 224v-52h6v-25h5v-22h6V99h5V76h6V58h4l3-37 3 49h5v22h5v31h5v24h6v30h6v47ZM55 224V144l35-20v100ZM199 224V114l14-26 14 26v110Z" />
    <path d="M151 79v129m6-95v104m-13-107v108m-9-79v72m80-98v99M67 157v55m9-62v68" stroke="#b6cb9e" strokeWidth="2" />
  </g>,
  Warsaw: <g>
    <path d="M57 226V190H90V166H110V127H121V97H135V84H143L150 39 157 84H165V97H179V127H190V166H210V190H243V226Z" />
    <circle cx="150" cy="117" r="10" fill="#ffe6ac" />
    {[118,130,142,154,166,178].map(x=><path key={x} d={`M${x} 141v48`} stroke="#a4c29d" strokeWidth="4" />)}
  </g>,
  Tokyo: <g>
    <path d="M150 40V94M150 84Q144 193 98 225H202Q156 193 150 84" stroke="currentColor" strokeWidth="7" fill="none" />
    <path d="M135 85h30v12h-30zM123 134h54v16h-54z" />
    <path d="M140 100l22 31h-24l21-31m-27 54 52 55H116l52-55m-42 25h48" fill="none" stroke="currentColor" strokeWidth="4" />
  </g>,
  London: <g>
    <path d="M78 220V111H82V92L98 53 114 92V111H118V220ZM124 220V164l9-23 9 23h15l9-23 9 23h16l9-23 9 23h15v56Z" />
    <circle cx="98" cy="133" r="13" fill="#ffe6ac" />
    <path d="M98 123v10l8 3" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M88 156v54m10-54v54m10-54v54M133 182h89m-89 13h89" stroke="#abbd83" strokeWidth="4" />
  </g>,
};

function CityStamp({ region }) {
  const id = useId();
  return <svg className="city-stamp" viewBox="0 0 300 300" aria-hidden="true">
    <defs>
      <clipPath id={id}><circle cx="150" cy="150" r="133" /></clipPath>
      <linearGradient id={id+'sky'} x2="0" y2="1">
        <stop stopColor="#d2ece1" /><stop offset=".63" stopColor="#fff1c9" /><stop offset="1" stopColor="#b6d9c5" />
      </linearGradient>
    </defs>
    <circle cx="150" cy="150" r="147" fill="none" stroke="#699f84" strokeDasharray="1 4.5" strokeWidth="6" />
    <circle cx="150" cy="150" r="138" fill="none" stroke="#9ab8a6" />
    <g clipPath={`url(#${id})`}>
      <rect width="300" height="300" fill={`url(#${id}sky)`} />
      <circle cx="186" cy="112" r="57" fill="#f7c574" />
      <path d="M32 104h94m-58 8h49m73-27h87" fill="none" stroke="#fffdf1" strokeWidth="2" />
      <path d="M62 79q10-2 15 5 4-9 13-9m-6-15q6-2 10 4 3-6 10-6" stroke="#41775b" strokeWidth="2" fill="none" />
      <g className="skyline" fill="#124936" color="#124936">
        {Array.from({length:22},(_,i)=><rect key={i} x={14*i} y={151+22*Math.sin(i*4)} width="13" height="100" fill="#82b09d" />)}
        {landmarks[region]}
      </g>
      <path d="M0 209h300v91H0Z" fill="#33836b" />
      <path d="M0 213Q78 201 155 232T300 223V300H0" fill="#195b47" />
      <path d="M0 229Q97 258 175 238T300 221V300H0" fill="#103c32" />
      <path d="M120 218h65m-52 6h45m-39 6h27" stroke="#ffe2a7" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>;
}

export function Reviews({ standalone = false }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const stage = useRef(null);
  const drag = useRef(null);
  const review = TESTIMONIALS[active];
  const count = TESTIMONIALS.length;
  const running = visible && !paused && !hover;

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting), {threshold: .45});
    observer.observe(stage.current);
    return ()=>observer.disconnect();
  }, []);

  function select(index) {
    setPaused(true);
    setActive((index + count) % count);
  }
  function startDrag(e) {
    if (!e.isPrimary || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function finishDrag(e) {
    if (!e.isPrimary || !drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) select(active + (dx < 0 ? 1 : -1));
    drag.current = null;
  }
  return <section className="sec reviews" aria-roledescription="carousel" aria-label="Illustrative reviews"
    onKeyDown={event=>{
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        select(active + (event.key === 'ArrowRight' ? 1 : -1));
      }
    }}>
    <div className="wrap">
      <div className="collection-head">
        <div>
          <span className="eyebrow">Reviews · Illustrative examples</span>
          <h2>At the <span className="grad">trading desk.</span></h2>
        </div>
        {!standalone && <a className="tlink" href="#testimonials">Explore reviews <ArrowUpRight size={18} /></a>}
      </div>
      <div className="review-stage" ref={stage}
        onPointerEnter={e=>{if(e.pointerType==='mouse') setHover(true)}}
        onPointerLeave={()=>setHover(false)}
        onPointerDown={startDrag} onPointerUp={finishDrag} onPointerCancel={()=>{drag.current=null}}>
        <div key={review.region} className="stamp-art">
          <CityStamp region={review.region} />
          <span>{review.region}</span>
        </div>
        <div className="review-pages" aria-live={running ? 'off' : 'polite'}>
          {TESTIMONIALS.map((item,i)=><figure key={item.name} aria-hidden={active !== i}>
            <span>{item.product}</span>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption><strong>{item.name}</strong>{item.role.replace(' -> ', ' · ')}</figcaption>
          </figure>)}
        </div>
      </div>
      <div className="review-controls">
        <button aria-label={paused ? 'Play reviews' : 'Pause reviews'} onClick={()=>setPaused(!paused)}>
          {paused ? <Play /> : <Pause />}
        </button>
        <div className="review-progress">
          {TESTIMONIALS.map((item,i)=><button key={item.name} aria-label={`Review ${i+1} of ${count}, ${item.product}`}
            aria-pressed={active===i} onClick={()=>select(i)}>
            {active===i && <i style={{ animationPlayState: running ? 'running' : 'paused' }}
              onAnimationEnd={()=>setActive((i+1)%count)} />}
          </button>)}
        </div>
        <button aria-label="Previous review" onClick={()=>select(active-1)}><ArrowLeft /></button>
        <button aria-label="Next review" onClick={()=>select(active+1)}><ArrowRight /></button>
      </div>
    </div>
  </section>;
}
