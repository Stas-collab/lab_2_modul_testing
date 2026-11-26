import { test, expect } from '@playwright/test';
import { loginAs } from './helpers';

// Крок 7. Навмисно хибний тест для вправ із діагностикою.
// Запускається лише з BREAK=1:
//   BREAK=1 npx playwright test diagnostics --project=chromium
//   (Windows PowerShell: $env:BREAK=1; npx playwright test diagnostics)
// Після вправи файл можна залишити: у звичайному прогоні тест пропускається.
test('навмисно хибна кількість товарів (7 замість 6) @experiment', async ({ page }) => {
  test.skip(!process.env.BREAK, 'Запускається лише з BREAK=1');
  await loginAs(page);
  await expect(page.getByTestId('inventory-item')).toHaveCount(7);
});
