import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

// Індивідуальне завдання, варіант 1.
// Локатори: getByTestId (data-test) та getByRole; CSS за класами не застосовуються.
// Пауз немає: синхронізація лише через очікувальні твердження.

test.describe('Варіант 1. Сортування каталогу', () => {
  test.beforeEach(async ({ page }) => {
    await loginAs(page);
  });

  test('сортування за спаданням ціни (hilo) впорядковує список', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('hilo');
    // синхронізація: чекаємо, доки застосунок покаже обраний режим
    await expect(page.getByTestId('active-option')).toHaveText('Price (high to low)');

    const prices = page.getByTestId('inventory-item-price');
    await expect(prices).toHaveCount(6);

    // перевірка впорядкованості повторюється, доки умова не виконається або не мине таймаут
    await expect(async () => {
      const values = (await prices.allTextContents()).map((t) => Number(t.replace('$', '')));
      expect(values).toEqual([...values].sort((a, b) => b - a));
    }).toPass();

    // додатково: крайні значення відомого набору даних
    await expect(prices.first()).toHaveText('$49.99');
    await expect(prices.last()).toHaveText('$7.99');
  });

  test('сортування за назвою від Z до A: перший і останній елементи', async ({ page }) => {
    await page.getByTestId('product-sort-container').selectOption('za');
    await expect(page.getByTestId('active-option')).toHaveText('Name (Z to A)');

    const names = page.getByTestId('inventory-item-name');
    await expect(names).toHaveCount(6);

    await expect(names.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    await expect(names.last()).toHaveText('Sauce Labs Backpack');
  });
});
