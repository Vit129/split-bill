import { test, expect } from '@playwright/test';
import { STRINGS } from '../../src/strings/th.ts';
import { SplitPage } from '../pages/split-page.ts';

let split: SplitPage;

test.beforeEach(async ({ page }) => {
  split = new SplitPage(page);
  await split.gotoClean();
});

test('[FE-IT] split: the default two people and a 599 ฿ buffet give 705.02 ฿ split evenly', async () => {
  await split.addPresetItem(0);
  await expect(split.total()).toHaveText('฿705.02');
  await expect(split.personAmounts()).toHaveText(['฿352.51', '฿352.51']);
});

test('[FE-IT] split: an item added without eaters is flagged on its row and on the summary', async () => {
  await split.addPresetItem(0);
  await expect(split.itemWarnings().first()).toHaveText(STRINGS.BILL_ITEM_NO_PAYER);
  await expect(split.summaryWarnings()).toHaveCount(1);
});

test('[FE-IT] split: tapping a name on the item row makes that person the only eater', async () => {
  await split.addPresetItem(0);
  await split.tapFirstEater();
  await expect(split.personAmounts()).toHaveText(['฿705.02', '฿0.00']);
});

test('[FE-IT] split: a bad price expression is rejected, not evaluated', async () => {
  await split.addItemWithPrice('alert(1)');
  await expect(split.formError()).toHaveText(STRINGS.ERR_PRICE_INVALID);
});

test('[FE-IT] split: pressing SC + VAT shows both percentage inputs filled with 10 and 7', async () => {
  await split.rule('none').click();
  await expect(split.rateInput('sc')).toHaveCount(0);
  await split.rule('sc_vat').click();
  await expect(split.rateInput('sc')).toHaveValue('10');
  await expect(split.rateInput('vat')).toHaveValue('7');
});

test('[FE-IT] split: a typed tax rate above 100 is clamped to 100', async () => {
  await split.rateInput('sc').fill('250');
  await split.rateInput('sc').blur();
  await expect(split.rateInput('sc')).toHaveValue('100');
});

test('[TC-0004][FE-IT] split: keeping the last participant preserves the bill total', async () => {
  await split.addPresetItem(0);
  const remove = split.removeButtons();
  await remove.first().click();

  await expect(remove).toHaveCount(1);
  await expect(remove).toBeDisabled();
  await expect(split.total()).toHaveText('฿705.02');
});

test('[TC-0005][FE-IT] split: a saved bill without participants recovers after adding a name', async () => {
  await split.addPresetItem(0);
  await split.writeSaved({ ...(await split.readSaved()), people: [] });

  const summary = split.summary();
  await expect(split.total()).toHaveText('฿705.02');
  await expect(summary).toContainText(STRINGS.ERR_LAST_PERSON);
  const copy = split.copyButton();
  await expect(copy).toBeDisabled();

  await split.addPerson('A');
  await expect(copy).toBeEnabled();
  await expect(split.personAmounts()).toHaveText('฿705.02');
});

test('[TC-0006][FE-IT] split: the first click after changing SC selects the tax rule', async () => {
  const sc = split.rateInput('sc');
  await sc.fill('15');
  await split.mouseClickRule('none');

  await expect(split.rule('none')).toHaveAttribute('aria-pressed', 'true');
  await split.rule('sc_vat').click();
  await expect(sc).toHaveValue('15');
});

test('[TC-0007][FE-IT] split: moving from SC to VAT keeps the VAT field focused', async ({ hasTouch }) => {
  await split.addItemWithPrice('100');
  const total = split.total();
  await expect(total).toHaveText('฿117.70');
  await split.rateByLabel('sc').fill('15');

  const vat = split.rateByLabel('vat');
  await split.focusField(vat, hasTouch);

  await expect(total).toHaveText('฿123.05');
  await expect(vat).toBeFocused();
});

test('[FE-IT] split: with round-up on, the person card shows the rounding line', async () => {
  await split.addItemWithPrice('100.5');
  await split.setRoundUp(true);
  await split.tapFirstEater();
  await expect(split.personCards().first()).toContainText(STRINGS.BILL_PART_ROUNDING);
});

test('[FE-IT] split: a drink is listed on its own line, not inside the food line', async () => {
  await split.addDrink('50');
  await split.tapFirstEater();
  const card = split.personCards().first();
  await expect(card).toContainText(STRINGS.BILL_PART_DRINK);
  await expect(card).not.toContainText(STRINGS.BILL_PART_FOOD);
});
