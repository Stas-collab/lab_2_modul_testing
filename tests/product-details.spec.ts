import { test, expect } from './fixtures';
import { PRODUCT_NAMES } from './data/products';

// Варіант 1: дані на картці каталогу мають збігатися з даними на сторінці деталей
test.describe('Сторінка деталей товару', () => {
  for (const name of PRODUCT_NAMES) {
    test(`дані картки й деталей збігаються: ${name}`, async ({
      inventoryPage, productDetailsPage,
    }) => {
      const fromCard = await inventoryPage.product(name).read();

      await inventoryPage.openProduct(name);
      const fromDetails = await productDetailsPage.details.read();

      expect(fromDetails).toEqual(fromCard);
    });
  }

  test('кнопка на сторінці деталей додає товар до кошика', { tag: '@smoke' }, async ({
    inventoryPage, productDetailsPage, cartPage,
  }) => {
    await inventoryPage.openProduct('Sauce Labs Bike Light');
    await productDetailsPage.details.addToCart();
    await expect(productDetailsPage.header.cartBadge).toHaveText('1');

    await productDetailsPage.header.openCart();
    expect(await cartPage.itemNames()).toEqual(['Sauce Labs Bike Light']);
  });

  test('видалення на сторінці деталей скидає лічильник', async ({
    inventoryPage, productDetailsPage,
  }) => {
    await inventoryPage.openProduct('Sauce Labs Backpack');
    await productDetailsPage.details.addToCart();
    await productDetailsPage.details.remove();
    await expect(productDetailsPage.header.cartBadge).toHaveCount(0);
  });

  test('кнопка «Back to products» повертає до каталогу', async ({
    page, inventoryPage, productDetailsPage,
  }) => {
    await inventoryPage.openProduct('Sauce Labs Onesie');
    await productDetailsPage.backToProducts();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
