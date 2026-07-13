# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 4. Дієтичні профілі.

Статус: завершено.

## Стартова точка етапу

- Робоче дерево перед початком було чистим.
- Стартовий commit SHA: `f8506820fee86f0b987a288dbc614977610f80a8`.
- Baseline перед змінами:
  - `npm.cmd run format:check` — успішно;
  - `npm.cmd run lint` — успішно без попереджень;
  - `npm.cmd run test` — 3 test files passed, 22 tests passed;
  - `npm.cmd run build` — успішно, PWA precache містив 10 записів.

## Що зроблено

- Розширено модель `DietProfile`:
  - додано `statusLabelUk`, `whatIsUk`, `whenUsedUk`, `sourceIds`,
    `verifiedAt`;
  - `historicalStatus` розділяє `historical`, `contemporary` і
    `mixed_reference`;
  - видима українська позначка статусу має відповідати `historicalStatus`;
  - дублікати `sourceIds` відхиляються runtime-схемою.
- Додано runtime-парсер `parseRecipeSourceCollection`.
- Додано production-реєстр із 8 джерелами:
  - ESPEN / Clinical Nutrition через ScienceDirect;
  - ECCO consensus on dietary management of IBD;
  - Crohn’s & Colitis Foundation IBD diet guide;
  - Stanford Digestive Health Center low fiber PDF;
  - наказ МОЗ України №931;
  - інструкція до наказу МОЗ України №931;
  - NUPH `Therapeutical nutrition` PDF;
  - МНАУ `Дієтологія: конспект лекцій` PDF.
- Додано 9 production-профілів зі статусом `source_checked`:
  - класичний стіл №4;
  - класичний стіл №5;
  - стіл №5п / після гострого панкреатиту;
  - класичний стіл №8;
  - класичний стіл №9;
  - класичний стіл №10;
  - класичний стіл №12;
  - НЯК — загострення;
  - НЯК — ремісія.
- Додано `assertDietProfileProductionIntegrity`, який перевіряє:
  - існування кожного `sourceId`;
  - наявність медичного джерела для contemporary і mixed профілів;
  - відсутність заборонених лікувальних обіцянок і фраз про самостійне
    скасування ліків.
- Реалізовано UI:
  - `/profiles` — список усіх профілів;
  - `/profiles/:slug` — деталі профілю, принципи, технології, попередження і
    джерела;
  - `/methodology` — повний реєстр джерел;
  - fallback для невідомого slug профілю.
- Додано тести для production-профілів, runtime-інваріантів і UI-роутів.
- Оновлено README, архітектуру, журнал рішень і додано
  `docs/DIET_PROFILE_AUDIT.md`.

## Джерельна перевірка Етапу 4

- ESPEN URL із початкового запиту на сторінці Clinical Nutrition повертав 403,
  тому перевірено той самий PII/DOI на ScienceDirect.
- NUPH PDF перевірено технічно HTTP HEAD-запитом зі статусом 200.
- Для ECCO, Crohn’s & Colitis Foundation, Stanford, zakon.rada.gov.ua і МНАУ
  сторінки або PDF відкривалися й відповідали заявленим джерелам.

Детальний список джерел і профілів: `docs/DIET_PROFILE_AUDIT.md`.

## Основні інваріанти, які перевіряються

- Є рівно 9 production-профілів.
- Є рівно 8 production-джерел.
- Кожен профіль має принаймні одне джерело.
- Усі `sourceIds` існують у production-реєстрі джерел.
- ID і slug профілів не дублюються.
- Класичні столи лишаються historical або mixed, а НЯК-профілі — contemporary.
- №5 і №5п не ототожнюються.
- №4 і НЯК-загострення не ототожнюються.
- Усі historical профілі мають видимі попередження.
- Заборонені фрази про гарантоване лікування, універсальність або самостійне
  скасування ліків не трапляються в production-профілях.
- Зовнішні source links відкриваються без `window.opener`.

## Виконані перевірки

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без попереджень.
- `npm.cmd run test` — 4 test files passed, 35 tests passed.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- Production preview на `http://127.0.0.1:4174/dieta26/`:
  - `/profiles` — 9 карток профілів;
  - `/profiles/table-5p-pancreatitis` — деталі профілю, статус і 3 джерела;
  - `/methodology` — 8 джерел;
  - console errors — відсутні;
  - mobile viewport 390×844 — без горизонтального overflow, нижня навігація
    зафіксована.
- `git diff --check` — успішно; були лише Windows line-ending попередження про
  майбутню заміну LF на CRLF.

## Відомі обмеження

- Production-рецепти ще не додавалися.
- Продуктовий каталог і закупівельний калькулятор не реалізовані.
- Local storage, IndexedDB і міграції не реалізовані.
- GitHub Actions і Pages не налаштовані.
- Профілі є довідковим контентом, а не медичним призначенням.

## Наступний рекомендований етап

Етап 5. Каталог рецептів.

Переходити до нього лише після наступного запуску або прямої команди
користувача.
