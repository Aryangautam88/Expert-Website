import { BookOpen, Calculator, Compass, LockKeyhole, MessagesSquare, ScrollText, ShieldCheck } from 'lucide-react';

const symbols = {
  'Client portal': LockKeyhole, 'How it works': Compass, 'Return calculator': Calculator, FAQ: MessagesSquare,
  'Risk disclosure': ShieldCheck, 'Terms of service': ScrollText,
};

// Draw each ridge and its tree line from the same profile so the silhouettes stay together.
function Ridge({ profile, color, trees }) {
  const samples = Array.from({ length: 151 }, (_, i) => {
    const x = i * 4;
    const y = profile(x) + 3 * Math.sin(i) + 1.8 * Math.cos(i * 2.7);
    return [x, Math.round(y)];
  });
  return <g fill={color}>
    <polygon points={samples.join(' ') + ' 600,360 0,360'} />
    {trees && samples.map(([x,y], i) =>
      <use key={x} href="#fir" transform={`translate(${x} ${y + 4}) scale(${trees * (.65 + .36 * Math.cos(i * 5) + .2 * Math.sin(i * 3))})`} />
    )}
  </g>;
}

function Temple() {
  return <g fill="#134739" transform="translate(342 253)">
    <path d="M-55 0h110v-6h-8v-6h-94v6h-8zM-2-132l2-48 2 48" />
    <circle cy="-157" r="3" />
    {[1,.84,.68].map((size,i) => <g key={size} transform={`translate(0 ${-12-i*43}) scale(${size})`}>
      <path d="M-40 0v-30h80V0ZM-44-29h88l9-9H-53zM-66-46Q-42-31 0-66Q42-31 66-46L54-37H-54Z" />
      <path fill="#ffdf9d" d="M-33-24h8v17h-8zM-17-24h8v17h-8zM9-24h8v17H9zM25-24h8v17h-8z" />
      <path stroke="#f5ce83" fill="none" d="M-65-46Q-42-31 0-66Q42-31 65-46" />
      <path d="M-48-2v-5h96v5z" />
    </g>)}
  </g>;
}

function Coins() {
  return <g>
    {[[220,4],[365,8],[306,3]].map(([x,count], i) =>
      <g key={x} transform={`translate(${x} ${i === 2 ? 264 : 234})`}>
        {Array.from({length:count}, (_, n) => <g key={n} transform={`translate(0 ${-n * 18})`}>
          <path fill={i === 2 ? 'url(#brass)' : 'url(#jade)'} stroke="#fff3d1" strokeWidth=".7" d="M-66 0v17a66 16 0 0 0 132 0V0Z" />
          <ellipse rx="66" ry="17" fill={i === 2 ? '#ffe4a9' : '#a6d6b1'} stroke="#fff5cc" />
          <ellipse rx="57" ry="13" fill={i === 2 ? '#d19942' : '#528f70'} />
          <path fill="#fff2c9" d="M-18 0 0-6 18 0 0 6Z" />
        </g>)}
      </g>)}
  </g>;
}

const signature = 'M222 128C272 57 89 138 176 160C287 188 86 261 134 192Q157 163 182 194Q217 212 256 133C282 68 198 180 206 206Q237 163 229 191C222 218 271 165 249 172C229 179 245 216 275 168L265 192Q302 145 291 181C285 202 316 155 303 164Q298 173 321 163Q330 171 322 187C307 201 302 166 324 165Q349 170 357 155L344 185Q382 138 373 167T411 155C449 158 253 197 183 241Q263 214 407 228';

function Pen() {
  return <g className="signature" style={{ '--signature': `path('${signature}')` }}>
    <path className="ink-stroke" pathLength="1" d={signature} fill="none" stroke="#145442" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
    <g className="pen-position" transform="translate(407 228)">
      <g className="nib" transform="rotate(32)">
        <path fill="url(#jade)" d="M-24-90V-208Q-21-230 0-230T24-208V-90Z" />
        <path fill="url(#brass)" d="M-24-202h48v6h-48zM-24-105h48v11h-48zM-22-90h44l9 36L0 0l-31-54Z" />
        <path stroke="#6d4b21" d="M0 0v-44M-17-84l-8 30L0-6l25-48-8-30" fill="none" />
        <circle cy="-44" r="5" fill="#174233" />
      </g>
    </g>
  </g>;
}

