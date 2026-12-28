import test from 'node:test';
import assert from 'node:assert/strict';
import { DISHES, results, kcal, search, inWords } from '../src/dishes.ts';
import { FOODS } from '../src/foods.ts';

test('every ingredient exists in the USDA table', () => {
  for (const d of DISHES) for (const p of [d.parts, ...d.changes.map((c) => c.set)]) for (const f of Object.keys(p)) assert.ok(FOODS[f], `${d.id}: ${f}`);
});
test('every dish has a unique id and at least two changes', () => {
  assert.equal(new Set(DISHES.map((d) => d.id)).size, DISHES.length);
  for (const d of DISHES) assert.ok(d.changes.length >= 2, d.id);
});
test('meals and drinks land in a believable range', () => {
  for (const d of DISHES) { const k = kcal(d.parts); assert.ok(k > 150 && k < 1300, `${d.id} ${k}`); }
});
test('every change saves something, and none guts the dish', () => {
  for (const d of DISHES) for (const r of results(d)) {
    assert.ok(r.saved >= 40, `${d.id}: ${r.change.title} saves ${r.saved}`);
    assert.ok(r.saved / r.before <= 0.5, `${d.id}: ${r.change.title} removes ${Math.round((100 * r.saved) / r.before)}%`);
  }
});
test('the biggest change comes first', () => {
  for (const d of DISHES) { const s = results(d).map((r) => r.saved); assert.deepEqual(s, [...s].sort((a, b) => b - a)); }
});
test('search finds dishes by other names', () => {
  assert.ok(search('boba').some((d) => d.id === 'bubble-tea'));
  assert.ok(search('KABSA').some((d) => d.id === 'chicken-mandi'));
  assert.equal(search('zzz').length, 0);
  assert.equal(search('').length, DISHES.length);
});
test('copy has no blame words', () => {
  const text = JSON.stringify(DISHES).toLowerCase();
  for (const w of ['guilt', 'cheat', 'naughty', 'bad food', 'burn off', 'clean eating']) assert.ok(!text.includes(w), w);
  assert.ok(DISHES.every((d) => inWords(results(d)[0]).length > 0));
});
