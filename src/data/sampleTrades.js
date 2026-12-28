import { EA_PRODUCTS } from './siteData';

// Fictional order tickets for the journal UI, separate from the historical market series.
export const trades = [
  ['#88295', 'ea-01', 'XAUUSD', 'BUY', '0.30', '2,608.40', '2,622.00', 408],
  ['#88311', 'ea-02', 'USDJPY', 'BUY', '0.70', '153.400', '153.180', -100.54],
  ['#88329', 'ea-03', 'NAS100', 'BUY', '0.25', '19,200', '19,356', 390],
  ['#88344', 'ea-01', 'XAUUSD', 'SELL', '0.30', '2,658.50', '2,646.90', 348],
  ['#88360', 'ea-02', 'GBPUSD', 'BUY', '0.65', '1.26820', '1.27380', 364],
  ['#88371', 'ea-01', 'XAUUSD', 'BUY', '0.30', '2,631.00', '2,624.60', -192],
  ['#88385', 'ea-03', 'US30', 'BUY', '0.40', '44,820', '45,080', 416],
  ['#88398', 'ea-02', 'EURUSD', 'SELL', '0.80', '1.05480', '1.05040', 352],
  ['#88412', 'ea-01', 'XAUUSD', 'BUY', '0.30', '2,642.40', '2,655.20', 384],
].map(([id, productId, pair, side, lots, entry, exit, net]) => ({
  id, productId, pair, side, lots, entry, exit, net, ea: EA_PRODUCTS[productId].name.slice(0,-3),
}));
