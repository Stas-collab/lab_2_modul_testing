import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'node_modules', 'playwright-report', 'test-results',
      'allure-results', 'allure-report', 'blob-report', '.auth',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      // Playwright вимагає деструктуризації першого аргументу фікстури: ({}, use, testInfo)
      'no-empty-pattern': 'off',
    },
  },
);
