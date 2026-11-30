import { test, expect } from '@playwright/test';
import { SplitPage } from '../pages/split-page.ts';
import { SushiPage } from '../pages/sushi-page.ts';

const SPLIT_KEY = 'kaiten-sushi-calc:split:v1';

// Old or broken saved split data must not disable the tabs.
test('[FE-IT] tabs still switch when saved split data is broken', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.seedStorage(SPLIT_KEY, {
    people: [{ id: 'x', name: 'a', paid: false }],
    items: [{ id: 'i', category: 'food', unitSatang: 'bad', qty: 1 }],
    settings: {},
  });
  await sushi.tab('split').click();
  await expect(sushi.screen('split')).toBeVisible();
});

test('[FE-IT] split screen still shows a total when saved settings are invalid', async ({ page }) => {
  const sushi = new SushiPage(page);
  const split = new SplitPage(page);
  await sushi.goto();
  await sushi.seedStorage(SPLIT_KEY, {
    people: [{ id: 'a', name: 'A', paid: false }, { id: 'b' }],
    items: [{ id: 'i', category: 'food', name: 'n', unitSatang: 10000, qty: 1, payers: ['a'] }],
    settings: { taxRule: 'bogus', taxRates: { sc: 'x', vat: null }, discountSatang: 'bad', discountMode: 1, taxSplit: 2, roundUp: 'y' },
  });
  await sushi.tab('split').click();
  await expect(split.total()).toHaveText('฿117.70');
});
