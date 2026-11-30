import { test, expect } from '@playwright/test';
import { SplitPage } from '../pages/split-page.ts';
import { SushiPage } from '../pages/sushi-page.ts';

test('[FE-IT] tabs switch screens with a click and the choice survives a reload', async ({ page }) => {
  const sushi = new SushiPage(page);
  const split = new SplitPage(page);
  await sushi.goto();
  await sushi.tab('split').click();
  await expect(page).toHaveURL(/#split$/);
  await expect(split.screen('split')).toBeVisible();
  await page.reload();
  await expect(split.firstCard()).toBeVisible();
  await expect(split.tab('split')).toHaveAttribute('aria-selected', 'true');
});
