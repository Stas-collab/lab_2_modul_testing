# Лабораторна №8 — Page Object Model, фікстури та дані (Swag Labs)

Варіант 1: сторінка деталей товару (компонент `ProductDetails`), тест відповідності даних картки й деталей.

## Запуск
```bash
npm install
npx playwright install chromium
npx playwright test                              # звичайний прогін
npx playwright test --workers=4 --repeat-each=5  # перевірка ізоляції (вимога лабораторної)
npx playwright show-report
```

## Структура
```
tests/
├── pages/        login, inventory, product-details, cart, checkout
├── components/   header, product-card, product-details, product-data
├── fixtures/     index.ts (фікстури сторінок + auto-фікстура seedFaker)
├── data/         factories.ts (Faker), products.ts
├── auth.setup.ts вхід один раз -> .auth/standard.json (у .gitignore)
└── *.spec.ts     login, inventory, checkout, product-details
```

## Вимірювання (крок 1 / крок 9)
```bash
cd tests
grep -rc "getByPlaceholder('Username')" .
grep -rc "locator('.inventory_item')" .
```
