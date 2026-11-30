import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deriveState, setCell, type Cells } from '../src/logic/cells.ts';
import { buildView } from '../src/logic/view-model.ts';
import { buildSummaryText } from '../src/logic/bill-text.ts';
import { STRINGS } from '../src/strings/th.ts';

const put = (cells: Cells, key: string, v: unknown): Cells => setCell(cells, key, v, 1000);
const people = (n: number): Cells => Array.from({ length: n }, (_, i) => i + 1)
  .reduce<Cells>((c, i) => put(c, `person:p_a${i}`, { n: `P${i}`, o: i }), {});

test('[BE-BL] person mode: plates of an owner that is not a current person count toward the shared pool', () => {
  let withGhost = put(put(people(2), 'cfg:mode', 'person'), 'brand:sushiro:plate:p_gone:red', 3);
  withGhost = put(withGhost, 'brand:sushiro:plate:shared:red', 1);
  let merged = put(put(people(2), 'cfg:mode', 'person'), 'brand:sushiro:plate:shared:red', 4);
  const a = buildView(deriveState(withGhost), 'shared');
  const b = buildView(deriveState(merged), 'shared');
  assert.equal(a.plateTotal, 4);
  assert.equal(a.allPlates.find((p) => p.id === 'red')?.count, 4);
  assert.equal(a.bill.grandSatang, b.bill.grandSatang);
  assert.ok(a.bill.grandSatang > 0);
  merged = put(merged, 'brand:sushiro:plate:table:red', 50);
  assert.equal(buildView(deriveState(merged), 'shared').plateTotal, 4, 'table plates stay out of person mode');
});

test('[BE-UT] summary shows the min-max range when equal shares differ by a satang', () => {
  const cells = put(put(people(3), 'cfg:mode', 'table'), 'brand:sushiro:extra:e1', { n: 'x', p: 100, q: 1, o: 'table' });
  const view = buildView(deriveState(cells), 'table');
  const amounts = view.equalShares.map((s) => s.grandSatang);
  assert.equal(new Set(amounts).size, 2, 'precondition: shares differ');
  const [min, max] = [Math.min(...amounts), Math.max(...amounts)].map((n) => (n / 100).toFixed(2));
  assert.ok(buildSummaryText(view).includes(STRINGS.SUMMARY_EQUAL(3, STRINGS.AMOUNT_RANGE(min!, max!))));
});
