// Static demo quotes and chart points for the broker illustration.
const gold = {
  symbol: 'XAUUSD', bid: '2648.20', ask: '2648.45',
  points: [108,93,97,83,74,92,106,97,84,89,69,53,62,73,65,49,42,51,39,30],
};
const forex = {
  symbol: 'EURUSD', bid: '1.08240', ask: '1.08252',
  points: [61,75,68,85,96,83,91,77,65,74,59,46,63,77,71,58,43,33,47,56],
};

export function BrokerTerminal({ product }) {
  const { symbol, points, bid, ask } = product.id === 'ea-01' ? gold : product.id === 'ea-02' ? forex : { symbol:'US30', bid:'42015', ask:'42018', points:[81,63,76,83,69,78,67,84,72,65,74,63,52,38,47,36,28,42,51,45] };
  return <svg className="broker-terminal" viewBox="0 0 380 236" role="img"
    aria-label={symbol + ' demo trading terminal showing bid and ask prices'}>
    <defs>
      <linearGradient id="terminal-metal" x2="1" y2=".25">
        <stop stopColor="#6a4020"/><stop offset=".07" stopColor="#ffecc6"/>
        <stop offset=".25" stopColor="#c9975e"/><stop offset=".7" stopColor="#ffedcc"/>
        <stop offset="1" stopColor="#965e31"/>
      </linearGradient>
      <linearGradient id="terminal-neck" x2="0" y2="1">
        <stop stopColor="#4b2d18"/><stop offset=".55" stopColor="#b77d43"/><stop offset="1" stopColor="#f9d598"/>
      </linearGradient>
      <linearGradient id="terminal-screen" x2="1" y2=".7">
        <stop stopColor="#33514f"/><stop offset=".52" stopColor="#0e2f31"/><stop offset="1" stopColor="#091d22"/>
      </linearGradient>
      <linearGradient id="quote-paper" x2=".3" y2="1">
        <stop stopColor="white"/><stop offset="1" stopColor="#fff3dd"/>
      </linearGradient>
    </defs>
    <g transform="matrix(1 .085 0 1 32 3)">
      <path fill="#86522e" d="M62 198v5l95 2 34-14v-5z"/>
      <path fill="url(#terminal-metal)" d="m62 198 32-14 97 2-34 14z"/>
      <path fill="url(#terminal-neck)" d="M112 139h52l-3 38q0 10-20 15H87q21-5 22-17z"/>
      <rect x="10" width="261" height="160" rx="13" fill="url(#terminal-metal)"/>
      <rect y="4" width="263" height="160" rx="12" fill="#102025" stroke="url(#terminal-metal)" strokeWidth="3"/>
      <rect x="8" y="12" width="247" height="138" rx="6" fill="url(#terminal-screen)"/>
      <circle cx="25" cy="29" r="4" fill="#64ebc2"/>
      <text x="36" y="34" fill="white" fontSize="16" fontWeight="700">{symbol}</text>
      <text x="194" y="33" fill="#cae4e1" fontSize="12" letterSpacing="1.5">DEMO</text>
      <path d="M19 45H245M19 68H245M19 91H245M19 114H245M19 137H245M59 45v92M105 45v92M151 45v92M197 45v92" stroke="#8bc0ba" opacity=".19"/>
      {points.slice(1).map((end,i)=>{
        const start=points[i], high=Math.min(start,end);
        const color=end<start?'#60ecc2':'#ff8e73';
        return <g key={i} transform={'translate('+(24+i*12)+' 24)'}>
          <path d={'M0 '+(high-7)+' V'+(Math.max(start,end)+6)} stroke={color} strokeWidth="1.8"/>
          <rect x="-3.8" y={high} width="7.6" height={Math.abs(start-end)} rx="1" fill={color}/>
        </g>;
      })}
      <circle cx="131" cy="156" r="2" fill="#8effcd"/>
    </g>
    <g transform="matrix(1 -.075 0 1 173 144)">
      <rect x="-4" y="5" width="193" height="68" rx="13" fill="url(#terminal-metal)"/>
      <rect width="193" height="68" rx="13" fill="url(#quote-paper)" stroke="white" strokeWidth="2"/>
      <path stroke="#e0d1b6" d="M96 14v40"/>
      {[[bid,'BID','#b4412b'],[ask,'ASK','#096447']].map(([price,label,color],i)=>
        <g key={label} textAnchor="middle" fill={color} fontWeight="700" transform={'translate('+(48+96*i)+' 0)'}>
          <text y="25" fontSize="13" letterSpacing="1.4">{label}</text>
          <text y="49" fontSize="19">{price}</text>
        </g>)}
    </g>
  </svg>;
}
