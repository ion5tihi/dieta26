# DIETA26 — дорожня карта

## Активний план v1 (2026-09-07)

Обсяг v1 заморожено: наявні 74 рецепти, AND-фільтрація, пояснення
сумісності, порції/optional, закупи, локальні дані та offline PWA.
Research batches, pending imports, diversity, нові модулі й редизайн —
post-v1; історичні наступні кроки нижче не є поточною авторизацією.

Локальний closure етапів 11–14: виправлення persistence cup, skip-link,
lb display, ручний Pages workflow та acceptance checks.
Докази й remaining NOT VERIFIED наведено в `docs/PROGRESS.md`.

Наступний крок: physical-phone acceptance; після прямого дозволу —
налаштування remote/Pages, push і ручний workflow, потім deployed smoke test.
Публікацію, PR, tag і post-v1 роботу closure не авторизує.

## Історичний план і завершені етапи

## Етап 0. Документація та керування роботою

Створити файли з першого запуску, зафіксувати вимоги, рішення і статус. Жодного прикладного коду.

Готово, коли:

- структура документації створена;
- вимоги не суперечать стартовому контракту;
- `AGENTS.md` короткий і посилається на детальні документи;
- `docs/PROGRESS.md` містить поточний стан і наступний етап;
- `git status` зрозумілий і немає випадкових файлів.

## Етап 1. Технічний каркас

Створити React + TypeScript + Vite, налаштувати lint, format, test, build. Додати базову навігацію без повного дизайну.

Готово, коли проходять install, lint, test і build.

## Етап 2. PWA-каркас

Додати manifest, іконки, service worker, офлайн app shell і базовий шлях GitHub Pages.

Готово, коли production build коректний і PWA-аудит не показує блокувальних помилок.

## Етап 3. Модель даних і валідація

Реалізувати типи, схеми runtime-валідації та тестові fixtures без реальних медичних тверджень.

Готово, коли невалідний рецепт відхиляється тестами.

## Етап 4. Дієтичні профілі

Створити дев’ять профілів, джерела, історичні маркери та інтерфейс перегляду. Контент спочатку може мати статус draft.

Готово, коли всі профілі доступні й чітко розділені за типом.

## Етап 5. Каталог рецептів

Реалізувати каталог, пошук, категорії, фільтри, перетин профілів і сторінку рецепта на невеликому наборі fixtures.

Готово, коли фільтри та перетин покриті тестами.

## Етап 6. Розрахункове ядро закупівель

Реалізувати чисті функції масштабування, нормалізації, агрегації та походження внесків.

Готово, коли всі тести з логіки закупівель проходять.

## Етап 7. Інтерфейс закупівель

Реалізувати вибір порцій, додавання, видалення, розрахунок, pantry, purchased і копіювання.

Статус: завершено 2026-07-13. Стан навмисно лишається in-memory до Етапу 8.

Готово, коли повний сценарій працює на мобільному viewport.

## Етап 8. Локальне збереження і міграції

Зберігати обране, вибір, порції, закупівлі та переносимість. Додати версію схеми й безпечні міграції.

Статус: завершено 2026-07-13. Реалізовано localStorage v1, v0→v1, hydration,
autosave, signature policy та двоетапний reset.

Готово, коли перезавантаження і оновлення схеми не втрачають дані.

## Етап 9. Пілотна рецептурна партія

### Підетап 9A. Аудит кандидатів

Перевірити до 12 професійних або інституційних кандидатів до будь-якого
імпорту: фактично відкрити URL, встановити автора/відповідального видавця,
оцінити точність і відтворюваність, adaptation severity та сумісність із усіма
дев'ятьма профілями. Production-рецепти, ProductDefinition, demo-каталог і UI
не змінювати.

Статус: завершено 2026-07-13. Перевірено 11 напрямів і 12 кандидатів; 7
запропоновано `accept_for_9b`, 2 — `hold`, 3 — `reject`. Результат очікує
ручного погодження користувача.

Готово, коли створено кандидатське, джерельне та медичне досьє; кожний URL
відкрито; слабкі кандидати відхилено; production-код не змінено.

### Підетап 9B. Погоджений імпорт

Після окремого ручного погодження імпортувати лише прийняті рецепти за політикою
джерел. Для кожного заповнити checklist, нормалізувати дозволені одиниці,
створити потрібні ProductDefinition, показати адаптації та покрити scaling і
закупівельні розрахунки тестами. Не маскувати неперевірений рецепт статусом
`approved`.

Статус: завершено 2026-07-13 за окремим ручним погодженням. Імпортовано рівно
5 оригінальних рецептів C01, C02, C03, C05 і C06; C04/C07 лишилися hold;
production catalog, scaling, shopping, persistence та critical UI покрито
перевірками. Наступний крок — окремий аудит другого batch, не deploy.

### Підетап 9C. Аудит кандидатів Batch 02

Статус: завершено 2026-07-13. Перевірено 16 напрямів, shortlist містить 14
кандидатів із повними source і compatibility audits.

### Підетап 9D. Погоджений імпорт Batch 02

Статус: завершено 2026-07-13 за окремим ручним рішенням. Імпортовано рівно
B02-03, B02-04 і B02-08; каталог містить 8 рецептів. B02-08 є видимою
редакційною minor adaptation DIETA26. Інші кандидати Batch 02 не імпортовано.

### Підетап 9E. Аудит дорослих кандидатів Batch 03

Статус: завершено 2026-07-13. Перевірено 14 дорослих кандидатів з
інституційних і професійних джерел; створено candidate, source, compatibility
та окремий food-safety audit. Рішення: 4 `accept_for_decision`, 9 `hold`, 1
`reject`. За суворим FSA-критерієм жоден неповний chicken/egg endpoint не
переписано редакційно. Production-каталог лишився на 8 рецептах; імпорт, push і
deploy не виконувалися.

### Підетап 9F. Погоджений імпорт Batch 03

Статус: завершено 2026-07-13 за окремим ручним рішенням. Імпортовано рівно
B03-03, B03-04, B03-11 і B03-12 як `original`; каталог містить 12 рецептів.
B03-04 має редакційну нормалізацію до 2 порцій без кулінарної адаптації. Курячі
food-safety holds та решта Batch 03 не імпортовані. Наступний рекомендований
крок — окремий Batch 04, не deploy.

### Підетап 9G. Аудит кандидатів Batch 04

Статус: завершено 2026-07-13. Перевірено 12 дорослих professional/institutional
кандидатів і створено candidate, source, compatibility та food-safety audits.
Рішення: 6 `accept_for_decision`, 5 `hold`, 1 `reject`. Production-каталог
лишився на 12 рецептах; `src/`, UI, shopping, persistence, PWA і routes не
змінювалися. Наступний крок — окреме ручне погодження Batch 04, не імпорт і не
deploy.

### Підетап 9H. Погоджений імпорт Batch 04

Статус: завершено 2026-07-21 за окремим ручним рішенням. Імпортовано рівно
B04-01, B04-10, B04-11 і B04-12 як `original`; каталог містить 16 рецептів.
B04-08 має рішення `hold_duplicate_and_metric`, бо дублює C07; B04-09 —
`hold_for_metric_data`. Обидва не імпортовано. Наступні batch, push і deploy не
виконувалися.

### Підетап 9I. Аудит кандидатів Batch 05

Статус: завершено 2026-07-21. Фактично відкрито й перевірено рівно 12 нових
institutional Mayo Clinic recipe cards B05-01…B05-12. Створено candidate,
source та повний compatibility audit 12×9. Рішення: 3 `accept_for_9j`, 8
`hold_for_metric_data`, 1 `hold_for_safety_endpoint`, без rejects і duplicate
holds. Production-каталог лишився на 16 рецептах; код, ProductDefinition, UI та
persistence не змінювалися. Наступний крок — лише окремо санкціонований 9J, не
автоматичний імпорт, push або deploy.

### Підетап 9J. Погоджений імпорт Batch 05

Статус: завершено 2026-07-22 за окремим ручним рішенням. Імпортовано рівно
B05-05, B05-08 і B05-10 як `original` без adaptations; каталог містить 19
рецептів. Дев’ять інших кандидатів Batch 05 лишилися на попередніх hold.
Перевірено source attribution, compatibility 9/9, exact conversions, scaling,
shopping aggregation, persistence і detail routes. Catalog marker —
`production-catalog-2026-07-22-batch-05`. Batch 06, push і deploy не
виконувалися.

### Підетап 9K. Документальне дослідження Batch 06

Статус: завершено 2026-07-24. Фактично відкрито й перевірено рівно 12 нових
recipe cards B06-01…B06-12 з NHS Healthier Families і Mayo Clinic. Створено
candidate/source audits і повну compatibility-матрицю 12×9. Рішення: B06-01,
B06-04, B06-07 і B06-10 — `accept_for_9l`; B06-02/03/05/06 —
`hold_for_metric_data`; B06-08/09/11/12 — `hold_for_safety_endpoint`.
Duplicates і rejects відсутні. Production-каталог лишився на 19 рецептах; code,
ProductDefinition, UI, shopping, persistence і tests не змінювалися.

### Підетап 9L. Ручне рішення щодо Batch 06

Статус: завершено 2026-07-24 за окремим ручним рішенням. Імпортовано лише
B06-01, B06-04, B06-07 і B06-10 як `original` без adaptations; каталог містить
23 рецепти. Вісім hold-кандидатів не імпортовано. Перевірено canonical sources,
compatibility 9/9, exact conversions, scaling, shopping, persistence і detail
routes. Catalog marker — `production-catalog-2026-07-24-batch-06`. Batch 07,
push і deploy не виконувалися.

### Підетап 9M. Документальне дослідження Batch 07

