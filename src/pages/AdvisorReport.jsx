import { useId } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { advisorReport } from '../data/advisorReport';

function GrowthCurve({ values }) {
  const id = useId();
  const low = Math.min(...values);
  const range = Math.max(...values) - low || 1;
  const points = values.map((value, i) =>
    (400 * i / (values.length - 1)) + ',' + (93 - 84 * (value - low) / range)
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

export function AdvisorReport({ product, compact=false }) {
  const report = advisorReport(product.id);
  const stats = [
    ['Monthly', report.monthly], ['Daily', report.daily], ['Max drawdown', report.drawdown],
    ['Balance', report.balance], ['Profit', report.profit], ['Profit factor', report.profitFactor],
  ];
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
