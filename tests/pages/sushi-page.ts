// Page object for the sushi plate-counter screen. Specs call these methods, never raw locators.
import type { Locator } from '@playwright/test';
import { ShellPage } from './shell-page.ts';

export class SushiPage extends ShellPage {
  async goto(): Promise<void> {
    await this.page.goto('/#sushi');
    await this.page.waitForSelector('.plate-row');
  }

  // Replaces what is saved on this device, then reloads.
  async seedStorage(key: string, value: unknown): Promise<void> {
    await this.page.evaluate(([k, v]) => localStorage.setItem(k as string, JSON.stringify(v)), [key, value]);
    await this.page.reload();
    await this.page.waitForSelector('.plate-row');
  }

  async installClipboardSpy(): Promise<void> {
    await this.page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (text: string) => sessionStorage.setItem('copied-bill', text) },
      });
    });
  }

  copiedText(): Promise<string | null> {
    return this.page.evaluate(() => sessionStorage.getItem('copied-bill'));
  }

  brandTabs(): Locator { return this.page.locator('.brand-tab'); }
  brandTab(name: string): Locator { return this.page.locator('.brand-tab', { hasText: name }); }
  plateRows(): Locator { return this.page.locator('.plate-row'); }
  shareButton(): Locator { return this.page.locator('[data-action="open-share"]'); }
  grandTotal(): Locator { return this.page.locator('.grand strong'); }
  receipt(): Locator { return this.page.locator('.receipt'); }
  receiptTag(): Locator { return this.receipt().locator('.tag'); }
  appVersion(): Locator { return this.page.locator('.app-version'); }
  toast(): Locator { return this.page.locator('#toast'); }
  copyButton(name: string): Locator { return this.page.getByRole('button', { name }); }

  async addPlate(color: string): Promise<void> {
    await this.page.locator(`[data-action="plate"][data-plate="${color}"][data-delta="1"]`).first().click();
  }

  async applyDiscount(amount: number): Promise<void> {
    await this.page.locator(`[data-action="discount"][data-amount="${amount}"]`).click();
  }

  // Opens the screen without waiting for plates (for specs that must install init scripts first).
  async gotoNoWait(): Promise<void> {
    await this.page.goto('/#sushi');
  }

  async addCustomExtra(name: string, price: string, qty = '1'): Promise<void> {
    const form = this.page.locator('[data-form="custom"]');
    await form.locator('[name="extraName"]').fill(name);
    await form.locator('[name="extraPrice"]').fill(price);
    await form.locator('[name="extraQty"]').fill(qty);
    await form.locator('button[type="submit"]').click();
  }

  async setMode(mode: 'table' | 'person'): Promise<void> {
    await this.page.locator(`[data-action="mode"][data-mode="${mode}"]`).click();
  }

  async addPerson(): Promise<void> {
    await this.page.locator('[data-action="add-person"]').click();
  }

  personNameInput(index: number): Locator { return this.page.locator('.person-chip input[data-change="person-name"]').nth(index); }
  removePersonButton(index: number): Locator { return this.page.locator('.person-chip [data-action="remove-person"]').nth(index); }
  activeNameInput(): Locator { return this.page.locator('.person-chip.is-active input'); }
  extraQty(): Locator { return this.page.locator('.extra-row .qty'); }
  plateInput(color: string): Locator { return this.page.locator(`input[data-change="plate-input"][data-plate="${color}"]`); }
  sharedChip(): Locator { return this.page.locator('.person-chip[data-target="shared"]'); }
  sharedChipLabel(): Locator { return this.sharedChip().locator('span'); }
  activeRemoveButton(): Locator { return this.page.locator('.person-chip.is-active [data-action="remove-person"]'); }

  // WCAG contrast of an element's text on the nearest opaque background behind it.
  contrast(target: Locator): Promise<number> {
    return target.evaluate((el) => {
      const rgb = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
      const lum = (c: number[]) => {
        const [r, g, b] = c.slice(0, 3).map((v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }) as [number, number, number];
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      let bg: Element = el;
      while (bg.parentElement && rgb(getComputedStyle(bg).backgroundColor)[3] === 0) bg = bg.parentElement;
      const [hi, lo] = [lum(rgb(getComputedStyle(el).color)), lum(rgb(getComputedStyle(bg).backgroundColor))].sort((a, b) => b - a) as [number, number];
      return (hi + 0.05) / (lo + 0.05);
    });
  }
}
