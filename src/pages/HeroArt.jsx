import { useLayoutEffect, useRef } from 'react';
import { DeskArt } from './DeskArt';

// The centre line guides the nib. Broad strokes have a separate tapered ink outline.
const scriptE = [
  ['M80 21C99 -15 30 -5 26 29Q23 49 53 46Q61 43 49 44C3 46 -12 101 23 104C43 106 69 91 80 72',
   'M79 23C93 -15 36 1 32 28Q28 48 53 45Q59 44 48 46C12 51 1 100 24 102C45 104 69 88 79 71L82 72C69 94 43 108 20 106C-23 102 -1 48 43 45C4 42 17 6 56 -1C81 -6 97 5 81 24Z'],
];
const scriptN = [
  ['M-4 97C19 126 36 20 49 4'],
  ['M24 26C25 6 47 -10 50 12C53 35 48 91 62 100',
   'M22 26C24 2 53 -15 56 11C60 39 53 82 64 100L61 103C38 96 46 35 44 13Q42 -2 25 27Z'],
  ['M62 101C79 48 97 -23 119 -8Q124 -2 112 8'],
];
const letter = (x, strokes) => strokes.map(([d,outline])=>({x,d,outline}));
const signature = [
  ...letter(0,[
    ['M82 26C136 -22 27 -10 27 22C27 42 84 54 75 80C65 115 -15 113 -5 81Q1 65 29 67',
     'M81 25C131 -18 32 -7 32 19C32 37 89 50 81 79C72 114 -15 121 -7 82Q-1 62 30 66L29 69Q1 67 -3 84C-9 113 63 108 69 82C76 60 19 48 21 24C23 -15 141 -21 83 28Z'],
  ]),
  ...letter(96,[
    ['M3 20C12 -3 59 -18 54 3C50 17 22 80 5 104',
     'M1 20C8 -3 65 -21 59 4C56 21 25 87 4 107L1 105C14 75 47 12 49 2C52 -11 15 0 5 21Z'],
    ['M112 -2C98 17 68 86 65 98Q62 115 88 88',
     'M115 -1C103 22 73 88 71 98Q70 104 88 86L90 89Q54 126 60 94C66 65 94 10 110 -4Z'],
    ['M3 60C34 44 78 50 109 39'],
  ]),
  ...letter(209,scriptE),
  ...letter(294,scriptN),
  ...letter(407,[
    ['M56 6L6 103','M51 6L63 4Q38 62 8 105L0 105Q27 48 51 6Z'],
    ['M-4 37C9 -3 105 -17 91 22C83 46 43 52 31 53',
     'M-6 37C8 -4 115 -22 97 23C87 48 43 54 30 55L30 51C50 49 80 40 85 21C94 -11 12 1 -2 38Z'],
    ['M36 52C70 51 52 134 107 111',
     'M34 50C75 44 54 128 107 109L108 112C44 141 59 55 34 54Z'],
  ]),
  ...letter(514,[
    ['M71 8C48 -17 -8 51 7 90C24 128 98 77 94 16C92 -6 66 -9 48 23',
     'M71 10C49 -9 1 58 13 89C26 121 96 79 92 16C91 -4 68 -7 50 24L47 22C65 -11 96 -10 96 16C101 77 26 132 2 94C-20 55 47 -24 73 7Z'],
  ]),
  ...letter(610,scriptN),
  ...letter(760,scriptE),
  ...letter(841,[
    ['M-16 95Q-18 122 11 93C26 78 67 12 92 0'],
    ['M92 0C85 18 57 96 72 103Q78 107 97 87',
     'M90 -2L96 0C85 35 64 98 77 101Q81 101 96 85L99 87C55 139 50 83 90 -2Z'],
    ['M4 69Q36 57 101 55'],
  ]),
  ...letter(0,[
    ['M63 149C273 115 760 120 879 137C759 131 492 135 383 153',
     'M63 148C276 113 773 120 882 137L880 139C723 134 503 137 383 155L383 152Q563 129 786 132C507 119 204 134 63 151Z'],
  ]),
];

function Metal({ id, colors }) {
  return <linearGradient id={id}>{colors.map((color,i)=>
    <stop key={i} offset={i/(colors.length-1)} stopColor={color}/>
  )}</linearGradient>;
}

