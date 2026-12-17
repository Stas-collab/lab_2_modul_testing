import { test, expect } from './fixtures';

test('каталог містить шість товарів', async ({ inventoryPage }) => {
  await expect(inventoryPage.cards).toHaveCount(6);
});

test('додавання товару оновлює лічильник кошика', { tag: '@smoke' }, async ({ inventoryPage }) => {
  await inventoryPage.product('Sauce Labs Backpack').addToCart();
  await expect(inventoryPage.header.cartBadge).toHaveText('1');
});

test('сортування за зростанням ціни', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('сортування за спаданням ціни (hilo)', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('hilo');
  const prices = await inventoryPage.prices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

test('сортування Z→A: перший і останній товари', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('za');
  const names = await inventoryPage.names();
  expect(names[0]).toBe('Test.allTheThings() T-Shirt (Red)');
  expect(names[names.length - 1]).toBe('Sauce Labs Backpack');
});
