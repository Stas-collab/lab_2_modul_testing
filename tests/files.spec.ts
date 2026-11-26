import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

test.describe('Файлові операції', () => {

  test('вивантаження файлу на сервер', async ({ page }) => {
    await page.goto('/upload');

    const filePath = path.join(__dirname, 'files', 'upload-sample.txt');
    await page.locator('#file-upload').setInputFiles(filePath);
    await page.locator('#file-submit').click();

    await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
  });

  test('завантаження файлу зі сторінки', async ({ page }) => {
    await page.goto('/download');

    // очікування створюється ДО натискання і не очікується одразу (без await)
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link').first().click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBeTruthy();

    // зберігаємо до каталогу результатів тесту, а не до довільного місця
    const target = path.join(test.info().outputDir, download.suggestedFilename());
    await download.saveAs(target);

    expect(fs.existsSync(target)).toBe(true);
    expect(fs.statSync(target).size).toBeGreaterThan(0);
  });
});
