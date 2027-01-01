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

test('[FE-IT] sushi: the selected person chip stays readable in every brand', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  await sushi.setMode('person');
  for (const tab of await sushi.brandTabs().all()) {
    await tab.click();
    const brand = (await tab.innerText()).trim();
    await sushi.sharedChip().click();
    expect.soft(await sushi.contrast(sushi.sharedChipLabel()), `shared label, ${brand}`).toBeGreaterThanOrEqual(4.5);
    await sushi.personNameInput(0).click();
    expect.soft(await sushi.contrast(sushi.activeRemoveButton()), `remove button, ${brand}`).toBeGreaterThanOrEqual(4.5);
  }
});

test('[FE-IT] sushi: brand tabs, receipt tags and hints stay readable in every brand', async ({ page }) => {
  const sushi = new SushiPage(page);
  await sushi.goto();
  for (const tab of await sushi.brandTabs().all()) {
    await tab.click();
    const brand = (await tab.innerText()).trim();
    expect.soft(await sushi.contrast(tab), `active tab, ${brand}`).toBeGreaterThanOrEqual(4.5);
    expect.soft(await sushi.contrast(sushi.receiptTag()), `receipt tag, ${brand}`).toBeGreaterThanOrEqual(4.5);
  }
  expect(await sushi.contrast(sushi.appVersion())).toBeGreaterThanOrEqual(4.5);
});
