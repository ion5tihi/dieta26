# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 9A. Аудит кандидатів першої пілотної рецептурної партії.

Статус: завершено. Весь Етап 9 не завершено; 9B не розпочато.

## Стартова точка етапу

- Робоче дерево було чистим; warning глобального Git ignore не змінювався.
- Стартовий commit SHA: `064676f8a455a22770057f6890473eed9f8cb2cd`.
- Baseline: format і lint успішні; 13 test files / 144 tests; production build
  успішний; PWA precache — 10 записів.

## Реалізовано

- Фактично відкрито 12 HTTPS recipe URL із 11 напрямів; для кожного встановлено
  автора або відповідального інституційного/редакційного видавця.
- Створено `docs/RECIPE_CANDIDATES_BATCH_01.md` із рішенням,
  `docs/RECIPE_SOURCE_AUDIT_BATCH_01.md` із технологічним і джерельним аудитом
  та `docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_01.md` із матрицями 9 профілів.
- Статуси джерел: 3 `professional_verified`, 9 `institutional_verified`; немає
  `authorship_unclear`, блогів, користувацьких агрегаторів або Клопотенка.
- `accept_for_9b` (7): C01 rice pudding; C02 seasoned baked cod; C03 golden
  applesauce; C04 baked oatmeal; C05 pumpkin soup; C06 garlic mashed potatoes;
  C07 veggie egg bake.
- `hold` (2): C08 foil-baked fish — приблизні порції, ненормалізований fennel і
  moderate-адаптація; C09 chicken soup — не містить рису, а перетворення на
  chicken-rice soup є moderate-адаптацією.
- `reject` (3): C10 congee — pork і fried shallots; C11 apple pie oatmeal —
  немає base servings та забагато діапазонів/альтернатив; C12 roast chicken —
  whole chicken замість fillet і невизначені oil/herbs.
- Production-рецепти та ProductDefinition не створювалися; UI, `src/data/demo/`
  і shopping persistence не змінювалися; повні тексти рецептів не копіювалися.

## Перевірки

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd run test` — 13 test files, 144 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно.
- Перевірено відсутність змін у `src/`, demo-каталозі та production recipe
  collection; shopping persistence лишився покритим 144 наявними тестами.

## Межі

- 9A підготував лише доказове досьє. `accept_for_9b` не означає імпорт або
  `approved`.
- American cups/spoons/oz не перераховувалися довільно в грами; потреби
  нормалізації зафіксовані для 9B.
- Moderate-адаптації C08 і C09 не погоджені.
- Production-рецепти, production ProductDefinition і package-aware rounding не
  додавалися.

## Наступний рекомендований етап

Ручне погодження партії 01: окремо прийняти або відхилити сім
`accept_for_9b`-кандидатів і визначити долю двох `hold`.

Не переходити до 9B і не імпортувати жодного рецепта без окремої прямої команди
користувача.
