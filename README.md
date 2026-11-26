# Лабораторна робота №6. Playwright: локатори та базові сценарії

Об'єкт тестування: https://www.saucedemo.com (Swag Labs). Варіант 1 (сортування за ціною hilo та за назвою Z→A).

## Запуск
```bash
npm install
npx playwright install --with-deps chromium firefox
npm run test:main          # основний набір у двох браузерах
npm run report             # HTML-звіт
```

## Експеримент (крок 6)
```bash
npm run experiment:pause1000
npm run experiment:wait
npm run experiment:pause5000
```

## Діагностика (крок 7)
```bash
BREAK=1 npx playwright test diagnostics --project=chromium
npx playwright show-report
npx playwright show-trace test-results/<папка-тесту>/trace.zip
```

## Структура
- `tests/login.spec.ts` — сценарії входу (крок 3)
- `tests/inventory.spec.ts` — каталог (крок 4)
- `tests/variant1.spec.ts` — індивідуальне завдання, варіант 1
- `tests/experiment-waits.spec.ts` — експеримент із паузами (крок 6)
- `tests/diagnostics.spec.ts` — навмисно хибний тест (крок 7)
