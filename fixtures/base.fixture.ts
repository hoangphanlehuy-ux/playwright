import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';

export interface PageFixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
}

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

// Hook to pause browser after test if headed mode
test.afterEach(async ({ page }, testInfo) => {
  // Pause only if running in headed mode and not on CI
  if (process.env.HEADED && !process.env.CI) {
    console.log('⏸️ Browser paused - press ENTER in Playwright Inspector to continue');
    await page.pause();
  }
});

export { expect } from '@playwright/test';