Статус: завершено 2026-07-24. Виконано gap analysis чинних 23 production-рецептів
і перевірено рівно 12 canonical candidates B07-01…B07-12. Створено три
документи Batch 07 з source-native quantities, metric/yield/safety audit,
duplicate review, potential products і compatibility-матрицею 12×9.

Рішення: B07-07, B07-08 і B07-09 — `accept_for_9n`; сім кандидатів —
`hold_for_metric_data`; B07-01 — `reject_duplicate`; B07-06 — `reject`.
Production-каталог лишився на 23 рецептах, marker не змінено. 9N, Batch 08,
code, ProductDefinition, registry, UI, PWA, push і deploy не виконувалися.

### Підетап 9N. Погоджений імпорт Batch 07

Статус: завершено 2026-07-24 за окремим ручним рішенням. Імпортовано лише
B07-07, B07-08 і B07-09 як `original` без adaptations; каталог містить 26
рецептів. Дев’ять hold/reject-кандидатів не імпортовано. Перевірено canonical
sources, compatibility 9/9, exact conversions, scaling, shopping, source
registry, persistence і detail routes. Catalog marker —
`production-catalog-2026-07-24-batch-07`; persistence schema лишилася v1.
Наступний окремий етап — документальне дослідження Batch 08. Його не розпочато;
файли й candidates Batch 08 не створювалися, push і deploy не виконувалися.

### Підетап 9O. Документальне дослідження Batch 08

Статус: завершено 2026-07-24. Після duplicate gate безпосередньо відкрито й
перевірено рівно 12 нових Mayo Clinic canonical cards B08-01…B08-12. Створено
candidate/source audits і повну compatibility-матрицю 12×9 із source-native
quantities, yield, process materials, metric/safety blockers та одним рішенням
на кандидата.

Рішення: B08-03, B08-10 і B08-11 — `accept_for_9p`; сім кандидатів —
`hold_for_metric_data`; B08-01 і B08-02 — `reject`; duplicate candidates
відсутні. Production-каталог лишився на 26 рецептах, marker —
`production-catalog-2026-07-24-batch-07`, persistence schema — v1. Code,
ProductDefinition, source registry, UI, routes, PWA, push і deploy не
змінювалися. Наступний крок — лише окремо санкціонований 9P.

### Підетап 9P. Погоджений імпорт Batch 08

Статус: завершено 2026-07-24 за окремим ручним рішенням. Імпортовано лише
B08-03, B08-10 і B08-11 як `original` без adaptations; каталог містить 29
рецептів. Дев’ять hold/reject-кандидатів не імпортовано. Перевірено canonical
sources, source-native quantities, два poultry safety endpoints, explicit beet
branch, process water, measured optional liqueur, scaling, shopping і повні
compatibility matrices 27/27.

Catalog marker — `production-catalog-2026-07-24-batch-08`; persistence schema
лишилася v1, а збережений marker Batch 07 визначається чинним механізмом як
stale. Calculation core, shopping logic, UI, routes, PWA і service worker не
змінювалися. Push і deploy не виконувалися; Batch 09 не розпочато.

Етап 9 готовий, коли погоджені джерела відкриваються, production-дані валідні,
адаптації видимі, а розрахунки та критичні сценарії протестовані.

### Підетап 9Q. Документальне дослідження Batch 09

Статус: завершено 2026-07-24. Для каталогу з 29 production-рецептів виконано
gap analysis і безпосередньо відкрито рівно 12 нових canonical recipe cards
B09-01…B09-12 від NHS Healthier Families і Mayo Clinic. Створено candidate і
source audits та повну compatibility-матрицю 12×9 (108/108).

Рішення: B09-01, B09-02, B09-04 і B09-12 — `accept_for_9r`; вісім кандидатів —
`hold_for_metric_data`; duplicate candidates і rejects відсутні.
Production-каталог лишився на 29 рецептах, marker —
`production-catalog-2026-07-24-batch-08`, persistence schema — v1. Code,
ProductDefinition, source registry, calculation, shopping, UI, routes, PWA,
push і deploy не змінювалися. Наступний крок — лише окремо санкціонований 9R.

### Підетап 9R. Production-імпорт Batch 09

Статус: завершено 2026-07-24. Імпортовано лише погоджені B09-01, B09-02,
B09-04 і B09-12 як `original` без adaptations; вісім
`hold_for_metric_data` не імпортовано. Додано чотири canonical NHS source
records, мінімальні ProductDefinition і повні compatibility matrices 36/36
без переоцінювання.

Production-каталог містить рівно 33 рецепти зі збереженим порядком попередніх
29; marker — `production-catalog-2026-07-24-batch-09`, persistence schema —
v1. Catalog/detail/search, scaling, shopping aggregation, optional policy,
marker staleness і persistence/reload покрито тестами. Production build, lint,
format, 14 files / 197 tests, HTTP smoke та mobile QA 390×844 успішні.
Calculation core, UI implementation, routes, PWA, service worker і research
documents не змінювалися. Push і deploy не виконувалися; Batch 10 не
розпочато.

### Підетап 9S. Документальне дослідження Recipe Batch 10

Статус: завершено 2026-07-25. Для 33 production recipes виконано фактичний
gap analysis: немає vegetarian mains, переважають 12 chicken/fish mains і 6
soups, а snack/drink/bakery представлені по одному. Напряму перевірено 12
унікальних NHS Healthier Families canonical cards B10-01…B10-12, їх
source-native quantities, yield, process, branches, endpoints та дублікати.

Рішення: B10-01, B10-02, B10-03 і B10-07 — `accept_for_9t`; B10-04,
B10-05, B10-06, B10-08, B10-09, B10-10, B10-11 і B10-12 —
`hold_for_metric_data`; `reject_duplicate` і `reject` — 0. Shortlist 9T точно
дорівнює чотирьом accepts. Duplicate audit: 12 унікальних ID/URL, 0 exact і 0
functional matches із Batch 01–09/production. Compatibility coverage —
108/108.

Production count лишився 33; marker —
`production-catalog-2026-07-24-batch-09`, persistence schema — v1. Production
catalog/code, ProductDefinition, source registry, calculation, shopping,
persistence, tests, UI, routes та PWA не змінювалися. Push і deploy не
виконувалися. Наступний незавершений production-етап — окремо санкціонований
9T; його не розпочато.

### Підетап 9T. Production-імпорт Recipe Batch 10

Статус: завершено 2026-07-25. Імпортовано лише погоджені B10-01, B10-02,
B10-03 і B10-07 як `original` без adaptations; вісім
`hold_for_metric_data` не імпортовано. Додано чотири canonical NHS source
records, 10 мінімальних ProductDefinition і повні compatibility matrices
36/36 без переоцінювання.

Production-каталог містить рівно 37 recipes зі збереженим порядком попередніх
33; marker — `production-catalog-2026-07-25-batch-10`, persistence schema —
v1. Catalog/detail/filter, scaling, shopping aggregation, optional policy,
marker staleness і persistence/reload покрито тестами. Production build, lint,
format, typecheck, 14 files / 202 tests і mobile QA 390×844 успішні.
Calculation/shopping semantics, UI implementation, routes, PWA, service worker
і research documents не змінювалися. Push і deploy не виконувалися; Batch 11
не розпочато.

### Підетап 9U. Документальне дослідження Recipe Batch 11

Статус: завершено 2026-07-25. Для чинних 37 production recipes перераховано
gap analysis: 13 main, але лише 1 vegetarian проти 7 fish і 5 chicken; 3 side
та по 1 snack/drink/bakery; tofu, bulgur і pulse snack відсутні. Structural
diet coverage підтверджено 333/333, але №5п і НЯК-загострення не мають
production `compatible`.

Безпосередньо перевірено рівно 12 нових institutional canonical cards
B11-01…B11-12 від MedlinePlus/NLM (Food Hero) та University of Maine
Cooperative Extension. Рішення: B11-01, B11-02 і B11-03 — `accept`;
B11-04…B11-12 — `hold`; `reject` — 0. Shortlist точно дорівнює трьом accepts.
Duplicate audit проти 37 production recipes і Batch 01–10: 12 унікальних
IDs/URLs, 0 exact/redirect/mirror/prior-candidate і 0 functional duplicates.
Compatibility coverage — 108/108 з окремим rationale кожної клітинки.

Production count лишився 37; marker —
`production-catalog-2026-07-25-batch-10`, persistence schema — v1. Production
catalog/code, ProductDefinition, source registry, schemas, diet profiles,
calculation, shopping, persistence, tests, UI, routes, PWA і configuration не
змінювалися. Production-імпорт Batch 11, Batch 12, push і deploy не
розпочиналися. Наступним може бути лише окремо санкціонований production-імпорт
прийнятих кандидатів Batch 11.

### Підетап 9V. Production-імпорт Recipe Batch 11

Статус: завершено 2026-07-25. Імпортовано лише B11-01, B11-02 і B11-03 як
`original` без adaptations; B11-04…B11-12 зі статусом `hold` не імпортовано.
Canonical MedlinePlus cards повторно перевірено; source-native yield,
serving size, quantities, temperature, endpoints, cooling і storage
збережено. B11-03 лишив повну залежність medium/large/extra-large =
9/12/15 хвилин та негайне охолодження.

Додано три per-recipe source records і три мінімальні недубльовані
ProductDefinition: `parsnip`, `vegetable-oil`, `potato-baking-large`; решту
products повторно використано за семантичною тотожністю. Production-каталог
містить рівно 40 recipes зі збереженим порядком попередніх 37. Compatibility
Batch 11 — 27/27, total — 360/360. Marker —
`production-catalog-2026-07-25-batch-11`, persistence schema — v1.

