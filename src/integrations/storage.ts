// localStorage is per device. Failures (private mode, quota, disabled storage) are logged
// and the app keeps working in memory.
import { isValidCell, repairCell, type Cells } from '../logic/cells.ts';

const KEY = 'kaiten-sushi-calc:cells:v1';

export function loadCells(): Cells {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    // Saved data is untrusted too. Counts saved before the 99/999 caps are clamped back into range
    // (so no dish disappears from the bill); anything still invalid is dropped and counted in the log.
    const kept: Cells = {};
    let dropped = 0;
    for (const [key, cell] of Object.entries(parsed)) {
      const fixed = repairCell(key, cell);
      if (isValidCell(key, fixed)) kept[key] = fixed;
      else dropped += 1;
    }
    if (dropped > 0) console.warn(`Dropped ${dropped} unreadable saved cell(s).`);
    return kept;
  } catch (err) {
    console.warn('Could not read saved bill:', err);
    return {};
  }
}

export function saveCells(cells: Cells): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(cells));
    return true;
  } catch (err) {
    console.warn('Could not save bill:', err);
    return false;
  }
}
