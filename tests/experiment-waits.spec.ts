import { test, expect } from '@playwright/test';
import { USERS } from './data';

// Крок 6. Експеримент: явна пауза проти очікувального твердження.
// Явні паузи тут використано ЛИШЕ як негативний приклад для експерименту
// (теги @experiment); у робочих тестах вони заборонені.
// Запуск: npm run experiment:pause1000 | experiment:wait | experiment:pause5000

async function submitSlowLogin(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('Експеримент із очікуванням', () => {
  test('пауза 1000 мс і одноразова перевірка @experiment @pause1000', async ({ page }) => {
    await submitSlowLogin(page);
    await page.waitForTimeout(1000);
    expect(page.url()).toContain('inventory'); // одноразове твердження, не чекає
  });

  test('очікувальне твердження toHaveURL @experiment @autowait', async ({ page }) => {
    await submitSlowLogin(page);
    await expect(page).toHaveURL(/inventory/);
  });

  test('пауза 5000 мс і одноразова перевірка @experiment @pause5000', async ({ page }) => {
    await submitSlowLogin(page);
    await page.waitForTimeout(5000);
    expect(page.url()).toContain('inventory');
  });
});