Formatter, `format:check`, lint, typecheck, 14 files / 207 tests, production
build, PWA precache та mobile QA 390×844 успішні. Відомий Vite warning про
chunk понад 500 kB лишився non-blocking. Schemas, diet profiles,
calculation/shopping semantics, storage key, UI implementation, routes, PWA
та service worker не змінювалися. Batch 12, push і deploy не виконувалися.
Наступним може бути лише окремо санкціоноване документальне дослідження Batch
12.

### Підетап 9W. Документальне дослідження Recipe Batch 12

Статус: завершено 2026-07-25. На чинних 40 production recipes перераховано
gap analysis: 13 main, 8 breakfast, 6 soup, по 5 dessert/side і по 1
snack/drink/bakery; vegetarian/chicken/fish = 28/5/7, але серед main лише 1
vegetarian, а legume/tofu-led production відсутній. №5п і
НЯК-загострення не мають жодного production `compatible`; coverage —
360/360.

Безпосередньо перевірено рівно 12 нових canonical cards B12-01…B12-12:
11 MedlinePlus/NLM і 1 King Arthur Baking. Рішення: B12-06 — `accept`;
решта 11 — `hold` із точними fidelity blockers; `reject` — 0. Shortlist
містить лише B12-06. Duplicate audit проти 40 production recipes, source
registry та Batch 01–11: 12 unique IDs/URLs/identities, 0 exact,
redirect/mirror, prior-card або functional duplicates. Research
compatibility — 108/108, C/I/N = 15/41/52.

Production count лишився 40; marker —
`production-catalog-2026-07-25-batch-11`, persistence schema — v1.
Production catalog, ProductDefinition/source registry, schemas, diet
profiles, code, tests, calculation/shopping, persistence, UI, routes, PWA,
configuration і dependencies не змінювалися. Production-імпорт Batch 12,
research Batch 13, push і deploy не виконувалися. Наступним може бути лише
окремо санкціонований production-імпорт прийнятого кандидата Batch 12.

### Підетап 9X. Production-імпорт Recipe Batch 12

Статус: завершено 2026-07-25. Canonical MedlinePlus/Food Hero card B12-06
повторно відкрито та звірено з research audit. Append-only імпортовано лише
«Яблучні сендвічі» (`recipe-apple-sandwiches-medlineplus`,
`yabluchni-sendvichi`): 2 порції, 3 source-authored ingredients, 10 хвилин
підготовки, без термічної обробки, шість пар скибок і refrigeration протягом
2 годин. Редакційних адаптацій немає.

Додано один canonical source record. ProductDefinition `apple` повторно
використано; додано мінімальні `peanut-butter` і `raisins`, причому generic
raisins збережено окремо від mass-based `sultanas`. Усі 9 research
compatibility decisions перенесено без зміни: N/I/N/I/N/C/I/N/I.

Production count — 41, compatibility — 369/369; порядок попередніх 40
рецептів збережено, усі 11 `hold` кандидатів Batch 12 відсутні. Marker —
`production-catalog-2026-07-25-batch-12`, persistence schema — v1, storage
key не змінено. Format, lint, typecheck, 14 test files / 213 tests, production
build, PWA precache та mobile QA 390×844 успішні. Research Batch 13, push і
deploy не виконувалися. Наступним може бути лише окремо санкціоноване
документальне дослідження Recipe Batch 13.

### Підетап 9Y. Документальне дослідження Recipe Batch 13

Статус: завершено 2026-07-26. Для чинних 41 production recipe перераховано
gap analysis: 13 main, 8 breakfast, 6 soup, по 5 dessert/side, 2 snack і по 1
drink/bakery; vegetarian/chicken/fish = 29/5/7, але серед main лише 1
vegetarian, а legume/tofu-led production відсутній. №5п і
НЯК-загострення мають 0 production `compatible`; coverage — 369/369.

Безпосередньо перевірено рівно 12 нових canonical Food Hero/MedlinePlus cards
B13-01…B13-12: 7 main, 6 vegetarian main, 6 legume-led і 2 tofu-led.
Рішення: B13-02 — `accept`; решта 11 — `hold` із точними fidelity blockers;
`reject` — 0. Shortlist містить лише B13-02. Duplicate audit проти 41
production recipe, source registry та Batch 01–12: 12 unique IDs/URLs/
identities, 0 exact, redirect/mirror, prior-card або functional duplicates.
Research compatibility — 108/108, C/I/N = 14/47/47.

Production count лишився 41; compatibility — 369/369; marker —
`production-catalog-2026-07-25-batch-12`; persistence schema — v1. Production
catalog, ProductDefinition/source registry, schemas, diet profiles, code,
tests, calculation/shopping, persistence, UI, routes, PWA, configuration і
dependencies не змінювалися. Production-імпорт Batch 13, research Batch 14,
push і deploy не виконувалися. Наступним може бути лише окремо санкціонований
production-імпорт прийнятого кандидата Batch 13.

### Підетап 9Z. Production-імпорт Recipe Batch 13

Статус: завершено 2026-07-26. Canonical MedlinePlus/Food Hero card B13-02
`Tofu Banana Pudding` повторно відкрито та звірено з research audit. Append-only
імпортовано лише «Банановий пудинг із тофу»
(`recipe-tofu-banana-pudding-medlineplus`, `bananovyi-pudynh-iz-tofu`) як
`original` без adaptations: 7 порцій по 120 г, 15 хвилин, чотири обов’язкові
source ingredients, гладка консистенція й охолодження. B13-01 і B13-03…B13-12
зі статусом `hold` не імпортовано.

Повторно використано `banana-ripe` і `sugar-granulated`; додано мінімальні
недубльовані `tofu-silken` і `vanilla-unspecified`. Source registry отримав
рівно один institutional-verified MedlinePlus record. Усі дев’ять research
compatibility decisions перенесено без переоцінювання: C/C/I/C/N/C/C/I/I.

Production-каталог містить рівно 42 recipes, compatibility — 378/378; порядок
і вміст попередніх 41 рецептів та старих 369 compatibility entries збережено.
Marker — `production-catalog-2026-07-26-batch-13`, persistence schema — v1,
storage key і shopping semantics не змінено. Старий Batch 12 state гідратується
зі збереженням selections, servings, optional policy та pantry/purchased marks;
calculated state стає stale за чинною marker logic. Research Batch 14, push і
deploy не виконувалися.

### Підетап 9AA. Документальне дослідження Recipe Batch 14

Статус: завершено 2026-07-26. Для чинних 42 production recipes перераховано
gap analysis: 13 main, 8 breakfast, по 6 soup/dessert, 5 side, 2 snack і по 1
drink/bakery; vegetarian/chicken/fish = 30/5/7, але vegetarian main лише 1,
legume-led main і tofu-led main — 0. №5п і НЯК-загострення мають 0 production
`compatible`; coverage — 378/378.

Безпосередньо відкрито 12 нових NHS Healthier Families canonical cards
B14-01…B14-12: усі vegetarian, 10 main/soup-main, 8 legume-led і 2
tofu/soy-led. Рішення: B14-03 `Egg shakshuka` — `accept`; решта 11 — `hold`
через точні fidelity blockers; `reject` — 0. Shortlist містить лише B14-03.
Duplicate audit проти 42 production recipes, source registry та Batch 01–13:
12 unique IDs/URLs/identities, 0 exact, redirect/mirror, prior-card або
functional duplicates. Research compatibility — 108/108, C/I/N = 5/47/56.

Production count лишився 42; compatibility — 378/378; marker —
`production-catalog-2026-07-26-batch-13`; persistence schema — v1. Production
catalog, ProductDefinition/source registry, schemas, code, tests,
calculation/shopping, persistence, UI, routes, PWA, configuration і dependencies
не змінювалися. Наступний етап — лише окремо санкціонований production import
Recipe Batch 14; Research Batch 15, push і deploy не розпочиналися.

### Підетап 9AB. Production-імпорт Recipe Batch 14

Статус: завершено 2026-07-27. Canonical NHS Healthier Families card B14-03
`Egg shakshuka` повторно відкрито й звірено. Append-only імпортовано лише
«Шакшука з нутом, шпинатом і яйцями» (`recipe-egg-shakshuka-nhs`,
`shakshuka-z-nutom-shpynatom-i-yaitsiamy`) як `original` без adaptations:
4 порції, 15/30 хв, 15 source ingredients, густий соус, розм’якшений нут і
схоплені білки. B14-01/B14-02/B14-04…B14-12 зі статусом `hold` не імпортовано.

Повторно використано 12 ProductDefinition; додано 3 недубльовані definitions
для tinned chopped tomatoes, drained tinned chickpeas і spinach та один
institutional-verified NHS RecipeSource. Compatibility перенесено без зміни:
N/N/N/I/I/N/N/N/I.

Production count — 43, compatibility — 387/387; попередні 42 recipes і 378
compatibility entries збережено. Marker —
`production-catalog-2026-07-27-batch-14`, persistence schema — v1; storage key,
shopping semantics і UI не змінено. Format, lint, typecheck, full tests,
production build, PWA precache та mobile/offline QA 390×844 успішні. Відомий
chunk warning 637.12 kB лишився non-blocking. Research Batch 15, push і deploy
не виконувалися. Наступним може бути лише окремо санкціоноване документальне
дослідження Recipe Batch 15.

### Підетап 9AC. Документальне дослідження Recipe Batch 15

Статус: завершено 2026-07-27. Для чинних 43 production recipes фактично
перераховано gap analysis: 14 main, 8 breakfast, по 6 soup/dessert, 5 side,
2 snack і по 1 drink/bakery; vegetarian/chicken/fish = 31/5/7. Vegetarian
main — 2, але є лише одна mixed chickpea/egg formula та 0 tofu/soy-led main.
№5п і НЯК-загострення мають 0 production `compatible`; coverage — 387/387.

