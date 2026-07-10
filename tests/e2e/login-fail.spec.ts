import { test, expect } from '../../fixtures/data.fixture';
import { ERROR_MESSAGES } from '../../config/constants';

test.describe('TC2 — Login failure', () => {
  test('wrong password shows inline error and stays on login page', async ({
    loginPage,
    users,
  }) => {
    await loginPage.open();
    await loginPage.login(users.invalid.username, users.invalid.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      ERROR_MESSAGES.INVALID_CREDENTIALS,
    );
  });
});
