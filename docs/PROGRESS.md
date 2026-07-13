# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 5. Каталог рецептів.

Статус: завершено.

## Стартова точка етапу

- Робоче дерево перед початком було чистим.
- Стартовий commit SHA: `e139651b17243303f431f40920eab4a7b88e0162`.
- Baseline перед змінами:
  - `npm.cmd run format:check` — успішно;
  - `npm.cmd run lint` — успішно без попереджень;
  - `npm.cmd run test` — 4 test files passed, 35 tests passed;
  - `npm.cmd run build` — успішно, PWA precache містив 10 записів.

## Що зроблено

- Додано 10 демонстраційних рецептів у `src/data/demo/recipeFixtures.ts`:
  - усі 8 категорій;
  - різні порції, одиниці, алергени й lactose statuses;
  - original і adapted fixtures;
  - усі чотири DietCompatibility statuses;
  - рецепти з температурою і без неї;
  - без яловичини та свинини.
- Demo-колекція постійно позначена в UI повідомленням «Демонстраційні дані. Це
  ще не перевірена рецептурна база».
- Реалізовано чисту фільтраційну функцію:
  - пошук за назвою, описом та українською назвою інгредієнта;
  - нечутливість до регістру, trim і нормалізація пробілів;
  - категорії;
  - AND-перетин дієтичних профілів;
  - explicit toggle для `individual_tolerance`;
  - стабільне українське сортування.
- Реалізовано `/recipes` і `/recipes/:slug`, порожній стан і fallback «Рецепт не
  знайдено».
- Виділено компоненти `RecipeCatalogPage`, `RecipeDetailPage`, `RecipeCard`,
  `RecipeFilters`, `DietCompatibilityBadge`, `DemoDataNotice` і
  `RecipeNotFoundState`.
- Додано unit, integrity та UI-тести. Існуючі тести профілів, methodology та PWA
  продовжують проходити.
- Кнопки закупівель, масштабування порцій, local storage, production-рецепти,
  GitHub Actions і деплой не додавалися.

## Ізоляція й integrity fixtures

- Рецепти, продукти та джерела лежать лише в `src/data/demo/`.
- Усі рецепти мають `draft` і тестову позначку в назві.
- Джерела ведуть лише на `https://example.com/...`.
- Колекції проходять чинні runtime-схеми.
- Перевіряються унікальні id/slug, diet/source/product IDs, дозволені одиниці й
  adaptations для adapted-рецептів.
- Integrity guard не дозволяє demo-рецепту мати production review status.

## Семантика перетину профілів

- Без вибраних профілів показуються всі fixtures.
- Для одного або кількох профілів застосовується AND.
- `compatible` і `compatible_with_adaptation` проходять.
- `individual_tolerance` не проходить за замовчуванням і може пройти лише після
  явного перемикача.
- `not_compatible` та відсутність запису сумісності не проходять ніколи.

## Виконані перевірки

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без попереджень.
- `npm.cmd run test` — 7 test files passed, 56 tests passed.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- Production preview на `http://127.0.0.1:4199/dieta26/`:
  - `/recipes` — 10 demo-карток і постійне попередження;
  - пошук за назвою й інгредієнтом — по 1 очікуваному результату;
  - категорія `soup` — 1 результат;
  - профіль №5 — 6 результатів, AND №5 + №5п — 3 результати;
  - НЯК-ремісія — 1 результат без tolerance toggle і 4 з toggle;
  - очищення — 10 результатів, empty state показується;
  - original, adapted і невідомий slug відкривають правильні стани;
  - console errors — відсутні.
- Mobile viewport 390×844:
  - каталог: `innerWidth` 390, document `scrollWidth` 375;
  - деталі adapted-рецепта: `innerWidth` 390, document `scrollWidth` 375;
  - довге demo-джерело не створює горизонтального overflow.
- `git diff --check` — успішно; були лише Windows line-ending попередження про
  майбутню заміну LF на CRLF.

## Відомі обмеження

- Усі 10 рецептів є демонстраційними fixtures, а не production-базою.
- Масштабування показаних порцій не реалізоване.
- Продукти не агрегуються в закупівельний список.
- Local storage, IndexedDB і міграції не реалізовані.
- GitHub Actions і Pages не налаштовані.

## Наступний рекомендований етап

Етап 6. Розрахункове ядро закупівель.

Переходити до нього лише після наступного запуску або прямої команди
користувача.
