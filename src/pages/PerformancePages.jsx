import { BacktestCover } from './BacktestCover';
import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { advisors, EA_PRODUCTS } from '../data/siteData';
import { backtest, markets, percent } from '../data/backtests';

function PerformanceChart({ rows }) {
  const [cursor, setCursor] = useState(rows.length - 1);
  const values = rows.map(row => row.balance);
  const low = Math.min(...values), high = Math.max(...values);
  const x = index => 8 + index / (rows.length - 1) * 784;
  const y = value => 188 - 170 * (value-low) / (high-low || 1);
  const line = values.map((value, i) => x(i)+','+y(value)).join(' ');
  const point = rows[cursor];
  return <div className="sg-plot">
    <div><b>Strategy value</b><output>Jan {point.day} · {point.balance.toFixed(2)}</output></div>
    <svg viewBox="0 0 800 206" aria-hidden="true" preserveAspectRatio="none">
      <defs><linearGradient id="plotWash" x2="0" y2="1">
        <stop stopColor="#8fe7bd" stopOpacity=".4"/><stop offset="1" stopColor="#8fe7bd" stopOpacity="0"/>
      </linearGradient></defs>
      {[18,60,102,144,188].map(n => <path key={n} d={'M8 '+n+'h784'} stroke="#ffffff1c"/>)}
      <path d={'M8 '+y(100)+'H792'} stroke="#e8c28a" strokeDasharray="5 5"/>
      <polygon points={'8,206 '+line+' 792,206'} fill="url(#plotWash)"/>
      <polyline points={line} stroke="#a3efce" strokeWidth="3" fill="none" strokeLinejoin="round"/>
      <path d={'M'+x(cursor)+' 0V206'} stroke="#fff9"/>
      <circle cx={x(cursor)} cy={y(point.balance)} r="6" fill="#fde2ac"/>
    </svg>
    <input type="range" min="0" max={rows.length-1} value={cursor} aria-label="Inspect strategy value"
      aria-valuetext={'January '+point.day+', '+point.balance.toFixed(2)} onChange={e=>setCursor(Number(e.target.value))}/>
    <div><span>Jan 2</span><span>Start at 100</span><span>Jan 31</span></div>
  </div>;
}

export function BacktestingPage() {
  const id = EA_PRODUCTS[location.hash.split('/')[1]]?.id || 'ea-01';
  const market = markets[id];
  const report = backtest(market);
  return <div className="page" data-page="backtesting">
    <BacktestCover market={market} rows={report.rows}/>
    <section className="sg-section sg-paper">
      <div className="sg-width">
        <span className="imprint">Historical demonstration　/　January 2024</span>
        <h2>Market <em>backtest.</em></h2>
        <p>The chart starts at 100 and tracks a sample strategy using historical prices. Verified performance reports for the three EAs are unavailable.</p>
        <nav className="sg-switch" aria-label="Backtest market">
          {advisors.map(p => <a href={'#backtesting/'+p.id} key={p.id} aria-current={id === p.id ? 'page' : undefined}>{p.market}</a>)}
        </nav>
        <div className="sg-report">
          <div>
            <span className="imprint">Daily observations</span><h2>{market.label}</h2>
            <dl className="sg-facts">
              <div><dt>Model return</dt><dd>{percent(report.net)}</dd></div>
              <div><dt>Max. drawdown</dt><dd>{percent(report.drawdown)}</dd></div>
              <div><dt>Intervals invested</dt><dd>{report.active} of {report.rows.length - 1}</dd></div>
            </dl>
            <a className="tlink" href={market.url} target="_blank" rel="noreferrer">{market.source} <ExternalLink size={16}/></a>
          </div>
          <PerformanceChart rows={report.rows}/>
        </div>
      </div>
    </section>
    <section className="sg-section"><div className="sg-width">
      <div className="sg-pair">
        <div><span className="imprint">Method</span><h2>Follow one <em>rule.</em></h2>
          <p>Start with 100 units in cash. If today’s price rose from the previous observation, invest at the next recorded price and hold until the following one. Otherwise stay in cash.</p>
          <p>Each invested interval earns the percentage price change, compounded without leverage. Drawdown measures the largest drop from an earlier peak in the model value.</p>
        </div>
        <div><h3>Limits of the example</h3><p>{market.note} The model excludes trading costs, interest, slippage and intraday stops. It does not run the advisor’s entry or risk rules.</p>
          <p>One month is too short to estimate future returns.</p>
          <a className="tlink" href={'#'+id}>See how {EA_PRODUCTS[id].name} trades <ArrowUpRight size={18}/></a>
        </div>
      </div>
      <details className="sg-ledger">
        <summary>View all {report.rows.length} observations · {market.unit}</summary>
        <div><table>
          <thead><tr><th>January 2024</th><th>Price</th><th>Interval ending</th><th>Return</th><th>Value</th></tr></thead>
          <tbody>{report.rows.map((row,i)=><tr key={row.day}>
            <td>Jan {row.day}</td><td>{row.price.toFixed(market.precision)}</td>
            <td>{!i ? 'Start' : row.invested ? 'Invested' : 'Cash'}</td>
            <td>{i ? percent(row.change) : '—'}</td><td>{row.balance.toFixed(2)}</td>
          </tr>)}</tbody>
        </table></div>
      </details>
    </div></section>
  </div>;
}
