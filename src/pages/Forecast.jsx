import { useEffect, useId, useState } from 'react';
import { Bike, Car, Check, House, Laptop, LockKeyhole, Pause, Plane, Play, RotateCcw, Smartphone } from 'lucide-react';
import './Forecast.css';

const goals = [
  [500, 'Smartphone', Smartphone],
  [1500, 'Laptop', Laptop],
  [3000, 'Holiday for two', Plane],
  [8000, 'Motorcycle', Bike],
  [30000, 'New car', Car],
  [100000, 'Home deposit', House],
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 });
const cents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 });
const dollars = value => Math.abs(value) >= 1e7 ? '$' + compact.format(value) : (Number.isInteger(value) ? money : cents).format(value);

export function Milestones({ profit }) {
  const [choice, setChoice] = useState(null);
  const unlocked = goals.filter(([price]) => profit >= price).length;
  const selected = choice ?? Math.max(0, unlocked - 1);
  const [price, name] = goals[selected];
  const reached = profit >= price;
  const percent = Math.max(0, Math.min(100, Math.floor(profit / price * 100)));
  return <div className="milestones">
    <div className="milestone-header"><h3>Profit milestones</h3><span>{unlocked} of {goals.length} unlocked</span></div>
    <div className="goal-track" role="group" aria-label="Explore example purchases">
      {goals.map(([cost, title, Icon], index) =>
        <button type="button" key={title} aria-pressed={index === selected}
          className={profit >= cost ? 'reached' : ''}
          aria-label={`${title}, ${dollars(cost)}, ${profit >= cost ? 'unlocked' : 'locked'}`}
          title={title} onClick={()=>setChoice(index === choice ? null : index)}>
          <Icon size={22} aria-hidden="true" />
          <i>{profit >= cost ? <Check size={11} /> : <LockKeyhole size={10} />}</i>
        </button>)}
    </div>
    <div className="goal-detail" aria-live="polite">
      <strong key={name}>{name} · {dollars(price)}</strong>
      <span>{reached ? 'Unlocked' : `${percent}% covered`}</span>
    </div>
    <progress value={percent} max="100" aria-label={name} />
    <p>{reached ? `Your example profit covers this budget with ${dollars(profit - price)} left.`
      : `${dollars(price - Math.max(0, profit))} more in profit would cover this budget.`} Select an icon to compare purchases.</p>
  </div>;
}

function GrowthChart({ values, comparison, month, onSeek }) {
  const fillId = useId();
  const low = Math.min(...values);
  const span = Math.max(...values) - low;
  const months = values.length - 1;
  const percent = month / months * 100;
  const heightAt = amount => span ? 170 - (amount - low) / span * 154 : 92;
  const points = series => series.map((amount,i)=>[i * 600 / months, heightAt(amount)]).join(' ');
  const path = points(values);
  return <figure className="growth-chart">
    <div className="growth-plot">
      <svg viewBox="0 0 600 184" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".3" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
          </linearGradient>
        </defs>
        {[16,55,94,133,172].map(y=><path key={y} d={`M0 ${y}H600`} stroke="#174a3320" strokeDasharray="4 6" />)}
        <polyline points={points(comparison)} fill="none" stroke="#9b7938" strokeDasharray="6 5" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        <polyline points={path} fill="none" stroke="currentColor" strokeOpacity=".25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <g style={{ clipPath: `inset(0 ${100-percent}% 0 0)` }}>
          <polygon points={`0,184 ${path} 600,184`} fill={`url(#${fillId})`} />
          <polyline points={path} fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <span className="plot-marker" style={{ left: percent + '%', top: heightAt(values[month]) / 1.84 + '%' }} />
      <input type="range" min="0" max={months} value={month} aria-label="Explore the projection by month"
        aria-valuetext={`Month ${month}, ${dollars(values[month])}`} onChange={e=>onSeek(Number(e.target.value))} />
    </div>
    <figcaption><span>Start · {dollars(values[0])}</span><span>Month {months}</span></figcaption>
    <p><i />At half the rate <b>{dollars(comparison[month])}</b></p>
  </figure>;
}

export function Forecast({ values, comparison, compound }) {
  const end = values.length - 1;
  const [month, setMonth] = useState(end);
  const [playing, setPlaying] = useState(false);
  const total = values[month];
  const profit = Math.round((total - values[0]) * 100) / 100;
  const finished = month === end;

  useEffect(() => {
    if (!playing || finished) return;
    const timer = window.setInterval(() => setMonth(m => Math.min(end, m + 1)), Math.min(750, 6000 / end));
    return () => window.clearInterval(timer);
  }, [playing, finished, end]);

  function seek(index) {
    setPlaying(false);
    setMonth(index);
  }
  function togglePlayback() {
    if (finished) setMonth(0);
    setPlaying(finished || !playing);
  }

  return <div className="forecast" data-loss={values[end] < values[0]}>
    <div className="forecast-tools">
      <span>Month <b>{month}</b> of {end}</span>
      <button type="button" onClick={togglePlayback}>
        {playing && !finished ? <><Pause /> Pause</> : <><Play /> {finished ? 'Play projection' : 'Resume'}</>}
      </button>
      {!finished && <button type="button" aria-label="Show final month" title="Show final month" onClick={()=>seek(end)}><RotateCcw /></button>}
    </div>
    <dl className="forecast-totals">
      <div><dt>{compound ? 'Balance' : 'Balance + withdrawals'}</dt><dd>{dollars(total)}</dd></div>
      <div><dt>{profit < 0 ? 'Net loss' : 'Net profit'}</dt><dd>{dollars(profit)}</dd></div>
      <div><dt>Return</dt><dd>{compact.format(profit / values[0] * 100)}%</dd></div>
    </dl>
    <GrowthChart values={values} comparison={comparison} month={month} onSeek={seek} />
    <Milestones profit={profit} />
  </div>;
}