Після institutional-first пошуку й documented переходу до professional
first-party sources відкрито 12 нових canonical cards B15-01…B15-12:
MedlinePlus/Food Hero, Great British Chefs і Good Food. Рішення: B15-03
`Uguisu tofu` — `accept`; 10 — `hold` через exact fidelity blockers; B15-12
— `reject`, бо canonical tofu curry не містить quantity tofu. Shortlist
містить лише B15-03: serves 4, exact metric formula, dashi 65°C/1 h,
steam oven 85°C/25 min, cooked-through endpoint. Research compatibility —
9/9, I/C/I/C/C/N/I/I/I.

Duplicate audit проти 43 production recipes, source registry, Batch 01–14 і
11 `hold` Batch 14: 12 unique IDs/URLs/identities, 0 exact, redirect/mirror,
prior-card або functional duplicates. Production count лишився 43,
compatibility — 387/387, marker —
`production-catalog-2026-07-27-batch-14`, persistence schema — v1.
Production data/code, ProductDefinition/RecipeSource registry, tests, UI,
shopping, persistence і PWA не змінювалися. Наступним може бути лише окремо
санкціонований production import Recipe Batch 15 для B15-03; push, deploy і
Research Batch 16 не виконувалися.

### Підетап 9AD. Production-імпорт Recipe Batch 15

Статус: завершено 2026-07-27. Canonical Great British Chefs card B15-03
`Uguisu tofu` повторно відкрито й звірено. Append-only імпортовано лише
«Паровий яєчний тофу з едамаме» (`recipe-uguisu-tofu-gbc`,
`parovyi-yaiechnyi-tofu-z-edamame`) як `original` без adaptations: 4 порції,
1 год 45 хв, dashi 65°C/1 год, steam oven 85°C/100% steam/25 хв,
160 ml dashi, 50 g edamame paste і cooked-through endpoint. Publisher —
Great British Chefs, author — Hideki Hiwatashi, canonical URL —
<https://www.greatbritishchefs.com/recipes/egg-tofu-recipe>. Десять `hold` і
один `reject` Batch 15 не імпортовано.

Повторно використано ProductDefinition `egg`, `water`, `salt`; source-native
units `l` і `pinch` додано до allowed units точних existing identities.
Додано п’ять definitions: `soy-sauce-light`, `mirin`, `kombu`,
`shiitake-dried`, `edamame`, а також один `professional_verified` source
`gbc-uguisu-tofu`; existing RecipeSource не перевикористовувалися. Усі дев’ять
research compatibility decisions перенесено без змін: I/C/I/C/C/N/I/I/I.

Production count — 44, compatibility — 396/396; структурне порівняння з
початковим commit підтвердило незмінність попередніх 43 recipes і 387
compatibility entries. Marker —
`production-catalog-2026-07-27-batch-15`, persistence schema — v1; storage
key, hydration і shopping semantics не змінено. Format, lint, 14 test files /
226 tests, typecheck/build, PWA precache і mobile/offline QA 390×844 успішні.
Відомий chunk warning 644.44 kB non-blocking. Наступним може бути лише окремо
санкціоноване дослідження Recipe Batch 16; push і deploy не виконувалися.

### Підетап 9AE. Документальне дослідження Recipe Batch 16

Статус: завершено 2026-07-27. На baseline 44 production recipes і 396/396
compatibility records перераховано category/protein/technology gaps та
production compatibility. Каталог має 14 main, 8 breakfast, по 6
soup/dessert/side, 2 snack і по 1 drink/bakery; vegetarian/chicken/fish =
32/5/7. Серед main є 2 vegetarian, одна mixed chickpea/egg-led formula,
0 strict legume-only і 0 tofu/soy-led. №5п і НЯК-загострення мають
0 production `compatible`.

Перевірено 12 нових canonical cards UCLH, Food Network і OSU Wexner Medical
Center. Рішення: 5 `accept`, 6 `hold`, 1 `reject`. Shortlist:
B16-01 Mango and Banana Smoothie, B16-02 Avocado and Pineapple Smoothie,
B16-03 Beetroot, Apple and Ginger Smoothie, B16-04 Spiced Peach and Yoghurt
Smoothie та B16-08 Basic Polenta. Матриця shortlist заповнена 45/45;
C/I/N = 12/26/7. B16-08 уперше дає research-ready `compatible` для №5п і
НЯК-загострення.

Duplicate audit проти production, source registry і попередніх research
batches не виявив exact, redirect/mirror, prior-card або functional
duplicates. Старі hold-картки не перенумеровано. Production data/code,
ProductDefinition/RecipeSource registry, tests, UI, shopping, persistence і
PWA не змінено: 44 recipes, 396/396 compatibility, marker
`production-catalog-2026-07-27-batch-15`, schema v1. Наступний крок — лише
окремо санкціонований production import Recipe Batch 16 для п’яти `accept`;
не імпортувати `hold`/`reject`, не починати Research Batch 17, push або deploy.

### Підетап 9AF. Production-імпорт Recipe Batch 16

Статус: завершено 2026-07-27. Append-only імпортовано п’ять accepts у research
порядку: чотири однопорційні UCLH smoothies B16-01…B16-04 та Food
Network/Giada B16-08 Basic Polenta на 6 порцій. Усі рецепти `original`, exact
source quantities/yields/endpoints збережено, adaptations відсутні; 6 `hold`
і 1 `reject` не імпортовано.

Додано 8 нових ProductDefinition, повторно використано 8; лише три existing
identities отримали source-required unit `g`. Solid cup→g не застосовано.
Додано 2 RecipeSource для двох accepted canonical URL; research загалом
перевірив рівно 3 distinct canonical URL. Перенесено 45/45 compatibility
cells без переоцінювання. Production totals — 49 recipes і 441/441;
B16-08 створив перші `compatible` для №5п і НЯК-загострення, прямо зберігши
source-original несолоне вершкове масло.

Структурне порівняння підтвердило незмінність попередніх 44 recipes і 396
compatibility entries. Marker — `production-catalog-2026-07-27-batch-16`;
persistence schema v1 і storage key незмінні. Format, lint, 14 test files / 232
tests, typecheck/build, catalog integrity, deterministic comparison і PWA
precache успішні; mobile/offline QA коректно пропущено для append-only data
import без regression. Research Batch 17, push і deploy не виконувалися.

### Підетап 9AG. Документальне дослідження Recipe Batch 17

Статус: завершено 2026-07-27. На baseline 49 production recipes і 441/441
compatibility records перераховано category/dietary-direction gaps: main 14,
breakfast 8, soup 6, dessert 6, side 7, snack 2, drink 5, bakery 1;
vegetarian/chicken/fish = 37/5/7. Vegetarian main = 2, strict-legume-led main
= 0. Для усунення старої неоднозначності tofu/soy тепер звітується з двома
знаменниками: 0 tofu/soy-led `main`, 2 tofu/soy-led recipes catalog-wide
(dessert tofu-banana pudding і side egg-tofu/edamame).

Перевірено 12 нових institutional canonical recipe identities на 8 distinct
URL MSK, CHOC, UW Medicine і Leeds Teaching Hospitals NHS Trust. Рішення:
1 `accept`, 11 `hold`, 0 `reject`. Shortlist — B17-08 Banana Bread Muffins;
prospective matrix 9/9, C/I/N = 1/6/2, vector I/I/N/I/N/C/I/I/I. Кандидат
має окрему low-fibre breakfast/bakery цінність, але не створює другого C для
№5п або НЯК-загострення. Hold cards не імпортувати без прямо названого нового
canonical evidence.

Production data/code, ProductDefinition/RecipeSource registry, tests, UI,
shopping, persistence і PWA не змінено: 49 recipes, 441/441 compatibility,
marker `production-catalog-2026-07-27-batch-16`, schema v1 і storage key
`dieta26.shopping.v1`. Наступний крок — лише окремо санкціонований production
import Recipe Batch 17 для B17-08; Research Batch 18, push і deploy не
розпочинати.

### Підетап 9AH. Production-імпорт Recipe Batch 17

Статус: завершено 2026-07-27. Append-only імпортовано лише accepted B17-08
Banana Bread Muffins як `recipe-banana-bread-muffins-msk` /
`bananovi-mafiny-msk` / «Бананові мафіни» у `bakery`. Source-original 12
порцій, 12 інгредієнтів, `cup`/`tsp`/`piece`, 177°C, 20–25 хвилин і подвійний
golden + clean-toothpick endpoint збережено без adaptations. 11 hold cards не
імпортовано.

Повторно використано 7 exact ProductDefinition; додано 5 exact identities.
Лише `butter` і `brown-sugar` розширено source-required `cup`; unit schema,
shopping normalization і copy label підтримують cup без масової конвертації.
Додано одну `institutional_verified` RecipeSource MSK. Перенесено 9/9
compatibility cells I/I/N/I/N/C/I/I/I без переоцінювання.

Production totals — 50 recipes і 450/450. Final C/I/N: №4 7/14/29,
№5 13/28/9, №5п 1/20/29, №8 18/27/5, №9 12/27/11, №10 27/10/13,
№12 10/20/20, НЯК-загострення 1/16/33, НЯК-ремісія 4/46/0. Categories:
main 14, breakfast 8, soup 6, dessert 6, side 7, snack 2, drink 5, bakery 2;
vegetarian/chicken/fish = 38/5/7.

