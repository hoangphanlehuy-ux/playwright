import { test as baseTest } from './base.fixture';

// Stub: saucedemo demo has no external vendors to mock.
// Real project would mock Stripe/Plaid/Onfido/etc. here via page.route().
export const test = baseTest.extend<{ mockVendor: () => Promise<void> }>({
  mockVendor: async ({}, use) => {
    await use(async () => {
      // no-op stub
    });
  },
});

export { expect } from '@playwright/test';
