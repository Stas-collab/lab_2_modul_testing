import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

test.describe('Каталог товарів', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page);
  });

  test('каталог містить шість товарів', async ({ page }) => {
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('сортування за зростанням ціни впорядковує список', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('lohi');
    await expect(page.getByTestId('active-option')).toHaveText('Price (low to high)');

    const prices = (await page.getByTestId('inventory-item-price').allTextContents())
      .map((t) => Number(t.replace('$', '')));
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('додавання товару оновлює лічильник кошика', async ({ page }) => {
    const badge = page.getByTestId('shopping-cart-badge');
    await expect(badge).toHaveCount(0);

    await page
      .getByTestId('inventory-item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await expect(badge).toHaveText('1');
  });

  test('видалення товару очищає лічильник', async ({ page }) => {
    const item = page.getByTestId('inventory-item').filter({ hasText: 'Sauce Labs Bike Light' });

    await item.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await item.getByRole('button', { name: 'Remove' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });
});
