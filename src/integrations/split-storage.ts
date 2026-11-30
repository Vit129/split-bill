// Split-bill data on this device only (not shared). Failures are logged; the app keeps working in memory.
import type { SplitItem, SplitSettings } from '../logic/split.ts';

const KEY = 'kaiten-sushi-calc:split:v1';

export interface SplitPerson {
  id: string;
  name: string;
  paid: boolean;
}

export interface SplitData {
  shopName: string;
  note: string;
  people: SplitPerson[];
  items: SplitItem[];
  settings: SplitSettings;
}

export const defaultSplitData = (): SplitData => ({
  shopName: '',
  note: '',
  people: [],
  items: [],
  settings: {
    taxRule: 'sc_vat',
    taxRates: { sc: 10, vat: 7 },
    discountSatang: 0,
    discountMode: 'proportional', taxSplit: 'itemized', roundUp: false,
  },
});

const TAX_RULES: readonly SplitSettings['taxRule'][] = ['none', 'sc', 'vat', 'sc_vat'];
const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const rate = (x: unknown, fallback: number): number =>
  typeof x === 'number' && Number.isFinite(x) ? Math.min(100, Math.max(0, x)) : fallback;

// Saved settings are untrusted: each field falls back to its default on its own, so one bad
// field never blanks the screen.
function cleanSettings(raw: Record<string, unknown>): SplitSettings {
  const d = defaultSplitData().settings;
  const rates = isObj(raw['taxRates']) ? raw['taxRates'] : {};
  const discount = raw['discountSatang'];
  return {
    taxRule: TAX_RULES.find((r) => r === raw['taxRule']) ?? d.taxRule,
    taxRates: { sc: rate(rates['sc'], d.taxRates.sc), vat: rate(rates['vat'], d.taxRates.vat) },
    discountSatang: typeof discount === 'number' && Number.isInteger(discount) && discount >= 0 ? discount : d.discountSatang,
    discountMode: raw['discountMode'] === 'equal' || raw['discountMode'] === 'proportional' ? raw['discountMode'] : d.discountMode,
    taxSplit: raw['taxSplit'] === 'equal' || raw['taxSplit'] === 'itemized' ? raw['taxSplit'] : d.taxSplit,
    roundUp: typeof raw['roundUp'] === 'boolean' ? raw['roundUp'] : d.roundUp,
  };
}

// People: an entry that is not {id, name} strings with a non-empty name is dropped; `paid` defaults to false.
function cleanPeople(list: unknown[]): SplitPerson[] {
  return list.flatMap((p) => (isObj(p) && typeof p['id'] === 'string' && typeof p['name'] === 'string' && p['name'].trim() !== ''
    ? [{ id: p['id'], name: p['name'], paid: p['paid'] === true }]
    : []));
}

// Items: unlike people, any bad item makes the whole save unusable (returns false), because
// silently dropping an item would change the bill total.
function itemOk(i: unknown): boolean {
  return isObj(i)
    && typeof i['id'] === 'string' && typeof i['name'] === 'string'
    && (i['category'] === 'food' || i['category'] === 'drink' || i['category'] === 'alcohol')
    && Number.isInteger(i['unitSatang']) && (i['unitSatang'] as number) >= 0
    && Number.isInteger(i['qty']) && (i['qty'] as number) >= 1 && (i['qty'] as number) <= 99
    && Array.isArray(i['payers']) && i['payers'].every((x: unknown) => typeof x === 'string');
}

export function loadSplit(): SplitData | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const d: unknown = JSON.parse(raw);
    if (!isObj(d) || !Array.isArray(d['people']) || !Array.isArray(d['items']) || !isObj(d['settings'])) return null;
    if (!d['items'].every(itemOk)) return null;
    return {
      shopName: typeof d['shopName'] === 'string' ? d['shopName'] : '',
      note: typeof d['note'] === 'string' ? d['note'] : '',
      people: cleanPeople(d['people']),
      items: d['items'] as SplitItem[],
      settings: cleanSettings(d['settings']),
    };
  } catch (err) {
    console.warn('Could not read saved split bill:', err);
    return null;
  }
}

export function saveSplit(data: SplitData): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (err) {
    console.warn('Could not save split bill:', err);
  }
}
