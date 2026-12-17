# Лабораторна №9 — Контейнеризація та CI/CD (Swag Labs)

Будується на проєкті лабораторної №8 (Page Object Model). Варіант 1: нічний прогін за розкладом у трьох браузерах + ручний запуск.

## Перший запуск (потрібен package-lock.json для `npm ci`)

```bash
npm install                 # створить package-lock.json
npx playwright --version    # має бути 1.56.0, як у Dockerfile і workflow
npx playwright install      # браузери для локального запуску
npm run lint && npm run typecheck
```

## Локально

```bash
npm run test:smoke          # лише @smoke
npm run test:regression     # усе, крім @smoke
npm run test:stable         # --workers=4 --repeat-each=5
npm run allure:generate && npm run allure:open
```

## У контейнері

```bash
docker build -t shop-tests .
docker run --rm \
  -v "$(pwd)/playwright-report:/app/playwright-report" \
  -v "$(pwd)/test-results:/app/test-results" \
  shop-tests
```

## Конвеєри (.github/workflows)

- `tests.yml` — PR і push у main: `quick` → `smoke` → `regression` (4 шарди) → `report` (об'єднаний HTML + Allure).
- `nightly.yml` — щоночі за cron і вручну (`workflow_dispatch`): матриця chromium / firefox / webkit.

## Захист main (налаштовується вручну)

Settings → Branches → Add branch protection rule → `main` → Require status checks to pass before merging → оберіть `quick` і `smoke` (job `regression` не додавайте). Перелік завдань з'явиться після першого прогону.

## Вправа з діагностикою

У тимчасовій гілці змініть у `tests/inventory.spec.ts` `toHaveCount(6)` на `toHaveCount(7)`, запуште, дочекайтеся конвеєра й розслідуйте падіння лише за артефактом `full-report` (+ `npx playwright show-trace`).
