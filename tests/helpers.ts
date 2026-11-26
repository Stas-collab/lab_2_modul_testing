import { Page, expect } from '@playwright/test';
import { USERS } from './data';

type Credentials = { readonly username: string; readonly password: string };

/** Вхід до системи; завершується лише після переходу до каталогу. */
export async function loginAs(page: Page, user: Credentials = USERS.standard) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(user.username);
  await page.getByPlaceholder('Password').fill(user.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}
