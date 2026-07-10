import { test, expect } from '../../fixtures/data.fixture';
import { ROUTES } from '../../config/constants';

test.describe('TC1 — Login success', () => {
  test('standard_user logs in and lands on inventory page', async ({
    page,
    loginPage,
    inventoryPage,
    users,
  }) => {
    await loginPage.open();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(new RegExp(`${ROUTES.INVENTORY}$`));
    await expect(inventoryPage.title).toHaveText('Products');
  });
});
