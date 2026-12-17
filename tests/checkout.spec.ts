import { test, expect } from './fixtures';
import { makeCustomer } from './data/factories';

test('оформлення замовлення завершується подякою', { tag: '@smoke' }, async ({
  inventoryPage, cartPage, checkoutPage,
}) => {
  await test.step('Додати товар до кошика', async () => {
    await inventoryPage.product('Sauce Labs Bike Light').addToCart();
  });

  await test.step('Перейти до оформлення', async () => {
    await inventoryPage.header.openCart();
    await cartPage.checkout();
  });

  await test.step('Заповнити дані й підтвердити', async () => {
    await checkoutPage.fillCustomer(makeCustomer());
    await checkoutPage.finish();
  });

  await test.step('Перевірити подяку за замовлення', async () => {
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});

test('порожнє прізвище блокує оформлення', async ({
  inventoryPage, cartPage, checkoutPage,
}) => {
  await inventoryPage.product('Sauce Labs Onesie').addToCart();
  await inventoryPage.header.openCart();
  await cartPage.checkout();

  await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));

  await expect(checkoutPage.error).toContainText(/Last Name is required/);
});