function Emblem({ page }) {
  if (page === 'Bots') return <Temple />;
  if (page === 'Pricing') return <Coins />;
  if (page === 'Contact') return <g>
    <path d="M40 198C95 107 239 239 179 246C124 253 153 188 282 149" fill="none" stroke="#225b46" strokeWidth="2" strokeDasharray="5 6" />
    <g className="paper-flight">
      <path d="M203 104 488 55 318 231 306 146Z" fill="url(#jade)" />
      <path d="M318 231 372 185 338 162Z" fill="#a86d2c" />
      <path d="M306 146 488 55 339 163 318 231Z" fill="url(#brass)" />
      <path d="M339 163 488 55 429 219Z" fill="#2c8064" />
      <path d="M339 163 488 55 399 191Z" fill="#429576" />
    </g>
  </g>;
  if (page === 'Reviews') return <g>
    <path fill="url(#brass)" d="M295 127h133a22 22 0 0 1 22 22v55a22 22 0 0 1-22 22h-6v29l-41-29h-86z" />
    <path fill="url(#jade)" d="M181 66h155a31 31 0 0 1 31 31v73a31 31 0 0 1-31 31h-85l-52 38v-38h-18a31 31 0 0 1-31-31V97a31 31 0 0 1 31-31Z" />
    {[211,263].map(x => <path key={x} transform={`translate(${x} 101)`} fill="#fcf6dc" d="M36 0Q0 10 0 45a18 18 0 1 0 18-18Q20 14 36 6Z" />)}
  </g>;
  if (page === 'Results' || page === 'Backtesting Results') {
    const points = [[77,221],[145,165],[210,191],[285,117],[340,157],[408,88],[512,121]];
    return <g stroke="#10543d" strokeWidth="4">
      {points.map(([x,y]) => <path key={x} d={`M${x} ${y}V277`} strokeWidth="1" strokeDasharray="4 6" opacity=".55" />)}
      <polyline className="ink-stroke" pathLength="1" fill="none" points={points.join(' ')} />
      {points.map(([x,y]) => <circle key={x} cx={x} cy={y} r="7" fill="#fff6d7" />)}
    </g>;
  }
  const Icon = symbols[page] || BookOpen;
  return <g>
    <circle cx="300" cy="156" r="95" fill="url(#jade)" />
    <circle cx="300" cy="156" r="86" stroke="#edd6a2" fill="none" />
    <Icon x="243" y="99" width="114" height="114" color="#fff0c7" strokeWidth="1.1" />
  </g>;
}

export function HeroArt({ page }) {
  return <svg className="hero-art" viewBox="0 0 600 360" aria-hidden="true">
    <defs>
      <linearGradient id="jade">
        <stop stopColor="#0b392d" /><stop offset=".4" stopColor="#287556" /><stop offset="1" stopColor="#103d35" />
      </linearGradient>
      <linearGradient id="brass">
        <stop stopColor="#b87c30" /><stop offset=".35" stopColor="#ffeab7" /><stop offset="1" stopColor="#c78d37" />
      </linearGradient>
      <linearGradient id="dawn" x2="0" y2="1">
        <stop stopColor="#f1b553" /><stop offset="1" stopColor="#fff2bf" stopOpacity="0" />
      </linearGradient>
      <path id="fir" d="M0-48l-6 18 3-1-6 12 5-2-9 16 11-2v8h4v-8l11 2-9-16 5 2-6-12 3 1Z" />
      <path id="bird" d="M0 0q11-3 16 5Q21-6 35-5 22-2 17 10 10 2 0 0" />
    </defs>
    <g className="morning">
      <circle cx="300" cy="181" r="137" fill="url(#dawn)" />
      {[153,167].map(r => <circle key={r} cx="300" cy="181" r={r} stroke="#be9753" opacity=".5" fill="none" />)}
      <g fill="#245846">
        <use href="#bird" x="93" y="98" />
        <use href="#bird" transform="translate(136 62) scale(.75)" />
        <use href="#bird" transform="translate(111 61) scale(.5)" />
      </g>
      <path d="M94 121h141m-88 8h41m200-54h154m-90-8h39M72 169h87" stroke="#fff" strokeWidth="2" opacity=".8" />
    </g>
    <g opacity={page === 'About' ? .24 : .72}>
      <Ridge profile={x => 198 - 56*Math.cos((x-70)/74) - 13*Math.sin(x/23)} color="#b1cfb8" />
      <Ridge profile={x => 222 - 45*Math.sin(x/63) + 13*Math.cos(x/31)} color="#81b29c" trees={.26} />
      <Ridge profile={x => 249 + 33*Math.sin(x/92) - 24*Math.cos(x/33)} color="#438c75" trees={.37} />
    </g>
    {page !== 'About' && <Emblem page={page} />}
    <g transform={page === 'About' ? 'translate(0 46)' : undefined}>
      <Ridge profile={x => 280 - 65*Math.cos((x-40)/93) + 12*Math.sin(x/34)} trees={.82} color="#21624e" />
      <Ridge profile={x => 298 - 54*Math.cos(x/97) - 9*Math.sin(x/41)} trees={.54} color="#113f36" />
      {page === 'Bots' && <g>
        <path d="M223 360l36-57 14-8 26-32 16-10 7-10h39l14 9 25 10 45 98Z" fill="#113f36" />
        <path d="M331 251l-41 36-15 31 26-28 11-4 13-19 10-8ZM364 253l28 21 26 44-31-34Z" fill="#23614d" />
        <path d="M344 251q-44 19 0 25t-25 33q-39 18 22 51h60q-78-25-57-47t28-30q10-11-19-11t-9-21" fill="#629b7a" />
      </g>}
      <g fill="#113f36">
        <use href="#fir" transform="translate(112 300) scale(2.3)" />
        <use href="#fir" transform="translate(77 275) scale(2.8)" />
        <use href="#fir" transform="translate(496 291) scale(2.6)" />
        <use href="#fir" transform="translate(527 278) scale(3.4)" />
      </g>
    </g>
    {page === 'About' && <Pen />}
  </svg>;
}
