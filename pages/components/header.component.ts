import type { Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly menuButton: Locator;

  constructor(page: Page) {
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
  }

  async getCartBadgeCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;
    const text = (await this.cartBadge.textContent())?.trim() ?? '0';
    return Number.parseInt(text, 10);
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
