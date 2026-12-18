import { useId, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { advisorReport } from '../data/advisorReport';

const currency = new Intl.NumberFormat('en-US',{ style:'currency',currency:'USD',maximumFractionDigits:0 });

function curveY(values, value) {
  const low = Math.min(...values);
  const range = Math.max(...values) - low || 1;
  return 93 - 84 * (value - low) / range;
}

function GrowthCurve({ values }) {
  const id = useId();
  const points = values.map((value, i) =>
    (400 * i / (values.length - 1)) + ',' + curveY(values,value)
  ).join(' ');
  return <svg className="growth-curve" viewBox="0 0 400 104" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id={id} x2="0" y2="1">
      <stop stopColor="currentColor" stopOpacity=".22"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/>
    </linearGradient></defs>
    <path d="M0 94H400" stroke="currentColor" strokeOpacity=".4" strokeDasharray="4 5"/>
    <polygon points={'0,104 '+points+' 400,104'} fill={'url(#'+id+')'}/>
    <polyline pathLength="1" points={points} stroke="currentColor" strokeWidth="2.6" vectorEffect="non-scaling-stroke" fill="none"/>
  </svg>;
}

function reportMetrics(report) {
  return [
    ['Avg. monthly', report.monthly], ['Avg. daily', report.daily], ['Max drawdown', report.drawdown],
    ['End balance', report.balance], ['Profit', report.profit], ['Profit factor', report.profitFactor],
  ];
}

export function StrategyReport({ product }) {
  const report = advisorReport(product.id);
  const {curve,months} = report;
  const last = curve.length - 1;
  const [point,setPoint] = useState(last);
  const month = Math.round(months*point/last);
  const balance = currency.format(curve[point]);
  const max = Math.max(...curve);
  return <div className="strategy-report">
    <header>
      <div><span>Simulated gain</span><strong>{report.gain}</strong></div>
      <div><span>Win rate</span><strong>{report.winRate}</strong></div>
    </header>
    <div className="sample-track">
      <div className="balance-readout"><span>Balance · Month {month} of {months}</span><b>{balance}</b></div>
      <div className="balance-bars">
        {curve.map((value,i)=><i key={i} className={i===point?'selected':''}
          style={{height:100*value/max+'%', '--bar-index':i}}/>)}
        <input type="range" min="0" max={last} value={point}
          aria-label={product.name+' simulated balance history'} aria-valuetext={'Month '+month+', '+balance}
          onChange={event=>setPoint(Number(event.target.value))}
          onPointerMove={event=>{
            if(event.pointerType!=='mouse') return;
            const box=event.currentTarget.getBoundingClientRect();
            setPoint(Math.max(0,Math.min(last,Math.floor((last+1)*(event.clientX-box.left)/box.width))));
          }}/>
      </div>
    </div>
    <dl className="sample-stats">
      {reportMetrics(report).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <footer><span>Sample backtest · {report.period}</span><a href={report.url}>Full report <ArrowUpRight size={16}/></a></footer>
  </div>;
}

export function AdvisorReport({ product, compact=false }) {
  const report = advisorReport(product.id);
  const stats = reportMetrics(report);
  if (compact) return <div className="mini-report">
    <div>Sample gain · {report.months} mo<strong>{report.gain}</strong></div>
    <GrowthCurve values={report.curve}/>
  </div>;
  return <div className="advisor-report" data-dragon={product.id}>
    <header>
      <div><span>Simulated gain</span><strong>{report.gain}</strong></div>
      <div><span>Win rate</span><b>{report.winRate}</b></div>
    </header>
    <GrowthCurve values={report.curve}/>
    <div className="report-period"><span>Sample backtest</span><span>{report.period}</span></div>
    <dl>{stats.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    <footer>
      <p>Monthly and daily averages compound over {report.months} months. Live results can differ.</p>
      <a href={report.url}>View backtest <ArrowUpRight size={16}/></a>
    </footer>
  </div>;
}
