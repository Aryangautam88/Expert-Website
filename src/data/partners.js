import { advisors, TERMS } from './siteData.js';

// Public destinations until account-specific referral URLs are supplied.
export const brokers = [
  ['Vantage', 'https://www.vantagemarkets.com/', 'VA', '#106669'],
  ['Exness', 'https://www.exness.com/', 'ex', '#ffdf19'],
  ['IC Markets', 'https://www.icmarkets.com/global/en/', 'IC', '#b7ef88'],
  ['Tickmill', 'https://www.tickmill.com/', 'TM', '#d81e4a'],
  ['VT Markets', 'https://www.vtmarkets.com/', 'VT', '#12375b'],
  ['Startrader', 'https://www.startrader.com/', 'ST', '#242857'],
  ['XM Global', 'https://www.xm.com/', 'XM', '#1f2221'],
  ['MultiBank IB', 'https://multibankfx.com/en', 'MB', '#285bc4'],
];

export function estimate(planId, period, approved) {
  const plan = advisors.find(p => p.id === planId);
  if (!plan || !TERMS.some(t => t.key === period)) return null;
  const fee = plan.prices[period];
  const discount = approved ? fee / 2 : 0;
  return { planId, period, fee, discount, total: fee - discount };
}
