# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 8. Локальне збереження і міграції.

Статус: завершено.

## Стартова точка етапу

- Робоче дерево було чистим.
- Стартовий commit SHA: `f5cea115aa873a5f1b7c4dfd1d4ecad2d9432fb4`.
- Baseline: format і lint успішні; 11 test files / 126 tests; production build
  успішний; PWA precache — 10 записів.

## Реалізовано

- Незалежний від React localStorage adapter у `src/domain/persistence/`.
- Namespaced key `dieta26.shopping.v1`, schemaVersion 1 і catalogVersion
  `demo-catalog-2026-07-13-v1`.
- Strict persisted envelope та tolerant hydration normalization через Zod.
- Детермінована order-independent signature selection/servings/optional/catalog.
- Чиста тестова міграція legacy v0→v1 без мутації input.
- Hydration selected recipes, servings, optional policy, hasCalculated і marks.
- Безпечне повторне створення calculation через ядро Етапу 6.
- Stale-відновлення без старих quantities після зміни selection/catalogVersion.
- Автоматичне збереження лише після зміни стійкого user state.
- Захист від StrictMode duplicate read і початкового порожнього overwrite.
- Контрольована обробка corrupt/future/unsupported/read/write/clear помилок.
- Unknown recipes, invalid servings, duplicates і marks відкидаються з warnings.
- Purchased перемагає persisted pantry/purchased conflict.
- `/settings` із privacy-поясненням, savedAt та двоетапним namespaced reset.
- Shopping state переживає reload і повторне відкриття вкладки в тому самому
  браузері; повні Recipe, ProductDefinition і ShoppingItem не зберігаються.

## Перевірки

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd run test` — 13 test files, 144 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно.
- Production preview 390×844: selection, різні servings, calculate, optional,
  pantry/purchased, reload, повторне відкриття, offline reload, settings і
  двоетапний reset перевірені; console errors і horizontal overflow відсутні.

## Межі

- Синхронізації між браузерами або пристроями немає.
- Очищення browser storage видаляє shopping state; видалення PWA також може
  видалити його залежно від ОС і браузера.
- Corrupt/future дані не ремонтуються автоматично: autosave заблокований до
  явного reset.
- Package-aware rounding і production-рецепти не додавалися.

## Наступний рекомендований етап

Етап 9. Пілотна партія реальних рецептів.

Не переходити до нього без окремої прямої команди користувача.
