// Engraved dial with a freely moving magnetic needle.
export function PocketCompass() {
  return <svg className="pocket-compass" viewBox="-320 -345 640 652" aria-hidden="true">
    <defs>
      <linearGradient id="compass-brass" x2=".8" y2="1">
        {['#7a4e21','#d09f50','#ffebac','#96602c','#e4bb71','#ffedbd','#8d5e2a'].map((color,i)=>
          <stop key={i} offset={i/6} stopColor={color}/>)}
      </linearGradient>
      <radialGradient id="compass-face">
        <stop stopColor="#2c5b4e"/><stop offset=".86" stopColor="#0f382d"/><stop offset="1" stopColor="#05251d"/>
      </radialGradient>
    </defs>
    <g stroke="#41856a" opacity=".23" fill="none" strokeWidth=".85">
      {Array.from({length:25},(_,i)=><ellipse key={i} rx={249+i*8} ry={134+i*6} transform={'rotate('+(-30+i*.55)+')'}/>)}
    </g>
    <g transform="rotate(11)">
      <g fill="none" stroke="url(#compass-brass)">
        <circle cy="-282" r="42" strokeWidth="12"/>
        <rect x="-19" y="-277" width="38" height="64" rx="5" fill="url(#compass-brass)"/>
      </g>
      <rect x="-33" y="-272" width="66" height="28" rx="6" fill="url(#compass-brass)"/>
      {Array.from({length:15},(_,i)=><path key={i} d={'M'+(4*i-28)+' -269v22'} stroke="#754f28"/>)}
      <circle cy="9" r="239" fill="#815a2b"/>
      <circle r="241" fill="url(#compass-brass)" stroke="#b38d50" strokeWidth="2"/>
      <circle r="232" fill="none" stroke="#583716" strokeWidth="6" strokeDasharray="1 3"/>
      <circle r="223" fill="url(#compass-face)" stroke="#fff3c7" strokeWidth="2"/>
      <g fill="none" stroke="#f3d69c">
        {[210,185,143,139,77,43].map(radius=><circle r={radius} key={radius} strokeWidth=".8"/>)}
        {Array.from({length:120},(_,i)=><path key={i} d={i%5?'M0-208v10':'M0-210v22'} transform={'rotate('+i*3+')'} strokeWidth={i%5?1:2.2}/>)}
      </g>
      {['N','E','S','W'].map((label,i)=><text key={label} textAnchor="middle" y="-151" transform={'rotate('+90*i+')'} fill="#ffedc1" fontFamily="var(--f-hero-accent)" fontSize="32">{label}</text>)}
      {Array.from({length:16},(_,i)=><g key={i} transform={'rotate('+i*22.5+') scale('+(i%2?.57:i%4?.8:1)+')'} stroke="#edcd91">
        <path d="M0 -134L-20 -27L0 0Z" fill="#d7b779"/>
        <path d="M0 -134L20 -27L0 0Z" fill="#1c493e"/>
      </g>)}
      <g className="compass-pointer">
        <path d="M-22 0L0 -177L22 0L0 177Z" transform="translate(4,5)" fill="#051d18" opacity=".55"/>
        <path d="M-22 0L0 -177L22 0Z" fill="#ffedac"/><path d="M0 -177L22 0H0Z" fill="#be8843"/>
        <path d="M-22 0L0 177L22 0Z" fill="#e2e7df"/><path d="M0 177L22 0H0Z" fill="#84978f"/>
      </g>
      <circle r="24" fill="url(#compass-brass)" stroke="#6a4c23" strokeWidth="2"/>
      <circle r="12" fill="#144233"/><circle r="7" fill="url(#compass-brass)"/>
    </g>
  </svg>;
}
