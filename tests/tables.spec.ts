import { test, expect } from '@playwright/test';

test.describe('Таблиця даних', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/tables');
    // allTextContents() не чекає, тому спершу переконуємося, що рядки відображено
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
  });

  test('таблиця містить очікувану кількість рядків', async ({ page }) => {
    await expect(page.locator('#table1 tbody tr')).toHaveCount(4);
  });

  test('пошук рядка за вмістом комірки', async ({ page }) => {
    const row = page.locator('#table1 tbody tr').filter({ hasText: 'Conway' });

    await expect(row.locator('td').nth(2)).toHaveText('tconway@earthlink.net');
    await expect(row.locator('td').nth(3)).toHaveText('$50.00');
  });

  test('сортування за прізвищем упорядковує стовпець', async ({ page }) => {
    await page.locator('#table1 thead th').first().click();

    // очікуваний порядок не записуємо вручну: порівнюємо стовпець зі своєю відсортованою копією
    await expect(async () => {
      const names = await page.locator('#table1 tbody tr td:first-child').allTextContents();
      expect(names).toEqual([...names].sort());
    }).toPass();
  });

  test('сума значень стовпця відповідає очікуваній', async ({ page }) => {
    const amounts = await page.locator('#table1 tbody tr td:nth-child(4)').allTextContents();

    const total = amounts
      .map((t) => Number(t.replace('$', '')))
      .reduce((sum, n) => sum + n, 0);

    // 50 + 51 + 100 + 50 = 251 (у методичці вказано 203: звірити з фактичними даними стенду)
    expect(total).toBeCloseTo(251.0, 2);
  });
});
