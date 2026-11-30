import { test, expect, type Page } from '@playwright/test';
import { SplitPage } from '../pages/split-page.ts';
import { SushiPage } from '../pages/sushi-page.ts';
import type { ShellPage } from '../pages/shell-page.ts';

// Every screen must fit its viewport: no sideways scroll, and touch targets are at least 44px
// on touch devices (the coarse-pointer rules in styles.css).
const screens: { name: string; open: (page: Page) => Promise<ShellPage> }[] = [
  { name: 'sushi', open: async (page) => { const p = new SushiPage(page); await p.goto(); return p; } },
  { name: 'split', open: async (page) => { const p = new SplitPage(page); await p.goto(); return p; } },
];

for (const screen of screens) {
  test(`[FE-IT] ${screen.name}: no horizontal scroll`, async ({ page }) => {
    const shell = await screen.open(page);
    expect(await shell.horizontalOverflow()).toBeLessThanOrEqual(0);
  });

  test(`[FE-UT] ${screen.name}: touch targets are 44px on touch devices`, async ({ page }, testInfo) => {
    const shell = await screen.open(page);
    test.skip(!(await shell.isTouch()), 'desktop pointer: sizes are not enforced');
    expect(await shell.smallTouchTargets(), `${testInfo.project.name}`).toEqual([]);
  });
}
