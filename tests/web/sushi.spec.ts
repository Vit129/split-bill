import { test, expect } from '@playwright/test';
import { STRINGS } from '../../src/strings/th.ts';
import { SushiPage } from '../pages/sushi-page.ts';

const CELLS_KEY = 'kaiten-sushi-calc:cells:v1';
const cell = (v: unknown) => ({ v, t: 1000 });

test('[FE-IT] sushi: one red plate is 44.00 ฿, then a 40 ฿ discount makes it 0.00 ฿', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.addPlate('red');
  await expect(sushi.grandTotal()).toHaveText('44.00 ฿');
  await sushi.applyDiscount(40);
  await expect(sushi.grandTotal()).toHaveText('0.00 ฿');
});

test('[FE-IT] sushi: table sharing is hidden while the feature switch is off', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await expect(sushi.shareButton()).toHaveCount(0);
});

test('[TC-0003][FE-IT] sushi: copied person bill includes items entered in table mode', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.installClipboardSpy();
  await sushi.gotoNoWait();
  await sushi.addCustomExtra('Table item', '100');
  await sushi.setMode('person');

  await expect(sushi.grandTotal()).toHaveText('110.00 ฿');
  await expect(sushi.receipt()).toContainText(STRINGS.RECEIPT_COUNT(0, 1));
  await sushi.copyButton(STRINGS.BTN_COPY_SUMMARY).click();
  await expect.poll(() => sushi.copiedText())
    .toContain(STRINGS.SUMMARY_ITEM_ROW('Table item', 1, '100.00'));
});

test('[FE-IT] sushi: tapping the name field of another person selects them and keeps typing focus', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.setMode('person');
  const second = sushi.personNameInput(1);
  await second.click();
  await second.pressSequentially('Z');
  await expect(second).toBeFocused();
  await expect(second).toHaveValue(/Z/);
  await expect(sushi.activeNameInput()).toHaveValue(/Z/);
});

test('[FE-IT] sushi: renaming one person then tapping another name field saves the rename and keeps focus', async ({ page, hasTouch }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.setMode('person');
  const first = sushi.personNameInput(0);
  await first.click();
  await first.fill('Aom');
  const second = sushi.personNameInput(1);
  if (hasTouch) await second.tap();
  else await second.click();
  await expect(second).toBeFocused();
  await second.pressSequentially('Z');
  await expect(second).toBeFocused();
  await expect(second).toHaveValue(/Z/);
  await expect(sushi.activeNameInput()).toHaveValue(/Z/);
  await expect(sushi.personNameInput(0)).toHaveValue('Aom');
});

test('[FE-IT] sushi: adding more of the same extra never goes above 99', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.addCustomExtra('Many', '10', '99');
  await sushi.addCustomExtra('Many', '10', '5');
  await expect(sushi.extraQty()).toHaveText('99');
});

test('[FE-IT] sushi: removing a person is refused when their plates would push the shared pool over 999', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.seedStorage(CELLS_KEY, {
    'cfg:mode': cell('person'),
    'person:p_default1': cell({ n: 'A', o: 1 }),
    'person:p_default2': cell({ n: 'B', o: 2 }),
    'brand:sushiro:plate:p_default1:red': cell(600),
    'brand:sushiro:plate:shared:red': cell(600),
  });
  await sushi.removePersonButton(0).click();
  await expect(sushi.toast()).toHaveText(STRINGS.ERR_PLATES_OVER_LIMIT);
  await expect(sushi.personNameInput(0)).toHaveValue('A');
});
