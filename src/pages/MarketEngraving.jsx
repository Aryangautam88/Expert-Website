import { useId } from 'react';

// Each illustration uses a metallic gradient, fine turning lines and a cast shadow.
const metals = {
  bullion:['#8c5618','#ffda79','#ffedb3','#e1a643','#fff0b0','#bb8126'],
  silver:['#59666a','#d6e4e4','#fafbf8','#a2afb6','#eef1ee','#7c8b91'],
  enamel:['#082f24','#37775a','#8ebea2','#246649','#317959','#0d4832'],
  graphite:['#1b2429','#637075','#3e5059','#243139','#536269','#17272b'],
};

function Finish({ metal, id }) {
  return <linearGradient id={id} x2=".91" y2=".43">
    {metals[metal].map((color,i)=><stop key={i} offset={i/5} stopColor={color}/>)}
  </linearGradient>;
}

function Bullion({ prefix }) {
  return <>
    <defs>
      <Finish id={prefix+'ingot'} metal="bullion"/>
      <linearGradient id={prefix+'bar-edge'}>
        {['#af6514','#d39420','#fff191','#b87317','#faac2a','#855019'].map((color,i)=>
          <stop key={i} offset={i/5} stopColor={color}/>)}
      </linearGradient>
      <g id={prefix+'cast-bar'} strokeLinejoin="round">
        <path d="M-179 6L51 -93L176 -46L188 7L-54 120L-190 61Z" fill={'url(#'+prefix+'bar-edge)'} stroke="#966013" strokeWidth="4"/>
        <path d="M-179 6L-55 55L-54 120L-190 61Z" fill="#733a1280"/>
        <path d="M-179 6L51 -93L176 -46L-55 55Z" fill={'url(#'+prefix+'ingot)'} stroke="#fff0b0" strokeWidth="4"/>
        <path d="M-169 6L51 -88L164 -46L-55 49Z" stroke="#955b1b" fill="none"/>
        <path d="M-55 55L-54 117" stroke="#ffe5a4" strokeWidth="3"/>
        <g transform="matrix(1 -.43 .89 .35 0 -20)" fill="#865318" textAnchor="middle" fontFamily="var(--f-hero-accent)">
          <text y="-20" fontSize="17" letterSpacing="4">FINE GOLD</text>
          <text y="16" fontSize="38">999.9</text>
          <text y="44" fontSize="13" letterSpacing="4">XAU</text>
        </g>
      </g>
    </defs>
    <use href={'#'+prefix+'cast-bar'} transform="translate(-62 9) scale(.94)"/>
    <use href={'#'+prefix+'cast-bar'} transform="translate(62 61) scale(.94)"/>
    <use href={'#'+prefix+'cast-bar'} transform="translate(0 -24) scale(.94)"/>
    <use href={'#'+prefix+'cast-bar'} transform="translate(0 -83) scale(.94)"/>
  </>;
}

function Currencies({ prefix }) {
  return [['€','silver',-115,-41,-20],['£','enamel',109,-14,20],['$','bullion',-18,61,-8]].map(([symbol,metal,x,y,r])=>
    <g key={symbol} transform={'translate('+x+' '+y+') rotate('+r+') scale(.9 1)'}>
      <Finish id={prefix+'fx-'+metal} metal={metal}/>
      <circle r="118" cy="9" fill={metal==='bullion'?'#8c581e':'#27413b'}/>
      <circle r="118" fill={'url(#'+prefix+'fx-'+metal+')'} stroke="#fff7d5" strokeWidth="2"/>
      <g fill="none" stroke="#1a2a1c" opacity=".68">
        <circle r="110" strokeDasharray="1 3" strokeWidth="8"/>
        <circle r="98"/>
        {Array.from({length:34},(_,i)=><ellipse key={i} rx="72" ry="98" transform={'rotate('+i*180/34+')'} strokeWidth=".6"/>)}
      </g>
      <text textAnchor="middle" y="45" fontSize="140" fontFamily="var(--f-hero-accent)" fill={metal==='bullion'?'#905419':'#193e36'} stroke="#fffce3" strokeWidth="1">{symbol}</text>
    </g>);
}

function Escutcheon({ prefix }) {
  const shape='M0 -202Q83 -146 173 -143C172 68 137 136 0 212C-137 136 -172 68 -173 -143Q-83 -146 0 -202Z';
  return <g transform="rotate(8)">
    <Finish id={prefix+'edge'} metal="silver"/><Finish id={prefix+'face'} metal="graphite"/>
    <path d={shape} transform="translate(6 9)" fill="#1d2930" stroke="#394752" strokeWidth="6"/>
    <path d={shape} fill={'url(#'+prefix+'edge)'} stroke="#f0f3e8" strokeWidth="3"/>
    <path d={shape} transform="scale(.95)" fill="none" stroke="#434c51" strokeDasharray="2 3" strokeWidth="6"/>
    <path d={shape} transform="scale(.88)" fill={'url(#'+prefix+'face)'} stroke="#283233" strokeWidth="5"/>
    <path d={shape} transform="scale(.82)" fill="none" stroke="#d4d7ca" strokeWidth="1.5"/>
    <path d="M0 -176Q-76 -128 -149 -123Q-153 97 0 183Z" fill="#fff" opacity=".08"/>
    <g fill={'url(#'+prefix+'edge)'} stroke="#d9e2e2" strokeWidth="1.5">
      <path d="M-77 26V-22L-41-42V47ZM-22 58V-53L20-78V58L0 74ZM39 48V-88L75-106V23Z"/>
    </g>
  </g>;
}

export function MarketEngraving({ id }) {
  const prefix = useId();
  return <svg viewBox="-320 -256 640 512" aria-hidden="true" className="market-engraving">
    <g fill="none" stroke="currentColor" opacity=".45">
      {Array.from({length:42},(_,i)=><ellipse key={i} rx="296" ry="134" strokeWidth=".85" transform={'rotate('+(-32+i*1.45)+')'}/>)}
    </g>
    <g className="engraved-metal">
      {id==='ea-01'?<Bullion prefix={prefix}/>:id==='ea-02'?<Currencies prefix={prefix}/>:<Escutcheon prefix={prefix}/>}
    </g>
  </svg>;
}
