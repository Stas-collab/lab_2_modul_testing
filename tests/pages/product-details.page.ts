import { type Page, type Locator } from '@playwright/test';
import { ProductDetails } from '../components/product-details.component';
import { Header } from '../components/header.component';

export class ProductDetailsPage {
  readonly header: Header;
  readonly details: ProductDetails;
  private readonly backButton: Locator;

  constructor(page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.details = new ProductDetails(page.locator('#inventory_item_container'));
    this.backButton = page.locator('[data-test="back-to-products"]');
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}
