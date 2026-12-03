import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  private readonly items: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  async itemNames(): Promise<string[]> {
    return this.items.locator('.inventory_item_name').allTextContents();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