Structural fingerprints підтвердили незмінність попередніх 49 recipes, 441
compatibility records і всіх старих RecipeSource. Marker —
`production-catalog-2026-07-27-batch-17`; persistence schema v1 і storage key
`dieta26.shopping.v1` незмінні. Format, lint, 14 files / 239 tests,
typecheck/build, catalog integrity та PWA precache 10 entries / 680,99 KiB
успішні; mobile/offline QA пропущено для append-only import без regression
signal. Research Batch 18, push, deploy і persistence migration не виконано.

### Підетап 9AI. Документальне дослідження Recipe Batch 18

Статус: завершено 2026-07-27. На baseline 50 production recipes і 450/450
compatibility records перераховано categories, vegetarian/chicken/fish,
vegetarian/legume/tofu main gaps, tofu/soy catalog-wide та всі дев’ять C/I/N
profiles. №5п і НЯК-загострення мають по одному production C, обидва лише у
`side`; vegetarian main = 2/14, strict-legume-led = 0/14, tofu/soy-led main =
0/14, tofu/soy catalog-wide = 2/50.

Перевірено 12 нових source-original identities на 11 canonical URL Texas A&M
AgriLife Extension, NHS, UCLA Health, MSK, Mayo Clinic і USC. Рішення:
3 `accept`, 9 `hold`, 0 `reject`. Shortlist: B18-01 Rice Porridge, B18-03
Scrambly Eggs on Muffins, B18-07 Lime and Coconut Chicken. Prospective matrix
27/27; C/I/N = 8/14/5. Лише B18-01 дає новий C для №5п (але не flare) і міг
би створити перший compatible `breakfast` цього профілю.

Duplicate audit не перенумерував старі North Tees holds і відсіяв existing
NHS/Mayo production recipes. Production data/code, ProductDefinition,
RecipeSource registry, tests, UI, shopping, persistence і PWA не змінено:
50 recipes, 450/450 compatibility, marker
`production-catalog-2026-07-27-batch-17`, schema v1 і storage key
`dieta26.shopping.v1`. Наступним може бути лише окремо санкціонований
Production Recipe Batch 18 для трьох accepts; Research Batch 19, push і deploy
не починати.

### Підетап 9AJ. Production-імпорт Recipe Batch 18

Статус: завершено 2026-07-28. Append-only імпортовано B18-01 Rice Porridge,
B18-03 Scrambly Eggs on Muffins і B18-07 Lime and Coconut Chicken як
`recipe-rice-porridge-tamu`, `recipe-scrambly-eggs-muffin-nhs` і
`recipe-lime-coconut-chicken-msk`. Exact source yields 8/1/4, quantities,
process endpoints та research compatibility vectors збережено; усі recipes
`original`, adaptations відсутні. Дев’ять hold candidates не імпортовано.

Додано 11 exact ProductDefinition, reused 11. Лише `water` розширено на
`cup`/`tbsp`, `milk-whole` на `tbsp`, `milk-low-fat` на `cup`; conversion між
mass і volume не виконувалася. Додано дві `institutional_verified` sources
Texas A&M AgriLife Extension і NHS; existing `msk-low-fiber-diet` reused exact.

Production totals — 53 recipes і 477/477. Categories: main 15, breakfast 10,
soup 6, dessert 6, side 7, snack 2, drink 5, bakery 2;
vegetarian/chicken/fish = 40/6/7. Final C/I/N: №4 7/16/30, №5 14/30/9,
№5п 2/21/30, №8 20/28/5, №9 13/29/11, №10 28/11/14, №12 11/21/21,
НЯК-загострення 1/18/34, НЯК-ремісія 5/48/0. B18-01 створив другий C для №5п
і перший compatible breakfast; flare C лишився 1 та лише у side.

Structural fingerprints підтвердили незмінність previous 50 recipes, 450
compatibility records, усіх старих sources і всіх products крім трьох exact
allowed-unit expansions. Marker — `production-catalog-2026-07-27-batch-18`;
persistence schema v1 і storage key `dieta26.shopping.v1` незмінні. Format,
lint, 14 files / 243 tests, typecheck/build, catalog integrity і PWA precache
10 entries / 698.59 KiB успішні; mobile/offline QA пропущено для append-only
data import без regression signal. Production Batch 18 завершено. Research
Batch 19, push, deploy і persistence migration не виконувалися.

### Підетап 9AK. Документальне дослідження Recipe Batch 19

Статус: завершено 2026-07-28. На baseline 53 production recipes і 477/477
compatibility records перераховано categories, dietary directions,
vegetarian/legume/tofu main gaps, tofu/soy catalog-wide та всі дев’ять C/I/N
profiles. №5п має 2 production C (`side` і `breakfast`), але жодного у `soup`
чи `main`; НЯК-загострення має лише 1 C і лише у `side`.

Перевірено 11 нових recipe identities на 11 canonical URL USDA MyPlate,
NIH/NLM MedlinePlus, NHLBI та NHS. Рішення: 1 `accept`, 9 `hold`, 1 `reject`.
Shortlist — B19-02 Easy Chicken and Dumplings; prospective matrix 9/9,
C/I/N = 3/5/1, vector I/C/I/C/C/N/I/I/I. Exact formula є source-complete,
але не додає C для №5п або НЯК-загострення; primary clinical gap не закрито.

Duplicate audit відсіяв production і prior-batch identities до нумерації та
не recycled unresolved holds. Production data/code, ProductDefinition,
RecipeSource registry, tests, UI, shopping, persistence і PWA не змінено:
53 recipes, 477/477 compatibility, marker
`production-catalog-2026-07-27-batch-18`, schema v1 і storage key
`dieta26.shopping.v1`. Наступним може бути лише окремо санкціонований
Production Recipe Batch 19 для B19-02; Research Batch 20, push і deploy не
починати.

### Підетап 9AL. Production-імпорт Recipe Batch 19

Статус: завершено 2026-07-28. Append-only імпортовано лише accepted B19-02
Easy Chicken and Dumplings як `recipe-easy-chicken-dumplings-myplate` /
`prostyi-kuriachyi-sup-z-kliotskamy` / «Простий курячий суп із кльоцками».
Збережено source-original formula, 2 порції приблизно по 257 г, 4 кльоцки
загалом / по 2 на порцію, exact quantities, omitted optional soup salt і
covered 15-minute
endpoint; hold/reject candidates не імпортовано.

Додано один exact ProductDefinition `cooked-chicken-diced-unspecified` і одну
`institutional_verified` USDA MyPlate source. Reused 7 products; лише
`all-purpose-flour` та `chicken-broth-reduced-sodium` отримали exact `cup`.
Mass↔volume conversion, formula adaptations і duplicate products відсутні.
Compatibility vector перенесено без reclassification: I/C/I/C/C/N/I/I/I.

Production totals — 54 recipes і 486/486. Categories: main 15, breakfast 10,
soup 7, dessert 6, side 7, snack 2, drink 5, bakery 2;
vegetarian/chicken/fish = 40/7/7. Final C/I/N: №4 7/17/30, №5 15/30/9,
№5п 2/22/30, №8 21/28/5, №9 14/29/11, №10 28/11/15, №12 11/22/21,
НЯК-загострення 1/19/34, НЯК-ремісія 5/49/0. №5п лишився з 2 C, flare з 1 C;
compatible soup для обох немає.

Marker — `production-catalog-2026-07-28-batch-19`; persistence schema v1 і
storage key `dieta26.shopping.v1` незмінні. Format, lint, targeted 97 tests,
full 14 files / 247 tests, production build, integrity і PWA precache успішні.
Research Batch 20, push, deploy і persistence migration не виконувалися.

### Підетап 9AM. Документальне дослідження Recipe Batch 20

Статус: виправлено 2026-07-28 після duplicate re-audit. На baseline 54
production recipes і 486/486 compatibility records з production data
підтверджено categories та всі 9 C/I/N profiles. №5п має 2 C,
НЯК-загострення 1 C; compatible `soup` немає в жодного критичного profile.

Первинний Batch 20 мав duplicate-detection failure: B20-01 Easy Carrot Soup є
exact B02-04 / production `recipe-easy-carrot-soup-nhs`. Рішення виправлено з
`accept` на `reject`; invalid prospective vector I/I/I/C/I/N/I/I/I збережено
лише як audit trail. Existing vector N/I/N/C/I/C/I/N/I і exact 500 g production
quantity не змінено; canonical 8 carrots/about 500 g discrepancy потребує
окремого re-audit.

Replacement B20-13 Creamy Potato Leek Soup є genuinely new MedlinePlus/NLM
identity, але лишається `hold` через mandatory margarine-or-butter і
fresh-garlic-or-garlic-powder branches. Corrected decisions: 0 `accept`,
11 `hold`, 2 `reject`. Accepted prospective matrix і production shortlist
відсутні; обидві critical compatible-soup gaps лишаються відкритими.

Окреме Batch 19 source correction лишається чинним: Easy Chicken and Dumplings
makes 4 dumplings total for 2 servings, тобто 2 per serving; mass, B19-02
decision/vector і adaptation status не змінено.

Production data/code, ProductDefinition, RecipeSource registry, tests, UI,
shopping, persistence і PWA не змінено: 54 recipes, 486/486 compatibility,
marker `production-catalog-2026-07-28-batch-19`, schema v1 і storage key
`dieta26.shopping.v1`. Production Batch 20 заблоковано; Research Batch 21,
existing-recipe repair, push і deploy не виконано.

### Підетап 9AN. Повторний аудит чинного NHS Easy Carrot Soup

Статус: завершено 2026-07-28. Dedicated audit напряму звірив canonical NHS page,
Batch 02/20 evidence, чинні profile definitions, compatibility method і
production data. Повний звіт — `docs/EASY_CARROT_SOUP_REAUDIT.md`; історичні
Batch 02 і Batch 20 документи не переписано.

