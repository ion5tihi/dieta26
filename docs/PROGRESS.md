# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 6. Розрахункове ядро закупівель.

Статус: завершено.

## Стартова точка етапу

- Робоче дерево перед початком було чистим.
- Стартовий commit SHA: `c6e61859ea9ce6b0ab5fb7539219b8e2fded79c6`.
- Baseline перед змінами:
  - `npm.cmd run format:check` — успішно;
  - `npm.cmd run lint` — успішно без попереджень;
  - `npm.cmd run test` — 7 test files passed, 56 tests passed;
  - `npm.cmd run build` — успішно, PWA precache містив 10 записів.

## Що зроблено

- Додано незалежне від React, браузера й local storage ядро в
  `src/domain/shopping/`.
- Реалізовано:
  - `calculateShoppingList`;
  - масштабування порцій без мутації input;
  - канонічну нормалізацію mass, volume, piece і spoon;
  - aggregation key за productId, state і unit family;
  - простежувані RecipeContribution;
  - optional omission/include policy;
  - exact, display і suggested purchase amounts;
  - warning для optional omission і fractional piece;
  - стабільне сортування;
  - `removeSelectedRecipe` із повним повторним розрахунком;
  - `ShoppingCalculationError` із code, message, ID і path/context.
- Розширено runtime-схеми `RecipeContribution` і `ShoppingItem`.
- UI, кнопки закупівель, вибір порцій у картці, local storage, production-рецепти,
  GitHub Actions і деплой не додавалися.
- Дієтичний контент не змінювався.

## Одиниці та агрегація

- `g`, `kg` → `g`.
- `ml`, `l` → `ml`.
- `piece` → `piece`.
- `tsp`, `tbsp` → `tsp`; `1 tbsp = 3 tsp`.
- Міжсімейні конверсії заборонені: немає ml→g, spoon→g або piece→g.
- Позиції агрегуються лише за однаковими productId, state і family.
- Два входження продукту в одному рецепті лишаються окремими contributions.

## Точність і purchase suggestion

- Пряма формула: `amount × selectedServings / baseServings`.
- Кінцеві значення контролюються до 12 десяткових знаків.
- Exact amount не округлюється до магазину.
- 1500 g показується як 1,5 kg, 1250 ml — як 1,25 l.
- Для fractional piece exact лишається дробовим, suggested округлюється вгору з
  warning.
- Package-aware rounding не реалізований.

## Покриті тести ядра

- Порожній selection і базове/змінене масштабування.
- g+kg, ml+l, tbsp+tsp і piece+piece.
- Розділення dry/cooked, fillet/whole та різних unit families.
- Contributions із двох рецептів і два інгредієнти одного продукту в рецепті.
- Optional за замовчуванням та з явною опцією.
- Fractional piece, display units і відсутність package rounding.
- Floating-point precision, NaN, Infinity і від’ємні amounts.
- Unknown IDs, duplicates, servings, units, invalid recipe/category/options.
- Runtime-валідація ShoppingItem.
- Незмінність recipes/products/selections і повторюваність результату.
- Видалення рецепта й стабільне сортування незалежно від input order.
- Відсутність tsp/tbsp→g, ml→g і piece→g.

## Виконані перевірки

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без попереджень.
- `npm.cmd run test` — 8 test files passed, 110 tests passed; із них 54 тести
  нового shopping engine.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно; були лише Windows line-ending попередження про
  майбутню заміну LF на CRLF.

## Відомі обмеження

- Інтерфейс закупівель ще не створений.
- Фасування магазинних товарів не моделюються.
- Spoon не конвертується в масу або об’єм.
- Для piece невідома маса однієї штуки й не вгадується.
- Local storage, pantry та purchased state не підключені до UI.
- Production-рецептів немає; demo-каталог лишається fixtures.

## Наступний рекомендований етап

Етап 7. Інтерфейс закупівель.

Переходити до нього лише після наступного запуску або прямої команди
користувача.
