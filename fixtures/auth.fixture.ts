import type { Page } from '@playwright/test';
import { test as dataTest, expect } from './data.fixture';
import { loginAs } from '../pages/flows/login.flow';
import { ROUTES } from '../config/constants';

export interface AuthFixtures {
  loggedInPage: Page;
}

export const test = dataTest.extend<AuthFixtures>({
  loggedInPage: async ({ page }, use) => {
    await loginAs(page, 'standard');
    await expect(page).toHaveURL(new RegExp(`${ROUTES.INVENTORY}$`));
    await use(page);
  },
});

export { expect };
