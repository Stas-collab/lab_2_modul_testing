import { test, expect } from '@playwright/test';

// Індивідуальне завдання, варіант 1: /add_remove_elements.
// Додавання п'яти елементів і видалення двох; кількість перевіряється після кожної операції.
// Без явних пауз; кожен тест незалежний (власний goto у beforeEach).

test.describe('Варіант 1. Додавання та видалення елементів', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/add_remove_elements/');
    await expect(page.getByRole('heading', { name: 'Add/Remove Elements' })).toBeVisible();
  });

  test('додавання п’яти елементів: кількість зростає після кожної операції', async ({ page }) => {
    const addButton = page.getByRole('button', { name: 'Add Element' });
    const deleteButtons = page.locator('#elements').getByRole('button', { name: 'Delete' });

    await expect(deleteButtons).toHaveCount(0);

    for (let i = 1; i <= 5; i++) {
      await addButton.click();
      await expect(deleteButtons).toHaveCount(i);
    }
  });

  test('додавання п’яти та видалення двох: кількість після кожної операції', async ({ page }) => {
    const addButton = page.getByRole('button', { name: 'Add Element' });
    const deleteButtons = page.locator('#elements').getByRole('button', { name: 'Delete' });

    for (let i = 1; i <= 5; i++) {
      await addButton.click();
      await expect(deleteButtons).toHaveCount(i);
    }

    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(4);

    await deleteButtons.first().click();
    await expect(deleteButtons).toHaveCount(3);
  });
});