У `recipe-easy-carrot-soup-nhs` computational carrot quantity виправлено з exact
500 g на source-primary 8 `piece`; «приблизно 500 г» лишено non-computational
note. Existing product `carrot` уже підтримував `piece`, duplicate product,
unit/schema change або conversion не створено. Optional pepper/coriander
збережені як source-native `pinch`/singular small `bunch`; bread і alternative
root vegetables не є ingredients. Recipe лишився `original` без adaptations.

Compatibility vector змінено з N/I/N/C/I/C/I/N/I на
**I/I/I/C/I/N/I/I/I**. Змінено лише №4 N→I, №5п N→I, №10 C→N і
НЯК-загострення N→I; кожне рішення документовано за ingredient, texture,
fibre, dairy, stock і sodium evidence. Збіг із invalid Batch 20 prospective
vector не змінює його історичного статусу або Batch 20 totals.

Production лишається 54 recipes і 486/486 compatibility; marker
`production-catalog-2026-07-28-batch-19`, schema v1, storage key
`dieta26.shopping.v1`, Research Batch 20 0/11/2 незмінні. Нового recipe,
Production Batch 20 або Research Batch 21 не створено; push/deploy не виконано.
Format write/check, ESLint zero warnings, focused 98 tests, full 248 tests,
production/PWA build, catalog integrity і `git diff --check` успішні; відомий
large-chunk warning non-blocking.

### Підетап 9AO. Recipe Candidate Batch 21

Статус: завершено 2026-07-28. На re-audited baseline із 54 recipes і 486/486
compatibility records повторно підраховано categories та всі дев’ять C/I/N
профілів. Critical gaps: №5п не має compatible soup/main, НЯК-загострення —
soup/breakfast/main.

Після mandatory duplicate gate досліджено рівно 12 нових canonical identities.
Результат: **3 accept / 9 hold / 0 reject**. Accepted: B21-01 Baked Stuffed
Chicken with Spinach and Goat Cheese, B21-02 Creamy Mashed Potatoes, B21-03
Sweet Potato and Leek Soup. Holds мають невирішені source-authored branches;
дублікатів серед пронумерованих кандидатів немає.

Prospective matrix 27/27; C/I/N = 5/15/7. Вектори: B21-01
N/I/N/C/C/I/I/N/I, B21-02 I/N/N/N/I/N/I/I/I, B21-03
I/I/I/C/C/C/I/I/I. Жоден accept не закриває critical gap для №5п або flare.
Документаційний пакет: `docs/RECIPE_CANDIDATES_BATCH_21.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_21.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_21.md`. Production data/code та
інваріанти не змінено; Production Batch 20, Research Batch 22, push і deploy не
виконувалися.

### Підетап 9AP. Production-імпорт Recipe Batch 20

Статус: завершено 2026-07-29. Після exact checkpoint і повторного відкриття
canonical BWH/AHS/MSK sources підтверджено незмінність Research Batch 21
formulas. Append-only імпортовано рівно accepted B21-01, B21-02 і B21-03 як
source-original `main`, `side` і `soup`; 9 hold candidates не імпортовано.

Додано 3 `institutional_verified` RecipeSource entries і 7 exact
ProductDefinition identities. Reused 10 products; лише `onion-yellow` та
`leek` отримали exact source-native `cup` і `tbsp`. Mass↔volume
conversion, formula adaptations, duplicate products і schema expansion
відсутні.

Compatibility matrix перенесено 27/27 без reclassification: B21-01
N/I/N/C/C/I/I/N/I, B21-02 I/N/N/N/I/N/I/I/I, B21-03
I/I/I/C/C/C/I/I/I. Попереднє очікування №5п 2/25/30 було арифметичною
помилкою: **2/23/29 + N + N + I = 2/24/31**. Жодного audited vector не
змінено.

Production totals — 57 recipes і 513/513. Categories: main 16, breakfast 10,
soup 8, dessert 6, side 8, snack 2, drink 5, bakery 2. Final C/I/N: №4
7/20/30, №5 15/32/10, №5п 2/24/31, №8 23/28/6, №9 16/30/11, №10 28/12/17,
№12 11/25/21, НЯК-загострення 1/22/34, НЯК-ремісія 5/52/0.

Marker — `production-catalog-2026-07-29-batch-20`; persistence schema v1 і
storage key `dieta26.shopping.v1` незмінні. Format write/check, lint zero
warnings, focused 2 files / 105 tests, full 14 files / 255 tests, production/PWA
build, catalog integrity, shopping scaling/aggregation і 10-entry / 724.75 KiB
precache успішні; large-chunk warning non-blocking. Research Batch 22, push,
deploy і migration не виконувалися.

### Підетап 9AQ. Recipe Candidate Batch 22

Статус: завершено 2026-07-29. Compatibility-first funnel перевірив приблизно
67 canonical recipes проти 57 production і Research Batches 01–21. Як
непридатні відсіяно 55 duplicate, incomplete або medically implausible formulas;
рівно B22-01–B22-12 мають нові source identities.

Distribution: 5 soup / 4 main / 3 side. Breakfast target не форсовано після
duplicate/formula gate: plain rice/egg identities вже були production або prior
research, а інші formulas не мали credible critical-C path без adaptations.

Результат: **2 accept / 2 hold / 8 reject**. Accepted B22-01 Easy Perfectly
Poached Chicken Breast і B22-10 White Rice with Vegetables; vectors
I/I/I/C/C/I/I/I/I та I/I/I/C/I/C/I/I/I. Жоден не дає unconditional C для
№5п або flare; критичні gaps не закрито. Future Production Batch 21 eligibility
— лише B22-01 і B22-10, обоє заради catalog variety only.

Baseline не змінювався: 57 recipes, 170 products, 53 sources, 513/513
compatibility, marker `production-catalog-2026-07-29-batch-20`, schema v1,
storage key `dieta26.shopping.v1`. Production Batch 21, Research Batch 23, push
і deploy не виконувалися.

### Підетап 9AR. Production-імпорт Recipe Batch 21

Статус: завершено 2026-07-29. Після exact checkpoint і direct live source check
append-only імпортовано лише B22-01 і B22-10 як source-original `main` і
`side`. Identities:
`recipe-easy-perfectly-poached-chicken-breast-ada` /
`nizhno-prypushchena-kuriacha-hrudka` та
`recipe-white-rice-vegetables-illinois-extension` /
`bilyi-rys-iz-tsybuleiu-ta-chasnykom`. Holds/rejects не імпортовано.

Збережено yields 4 × 4-oz breast і 6 × 1/2 cup, усі fixed quantities/states,
covered-low 15–20 min poaching до 165°F з rest і rice sauté/boil/covered 15
min/off-heat 15 min sequence. Chicken — 4 `piece` без mass conversion; serving
volume рису не є ingredient. Optional corn/peas/carrots/peppers branch лишено
поза fixed formula/закупами.

Додано 2 verified sources і 2 products: `celery-stalk`,
`rice-long-grain-white-dry`; reused 11, chicken breast отримала allowed
`piece`. Compatibility 18/18 без reclassification:
I/I/I/C/C/I/I/I/I та I/I/I/C/I/C/I/I/I.

Totals: 59 recipes, 172 products, 55 sources, 531/531 compatibility.
Categories main/breakfast/soup/dessert/side/snack/drink/bakery =
17/10/8/6/9/2/5/2. C/I/N: №4 7/22/30, №5 15/34/10, №5п 2/26/31, №8
25/28/6, №9 17/31/11, №10 29/13/17, №12 11/27/21, flare 1/24/34, remission
5/54/0. Critical gaps не закрито.

Marker `production-catalog-2026-07-29-batch-20` →
`production-catalog-2026-07-29-batch-21`; schema v1 і
`dieta26.shopping.v1` незмінні. Format/lint, focused 138 + shopping 93, full
14 files / 268 tests і production/PWA build успішні; 10 entries / 737.09 KiB,
large-chunk warning non-blocking. Research Batch 22 лишився 2/2/8; Research
Batch 23, push і deploy не виконувалися.

### Підетап 9AS. Recipe Candidate Batch 23 — critical rescue

Статус: завершено 2026-07-29. На exact clean checkpoint Production Batch 21
повторно підтверджено baseline 59 recipes / 172 products / 55 sources / 531
compatibility, marker `production-catalog-2026-07-29-batch-21`, schema v1 і
storage key `dieta26.shopping.v1`.

Compatibility-first funnel повністю перевірив 103 canonical recipes у 18
institutional/professional collections. До нумерації відсіяно 91 formula;
рівно 12 unique identities мають distribution 4 main / 3 soup / 3 breakfast /
2 side. Результат: **0 accept / 9 hold / 3 reject**. Жодного general-variety
accept не створено: усі найкращі critical-C formulas мають один невирішений
canonical metadata/product blocker, а три near misses провалили full formula
gate.

Prospective compatibility задокументовано лише для семи fixed-composition
holds; hold-C не закриває gap. №5п далі не має accepted C-`soup`/`main`,
flare — C-`soup`/`breakfast`/`main`; Production Batch 22 eligibility =
none. Документаційний пакет: `docs/RECIPE_CANDIDATES_BATCH_23.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_23.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_23.md`. Production data/code/tests і
історичні висновки не змінено; Production Batch 22, Research Batch 24, push і
deploy не виконувалися.

### Підетап 9AT. Recipe Batch 23 hold resolution

Статус: завершено 2026-07-29. Actual production contract і 59 production
recipes показали, що missing prep metadata, bounded range та approximate time
із physical endpoint не є самостійними blockers. Historical result Research
Batch 23 **0 accept / 9 hold / 3 reject** лишився незмінним; окремий post-audit
result для holds — **6 accept / 2 hold / 1 reject**.