function FountainPen() {
  return <g strokeLinejoin="round">
    <path fill="url(#malachite)" stroke="#0a2b22" strokeWidth="2" d="M-34-722Q-34-743 0-743T34-722L48-302L41-270H-41L-48-302Z"/>
    <path d="M-31-726L-43-300H42L31-726Z" fill="url(#fluting)" opacity=".36"/>
    <path d="M-35-719H35L36-705H-36ZM-47-354H47L48-343H-48ZM-48-333H48V-303H-48Z" fill="url(#pen-gold)"/>
    <path d="M-47-327H47M-47-309H47" stroke="#6b3e0a" strokeWidth="1.8"/>
    <path d="M-7-709H14L11-498L16-482Q4-463-8-482L-4-498Z" fill="#041a17" opacity=".55" transform="translate(5 6)"/>
    <path d="M-7-709H14L11-498L16-482Q4-463-8-482L-4-498Z" fill="url(#pen-gold)"/>
    <path d="M-42-292Q-26-229-43-158H43Q26-229 42-292Z" fill="url(#malachite)"/>
    <path d="M-43-290H43V-281H-43ZM-44-165H44V-150H-44Z" fill="url(#pen-gold)"/>
    <path d="M-35-151H35L47-91Q17-51 3-3H-3Q-17-51-47-91Z" fill="url(#pen-gold)" stroke="#9f6c28" strokeWidth="2"/>
    <path d="M-28-145L-39-92Q-17-64 0-24Q16-64 39-92L28-145M0-77V-1" stroke="#573a19" fill="none" strokeWidth="2"/>
    <path d="M0-140L25-109L0-85L-25-109Z" stroke="#986318" fill="none" strokeWidth="2"/>
    <text x="0" y="-98" textAnchor="middle" fill="#6b461d" fontFamily="var(--f-hero-accent)" fontStyle="italic" fontSize="33">S</text>
    <circle cy="-75" r="6" fill="#173d2f"/><circle cy="-2" r="4" fill="#795324"/>
  </g>;
}

function Pen() {
  const ink = useRef(null);
  const pen = useRef(null);
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let distance = 0;
    const strokes = Array.from(ink.current.querySelectorAll('path'), (path,i) => {
      const length = path.getTotalLength();
      const start = distance;
      distance += length + 14;
      path.style.strokeDashoffset = '1';
      return { path, length, start, offset: signature[i].x };
    });
    let frame;
    let last;
    let progress = 0;
    const draw = now => {
      if (!document.querySelector('dialog:modal') && last) progress += (now - last) * distance / 4200;
      last = now;
      for (const { path, length, start, offset } of strokes) {
        const fraction = Math.min(1, Math.max(0, (progress - start) / length));
        path.style.strokeDashoffset = String(1 - fraction);
        if (progress < start + length + 14 || path === strokes.at(-1).path) {
          const point = path.getPointAtLength(fraction * length);
          const x = offset + point.x;
          const y = point.y;
          pen.current.setAttribute('transform', `translate(${x} ${y}) rotate(${52 - x * .054})`);
          break;
        }
      }
      if (progress < distance) frame = requestAnimationFrame(draw);
      else {
        const t = Math.min(1,(progress / distance - 1) * 5);
        const lift = t*t*(3-2*t);
        pen.current.setAttribute('transform', `translate(${383-136*lift} ${153-260*lift}) rotate(${31.32+8*lift})`);
        if (t < 1) frame = requestAnimationFrame(draw);
      }
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <g className="signature" transform="translate(35 78)">
    <defs ref={ink}>
      {signature.map(({d,outline},i)=>
        <mask id={'pen-mark-'+i} key={i} maskUnits="userSpaceOnUse" x="-32" y="-32" width="1000" height="222">
          <path d={d} fill="none" stroke="white" strokeLinecap="round"
            strokeWidth={outline ? 24 : 7} pathLength="1" strokeDasharray="1"/>
        </mask>
      )}
    </defs>
    {signature.map(({x,d,outline},i)=><path key={i} transform={'translate('+x+' 0)'} mask={'url(#pen-mark-'+i+')'}
      d={outline || d} strokeLinecap="round" strokeLinejoin="round" stroke="currentColor"
      fill={outline?'currentColor':'none'} strokeWidth={outline ? .6 : 3.2}/>)}
    <g className="fountain" ref={pen} transform="translate(247 -107) rotate(39.32)">
      <FountainPen/>
    </g>
  </g>;
}

export function Signature() {
  return <svg viewBox="-20 -710 1010 1020" role="img" aria-label="A gold and emerald fountain pen writes SHENRON EA">
    <defs>
      <Metal id="malachite" colors={['#061c16','#154637','#497963','#245842','#113f30','#093125','#051f18','#27503e','#071f17']}/>
      <Metal id="pen-gold" colors={['#85501d','#e2b969','#fff5d0','#dfac4f','#ae722e','#ffe7a2','#a27338']}/>
      <pattern id="fluting" width="5" height="10" patternUnits="userSpaceOnUse">
        <path stroke="#d8efd6" d="M0 0V10"/><path stroke="#142716" d="M2 0V10"/>
      </pattern>
    </defs>
    <Pen/>
  </svg>;
}

export function HeroArt({ page }) {
  return <div className="desk-art"><DeskArt page={page}/></div>;
}
