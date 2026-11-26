# Лабораторна робота №7. Складні сценарії взаємодії з інтерфейсом

Стенд: https://the-internet.herokuapp.com. Варіант 1 (`/add_remove_elements`).

## Запуск
```bash
npm install
npx playwright install --with-deps chromium
npm test                # усі сценарії
npm run test:variant    # лише індивідуальне завдання
npm run report          # HTML-звіт
```
Локальний стенд: `BASE_URL=http://localhost:7080 npm test` (PowerShell: `$env:BASE_URL="http://localhost:7080"`).

## Структура
- `tests/forms.spec.ts` — списки, прапорці, повзунок (крок 2)
- `tests/tables.spec.ts` — таблиці (крок 3)
- `tests/dialogs.spec.ts` — діалоги alert / confirm / prompt (крок 4)
- `tests/files.spec.ts` — вивантаження й завантаження файлів (крок 5)
- `tests/windows-frames.spec.ts` — нова вкладка та фрейм (крок 6)
- `tests/dynamic.spec.ts` — динамічне завантаження (крок 7)
- `tests/variant1.spec.ts` — індивідуальне завдання
- `tests/files/upload-sample.txt` — файл для вивантаження
