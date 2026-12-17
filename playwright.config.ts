import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // У конвеєрі: заборона test.only, повторні спроби (для виявлення нестабільних тестів), обмежені воркери
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  // Глобальний таймаут усього набору (захист від зависання)
  globalTimeout: 20 * 60 * 1000,
  timeout: 30 * 1000,
  expect: { timeout: 5 * 1000 },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright'],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    // Артефакти для діагностики без локального відтворення
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    // Проєкт підготовки: один вхід, стан зберігається у .auth/standard.json
    { name: 'setup', testMatch: /auth\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: '.auth/standard.json' },
      dependencies: ['setup'],
    },
    // Firefox і WebKit використовуються нічним прогоном (nightly.yml)
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: '.auth/standard.json' },
      dependencies: ['setup'],
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: '.auth/standard.json' },
      dependencies: ['setup'],
    },
  ],
});
