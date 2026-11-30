// Locators shared by both screens: the tab bar and the screen containers.
import type { Locator, Page } from '@playwright/test';

export type ScreenName = 'sushi' | 'split';

export class ShellPage {
  constructor(readonly page: Page) {}

  tab(screen: ScreenName): Locator {
    return this.page.locator(`.tab[data-screen="${screen}"]`);
  }

  screen(screen: ScreenName): Locator {
    return this.page.locator(`#${screen}-screen`);
  }

  async horizontalOverflow(): Promise<number> {
    return this.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  }

  async isTouch(): Promise<boolean> {
    return this.page.evaluate(() => matchMedia('(pointer: coarse)').matches);
  }

  // Visible tap targets smaller than 44px (touch devices only).
  async smallTouchTargets(): Promise<{ text: string; w: number; h: number }[]> {
    return this.page.evaluate(() => {
      const selector = 'button:is(.step, .icon-btn, .chip, .btn, .brand-tab)';
      return [...document.querySelectorAll<HTMLElement>(selector)]
        .filter((el) => el.offsetParent !== null)
        .map((el) => ({ text: el.textContent?.trim() ?? '', w: el.offsetWidth, h: el.offsetHeight }))
        .filter((r) => r.w < 44 || r.h < 44);
    });
  }
}
