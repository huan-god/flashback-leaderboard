import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rankManeCarryTotals } from '../mane-reports.js';

function entry(section, edition, division, name, scores) {
  return {
    section, edition, division, carry_name: name,
    map_scores: Object.entries(scores).map(([map_id, score]) => ({map_id, name: map_id, score: String(score)}))
  };
}

const records = [
  entry('new', '4.2', 'zero', '露西', {era: 30}),
  entry('new', '4.1', 'zero', '露西', {famine: 20, myth: 10, other: 999}),
  entry('new', '4.1', 'zero', '露西', {famine: 15}),
  entry('new', '4.1', 'zero', '贝丽尔', {other: 5000}),
  entry('new', '4.1', 'zero', '无名者', {myth: 55}),
  entry('new', '4.2', 'max', '露西', {era: 80}),
  entry('rerun', '', 'zero', '露西', {winter: 40, sun: 50})
];
const current = (ids, division = 'zero') => rankManeCarryTotals(records, null, null, division, ids, 'zh');

test('only configured bosses count, one best per boss, independently by division', () => {
  const ids = ['era', 'famine', 'myth'];
  assert.deepEqual(current(ids).map(r => [r.total, r.map_count]), [[60n, 3], [55n, 1]]);
  assert.equal(current(ids, 'max')[0].total, 80n);
});

test('a rerun replaces one boss without changing the separate gallery', () => {
  assert.equal(current(['era', 'myth', 'winter'])[0].total, 80n);
  assert.equal(rankManeCarryTotals(records, 'rerun', '', 'zero', null, 'zh')[0].total, 90n);
});

test('a missing or incomplete rotation never totals all maps', () => {
  for (const ids of [null, [], ['era', 'famine'], ['era', 'era', 'myth']]) assert.deepEqual(current(ids), []);
});
