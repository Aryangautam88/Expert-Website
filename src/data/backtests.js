// Common observation dates across the three daily series, January 2024.
const days = [2,3,4,5,8,9,10,11,12,16,17,18,19,22,23,24,25,26,29,30,31];

export const markets = {
  'ea-01': {
    label: 'Gold futures', precision: 2, unit: 'USD per ounce',
    source: 'COMEX settlements via XAUUSD Global',
    url: 'https://www.xauusdglobal.com/gold-price-history/2024/01/',
    note: 'Gold futures settlements can differ from spot XAUUSD quotes.',
    prices: [2073.40,2042.80,2050.00,2049.80,2033.50,2033.00,2027.80,2019.20,2051.60,2030.20,2006.50,2021.60,2029.30,2022.20,2025.80,2016.00,2017.80,2017.30,2025.40,2031.50,2048.40],
  },
  'ea-02': {
    label: 'EUR/USD', precision: 4, unit: 'USD per euro',
    source: 'Federal Reserve via FRED · DEXUSEU',
    url: 'https://fred.stlouisfed.org/data/DEXUSEU',
    note: 'This series covers a single currency pair at the New York noon rate.',
    prices: [1.0957,1.0909,1.0957,1.0957,1.0976,1.0935,1.0960,1.0943,1.0959,1.0882,1.0858,1.0863,1.0887,1.0895,1.0829,1.0901,1.0837,1.0866,1.0807,1.0844,1.0855],
  },
  'ea-03': {
    label: 'Nasdaq-100', precision: 2, unit: 'Index points',
    source: 'Nasdaq via FRED · NASDAQ100',
    url: 'https://fred.stlouisfed.org/data/NASDAQ100',
    note: 'Closing index levels may differ from the NAS100 contract at your broker.',
    prices: [16543.94,16368.49,16282.01,16305.98,16649.87,16678.70,16793.05,16820.90,16832.92,16830.71,16736.28,16982.29,17314.00,17330.38,17404.21,17499.30,17516.99,17421.01,17596.27,17476.71,17137.24],
  },
};

export function backtest({ prices }) {
  let balance = 100;
  let peak = balance;
  let drawdown = 0;
  const rows = prices.map((price, i) => {
    // Decide on day i-2, enter on i-1 and mark the one-day return on i.
    const invested = i >= 3 && prices[i-2] > prices[i-3];
    const change = invested ? price / prices[i-1] - 1 : 0;
    balance *= 1 + change;
    peak = Math.max(peak, balance);
    drawdown = Math.max(drawdown, 1 - balance / peak);
    return { day: days[i], price, invested, change, balance };
  });
  return { rows, net: balance / 100 - 1, drawdown, active: rows.filter(row => row.invested).length };
}

export const percent = value => (value * 100).toFixed(2) + '%';
