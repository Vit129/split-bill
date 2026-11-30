// Text for "copy and paste into LINE". Labels come from strings/th.ts; amounts are formatted here.
import { STRINGS } from '../strings/th.ts';
import { formatBaht } from './money.ts';
import type { View } from './view-model.ts';

type PlateLine = { nameKey: string; count: number; price: number };

// Shares from allocate() can differ by 1 satang: show min–max instead of the first share.
export function perPersonAmount(shares: readonly { grandSatang: number }[]): string {
  const amounts = shares.map((s) => s.grandSatang);
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  if (amounts.length === 0) return formatBaht(0);
  return min === max ? formatBaht(min) : STRINGS.AMOUNT_RANGE(formatBaht(min), formatBaht(max));
}

export function buildSummaryText(view: View): string {
  const { brand, bill } = view;
  const lines: string[] = [STRINGS.SUMMARY_HEADER(brand.shortName)];
  for (const p of view.allPlates as readonly PlateLine[]) {
    if (p.count > 0) {
      const name = STRINGS[p.nameKey as keyof typeof STRINGS];
      lines.push(STRINGS.SUMMARY_ITEM_ROW(String(name), p.count, formatBaht(p.count * p.price * 100)));
    }
  }
  for (const e of view.allExtras) {
    lines.push(STRINGS.SUMMARY_ITEM_ROW(e.name, e.qty, formatBaht(e.price * e.qty * 100)));
  }
  lines.push('------------------------');
  lines.push(`${STRINGS.SUMMARY_SUBTOTAL}: ${formatBaht(bill.grossSatang)}`);
  if (bill.discountSatang > 0) lines.push(`${STRINGS.SUMMARY_DISCOUNT}: -${formatBaht(bill.discountSatang)}`);
  if (bill.scSatang > 0) lines.push(`${STRINGS.SUMMARY_SC}: ${formatBaht(bill.scSatang)}`);
  if (brand.taxType === 'plus_plus') lines.push(`${STRINGS.SUMMARY_VAT}: ${formatBaht(bill.vatSatang)}`);
  lines.push(`${STRINGS.SUMMARY_GRAND}: ${formatBaht(bill.grandSatang)}`);
  lines.push('------------------------');
  if (view.mode === 'table') {
    const n = view.equalShares.length;
    lines.push(STRINGS.SUMMARY_EQUAL(n, perPersonAmount(view.equalShares)));
    for (const s of view.equalShares) lines.push(`- ${s.name}: ${formatBaht(s.grandSatang)}`);
  } else {
    lines.push(STRINGS.SUMMARY_PERSON(view.shares.length));
    for (const s of view.shares) {
      lines.push(STRINGS.SUMMARY_PERSON_ROW(s.name, s.plateCount, formatBaht(s.grandSatang)));
    }
  }
  return lines.join('\n');
}
