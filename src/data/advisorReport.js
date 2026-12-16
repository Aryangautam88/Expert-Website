import { BACKTEST_DATA, REPORT_KEYS } from './siteData';

const dollars = value => '$' + value.toLocaleString('en-US');
const percent = ratio => (ratio * 100).toFixed(2) + '%';

export function advisorReport(id) {
  const report = BACKTEST_DATA[REPORT_KEYS[id]];
  const { months, curve, kpis, minimumCapital, winRate } = report;
  const balance = curve.at(-1);
  const change = balance / curve[0];
  return {
    curve, months, winRate,
    period: report.title.match(/\((\d{4}–\d{4})\)/)?.[1],
    gain: kpis[0][1],
    monthly: percent(change ** (1 / months) - 1),
    daily: percent(change ** (12 / (365 * months)) - 1),
    drawdown: kpis[2][1],
    profitFactor: kpis[1][1],
    balance: dollars(balance),
    profit: dollars(balance - curve[0]),
    capital: minimumCapital == null ? 'Ask the desk' : dollars(minimumCapital),
    url: '#backtesting/' + id,
  };
}
