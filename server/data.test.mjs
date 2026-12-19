import test from 'node:test';
import assert from 'node:assert/strict';
import { summarize } from './data.mjs';

test('resume seis meses y calcula el promedio', () => {
  const result = summarize();
  assert.equal(result.monthly.length, 6);
  assert.equal(result.orders, 90);
  assert.equal(result.revenue, result.monthly.reduce((sum, row) => sum + row.amount, 0));
});
test('filtra por periodo y categoría', () => {
  const result = summarize(3, 'Software');
  assert.equal(result.orders, 15);
  assert.equal(result.breakdown.length, 1);
  assert.equal(result.monthly.length, 3);
});
