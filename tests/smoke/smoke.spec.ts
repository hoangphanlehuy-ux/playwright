import { test, expect } from '@playwright/test';

test('smoke — landing page loads with correct title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});