`accept after re-audit`: B23-01, B23-05, B23-06, B23-08, B23-09, B23-11.
`remain hold`: B23-02 (unbounded generic fish + no endpoint), B23-12 (generic
pasta з variant-dependent packet directions). `reject after re-audit`: B23-07,
бо historical Hecker's Farina не має authoritative unambiguous current product
mapping. Eligibility для можливого Production Batch 22 мають рівно шість
accepts.

Prospective gap closure після окремо дозволеного production import: №5п
`main`/`soup` через B23-01/B23-05; flare `main`/`soup`/`breakfast` через
B23-01/B23-06/B23-08 або B23-09. Production data не змінено: 59 recipes, 172
products, 55 sources, 531/531 compatibility, marker
`production-catalog-2026-07-29-batch-21`, schema v1, key
`dieta26.shopping.v1`. Production Batch 22, Research Batch 24, push і deploy не
виконувалися. Resolution:
`docs/RECIPE_BATCH_23_HOLD_RESOLUTION.md`.
### Підетап 9AU. Production Recipe Batch 22

Статус: завершено 2026-07-30. На exact clean checkpoint
`4b2a914467e8d4b996ea1bfc6a03883a91c0a69e` append-only імпортовано рівно
B23-01, B23-05, B23-06, B23-08, B23-09 і B23-11 — шість `accept after
re-audit` із Batch 23 hold resolution. Не імпортовано жодного hold/reject;
59 попередніх recipes та historical audit documents не змінено.

Перенесено source-exact formulas, yields, pressure/boil/simmer/strain methods,
5–7 і 15–20 хв ranges з endpoint, приблизні 15 хв до м'якості, historical
saltspoon 1/4 tsp і exact 2 lb = 907.18474 g. Додано 5 verified sources і 4
products, перевикористано 6 products; лише `milk-unspecified` отримав allowed
`cup`. Quick та Old Fashioned grits мають окремі branded identities.

Додано рівно 54/54 audited compatibility records без reclassification.
Production totals: 65 recipes, 176 products, 60 sources, 585/585 compatibility.
Закрито critical C-gaps №5п для `main`/`soup` і flare для
`main`/`soup`/`breakfast`. Marker —
`production-catalog-2026-07-30-batch-22`; schema v1 і storage key
`dieta26.shopping.v1` незмінні. Current/stale persistence, minimal payload,
shopping scaling/aggregation, recipe UI, full 14-file / 284-test suite,
TypeScript, lint, format, production PWA build і catalog integrity пройдено.
Research Batch 24, push і deploy не виконувалися.

### Підетап 9AV. Recipe Candidate Batch 24

Статус: завершено 2026-07-30. На clean `master`,
`e2e28eee61071985f55c7ecbbb17479d08137dea`, з production baseline
65/176/60/585 і marker
`production-catalog-2026-07-30-batch-22` виконано live gap analysis та
research-only аудит рівно 12 нових canonical candidates.

Live categories main/breakfast/soup/side/dessert/snack/drink/bakery =
18/12/10/10/6/2/5/2; principal types = 47 vegetarian / 9 chicken / 9 fish.
Main composition = 2 vegetarian / 8 chicken / 8 fish; legume/tofu/egg/grain-led
vegetarian-main coverage = 1/0/1/0. Live C/I/N: №4 10/25/30, №5 20/35/10,
№5п 7/27/31, №8 31/28/6, №9 19/35/11, №10 32/16/17, №12 16/28/21,
flare 6/25/34, remission 11/54/0. №5п і flare вже мають C у
main/soup/breakfast/side; обидва ще порожні в dessert/snack/drink/bakery.

Portfolio: 4 vegetarian mains, з них 3 protein-bearing, і 8 underrepresented
non-main recipes; max two per publisher/narrow family. Результат і після
обов’язкового second audit: **4 accept / 0 hold / 8 reject**. Eligible для
можливого Production Batch 23: B24-04, B24-06, B24-07, B24-09. Prospective
matrix 108/108, C/I/N = 29/61/18; `individual_tolerance` не закриває gap.

Документи:
`docs/RECIPE_CANDIDATES_BATCH_24.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_24.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_24.md`. Production data, products,
sources, compatibility, marker, schema, key, code і tests не змінено.
Production Batch 23, Research Batch 25, push і deploy не виконувалися.

Prettier write/check, lint zero warnings, focused 115 tests, isolated full
14-file/284-test suite, TypeScript, production PWA build, catalog integrity і
`git diff --check` пройдено. Перший concurrent full run мав лише 3 timeout;
окремий rerun — 284/284. Known 756.46 kB chunk warning non-blocking.

### Підетап 9AW. Production Recipe Batch 23

Статус: завершено 2026-07-30. На clean checkpoint
`89bf8abd9a39f87758dc51f862d9c90172b56a1a` append-only імпортовано лише
B24-04/06/07/09 як чотири source-original recipes; 8 rejects і кандидати інших
batches не імпортовано. Production mappings:

- B24-04 → `recipe-black-bean-burgers-chipotle-ketchup-mayo` /
  `burhery-z-chornoi-kvasoli-z-ketchupom-chypotle` / main / 6;
- B24-06 → `recipe-watermelon-cooler-medlineplus` /
  `kavunovyi-napii-z-apelsynovym-sokom` / drink / 3 × 1 cup;
- B24-07 → `recipe-mini-apple-banana-muffins-nhs` /
  `mini-mafiny-z-yablukom-i-bananom` / bakery / 12;
- B24-09 → `recipe-watermelon-cranberry-agua-fresca-mayo` /
  `kavunovo-zhuravlynna-agua-freska` / drink / 6 × about 3/4 cup.

Mayo/MedlinePlus/NHS source formulas, full burger ketchup/toppings, exact
cooler pair, muffin optional vanilla/spice choice, agua-fresca sieve/chill,
bounded times й approximate yields збережено без adaptations або false
precision. Додано 17 exact products, reused 19, розширено лише orange-juice cup
і all-purpose-flour g; додано 4 recipe-specific institutional sources.

Перенесено exact 36-record matrix: N/I/N/I/I/I/I/N/I та тричі
I/C/I/C/I/C/I/C/C. Final C/I/N: №4 10/28/31, №5 23/36/10, №5п 7/30/32, №8
34/29/6, №9 19/39/11, №10 35/17/17, №12 16/32/21, flare 9/25/35, remission
14/55/0. Flare-compatible additions = 2 drink + 1 bakery; burger не має C.

Totals = 69 recipes / 193 products / 64 sources / 621 compatibility;
categories = 19/12/10/10/6/2/7/3; vegetarian/chicken/fish = 51/9/9; mains =
3/8/8, vegetarian-main legume/tofu/egg/grain = 2/0/1/0. Marker Batch 22 →
Batch 23; schema v1/key `dieta26.shopping.v1` і minimal persistence payload
незмінні. Prettier write/check, lint zero warnings, focused 6 files / 195
tests, isolated full 14 files / 303 tests, TypeScript, runtime integrity і
production PWA build (10 entries / 786.62 KiB) пройдено. Main chunk 782.95 kB
warning non-blocking; final `git diff --check` і append-only audit пройдено.
Research Batch 25, push/deploy не виконано.

### Підетап 9AX. Research Recipe Batch 25 — targeted catalog gaps

Статус: завершено 2026-07-30. На clean `master`,
`b97977b76296957830b249eb91763eefeb7cb238`, research-only аудит перевірив
рівно 12 нових canonical identities: 4 tofu/soy-led vegetarian mains, 3
grain-led vegetarian mains, 4 required snacks і 1 flexible snack.

Результат: **5 accept / 1 hold / 6 reject**. Accepted B25-04/06/08/09/11;
B25-10 hold через mutually exclusive oven/dehydrator metadata; rejects мають
unmeasured required fat/garnish, mandatory ingredient identity branch або
package-dependent quinoa process. Duplicate gate до нумерації усунув already-
production Apple Sandwiches та prior-audited Dry Roasted Garbanzo Beans.

Accepted-only projection: recipes 69→74, compatibility 621→666, main 19→21,
snack 2→5, vegetarian main 3→5, tofu-led 0→1, grain-led 0→1. Accepted matrix
= 11 C / 22 I / 12 N; №5п і flare не отримують C. Документи:
`docs/RECIPE_CANDIDATES_BATCH_25.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_25.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_25.md`. Production catalog, marker
Batch 23, schema v1, key `dieta26.shopping.v1`, code/tests не змінено;
Production Recipe Batch 24, push/deploy не виконувалися.

### Підетап 9AZ. Research Recipe Batch 26 — №5п / НЯК-загострення

Статус: завершено 2026-08-13. На baseline 74/209/69/666 виконано docs-only
аудит 12 нових institutional identities: 4 main / 3 soup / 3 snack / 2
flexible. Result 1 accept / 0 hold / 11 reject; B26-11 не є C для №5п чи
flare, тому gaps не оголошено закритими. Production data, marker Batch 24,
schema v1 і storage key незмінні.

### Підетап 9BA. Research Recipe Batch 27 — corrected evidence audit

Статус: виправлено 2026-08-13 від checkpoint `6c07be8be2cd403d8ce144c7e13ea9f8ea53102b`. Для рівно тих самих 40 raw leads додано stable ledger `R27-L01`–`R27-L40`; медичний gate є OR (`№5п C OR flare C`), не AND. Cross-tab: 0 pass / 34 fail / 6 unresolved. Unresolved slots незалежно fail через відсутню exact identity/formula/yield/process evidence. Final B27 = 0 candidates, 0/0/0, matrix `0×9=0`.

