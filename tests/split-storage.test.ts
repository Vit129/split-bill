import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeSplit } from '../src/logic/split.ts';
import { defaultSplitData, loadSplit } from '../src/integrations/split-storage.ts';

// Node has no localStorage: stand in a one-key store.
function withSaved<T>(value: unknown, run: () => T): T {
  const store = new Map<string, string>([['kaiten-sushi-calc:split:v1', JSON.stringify(value)]]);
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null };
  try { return run(); } finally { delete (globalThis as { localStorage?: unknown }).localStorage; }
}

const good = { id: 'i', category: 'food', name: 'n', unitSatang: 1000, qty: 1, payers: ['a'] };
const person = { id: 'a', name: 'A', paid: false };

test('[BE-UT] bad saved settings fall back per field and the split still computes', () => {
  const d = withSaved({
    people: [person], items: [good],
    settings: { taxRule: 'bogus', taxRates: { sc: 'x', vat: 500 }, discountSatang: 'bad', discountMode: 3, taxSplit: null, roundUp: 'yes' },
  }, loadSplit);
  assert.ok(d);
  assert.deepEqual(d.settings, { ...defaultSplitData().settings, taxRates: { sc: 10, vat: 100 } });
  const r = computeSplit(d.items, d.people.map((p) => p.id), d.settings);
  assert.ok(Number.isFinite(r.totalSatang));
});

test('[BE-UT] saved people without a valid name are dropped, paid defaults to false', () => {
  const d = withSaved({
    people: [person, { id: 'b' }, { id: 'c', name: '  ' }, { id: 5, name: 'x' }, null, { id: 'd', name: 'D' }],
    items: [], settings: {},
  }, loadSplit);
  assert.deepEqual(d?.people, [person, { id: 'd', name: 'D', paid: false }]);
});

test('[BE-UT] saved items with a negative price, bad qty or non-string payer make the save unusable', () => {
  for (const bad of [{ unitSatang: -1 }, { qty: 0 }, { qty: 100 }, { payers: [1] }]) {
    assert.equal(withSaved({ people: [person], items: [{ ...good, ...bad }], settings: {} }, loadSplit), null, JSON.stringify(bad));
  }
  assert.ok(withSaved({ people: [person], items: [good], settings: {} }, loadSplit));
});
