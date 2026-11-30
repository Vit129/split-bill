import { test, expect } from '@playwright/test';
import { SushiPage } from '../pages/sushi-page.ts';

test('[FE-IT] sushi screen lists all five brands with their plates', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await expect(sushi.brandTabs()).toHaveCount(5);
  await sushi.brandTab('Ginza Onodera').click();
  await expect(page).toHaveURL(/#sushi$/);
  await expect(sushi.screen('sushi')).toBeVisible();
  await expect(sushi.plateRows()).toHaveCount(7);
});

test('[FE-IT] split: Katsu Midori plate table shows all 12 patterns on the sushi screen', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.brandTab('Katsu Midori').click();
  await expect(sushi.plateRows()).toHaveCount(12);
});