Duplicate findings: чотири UCLH smoothies exact duplicate live recipes; AHS Oven Cooked Eggs near-duplicate і окремо `I/I`; Toshima steamed fish complete/unique, але `I/I`. Отже corrected evidence підтримує 0 final candidates без collection-level inference.

B27 accepted-only projection = live 74/666. Combined deferred queue = лише B26-11 і 75/675; це не production. Production catalog 74/209/69/666, marker Batch 24, schema v1 і `dieta26.shopping.v1` незмінні; Production Batch 25 і Batch 28 не розпочато. Next step — отримати quantitative primary hospital formulas, не послаблюючи evidence, formula, duplicate або OR gates.

### Підетап 9BB. Target Recipe Blueprint Audit — №5п / НЯК-загострення

Статус: завершено 2026-08-13 від clean checkpoint `master`, `185be3e0aeb4700eb537b81dda718e2dfd9361ba`. Docs-only аналіз усіх 74 live recipes і 666 compatibility records підтвердив №5п `C=7`, flare `C=9`, intersection `5`, differences `2/4`, union `11`; усі 16 target `C` records підтримані, anomalies = 0. Primary blocker mappings покривають рівно 31/36 №5п `I/N` і 26/39 flare `I/N`.

Найвищі archetypes: precise lean white fish steamed/poached without sauce; water-only refined cereal to smooth endpoint; peeled root boiled soft without dairy/fat. Blueprint, evidence levels, hard gate, stop rules і decision table: `docs/TARGET_RECIPE_BLUEPRINT_5P_UC_FLARE.md`. B26-11 лишається єдиним deferred; B27 accepted = 0; Research Batch 28 і Production Batch 25 не розпочато. Наступна дія — лише окремо авторизований Research Batch 28 із medical OR gate `№5п C OR flare C`, без вимоги штучно набрати 12 candidates.

### Підетап 9BC. Research Recipe Batch 28 — targeted blueprint archetypes

Статус: завершено 2026-08-14 і виправлено 2026-08-15 після read-only exact-yield verification. Опрацьовано незмінні 40 raw leads у трьох blueprint archetypes: 10 lean-white-fish, 14 water-only refined-cereal, 16 peeled-root. Medical OR gate і cross-tab незмінні: 7 pass / 30 fail / 3 unresolved, 40/40 reconciled.

Усі 7 OR passes відсіяно downstream: 6 formula/evidence failures і 1 live duplicate. R28-L11 Farina лишається medically qualifying raw lead C/C, але не має recipe-specific serving count або exact finished yield; загальна згадка, що most small formulas intended for one person, hard yield gate не проходить. Колишній B28-01 відкликано й retired без повторного використання. Final candidates = 0, accept/hold/reject = 0/0/0, final matrix empty, proposed compatibility = 0.

B28-only projection дорівнює live baseline 74 recipes / 209 products / 69 sources / 666 compatibility; categories 21/12/10/10/6/5/7/3, types 56/9/9. Combined deferred queue містить лише B26-11 і проєктує 75 recipes / 675 compatibility; categories 21/12/10/10/7/5/7/3, types 57/9/9. Обидва набори чисел — projections, не production. Production marker production-catalog-2026-07-30-batch-24, schema v1 і dieta26.shopping.v1 незмінні. Production Batch 25 не авторизовано; новий research batch не розпочато.

### Підетап 9BD. Research Recipe Batch 29 — corrected bounded screen

Статус: завершено 2026-08-24 і документаційно виправлено 2026-08-26. Recorded
corpus = 20 stable raw leads `R29-L01`–`R29-L20`: family totals A/B/C = 6/7/7.
Bounded screen задокументованих collections/query families дав нуль кандидатів
серед цих leads, але surviving record не доводить exhaustion повного eligible
source space. Повного query ledger, execution dates, result counts або
reviewed ranges немає; їх не вигадано й додаткового research не виконано.

Corrected gate funnel: 20 raw → 16 source → 9 identity → 7 adult → 0 formula
→ 0 yield/process/duplicate/medical/final. Primary blockers = 4 source + 7
identity + 2 adult + 7 formula = 20. R29-L09 fails formula, not identity, через
unresolved grits branch; package directions — secondary process issue. R29-L15
fails formula через unquantified mandatory pan grease; drained boiling water
не є consumed ingredient. Medically screened denominator = 0, medical OR
passes = 0, final candidates = 0, accept/hold/reject = 0/0/0, matrix `0×9=0`.

Batch 29-only projection лишається live baseline 74/209/69/666; combined
deferred projection містить лише B26-11 і лишається 75/675. B28-01 не
відновлено й не включено. Production data, marker Batch 24, schema v1 і
`dieta26.shopping.v1` незмінні. Production Batch 25 лишається
неавторизованим; production import і Research Batch 30 не розпочато й не
авторизовано цим виправленням. Будь-яке продовження source research потребує
окремого етапу.

### Підетап 9BE. Research Recipe Batch 30 — bounded institutional screen

Статус: завершено 2026-08-28 від clean `master`,
`c7f1246c29e0c2d71d7705630323d826ec15d1fd`. Pre-search exact exclusion
manifest охопив 343 normalized historical URL, 417 historical identity
locators і 74 live production identities; B26-11 не переоцінювався, B28-01 не
відновлювався.

Contemporaneous ledger: 11 queries `Q30-01`–`Q30-11`, A/B/C = `3/3/5`; raw
leads = `0/0/1`, лише `R30-L01`. A і B зупинено за 3-zero rule; C після нового
lead зупинено за трьома наступними zero-lead queries. Це bounded screen, не
доказ повного exhaustion institutional source space.

Exact funnel `1→1→1→1→1→1→1→1=1→1=1`; primary-blocker partition порожній,
бо excluded registered leads немає. `R30-L01` Spectrum Health `Sweet Potato
and Carrot Puree` має complete exact formula, exact 8 × 1/2-cup yield,
reproducible process, no duplicate і medical `C/C`; mapping to accepted
`B30-01`. Result **1 accept / 0 hold / 0 reject**; complete matrix `1×9=9`,
vector `C/C/C/C/I/C/C/C/C`.

Batch 30-only projection = 75 recipes / 675 compatibility, categories
`21/12/10/11/6/5/7/3`, types `57/9/9`. Combined deferred projection includes
exactly B26-11 + B30-01 = 76/684, categories `21/12/10/11/7/5/7/3`, types
`58/9/9`. B26-11 лишається only previous deferred recipe; B28-01 retired and
excluded. Live production залишається 74/209/69/666, marker Batch 24, schema
v1, key `dieta26.shopping.v1`. Production Batch 25, Research Batch 31, push,
deploy і PR не виконано та не авторизовано.

## Етап 10. Розширення бази

### Підетап 9AY. Production Recipe Batch 24

Статус: завершено 2026-08-13. На checkpoint
`b5206ac861112fa49330846de8ffb26305ae913c` append-only імпортовано лише
B25-04/06/08/09/11: два vegetarian mains (tofu/soy-led і grain-led) та три
snacks. B25-10 hold і шість rejects не імпортовано.

Production IDs: `recipe-tofu-bok-choy-mayo`,
`recipe-quinoa-risotto-arugula-parmesan-mayo`,
`recipe-baked-apple-chips-medlineplus`,
`recipe-baked-tortilla-chips-medlineplus` і
`recipe-banana-boats-medlineplus`. Усі canonical formulas, optional branches,
approximate yields, time/temperature ranges, endpoints, cooling/storage та
serving instructions збережено без adaptations.

Додано 16 exact products і 5 recipe-specific institutional sources;
`vegetable-stock-reduced-salt` і `parmesan-grated` розширено лише на source-
required `cup`. Compatibility додано 45/45: accepted matrix 11 C / 22 I /
12 N. Totals = 74 recipes / 209 products / 69 sources / 666 compatibility;
categories = 21/12/10/10/6/5/7/3; vegetarian/chicken/fish = 56/9/9; mains =
5/8/8; vegetarian-main legume/tofu/egg/grain = 2/1/1/1. Final C/I/N:
№4 10/29/35, №5 25/39/10, №5п 7/31/36, №8 39/29/6, №9 19/44/11,
№10 39/18/17, №12 16/37/21, flare 9/26/39, remission 14/60/0.

Marker Batch 23 → Batch 24; schema v1, `dieta26.shopping.v1`, payload і stale
recovery незмінні. Production validation зафіксовано у `docs/PROGRESS.md`.
Research Batch 26, push/deploy/PR не виконано.


Додавати рецепти партіями по 10–15. Після кожної партії створювати звіт аудиту. Ціль першої повної версії — 60–70 унікальних рецептів із перехресними тегами.

Готово, коли всі рецепти пройшли однаковий контроль і немає дублікатів.

## Етап 11. UX, доступність і мобільна перевірка

Відшліфувати mobile-first інтерфейс, порожні стани, помилки, доступність і роботу однією рукою.

Готово, коли критичні сценарії проходять на типових Android та iPhone viewport.

## Етап 12. Повна офлайн-перевірка

Перевірити перший онлайн-запуск, повторний офлайн-запуск, оновлення кешу і збереження локальних даних.

## Етап 13. GitHub Actions і Pages

Створити workflow, перевірити build artifact і підготувати публікацію. Сам деплой — лише після прямого підтвердження.

## Етап 14. Передрелізна перевірка

Пройти повний сценарій: вибір кількох дієт, 10 рецептів, різні порції, розрахунок, pantry, purchased, перезавантаження, офлайн, інсталяція.

## Етап 15. Реліз і документація користувача

Після підтвердження опублікувати на GitHub Pages, перевірити URL і написати просту інструкцію встановлення для Android та iPhone.
