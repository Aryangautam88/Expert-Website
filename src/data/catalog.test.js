import test from 'node:test';
import assert from 'node:assert/strict';
import { advisors, RISK_LABEL, TERMS, VALID_PAGE_IDS } from './siteData.js';
import { markets, backtest, percent } from './backtests.js';

test('each market has a detail page, three full-term prices and a market example', () => {
  assert.equal(RISK_LABEL, '2%');
  assert.deepEqual(TERMS.map(term => term.months), [1, 3, 12]);
  assert.deepEqual(advisors.map(p => [p.market, ...TERMS.map(t => p.prices[t.key])]), [
    ['Gold', 249, 599, 1999],
    ['Currency', 199, 499, 1599],
    ['Indices', 299, 749, 2299],
  ]);
  for (const p of advisors) {
    assert.ok(VALID_PAGE_IDS.has(p.id));
    assert.ok(markets[p.id]);
    assert.doesNotMatch(p.name, /dragon/i);
  }
});

test('an up day signals entry at the next observation, with no look-ahead', () => {
  const { rows, active, net, drawdown } = backtest({prices: [10, 12, 10, 9, 11]});
  assert.deepEqual(rows.map(r => r.invested), [false, false, false, true, false]);
  assert.equal(active, 1);
  assert.equal(percent(net), '-10.00%');
  assert.equal(percent(drawdown), '10.00%');
});

test('January series share observation dates and reproduce the reported metrics', () => {
  const expected = {
    'ea-01': [7, '-0.82%', '2.30%'],
    'ea-02': [9, '1.07%', '0.75%'],
    'ea-03': [13, '0.17%', '1.94%'],
  };
  for (const [id, market] of Object.entries(markets)) {
    const { rows, active, net, drawdown } = backtest(market);
    assert.equal(rows.length, 21);
    assert.ok(rows.every((row,i) => row.price > 0 && row.day > (rows[i-1]?.day || 0)));
    assert.equal(rows.at(-1).day, 31);
    assert.deepEqual([active, percent(net), percent(drawdown)], expected[id]);
  }
});
