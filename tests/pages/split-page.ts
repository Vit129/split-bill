// Page object for the split-bill screen. Specs call these methods, never raw locators.
import type { Locator } from '@playwright/test';
import { STRINGS } from '../../src/strings/th.ts';
import { ShellPage } from './shell-page.ts';

const KEY = 'kaiten-sushi-calc:split:v1';
const ROOT = '#split-root';

export type Rule = 'none' | 'sc' | 'vat' | 'sc_vat';

export class SplitPage extends ShellPage {
  async goto(): Promise<void> {
    await this.page.goto('/#split');
    await this.page.waitForSelector(`${ROOT} .card`);
  }

  async gotoClean(): Promise<void> {
    await this.page.goto('/#split');
    await this.page.evaluate(() => localStorage.clear());
    await this.page.reload();
    await this.page.waitForSelector(`${ROOT} .card`);
  }

  // Saved bill as JSON: lets a spec seed broken data or edit one field.
  async readSaved(): Promise<Record<string, unknown>> {
    return this.page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), KEY);
  }

  async writeSaved(value: unknown): Promise<void> {
    await this.page.evaluate(([k, v]) => localStorage.setItem(k as string, JSON.stringify(v)), [KEY, value]);
    await this.page.reload();
  }

  firstCard(): Locator { return this.page.locator(`${ROOT} .card`).first(); }
  summary(): Locator { return this.page.locator(`${ROOT} .summary-card`); }
  total(): Locator { return this.page.locator(`${ROOT} .total`); }
  personAmounts(): Locator { return this.page.locator(`${ROOT} .person .amt`); }
  personCards(): Locator { return this.page.locator(`${ROOT} .person`); }
  itemWarnings(): Locator { return this.page.locator(`${ROOT} .item-row .level-warn`); }
  summaryWarnings(): Locator { return this.page.locator(`${ROOT} .summary-card .level-warn`); }
  formError(): Locator { return this.page.locator(`${ROOT} .level-over`); }
  copyButton(): Locator { return this.summary().getByRole('button', { name: STRINGS.BILL_COPY }); }
  removeButtons(): Locator { return this.page.locator(ROOT).getByRole('button', { name: STRINGS.BILL_REMOVE_PERSON }); }

  async addPresetItem(index = 0): Promise<void> {
    await this.page.locator(`${ROOT} [data-split-action="preset"][data-index="${index}"]`).click();
    await this.submitItem();
  }

  async fillPrice(price: string): Promise<void> {
    await this.page.locator(`${ROOT} [data-split-draft="price"]`).fill(price);
  }

  async submitItem(): Promise<void> {
    await this.page.locator(`${ROOT} form[data-split-form="item"] button[type="submit"]`).click();
  }

  async addItemWithPrice(price: string): Promise<void> {
    await this.fillPrice(price);
    await this.submitItem();
  }

  async addDrink(price: string): Promise<void> {
    await this.page.locator(`${ROOT} [data-split-action="cat"][data-cat="drink"]`).click();
    await this.addItemWithPrice(price);
  }

  async setRoundUp(on: boolean): Promise<void> {
    await this.page.locator(`${ROOT} [data-split-change="round"]`).setChecked(on);
  }

  async tapFirstEater(): Promise<void> {
    await this.page.locator(`${ROOT} .item-row [data-split-action="item-payer"]`).first().click();
  }

  rule(rule: Rule): Locator { return this.page.locator(`${ROOT} [data-split-action="bill-rule"][data-rule="${rule}"]`); }
  rateInput(part: 'sc' | 'vat'): Locator { return this.page.locator(`${ROOT} [data-split-change="rate-${part}"]`); }
  rateByLabel(part: 'sc' | 'vat'): Locator {
    return this.page.getByLabel(part === 'sc' ? STRINGS.BILL_SC_PERCENT : STRINGS.BILL_VAT_PERCENT);
  }

  // A real mouse click at the centre: the case where a field change runs between pointerdown and click.
  async mouseClickRule(rule: Rule): Promise<void> {
    const target = this.rule(rule);
    await target.scrollIntoViewIfNeeded();
    const bounds = await target.boundingBox();
    if (!bounds) throw new Error('The tax rule is outside the viewport');
    await this.page.mouse.click(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
  }

  async addPerson(name: string): Promise<void> {
    await this.page.getByRole('textbox', { name: STRINGS.BILL_NAME_PLACEHOLDER }).fill(name);
    await this.page.getByRole('button', { name: STRINGS.BILL_ADD_NAME }).click();
  }

  async focusField(field: Locator, hasTouch: boolean): Promise<void> {
    if (hasTouch) await field.tap();
    else await field.click();
  }
}
