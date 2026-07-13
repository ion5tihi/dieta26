# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 9A.1. Пакет ручного погодження рецептів Batch 01.

Статус: завершено. 9A залишається завершеним; весь Етап 9 не завершено; 9B не
розпочато.

## Стартова точка етапу

- Робоче дерево було чистим; warning глобального Git ignore не змінювався.
- Стартовий commit SHA 9A.1: `f1d9cea1d7f8c049522d0d8be1324651f00a7d4a`.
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
- Створено `docs/RECIPE_DECISION_PACKET_BATCH_01.md`: повторна перевірка C01–C07,
  original quantities, proposed normalization, adaptation registry, 63-cell
  compatibility matrix і список blocking questions для ручного рішення.
- Результат 9A.1: `approve_for_9b` — 0,
  `approve_original_and_adapted_for_9b` — 0, `hold_for_clarification` — 7,
  `reject` — 0. Жоден кандидат не підвищено до import-ready через невизначене
  production-поле.
- Точково виправлено factual error 9A для C03: сторінка UMass Chan містить
  `Recipe & Image Credit: Rene Maserati`; URL і саме джерело не змінювалися.
- Підтверджені dimensional conversions посилаються на NIST; solid cups без
  matching product-specific institutional weight залишено непідтвердженими.
- `docs/CONTENT_POLICY.md`, названий у завданні, відсутній у repository;
  застосовано чинні `SOURCES_POLICY`, `RECIPE_IMPORT_CHECKLIST`, `AGENTS.md` і
  Zod-схеми без вигадування змісту відсутнього файла.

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
- Moderate adaptations 9A.1: A01-FAT, A01-SUGAR, A02-SEASON, A03-SPICES,
  A04-SUGAR, A04-OATS, A05-ONION, A06-GARLIC, A07-CHEESE. Major: A07-STRICT.
  Жодна з них не погоджена.

## Наступний рекомендований етап

Ручне рішення власника щодо семи `hold_for_clarification`: закрити exact
quantities/yield/timing/variant blockers або відхилити кандидата. Після цього
потрібна окрема команда для будь-якого імпорту.

Не переходити до 9B і не імпортувати жодного рецепта без окремої прямої команди
користувача.
