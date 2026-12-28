import { usePrice } from '../session';
import { usd } from '../data/currency';
import { useState } from 'react';
import { ArrowUpRight, ChartCandlestick, ShieldCheck } from 'lucide-react';
import { EA_PRODUCTS, RISK_LABEL } from '../data/siteData';

const screens = [
  { id: 'ea-01', symbol: 'XAUUSD', interval: 'M15', check: 'Spread within limit', prices: [31, 28, 33, 37, 34, 39, 47, 46, 43, 41, 45, 52, 57, 53, 58, 61, 66, 62, 57, 61, 63, 70, 73, 69, 74, 78, 76] },
  { id: 'ea-02', symbol: 'EURUSD', interval: 'H1', check: 'Currency exposure checked', prices: [66, 62, 68, 70, 64, 63, 59, 53, 50, 56, 59, 51, 47, 49, 45, 40, 46, 51, 54, 50, 48, 54, 56, 50, 47, 44, 38] },
  { id: 'ea-03', symbol: 'US30', interval: 'M5', check: 'Daily loss limit checked', prices: [42, 49, 45, 51, 47, 43, 49, 52, 50, 46, 43, 46, 52, 49, 53, 48, 44, 49, 55, 64, 69, 63, 67, 72, 70, 75, 73] },
];

export function HeroPanel({ interactive = true, primary = false }) {
  const priceFor = usePrice();
  const Heading = primary ? 'h1' : 'h2';
  const [screen, setScreen] = useState(screens[0]);
  const product = EA_PRODUCTS[screen.id];
  return <div className="panel summit" inert={!interactive}>
    <div className="summit-copy">
      <span className="eyebrow">Shenron Global · Expert Advisor</span>
      <Heading>Beyond manual trading.<br />Trade smarter.<br /><em>Automate better.</em></Heading>
      <p>Advanced trading automation, engineered for precision. Discover professionally developed Expert Advisors designed to analyse market conditions, execute strategies, and simplify your trading experience.</p>
      <div className="summit-links">
        <a className="btn btn-gold" href="#bots">Explore the bots <ArrowUpRight /></a>
        <a className="btn btn-ghost" href="#pricing">See pricing</a>
      </div>
    </div>
    <div className="summit-terminal">
      <div className="terminal-title"><ChartCandlestick size={20} />{product.name}<small>Demo</small></div>
      <div className="terminal-switch" role="group" aria-label="Preview an advisor">
        {screens.map(item => <button key={item.id} type="button" aria-pressed={item.id === screen.id} onClick={() => setScreen(item)}>
          {EA_PRODUCTS[item.id].market}
        </button>)}
      </div>
      <div className="terminal-chart" key={screen.id}>
        <small>{screen.symbol} · {screen.interval} · Illustrative prices</small>
        <svg viewBox="0 0 390 150" preserveAspectRatio="none" aria-hidden="true">
          {[20,55,90,125].map(y => <path key={y} d={`M0 ${y} H390`} stroke="#cddbd1" strokeDasharray="4 5" />)}
          {screen.prices.slice(1).map((price, i) => {
            const open = screen.prices[i];
            const top = 222 - Math.max(open, price) * 2.6;
            const height = Math.abs(price - open) * 2.6;
            return <g key={i} fill={price >= open ? '#1b7250' : '#b97451'} style={{ animationDelay: `${i * 24}ms` }}>
              <rect x={i * 15 + 7} y={top - 6} width="1.5" height={height + 14} />
              <rect x={i * 15 + 3} y={top} width="9" height={height} rx="1.5" />
            </g>;
          })}
        </svg>
      </div>
      <div className="terminal-risk" aria-live="polite">
        <span>Risk per trade <b>{RISK_LABEL}</b></span>
        <span>Monthly license <b>{usd.format(priceFor(product))}</b></span>
      </div>
      <div className="terminal-check"><ShieldCheck size={17} />{screen.check}</div>
    </div>
  </div>;
}
