import { test, expect } from './fixtures';
import { USERS } from './data/products';

test.describe('Вхід до системи', () => {
  // Збережений стан тут заважає: без скидання тести проходили б без входу
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('успішний вхід відкриває каталог', { tag: '@smoke' }, async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('заблокований користувач бачить повідомлення', async ({ loginPage }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);
    await expect(loginPage.error).toContainText('locked out');
  });

  test('хибний пароль відхиляється', async ({ loginPage }) => {
    await loginPage.loginAs(USERS.standard.username, 'wrong_password');
    await expect(loginPage.error).toContainText('do not match');
  });

  test('порожнє ім’я користувача обов’язкове', async ({ loginPage }) => {
    await loginPage.loginAs('', USERS.standard.password);
    await expect(loginPage.error).toContainText('Username is required');
  });
});
