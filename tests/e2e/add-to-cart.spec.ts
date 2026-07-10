import { test, expect } from '../../fixtures/auth.fixture';
import { InventoryPage } from '../../pages/inventory.page';
import { CartPage } from '../../pages/cart.page';
import { PRODUCTS } from '../../config/constants';

test.describe('TC3 — Add product to cart', () => {
  test('adding Sauce Labs Backpack updates cart badge and cart page', async ({
    loggedInPage,
  }) => {
    const inventory = new InventoryPage(loggedInPage);
    const cart = new CartPage(loggedInPage);

    await inventory.addProductToCart(PRODUCTS.BACKPACK);
    expect(await inventory.header.getCartBadgeCount()).toBe(1);

    await cart.open();
    expect(await cart.getItemCount()).toBe(1);
    expect(await cart.getItemNames()).toContain(PRODUCTS.BACKPACK);
  });
});
