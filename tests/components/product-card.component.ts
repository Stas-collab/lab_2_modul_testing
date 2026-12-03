import { type Locator } from '@playwright/test';
import { type ProductData, parsePrice } from './product-data';

export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  readonly description: Locator;
  private readonly addButton: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('[data-test="inventory-item-name"]');
    this.price = root.locator('[data-test="inventory-item-price"]');
    this.description = root.locator('[data-test="inventory-item-desc"]');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> { await this.addButton.click(); }
  async remove(): Promise<void> { await this.removeButton.click(); }
  async openDetails(): Promise<void> { await this.name.click(); }

  async read(): Promise<ProductData> {
    return {
      name: (await this.name.textContent())!.trim(),
      description: (await this.description.textContent())!.trim(),
      price: parsePrice((await this.price.textContent())!),
    };
  }
}
