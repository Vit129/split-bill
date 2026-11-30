import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deriveState } from '../src/logic/cells.ts';
import { loadCells } from '../src/integrations/storage.ts';

test('[BE-UT] loadCells drops invalid saved cells so deriveState cannot crash', () => {
  const saved = {
    'cfg:mode': { v: 'person', t: 1 },
    'person:p_default1': null,
    'brand:sushiro:plate:table:red': { v: 'many', t: 1 },
    junk: { v: 1, t: 1 },
  };
  const store = new Map([['kaiten-sushi-calc:cells:v1', JSON.stringify(saved)]]);
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null };
  try {
    const cells = loadCells();
    assert.deepEqual(Object.keys(cells), ['cfg:mode']);
    assert.equal(deriveState(cells).mode, 'person');
  } finally {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  }
});

test('[BE-UT] loadCells clamps old over-cap counts instead of dropping them', () => {
  const saved = {
    'brand:sushiro:plate:table:red': { v: 1200, t: 1 },
    'brand:sushiro:extra:abc': { v: { n: 'Tea', p: 10, q: 150, o: 'table' }, t: 1 },
  };
  const store = new Map([['kaiten-sushi-calc:cells:v1', JSON.stringify(saved)]]);
  (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store.get(k) ?? null };
  try {
    const cells = loadCells();
    assert.equal(cells['brand:sushiro:plate:table:red']?.v, 999);
    assert.deepEqual(cells['brand:sushiro:extra:abc']?.v, { n: 'Tea', p: 10, q: 99, o: 'table' });
  } finally {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  }
});
