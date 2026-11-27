# DIETA26 — поточний стан

Останнє оновлення: 2026-11-27.

## Production Batch 25 — два відкладені рецепти (2026-11-27)

Імпортовано рівно B26-11 `Frozen Strawberry Yogurt` (MedlinePlus / Food Hero,
dessert, `I/C/I/C/I/C/I/I/I`) і B30-01 `Sweet Potato and Carrot Puree`
(Spectrum Health / Health Meets Food, side, `C/C/C/C/I/C/C/C/C`). Обидва
source URL повторно відкрито 2026-11-27; формули, yields і nutrition збігаються з
audit docs. Нові products: `strawberries-frozen-unsweetened`,
`yogurt-nonfat-plain`, `sweet-potato-raw`; `carrot` отримав unit `cup`.

Production: 76 recipes / 212 products / 71 sources / 684 compatibility; totals
збігаються з combined deferred projection у `RECIPE_CANDIDATES_BATCH_30.md`.
Marker `production-catalog-2026-11-27-batch-25`; schema v1 і key
`dieta26.shopping.v1` без змін. Історичні тести з від'ємними slice/at
переведено на фіксовані позиції, щоб append-only імпорт не зсував їх.

Перевірки: lint, format:check, 14 test files / 320 tests, production build — PASS.

## v1 release candidate — READY FOR PHONE ACCEPTANCE

Фінальні локальні перевірки: PASS — 14 test files / 315 tests
(`npm test -- --maxWorkers=1`, 73.92 s), lint, format:check, TypeScript,
production PWA build і data integrity. Fresh QA додатково виконала
103 persistence/shopping/recovery tests — PASS. Невирішених блокерів у
локально перевіреному scope не знайдено. Фізичний телефон і live deployment
залишаються NOT VERIFIED за наведеним нижче checklist.

Поточний напрям замінює всі історичні «наступні кроки» нижче: лише phone
acceptance і окремо дозволена публікація. Research/import Batch 26–30,
розширення каталогу, нові модулі та редизайн відкладено до post-v1.

Старт: clean `master`, `ad4b2bd2e2aa093821f78742d7e1cee61e5bfeed`,
`docs: research thirtieth recipe batch`; index порожній. HEAD збігався із
заданим reference checkpoint, intervening changes відсутні.

Перевірений production baseline: 74 recipes / 209 products / 69 recipe sources /
666 compatibility records. Marker `production-catalog-2026-07-30-batch-24`;
persistence schema v1; єдиний application storage key `dieta26.shopping.v1`.
Canonical IDs, quantities, provenance, classifications і AND semantics незмінні;
`individual_tolerance` вимкнено за замовчуванням.

Три незалежні read-only аудити перевірили core/domain, shopping/persistence,
PWA/release. Core/domain блокерів не виявив: 161 targeted tests, включно з
усіма 74 переходами картка → деталі. Shopping audit: 103 targeted tests.

Виправлені блокери:

- Cup-позначки відхилялися persistence-схемою і блокували наступні saves.
  Схема тепер використовує наявний спільний список unit families; нові тести
  перевіряють pantry/purchased, reload і наступну зміну порцій. Version/key
  не змінено, міграція не потрібна.
- Skip-link змінював HashRouter route і повертав на головну. Тепер фокусує
  main без зміни URL; регресійний тест перевіряє hash route.
- 1000 lb помилково відображалися як 1 kg. Metric display застосовується
  лише до g; тест захищає native lb без вигаданої конверсії.
- Pages workflow був відсутній. Додано `.github/workflows/pages.yml` із
  виключно ручним `workflow_dispatch`, build/checks та upload/deploy Pages.

Перевірки: production `npm run build` (включає `tsc -b`) проходить;
Workbox precache 10 entries / 813.87 KiB. Попередження про chunk >500 kB
неблокувальне. Початковий concurrent test run мав таймаути; приймальний
повторний запуск пройшов із `npm test -- --maxWorkers=1` без зміни timeout.

Browser evidence: локальний production preview `/dieta26/`, Chromium,
390×844, touch/mobile. Пройдено фільтр №4 (10 рецептів), додавання другого
профілю, tolerance off, порожній пошук і reset, деталі бананових мафінів,
12→24 порції, optional toggle, розрахунок (банан 1 скл.), purchased cup і
pantry, reload із збереженими 24 порціями/позначками/optional, відновлення
через storageState у новому контексті. Offline reload закупів, перехід до
каталогу й деталей та deep hash reload проходять; page errors = 0.
Перевірені shopping/detail не мають горизонтального overflow.
Тимчасовий Playwright probe і screenshot лежать в ignored `.vite/`; нової
тестової платформи або залежностей не додано. CUA/Node REPL не стартували
через sandbox ACL helper, використано bundled Playwright та встановлений Chromium.

Fresh read-only diff review: блокерів, domain drift чи зайвих змін не знайдено.
CodeRabbit CLI відсутній; автоматичного CodeRabbit review не заявлено.

NOT VERIFIED: фізичне встановлення Android/iPhone, live HTTPS/Pages routing,
реальне оновлення service worker між двома опублікованими версіями і збереження
даних через це оновлення. Локальні migration/recovery/reload тести не є
доказом реального SW upgrade.

Phone acceptance (після окремо дозволеного HTTPS preview/publication):

1. Android Chrome та iPhone Safari: відкрити `/dieta26/`, встановити на
   головний екран; перевірити навігацію й читабельність контролів.
2. Вибрати два профілі, перевірити tolerance off, порожній пошук та reset;
   відкрити рецепт, інгредієнти, пояснення і посилання джерела.
3. Додати кілька рецептів, змінити порції/optional, розрахувати, позначити
   cup як куплене й інший продукт як pantry; закрити та відкрити застосунок.
4. Після першого caching увімкнути airplane mode: перезапустити PWA,
   відкрити каталог, деталі й закупи; перевірити збереження позначок.
5. На наступній дозволеній версії натиснути «Оновити»: переконатися, що
   порції/pantry/purchased збереглися; reload `/dieta26/#/recipes/...` без 404.

Deployment prerequisite: отримати прямий дозвіл користувача, налаштувати Git
remote (на старті відсутній), repository `dieta26` і Pages Source = GitHub
Actions. Після дозволеного push запустити вручну Publish GitHub Pages;
artifact `dist`, route `/dieta26/`, detail route `/dieta26/#/recipes/<slug>`.
Hostname не відомий і не вигаданий. Після deployment перевірити workflow URL,
manifest/icons/assets, deep-link reload, core journey та offline caching.
Push, deploy, PR і tag у цій задачі не виконуються. RC не є опублікованим релізом.

## Історичний стан до v1 closure
## Поточний етап

Підетап 9BE. Research Recipe Batch 30 — bounded institutional screen.

Статус: завершено 2026-08-28 на clean `master`,
`c7f1246c29e0c2d71d7705630323d826ec15d1fd`. Preflight і targeted production
integrity test підтвердили live 74 recipes / 209 products / 69 recipe sources /
666 compatibility, categories `21/12/10/10/6/5/7/3`, types `56/9/9`, усі
дев’ять C/I/N totals, marker `production-catalog-2026-07-30-batch-24`, schema
v1 і key `dieta26.shopping.v1`.

Contemporaneous bounded-search ledger містить 11 continuous queries
`Q30-01`–`Q30-11`, family queries A/B/C = `3/3/5`, і один continuous raw lead
`R30-L01`, family leads `0/0/1`. A і B зупинено після трьох consecutive
zero-lead queries; C дала один lead і зупинена після трьох наступних zeros.
Complete institutional source-space exhaustion не доведено й не заявлено.

Funnel: raw/source/identity/adult/formula/yield/process/duplicate/medical
denominator/medical OR/final = `1/1/1/1/1/1/1/1/1/1/1`. Єдиний lead Spectrum
Health `Sweet Potato and Carrot Puree` проходить exact formula, 8 × 1/2-cup
yield, deterministic peeled-root water process, duplicate audit і medical
`C/C`; mapping `R30-L01 → B30-01`. Result = **1 accept / 0 hold / 0 reject**;
matrix `1×9=9`, vector `C/C/C/C/I/C/C/C/C`, totals 8 C / 1 I / 0 N.

Batch 30-only non-live projection: 75 recipes / 675 compatibility; categories
`21/12/10/11/6/5/7/3`; types `57/9/9`. Combined deferred non-live projection
містить exactly B26-11 + accepted B30-01: 76/684, categories
`21/12/10/11/7/5/7/3`, types `58/9/9`. B26-11 лишається єдиним previous
deferred recipe; B28-01 лишається retired і виключеним. Product/source totals
не projected без exact deduplicated production mapping.

Документи: `docs/RECIPE_CANDIDATES_BATCH_30.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_30.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_30.md`. Live production не змінено;
Production Batch 25 і Research Batch 31 не авторизовано й не розпочато.

### Попередній завершений етап: 9BD

Підетап 9BD. Research Recipe Batch 29 — corrected bounded institutional
screen.

Статус: завершено 2026-08-24 і документаційно виправлено 2026-08-26. Recorded
corpus містить 20 distinct raw leads `R29-L01`–`R29-L20` у трьох сімействах:
6 plain-lean-chicken, 7 refined-cereal і 7 smooth-peeled-vegetable. Це bounded
20-lead screen у задокументованих collections/query families; він дав нуль
кандидатів серед recorded leads. Збережений audit record не доводить
reproducible exhaustion повного eligible source space: повного query ledger,
execution dates, result counts і reviewed ranges немає, їх ретроспективно не
вигадано. Додаткового research не виконано; продовження потребує окремої
авторизації.

Corrected funnel: raw 20 → source 16 → identity 9 → adult 7 → formula 0 →
exact yield 0 → process/safety 0 → duplicate 0 → medically screened 0 →
medical OR 0 → final 0. Primary blockers: source 4, identity 7, adult 2,
formula 7 (`4+7+2+7=20`). `R29-L09` проходить source, identity та adult gates,
але fails formula через unresolved stone-ground/quick-cooking/regular grits
branch; package directions є secondary process issue. `R29-L15` fails formula
через unquantified mandatory pan grease; drained boiling water є process water,
а не consumed formula ingredient. Обидва leads не проходили medical screen.
Medical denominator = 0; жодному early-gate failure не присвоєно
C/I/N/Indeterminate. Final candidates = 0, accept/hold/reject = 0/0/0, final
matrix `0×9=0`.

Batch 29-only non-live projection дорівнює baseline: 74 recipes / 209 products
/ 69 sources / 666 compatibility; categories 21/12/10/10/6/5/7/3; types
56/9/9. Combined deferred non-live projection містить лише B26-11 і лишається
75/675; categories 21/12/10/10/7/5/7/3; types 57/9/9. Former B28-01 не
повернуто: withdrawn/retired record виключений із projections.

Production baseline, marker `production-catalog-2026-07-30-batch-24`, schema
v1 і `dieta26.shopping.v1` незмінні. Документи:
`docs/RECIPE_CANDIDATES_BATCH_29.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_29.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_29.md`. Production Batch 25 лишається
неавторизованим; production imports і Research Batch 30 не розпочато й не
авторизовано цим виправленням.

### Попередній завершений етап: 9BC

Research Recipe Batch 28 — corrected after exact-yield verification.

Статус: завершено 2026-08-14 і виправлено 2026-08-15 після read-only verification. Незмінно досліджено рівно 40 raw leads: 10 precise lean-white-fish, 14 water-only refined-cereal і 16 peeled-root archetypes. Target cross-tab: №5п/flare C/C=7, I/I=10, N/I=4, N/N=16, indeterminate/indeterminate = 3; medical OR gate = 7 pass / 30 fail / 3 unresolved.

Усі сім OR-pass leads відсіяно downstream: шість formula/evidence failures і один live duplicate. R28-L11 Farina лишається корисним medically qualifying raw lead C/C: mandatory base має exact three-item formula і два reproducible cooking paths, але recipe-specific serving count та exact finished yield відсутні. Загальна передмова про **most** small formulas не утворює exact one-person yield. Тому former B28-01 withdrawn and retired, без повторного використання; final candidates = 0, accept/hold/reject = 0/0/0, final matrix empty, proposed compatibility records = 0.

B28-only projection дорівнює live baseline: 74 recipes / 209 products / 69 sources / 666 compatibility; categories 21/12/10/10/6/5/7/3; vegetarian/chicken/fish 56/9/9. Combined deferred queue містить лише B26-11 і проєктує 75 recipes / 675 compatibility; categories 21/12/10/10/7/5/7/3; vegetarian/chicken/fish 57/9/9. Це projections, не live production. Production лишається 74/209/69/666; marker production-catalog-2026-07-30-batch-24, schema v1 і dieta26.shopping.v1 не змінено.

Документи: docs/RECIPE_CANDIDATES_BATCH_28.md, docs/RECIPE_SOURCE_AUDIT_BATCH_28.md, docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_28.md.

Validation: Prettier write/check для п’яти Markdown-файлів; machine ledger/cross-tab/funnel/projection arithmetic; git diff --check; changed/staged scope; stale-contradiction scan; complete proposed-diff secret scan — успішно. CodeRabbit CLI не встановлений, тому виконано ручний full-diff review без critical/warning findings. Tests, lint і build не запускалися, бо diff docs-only; production/runtime/tests/config/generated assets не змінено.

Recommended next action: Production Batch 25 для єдиного deferred B26-11 лишається неавторизованим; новий research batch цим виправленням не розпочато. Push/deploy/PR не виконувати.
### Попередній завершений етап: 9BB

Target Recipe Blueprint Audit for №5п and UC flare.

Статус: завершено 2026-08-13 на clean `master`, `185be3e0aeb4700eb537b81dda718e2dfd9361ba` (`docs: correct twenty-seventh recipe audit`). Docs-only аудит live baseline 74 recipes / 209 products / 69 sources / 666 compatibility визначив точні множини: №5п `C` = 7, НЯК-загострення `C` = 9, перетин = 5, різниці = 2 і 4, union = 11; `7 + 9 − 5 = 11`. Перевірено всі 16 target `C` records; blueprint anomalies = 0. Повністю промаплено №5п non-`C` 31 `I` + 36 `N` = 67 і flare non-`C` 26 `I` + 39 `N` = 65.

Найвищий пріоритет для майбутнього дослідження: точно порціонована пісна біла риба на парі/припущена без соусу; water-only refined cereal до smooth thickened endpoint; очищений коренеплід, відварений у воді до м’якості. Документ: `docs/TARGET_RECIPE_BLUEPRINT_5P_UC_FLARE.md`. B26-11 лишався єдиним deferred candidate; no B27 recipe accepted. Production data, compatibility, marker, schema/key не змінено.

### Попередній завершений етап: 9BA

Research Recipe Batch 27 — evidence correction.

Статус: виправлено 2026-08-13 на стартовому clean `master`, `6c07be8be2cd403d8ce144c7e13ea9f8ea53102b` (`docs: research twenty-seventh recipe batch`). Повторно аудитовано рівно ті самі 40 raw leads; додано stable ledger `R27-L01`–`R27-L40`. Gate виправлено й зафіксовано як OR: `№5п = C OR НЯК-загострення = C`, не AND.

Target cross-tab дає 0 OR pass / 34 fail / 6 unresolved. Шість unresolved (`R27-L18`, `R27-L36`–`R27-L40`) незалежно виключені через втрату exact identity/formula/yield/process evidence; медичний результат їм не вигадано. До final B27 audit увійшло 0 leads, тому 0 accept / 0 hold / 0 reject і `0×9=0` decisions. Виправлені докази підтримують **0 final candidates**.

Duplicate audit виявив чотири exact UCLH duplicates: Mango and Banana, Avocado and Pineapple, Beetroot Apple and Ginger, Spiced Peach and Yoghurt smoothies. AHS Oven Cooked Eggs — near-duplicate live hard-cooked egg; його exact 12 eggs / shells / 165°C / 25 min / 6×2 eggs формула має №5п `I`, flare `I`, OR fail. Toshima Steamed Fish with Vegetable Sauce — complete unique formula, але `I/I`, OR fail.

B27 accepted-only projection незмінна: 74 recipes / 666 records. Combined deferred queue містить лише B26-11 (`I/C/I/C/I/C/I/I/I`) і проєктує 75/675, але не є live production. Production лишається 74 recipes / 209 products / 69 sources / 666 compatibility; marker Batch 24, schema v1 і `dieta26.shopping.v1` незмінні. Production Batch 25, Batch 28, push/deploy/PR не виконано.

Документи: `docs/RECIPE_CANDIDATES_BATCH_27.md`, `docs/RECIPE_SOURCE_AUDIT_BATCH_27.md`, `docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_27.md`.

Recommended next step: не починати Production Batch 25 лише заради B26-11; спершу отримати quantitative primary джерело від hospital dietetics program з повними adult low-fat pancreatic або acute low-residue formulas.

### Попередній завершений етап: 9AY

Production Recipe Batch 24 завершено; деталі нижче.

Статус: завершено 2026-08-13. На `master`,
`b5206ac861112fa49330846de8ffb26305ae913c` (`docs: research twenty-fifth
recipe batch`) append-only імпортовано рівно п’ять accepted Research Batch 25
candidates: B25-04/06/08/09/11. B25-10 лишився hold; B25-01/02/03/05/07/12
та кандидати інших batches не імпортовано.

Production mappings:

- B25-04 → `recipe-tofu-bok-choy-mayo` / `tofu-z-bok-choi` /
  «Тофу з бок-чой» / `main` / tofu/soy-led / 4 plated servings;
- B25-06 → `recipe-quinoa-risotto-arugula-parmesan-mayo` /
  `rizoto-z-kinoa-rukoloiu-ta-parmezanom` / «Ризото з кіноа, руколою та
  пармезаном» / `main` / grain-led / 6 порцій приблизно по 1 cup;
- B25-08 → `recipe-baked-apple-chips-medlineplus` /
  `zapecheni-yabluchni-chypsy` / «Запечені яблучні чипси» / `snack` /
  2 порції по 1 apple;
- B25-09 → `recipe-baked-tortilla-chips-medlineplus` /
  `zapecheni-chypsy-z-tortyli` / «Запечені чипси з тортильї» / `snack` /
  2 порції по 8 chips;
- B25-11 → `recipe-banana-boats-medlineplus` / `bananovi-chovnyky` /
  «Бананові човники» / `snack` / 1 banana.

Canonical Mayo й MedlinePlus URLs повторно відкрито 2026-08-13; усі п’ять
формул збіглися з Batch 25 audit. Усі recipes мають `originStatus: original`
і `adaptations: []`. Збережено 10-minute tofu press, 450°F/10–15-minute bake,
6–8-minute steam і exact plating; quinoa stages 4/1/12/2 minutes та
soft/translucent endpoints; apple optional core/cinnamon, 200°F, 1 hour +
turn + 1 hour or more до no-centre-moisture, cooling/storage; tortilla plain,
optional measured oil-or-unmeasured spray, optional salt/seasoning choices,
375–450°F і 5–10 minutes; banana primary grill/campfire path, medium-high
about 5 minutes until warm, cooling і two-hour leftover rule, з optional oven
note 350°F/about 15 minutes. Equipment, foil, packaging і process water не
стали products; невиміряним optional cinnamon/spray/fillings не вигадано
shopping quantities.

Structured time: B25-04 `prepMinutes: 0`, `cookMinutes: 15`; B25-06
`0/12` — верхня межа найдовшої source stage без invented summed total;
B25-08 `10/120`, B25-09 `5/10`, B25-11 `5/5` — exact published metadata.
Усі ranges, approximate wording, parallel stages та physical endpoints
лишилися у steps/time notes.

Додано 16 exact ProductDefinition: firm drained tofu, hoisin, rice vinegar,
Dijon mustard, chilli-garlic sauce, baby bok choy heads, sesame oil, dry
quinoa, fresh arugula, fresh shiitake, whole-grain corn tortilla 6–8 inch,
unspecified optional oil, optional tortilla-seasoning choice, banana with
unspecified size/ripeness, crushed pineapple with unspecified fresh/canned
identity і coconut flakes. Розширено лише
`vegetable-stock-reduced-salt` `ml→ml/cup` і `parmesan-grated`
`tbsp→tbsp/cup`. Important reuse: brown sugar, low-sodium soy sauce, garlic,
olive oil, yellow onion, carrot, salt, black pepper, apple і cinnamon.
Додано 5 recipe-specific institutional sources; totals products/sources =
209/69.

Compatibility перенесено рівно 45 records: B25-04
N/I/N/C/I/I/I/N/I; B25-06 N/I/N/C/I/C/I/N/I; B25-08
N/C/N/C/I/C/I/N/I; B25-09 I/C/I/C/I/C/I/I/I; B25-11
N/I/N/C/I/C/I/N/I. Final C/I/N: №4 10/29/35, №5 25/39/10, №5п 7/31/36,
№8 39/29/6, №9 19/44/11, №10 39/18/17, №12 16/37/21, flare 9/26/39,
remission 14/60/0.

Final totals: 74 recipes / 209 products / 69 recipe sources / 666
compatibility. Categories main/breakfast/soup/side/dessert/snack/drink/bakery
= 21/12/10/10/6/5/7/3; vegetarian/chicken/fish = 56/9/9; mains = 5/8/8;
vegetarian-main legume/tofu/egg/grain = 2/1/1/1. Tofu/soy-led і grain-led
main gaps закрито; snack зріс 2→5.

Marker `production-catalog-2026-07-30-batch-23` →
`production-catalog-2026-07-30-batch-24`; schema v1, key
`dieta26.shopping.v1`, persisted payload shape та stale recovery незмінні.
Research Batch 26, push, deploy і pull request не виконувалися.

Validation: Prettier write/check; ESLint zero warnings; focused catalog/profile/
persistence/recipe-page/shopping 6 files / 203 tests; isolated exhaustive
recipe-page 26/26; full 14 files / 311 tests; TypeScript; production PWA build;
runtime integrity, unique recipe ID/slug, unique ProductDefinition/source
identity, 74×9=666 compatibility, category/type/main/subtype й nine-profile
C/I/N assertions пройдено. PWA precache = 10 entries / 813.77 KiB. Main chunk
810.75 kB warning лишається non-blocking. `git diff --check`, changed-diff
secret scan та append-only historical fingerprint/slice audit пройдено.
CodeRabbit CLI був відсутній; ручний review не виявив critical/warning
findings.

## Попередній етап

Підетап 9AX. Research Recipe Batch 25 — targeted catalog gaps.

Статус: завершено 2026-07-30. На exact clean checkpoint `master`,
`b97977b76296957830b249eb91763eefeb7cb238` (`feat: add twenty-third
production recipe batch`) виконано research-only аудит рівно 12 нових
canonical identities B25-01…B25-12. Baseline повторно підтверджено: 69 recipes,
193 products, 64 sources, 621/621 compatibility; categories
main/breakfast/soup/side/dessert/snack/drink/bakery =
19/12/10/10/6/2/7/3; vegetarian/chicken/fish = 51/9/9; mains = 3/8/8;
vegetarian-main legume/tofu/egg/grain = 2/0/1/0. Marker
`production-catalog-2026-07-30-batch-23`, schema v1 і key
`dieta26.shopping.v1` незмінні.

Target portfolio = 4 tofu/soy-led vegetarian mains, 3 grain-led vegetarian
mains, 4 required genuine snacks і 1 flexible snack; один candidate має лише
одну target group. Result: **5 accept / 1 hold / 6 reject**. Accept B25-04
Tofu with bok choy, B25-06 Quinoa risotto with arugula and Parmesan, B25-08
Baked Apple Chips, B25-09 Baked Tortilla Chips і B25-11 Banana Boats. Hold
B25-10 Dried Bananas через unresolved representation двох mutually exclusive
oven/dehydrator paths і конфліктного total-time metadata. Reject B25-01/03
через unmeasured required cooking spray, B25-02 через mandatory sesame-or-
canola oil, B25-05 через unquantified required basil/Parmesan garnish, B25-07
через package-dependent quinoa water/time, B25-12 через mandatory butter/
margarine/unmeasured-spray branch.

Duplicate gate звірив URL, title, recipe identity, ingredient/process
fingerprint, production ID/slug та всі B01–B24 decisions. До нумерації
відсіяно Apple Sandwiches (already production після B12-06) і Dry Roasted
Garbanzo Beans (prior B11-09 hold); усі 12 B25 identities нові. Mayo canonical
pages перевірено через reliable text rendering тих самих edge-protected URL;
MedlinePlus — direct live HTML. Фактична formula кожного candidate доступна.

Accepted-only projection: 74 recipes / 666 compatibility; categories =
21/12/10/10/6/5/7/3; vegetarian/chicken/fish = 56/9/9; mains = 5/8/8;
vegetarian-main legume/tofu/egg/grain = 2/1/1/1. B25-04 закриває tofu-main,
B25-06 grain-main, B25-08/09/11 піднімають snack 2→5. Accepted increment
matrix = 11 C / 22 I / 12 N. Projected C/I/N: №4 10/29/35, №5 25/39/10,
№5п 7/31/36, №8 39/29/6, №9 19/44/11, №10 39/18/17, №12 16/37/21,
flare 9/26/39, remission 14/60/0. №5п і flare не отримують нового C.

Документи: `docs/RECIPE_CANDIDATES_BATCH_25.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_25.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_25.md`. Production recipe/product/
source/compatibility definitions, tests, marker, persistence, schema/key не
змінено; Production Recipe Batch 24, push і deploy не виконувалися.

Validation: Prettier write/check для 5 changed docs, machine audit 12 candidate
sections / 12 source rows / 12 vectors, decision totals 5/1/6, full prospective
matrix 19/56/33 = 108 і accepted matrix 11/22/12 = 45 пройдено. `git diff
--check`, docs-only changed-path gate та HEAD grep для marker Batch 23, schema
v1 і `dieta26.shopping.v1` пройдено. Code/tests/build не запускалися:
змінено лише Markdown; production runtime files відсутні в diff.

## Попередній етап

Підетап 9AW. Production Recipe Batch 23.

Статус: завершено 2026-07-30. На exact clean checkpoint `master`,
`89bf8abd9a39f87758dc51f862d9c90172b56a1a` (`docs: research twenty-fourth
recipe batch`) append-only імпортовано рівно чотири accepted Research Batch 24
candidates; B24-01/02/03/05/08/10/11/12 і будь-які інші batches не
імпортовано. Mapping:

- B24-04 → `recipe-black-bean-burgers-chipotle-ketchup-mayo` /
  `burhery-z-chornoi-kvasoli-z-ketchupom-chypotle` / «Бургери з чорної
  квасолі з кетчупом чипотле» / `main` / 6;
- B24-06 → `recipe-watermelon-cooler-medlineplus` /
  `kavunovyi-napii-z-apelsynovym-sokom` / «Кавуновий напій з апельсиновим
  соком» / `drink` / 3 порції по 1 cup;
- B24-07 → `recipe-mini-apple-banana-muffins-nhs` /
  `mini-mafiny-z-yablukom-i-bananom` / «Мінімафіни з яблуком і бананом» /
  `bakery` / 12;
- B24-09 → `recipe-watermelon-cranberry-agua-fresca-mayo` /
  `kavunovo-zhuravlynna-agua-freska` / «Кавуново-журавлинна аґуа-фреска» /
  `drink` / 6 порцій приблизно по 3/4 cup.

Canonical sources: Mayo Clinic Black bean burgers with chipotle ketchup,
MedlinePlus Watermelon Cooler, NHS Healthier Families Mini apple and banana
muffins і Mayo Clinic Watermelon-cranberry agua fresca. MedlinePlus/NHS direct
live pages збіглися з audit; Mayo canonical URLs лишилися edge-protected для
automation, тому їхній поточний canonical text повторно звірено через text
rendering із тими самими URL й сьогоднішнім direct-access Batch 24 audit —
формула не змінилася.

Усі recipes `original`, `adaptations: []`. Burger зберігає sauce, 22 required
ingredients, поділ seasonings/fat, toppings, 60–70 і 7–9 хвилин та endpoints.
Cooler лишився exact two-component formula без води/цукру/льоду. Muffins мають
fixed base; vanilla та mixed-spice-or-cinnamon choice лишилися optional. Agua
fresca зберігає source-primary 2 1/2 lb і source-authored about-7-cup
computational equivalent, fine sieve, very-cold endpoint та approximate
serving без derived total volume. `prepMinutes: 0` використано лише де source
не має окремого duration; bounded/approximate wording лишилося у steps/notes.

Додано 17 exact ProductDefinition: dry black beans, tomato paste, wine
vinegar, chipotle in adobo, canola oil, cooked brown rice, pecan, fresh
whole-grain breadcrumbs, whole-grain bun, tomato slice, red-onion slice, Bibb
leaf, prepared seedless watermelon, medium banana, optional mixed-spice-or-
cinnamon, fruit-sweetened cranberry juice/nectar і fresh lime juice. Reused 19
existing identities; лише `orange-juice` розширено `ml`→`ml/cup`, а
`all-purpose-flour` — `tbsp/cup`→`tbsp/cup/g`. Unsupported conversions,
placeholder/package units і synonymous duplicates відсутні. Додано 4
recipe-specific institutional RecipeSource, отже products/sources = 193/64.

Compatibility додано рівно 36 records; vectors:
B24-04 N/I/N/I/I/I/I/N/I, B24-06 I/C/I/C/I/C/I/C/C, B24-07
I/C/I/C/I/C/I/C/C, B24-09 I/C/I/C/I/C/I/C/C. Final C/I/N: №4 10/28/31,
№5 23/36/10, №5п 7/30/32, №8 34/29/6, №9 19/39/11, №10 35/17/17, №12
16/32/21, flare 9/25/35, remission 14/55/0. Flare отримав два compatible
`drink` і один compatible `bakery`; burger не оголошено gap closure.

Final totals: 69 recipes / 193 products / 64 recipe sources / 621
compatibility. Categories main/breakfast/soup/side/dessert/snack/drink/bakery =
19/12/10/10/6/2/7/3; vegetarian/chicken/fish = 51/9/9. Main = 3 vegetarian /
8 chicken / 8 fish; legume/tofu/egg/grain-led vegetarian main = 2/0/1/0.
Marker `production-catalog-2026-07-30-batch-22` →
`production-catalog-2026-07-30-batch-23`; persistence schema v1, storage key
`dieta26.shopping.v1`, payload shape і stale recovery незмінні. Research Batch
24 лишається 4 accept / 0 hold / 8 reject; Research Batch 25, push і deploy не
виконувалися.

Validation: Prettier write/check, ESLint zero warnings, focused production/
profile/persistence/recipe-page/shopping 6 files / 195 tests, isolated full 14
files / 303 tests, TypeScript, production PWA build, runtime catalog integrity
і structural totals пройдено. PWA precache: 10 entries / 786.62 KiB. Main chunk
782.95 kB warning лишається non-blocking. `git diff --check` і final
append-only audit пройдено.

## Попередній етап

Підетап 9AV. Recipe Candidate Batch 24.

Статус: завершено 2026-07-30. На exact clean checkpoint `master`,
`e2e28eee61071985f55c7ecbbb17479d08137dea` (`feat: add twenty-second
production recipe batch`) live audit повторно підтвердив 65 recipes, 176
products, 60 sources, 585/585 compatibility, marker
`production-catalog-2026-07-30-batch-22`, schema v1 і storage key
`dieta26.shopping.v1`.

Поточні categories main/breakfast/soup/side/dessert/snack/drink/bakery =
18/12/10/10/6/2/5/2; vegetarian/chicken/fish = 47/9/9. Із 18 mains лише 2
vegetarian проти 8 chicken і 8 fish; functional vegetarian-main coverage:
legume-led 1, tofu/soy-led 0, egg-led 1, grain-led 0. Live C/I/N: №4
10/25/30, №5 20/35/10, №5п 7/27/31, №8 31/28/6, №9 19/35/11, №10
32/16/17, №12 16/28/21, flare 6/25/34, remission 11/54/0. №5п і flare
мають C-main/soup/breakfast/side, але не мають
C-dessert/snack/drink/bakery.

Після duplicate/source/formula/product gate задокументовано рівно 12 нових
canonical identities B24-01…B24-12: 4 vegetarian mains і 8 candidates для
underrepresented non-main categories. Результат першого й повторного decision
audit однаковий: **4 accept / 0 hold / 8 reject**. Accept: B24-04 Black bean
burgers with chipotle ketchup, B24-06 Watermelon Cooler, B24-07 Mini apple and
banana muffins, B24-09 Watermelon-cranberry agua fresca. Rejects мають
source-authored ingredient branches, package-dependent process або unmeasured
pan fat; жоден range, approximate endpoint або відсутній окремий prep total не
трактовано як blocker.

Пакет:
`docs/RECIPE_CANDIDATES_BATCH_24.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_24.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_24.md`. Prospective matrix 108/108,
C/I/N = 29/61/18; `I` не рахувалося gap closure. Production Batch 23
eligibility мають B24-04/06/07/09. Production data/code/tests/marker/schema
не змінено; Production Batch 23, Research Batch 25, push і deploy не
виконувалися.

Validation: Prettier write/check; ESLint zero warnings; focused catalog/profile
2 files / 115 tests; окремий full 14 files / 284 tests; TypeScript; Vite/PWA
production build із 10 precache entries / 760.75 KiB; catalog integrity,
manual 12-ID/12-vector audit і `git diff --check` успішні. Перший
паралельний full-suite run мав 3 UI timeouts під одночасним build/lint/test
навантаженням; isolated rerun пройшов 284/284. Main chunk 756.46 kB warning
лишається non-blocking.

## Попередній етап

Підетап 9AU. Production-імпорт Recipe Batch 22.

Статус: завершено 2026-07-30. На exact clean checkpoint `master`,
`4b2a914467e8d4b996ea1bfc6a03883a91c0a69e` (`docs: correct batch 23
compatibility vector`) повторно підтверджено baseline 59 recipes, 172 products,
55 sources, 531 compatibility records, marker
`production-catalog-2026-07-29-batch-21`, schema v1 і storage key
`dieta26.shopping.v1`.

Append-only імпортовано рівно шість `accept after re-audit` із Research Batch
23: B23-01 `recipe-steamed-cod-nmfs` / «Тріска на парі під тиском» (`main`, 6
порцій); B23-05 `recipe-arrowroot-gruel-boland` / «Рідка каша з ароруту»
(`soup`, 1); B23-06 `recipe-oyster-tea-no-1-boland` / «Проціджений устричний
відвар» (`soup`, 1); B23-08 `recipe-quick-grits-quaker` / «Швидка каша з
гоміні» (`breakfast`, 4); B23-09
`recipe-old-fashioned-standard-grits-quaker` / «Класична каша з гоміні»
(`breakfast`, 4); B23-11 `recipe-boiled-potatoes-act` / «Відварена очищена
картопля» (`side`, 2). Усі 59 попередніх recipes і historical
candidate/audit/resolution documents лишилися незмінними; B23-02, B23-07,
B23-12 та Research Batch 24 не імпортовано.

Canonical formulas і процес перенесено без довільних замін. B23-01: 2 lb =
907.18474 g cod, 1 tsp salt, 1 cup boiling water, 8 хв при 15 lb pressure із
повним спадом тиску. B23-05: 1 tbsp arrowroot, 1 saltspoon = 0.25 tsp salt,
scant 1 tsp sugar, 1 cup hot water, 1 cup milk, 2 tbsp cold water; 20 хв,
кипіння, молоко до boiling point і проціджування. B23-06: 8 oysters, 1 cup
water, 1/2 saltspoon = 0.125 tsp salt; 5 хв, slow boil/simmer і
проціджування. B23-08 зберігає 5–7 хв до загустіння, B23-09 — 15–20 хв до
загустіння; summary `cookMinutes` використовує верхню межу 7/20. B23-11:
3 medium peeled/quartered potatoes, 1 litre water, приблизно 15 хв до повної
м'якості; approximate характер лишився в notes/steps.

Додано 5 verified sources: `institutional_verified` NOAA/NMFS Fishery Leaflet 269 і ACT Health Mixing Bowl; `professional_verified`
Boland *Handbook of Invalid Cooking*, Quaker Quick Grits, Quaker Old Fashioned
Standard Grits і ACT Health Mixing Bowl. Додано 4 products:
`arrowroot-starch-dry`, `oyster-fresh`, `quaker-quick-grits-dry`,
`quaker-old-fashioned-standard-grits-dry`; reused `cod-fillet`, `salt`,
`water`, `sugar-granulated`, `milk-unspecified`, `potato-medium`. Для
`milk-unspecified` append-only розширено allowed units на `cup`; Quick і Old
Fashioned grits лишилися різними branded products. Нових conversions немає;
історичні saltspoon значення збережено як audited exact teaspoon amounts.

Compatibility перенесено рівно 54/54 без reclassification: B23-01
**I/I/I/I/C/C/I/C/C**, B23-05 **I/I/I/I/C/C/I/I/C**, B23-06
**I/I/I/I/I/I/I/C/C**, B23-08 **I/I/I/I/C/C/I/C/C**, B23-09
**C/C/C/C/I/C/C/C/C**, B23-11 **C/C/C/C/I/C/C/C/C**. Final C/I/N: №4
10/25/30, №5 20/35/10, №5п 7/27/31, №8 31/28/6, №9 19/35/11, №10
32/16/17, №12 16/28/21, flare 6/25/34, remission 11/54/0. Critical gaps
закрито unconditional C: №5п `main` B23-01 і `soup` B23-05; flare `main`
B23-01, `soup` B23-06, `breakfast` B23-08/B23-09. B23-11 додає вже покритий
`side`.

Production totals: 65 recipes, 176 products, 60 sources, 585/585
compatibility. Categories: dessert 6, main 18, side 10, breakfast 12, soup 10,
drink 5, snack 2, bakery 2; vegetarian/chicken/fish = 47/9/9. Marker оновлено
до `production-catalog-2026-07-30-batch-22`; schema v1 і
`dieta26.shopping.v1` незмінні. Перевірено current hydration, stale Batch 21
selection preservation, minimal user-only payload, scaling, aggregation і UI
усіх шести рецептів.

Validation: Prettier write/check; ESLint zero warnings; focused catalog/UI/
shopping/persistence 4 files / 162 tests; full 14 files / 284 tests; окремий `tsc -b`;
production Vite/PWA build із 10 precache entries / 760.75 KiB; catalog
integrity і `git diff --check` успішні. Main chunk 756.46 kB warning лишається
non-blocking. Research Batch 24, push і deploy не виконувалися.

## Попередній етап

Підетап 9AS. Документаційне дослідження Recipe Candidate Batch 23 як
critical-compatibility rescue для №5п і НЯК-загострення.

Статус: завершено 2026-07-29. Exact checkpoint: чистий `master`,
`ea54aca44b2dd604ae9509bc94ec8c7ecede280f` (`feat: add twenty-first
production recipe batch`). Repository baseline повторно підтверджено: 59
recipes, 172 products, 55 sources, 531/531 compatibility; marker
`production-catalog-2026-07-29-batch-21`, schema v1 і
`dieta26.shopping.v1`.

Перевірено 103 canonical recipes у 18 institutional/professional collections,
включно з pancreatic/low-fat, low-fibre/low-residue, bland/soft,
texture-modified, GI/IBD/post-operative sources. Pre-numbering відсіяно 91:
19 duplicates, 32 без critical-C path, 22 incomplete, 18 з quantity/formula/
method branches. Рівно B23-01…B23-12 — unique; distribution 4 main / 3 soup /
3 breakfast / 2 side.

Результат: **0 accept / 9 hold / 3 reject**. Holds мають рівно один source
або schema blocker; rejects B23-03/B23-04/B23-10 — три near misses, що
провалили complete-formula audit. Fixed-composition holds B23-01/B23-05/B23-06/
B23-08/B23-09/B23-11/B23-12 отримали prospective vectors, але hold-C не
рахується gap closure. Accepted C для №5п і flare = 0; Production Batch 22
eligibility = none. №5п далі не має C-`soup`/`main`, flare —
C-`soup`/`breakfast`/`main`.

Пакет: `docs/RECIPE_CANDIDATES_BATCH_23.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_23.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_23.md`. Production data/code/tests,
Research Batch 22 2/2/8 і Production Batch 21 не змінено. Production Batch 22,
Research Batch 24, push і deploy не виконувалися.

Validation: Prettier write/check; ESLint zero warnings; focused production
catalog/compatibility integrity 1 file / 100 tests; full 14 files / 268 tests;
TypeScript/Vite/PWA build із 10 precache entries / 737.09 KiB; repository
catalog validation і `git diff --check` успішні. Main chunk 732.23 kB warning
лишається non-blocking.

## Раніший етап
Підетап 9AR. Production-імпорт Recipe Batch 21.

Статус: завершено 2026-07-29. Checkpoint: чистий `master`,
`df8e7325594b442ac41fb95a8acedbd4297a2a85`
(`docs: research twenty-second recipe batch`). Canonical ADA Diabetes Food Hub
та University of Illinois Extension pages відкрито напряму; live formulas,
yields, methods і endpoints збігаються з Batch 22 audits. Duplicate result
обох candidates повторно підтверджено як `unique`.

Append-only імпортовано рівно B22-01 як
`recipe-easy-perfectly-poached-chicken-breast-ada` /
`nizhno-prypushchena-kuriacha-hrudka` / «Ніжно припущена куряча грудка» та
B22-10 як `recipe-white-rice-vegetables-illinois-extension` /
`bilyi-rys-iz-tsybuleiu-ta-chasnykom` / «Білий рис із цибулею та часником».
Обидва `original`, `adaptations: []`; B22-06, B22-08, усі reject і
pre-numbering candidates не імпортовано.

B22-01: 4 порції по одній 4-oz грудці; 4 cup low-sodium chicken broth, 1 medium
quartered onion, 2 chopped carrots, 2 chopped celery stalks, 3 smashed garlic
cloves, 1 bay leaf, по 1/2 tsp kosher salt/black pepper і 4 boneless skinless
breasts. Курка представлена як 4 `piece`; 4 oz лишається serving note без
mass–piece conversion. Sequence: medium simmer, fully submerged chicken,
covered low 15–20 хв до 165°F/74°C, rest, slice/shred.

B22-10: 6 порцій по 1/2 cup; 1/2 tbsp vegetable oil, 1/2 medium chopped onion,
1 tsp minced garlic, 1 cup dry long-grain white rice, 2 cups hot water, 1/2 tsp
salt. Serving volume не є ingredient. Source-explicit optional 1/2 cup
fresh/frozen corn, peas, carrots or peppers лишено поза fixed formula, але
збережено в conditional step/note. Sequence: sauté, full boil, covered simmer
15 хв without stirring, optional +5 хв, turn, heat off, covered rest 15 хв.

Додано 2 `institutional_verified` sources і 2 products: `celery-stalk`
(`piece`), `rice-long-grain-white-dry` (`cup`). Reused 11:
`chicken-broth-reduced-sodium`, `onion-yellow`, `carrot`, `garlic-clove`,
`bay-leaf`, `kosher-salt`, `black-pepper-ground`,
`chicken-breast-boneless-skinless`, `vegetable-oil`, `water`, `salt`.
Chicken breast отримала allowed `piece` поруч із `g`; `cup` має українську UI
label «скл.». Нових units, duplicate products/sources або conversions немає.

Compatibility — рівно 18/18: B22-01 **I/I/I/C/C/I/I/I/I**, B22-10
**I/I/I/C/I/C/I/I/I**. Totals: 59 recipes, 172 products, 55 sources, 531/531
compatibility. Categories: main 17, breakfast 10, soup 8, dessert 6, side 9,
snack 2, drink 5, bakery 2; vegetarian/chicken/fish = 43/9/7. C/I/N: №4
7/22/30, №5 15/34/10, №5п 2/26/31, №8 25/28/6, №9 17/31/11, №10 29/13/17,
№12 11/27/21, flare 1/24/34, remission 5/54/0.

Gaps незмінні: №5п має C лише Basic Polenta/Rice Porridge TAMU без
C-`soup`/`main`; flare — лише Basic Polenta без
C-`soup`/`breakfast`/`main`. Обидва imports мають I для цих profiles.

Marker: `production-catalog-2026-07-29-batch-20` →
`production-catalog-2026-07-29-batch-21`. Schema v1 і storage key
`dieta26.shopping.v1` незмінні; current hydration і stale Batch 20
data-preservation перевірено без migration/clear.

Validation: Prettier write/check; ESLint zero warnings; focused catalog/UI/
persistence 3 files / 138 tests; focused shopping/persistence 4 / 93; full 14 /
268; TypeScript/Vite/PWA build, 10-entry / 737.09 KiB precache. Main chunk
732.23 kB warning non-blocking. Research Batch 22 лишився 2/2/8; Research Batch
23, push і deploy не виконувалися.

## Попередній етап

Підетап 9AP. Production-імпорт Recipe Batch 20.

Статус: завершено 2026-07-29. Після точного checkpoint на `master`,
`b3ee9fe4d1461c73243717fff23cfbe5e37d3ddd` і чистому дереві повторно відкрито
всі три canonical sources BWH, Alberta Health Services та Memorial Sloan
Kettering. Їхні formulas, yield і methods досі збігаються з Research Batch 21;
усі три recipes були відсутні з production.

Append-only імпортовано рівно B21-01 Baked Stuffed Chicken with Spinach and Goat
Cheese, B21-02 Creamy Mashed Potatoes і B21-03 Sweet Potato and Leek Soup.
Усі три `original`, `adaptations: []`; жоден із 9 hold candidates не
імпортовано. Додано 3 `institutional_verified` sources і 7 exact products;
лише `onion-yellow` та `leek` отримали source-required `cup`/`tbsp`.

Перенесено рівно 27/27 compatibility records без reclassification: vectors
N/I/N/C/C/I/I/N/I, I/N/N/N/I/N/I/I/I та I/I/I/C/C/C/I/I/I. Колишнє очікування
№5п `2/25/30` було арифметичною помилкою: baseline `2/23/29` + B21-01 N +
B21-02 N + B21-03 I = **`2/24/31`**. Жоден audited vector або compatibility
record не змінено заради старого неправильного total.

Production totals: 57 recipes, 513/513 compatibility. Categories: main 16,
breakfast 10, soup 8, dessert 6, side 8, snack 2, drink 5, bakery 2;
vegetarian/chicken/fish = 42/8/7. Final C/I/N: №4 7/20/30, №5 15/32/10,
№5п 2/24/31, №8 23/28/6, №9 16/30/11, №10 28/12/17, №12 11/25/21,
НЯК-загострення 1/22/34, НЯК-ремісія 5/52/0. Marker —
`production-catalog-2026-07-29-batch-20`; schema v1 і storage key
`dieta26.shopping.v1` незмінні.

Format write/check, ESLint zero warnings, focused catalog/UI 2 files / 105
tests, full 14 files / 255 tests, TypeScript/Vite/PWA build, catalog integrity,
shopping scaling/aggregation і 10-entry / 724.75 KiB precache успішні. Main
chunk 719.59 kB має відомий non-blocking warning. Research Batch 22, push,
deploy і persistence migration не виконувалися.

## Раніший етап

Підетап 9AO. Документаційне дослідження Recipe Candidate Batch 21.

Статус: завершено 2026-07-28. На re-audited baseline із 54 recipes і 486/486
compatibility records повторно підраховано category mix та всі дев’ять C/I/N
профілів. №5п має лише 2 C (`side`, `breakfast`) і не має C
`soup`/`main`; НЯК-загострення має лише 1 C (`side`) і не має C
`soup`/`breakfast`/`main`.

Після mandatory duplicate gate досліджено рівно 12 нових canonical identities.
Результат: **3 accept / 9 hold / 0 reject**. Shortlist: B21-01 Baked Stuffed
Chicken with Spinach and Goat Cheese, B21-02 Creamy Mashed Potatoes, B21-03
Sweet Potato and Leek Soup. Prospective matrix 27/27; C/I/N = 5/15/7; vectors
N/I/N/C/C/I/I/N/I, I/N/N/N/I/N/I/I/I та I/I/I/C/C/C/I/I/I. Жоден accept не
закриває critical gap unconditional C для №5п або flare.

Повний пакет: `docs/RECIPE_CANDIDATES_BATCH_21.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_21.md` і
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_21.md`. Production data/code та
інваріанти не змінено: 54 recipes, 486/486 compatibility, marker
`production-catalog-2026-07-28-batch-19`, schema v1, storage key
`dieta26.shopping.v1`; Research Batch 20 лишився 0/11/2. Production Batch 20,
Research Batch 22, push і deploy не виконувалися.

Format write/check, ESLint zero warnings, focused 2 files / 91 tests, full 14
files / 248 tests, production/PWA build із 10 precache entries успішні; відомий
large-chunk warning non-blocking.

## Ще раніший етап

Підетап 9AN. Dedicated source-fidelity і compatibility re-audit чинного
`recipe-easy-carrot-soup-nhs`.

Статус: завершено 2026-07-28. Канонічну NHS сторінку відкрито напряму й
повторно звірено institution/URL/title, 15 + 25 хв, 4 порції, повну формулу,
optional ingredients, sequence та endpoints. Production виправлено з exact
`500 g` на source-primary `8 piece`; «приблизно 500 г» лишено лише note без
shopping aggregation або mass–piece conversion. Existing `carrot` уже
підтримував `piece`, тому products не змінено.

Optional 1 pinch pepper і singular small bunch coriander збережено як 1 `pinch`
і 1 `bunch` із size note; жодної tsp/mass/piece конверсії не створено. Onion
note позбавлено непідтвердженого «очистити»; gentle reheat, cheese remainder,
wholemeal-bread serving suggestion і root-vegetable alternatives представлені
source-faithfully. Recipe лишився `original` без adaptations.

Compatibility незалежно переоцінено в canonical order. Previous vector
N/I/N/C/I/C/I/N/I змінено на **I/I/I/C/I/N/I/I/I**: №4, №5п і
НЯК-загострення N→I через м’яку гладку технологію без абсолютної profile-level
exclusion, але з tolerance factors onion/dairy/fibre/stock; №10 C→N через
опубліковані NHS 1 г солі на порцію. Решта п’ять cells підтверджені. Повний
audit: `docs/EASY_CARROT_SOUP_REAUDIT.md`.

Інваріанти: 54 recipes, 486/486 compatibility, marker
`production-catalog-2026-07-28-batch-19`, schema v1, storage key
`dieta26.shopping.v1`; Research Batch 20 лишився 0 accept / 11 hold / 2 reject.
Новий recipe, Production Batch 20 і Research Batch 21 не створювалися.

Format write/check, ESLint zero warnings, focused 2 files / 98 tests, full 14
files / 248 tests, production/PWA build із 10 precache entries та catalog
integrity успішні; відомий large-chunk warning non-blocking.

## Стартова точка

- Старт 9AQ: чисте робоче дерево, гілка `master`, commit
  `f52d495259a424065aa5870ddb30941239f1e578`
  (`feat: add twentieth production recipe batch`); production — 57 recipes,
  170 products, 53 sources, compatibility — 513/513; marker
  `production-catalog-2026-07-29-batch-20`, schema v1, storage key
  `dieta26.shopping.v1`; Production Batch 21 і Research Batch 23 не починалися.
- Старт 9AP: чисте робоче дерево, гілка `master`, commit
  `b3ee9fe4d1461c73243717fff23cfbe5e37d3ddd`
  (`docs: research twenty-first recipe batch`); production — 54 recipes,
  compatibility — 486/486, marker
  `production-catalog-2026-07-28-batch-19`, schema v1, storage key
  `dieta26.shopping.v1`; Production Batch 20 і Research Batch 22 були
  відсутні.
- Старт 9AO: чисте робоче дерево, гілка `master`, commit
  `7500e8f82f2326dde022b598d7d173aaf60877ca`
  (`fix: re-audit NHS carrot soup`); production — 54 recipes, compatibility —
  486/486, marker `production-catalog-2026-07-28-batch-19`, schema v1, storage
  key `dieta26.shopping.v1`.

- Старт 9AN: чисте робоче дерево, гілка `master`, commit
  `8fcc6247daf92b81ca22197136b25ec9aa05b2a7`
  (`docs: correct twentieth recipe batch`); production — 54 recipes,
  compatibility — 486/486, marker `production-catalog-2026-07-28-batch-19`,
  schema v1, storage key `dieta26.shopping.v1`.
- Старт корекції Research Batch 20: чисте робоче дерево, гілка `master`,
  commit `c81b1fd5f57b9c780cb40d092bff7bb5f17e9d13`
  (`docs: research twentieth recipe batch`); production — 54 recipes,
  compatibility — 486/486; marker `production-catalog-2026-07-28-batch-19`,
  schema v1, storage key `dieta26.shopping.v1`.
- Старт 9AM: чисте робоче дерево, гілка `master`, commit
  `6c8bb435db29e8b39f2bd99328ab45042d51cecc`
  (`feat: add nineteenth production recipe batch`); production — 54 recipes,
  compatibility — 486/486; marker `production-catalog-2026-07-28-batch-19`,
  schema v1, storage key `dieta26.shopping.v1`.
- Старт 9AL: чисте робоче дерево, гілка `master`, commit
  `bc5bc1a9754ac1d3a63691c8efe20d910c211e29`
  (`docs: research nineteenth recipe batch`); production — 53 recipes,
  compatibility — 477/477, останній recipe —
  `recipe-lime-coconut-chicken-msk`; marker —
  `production-catalog-2026-07-27-batch-18`, schema v1, storage key
  `dieta26.shopping.v1`.
- Старт 9AK: чисте робоче дерево, гілка `master`, commit
  `9e93bfb3b3234a2fd3b42ca47b71e5ae5da5c6d4`
  (`feat: add eighteenth production recipe batch`); production — 53 recipes,
  compatibility — 477/477, останній recipe —
  `recipe-lime-coconut-chicken-msk`; усі три Batch 18 recipes `original`, без
  adaptations; marker — `production-catalog-2026-07-27-batch-18`, schema v1,
  storage key `dieta26.shopping.v1`.
- Старт 9AJ: чисте робоче дерево, гілка `master`, commit
  `0a56546388ed20d39fd8c1b1f448235cdbc689e3`
  (`docs: research eighteenth recipe batch`); production — 50 recipes,
  compatibility — 450/450, останній recipe —
  `recipe-banana-bread-muffins-msk`; marker —
  `production-catalog-2026-07-27-batch-17`, schema v1, storage key
  `dieta26.shopping.v1`.
- Старт 9AI: чисте робоче дерево, гілка `master`, commit
  `e82a36ad550ed48fcd4e67bed3dc4bf4e169d459`
  (`feat: add seventeenth production recipe batch`); production — 50 recipes,
  compatibility — 450/450, останній recipe —
  `recipe-banana-bread-muffins-msk`, `original`, без adaptations; marker —
  `production-catalog-2026-07-27-batch-17`, schema v1, storage key
  `dieta26.shopping.v1`.
- Старт 9AH: чисте робоче дерево, гілка `master`, commit
  `086f5d610d5a09995b7e026524c32de2e8d454f4`
  (`docs: research seventeenth recipe batch`); production — 49 recipes,
  compatibility — 441/441, marker —
  `production-catalog-2026-07-27-batch-16`, schema v1, storage key
  `dieta26.shopping.v1`; Production Batch 17 і Research Batch 18 не починалися.
- Старт 9AG: чисте робоче дерево, гілка `master`, commit
  `d8b00b119ea60008eb63cfe37a5b460d1ed09dca`
  (`feat: add sixteenth production recipe batch`); production — 49 recipes,
  compatibility — 441/441, marker —
  `production-catalog-2026-07-27-batch-16`, schema v1, storage key
  `dieta26.shopping.v1`; п’ять Batch 16 IDs були рівно одним фінальним
  append-only slice.
- Робоче дерево було чистим; warning глобального Git ignore не змінювався.
- Стартовий commit: `f1d9cea1d7f8c049522d0d8be1324651f00a7d4a`.
- Baseline: 13 test files / 144 tests, успішні format, lint і production build.
- `docs/CONTENT_POLICY.md`, названий у завданні, у repository відсутній;
  застосовано `SOURCES_POLICY`, `RECIPE_IMPORT_CHECKLIST`, AGENTS і чинні схеми.
- Старт 9C: чисте робоче дерево, commit
  `e71a60a` (`feat: add first production recipe batch`), production-каталог —
  рівно 5 рецептів.
- Старт 9D: чисте робоче дерево, commit `6322f32`; baseline — 14 test files / 148
  tests, production-каталог — рівно 5 рецептів.
- Старт 9E: чисте робоче дерево, commit `883c7ca`; baseline — 14 test files / 156
  tests, production-каталог — рівно 8 рецептів.
- Старт 9F: чисте робоче дерево, commit `03c757e`; baseline — 14 test files / 156
  tests, production-каталог — рівно 8 рецептів.
- Старт 9G: чисте робоче дерево, commit `32d3c82`; baseline — 14 test files / 160
  tests, production-каталог — рівно 12 рецептів.
- Старт 9H: чисте робоче дерево, гілка `master`, commit `09c459c`; baseline —
  production-каталог із рівно 12 рецептів.
- Старт 9I: чисте робоче дерево, гілка `master`, commit
  `84bd1334a4efcdd854b7e3f320addde8f6a49333`; production-каталог — рівно 16
  рецептів.
- Старт 9J: чисте робоче дерево, гілка `master`, commit
  `b883129a922ec6f97a481fe065f0d6743ae6da3a`; production-каталог — рівно 16
  рецептів.
- Старт 9K: чисте робоче дерево, гілка `master`, commit
  `70acae422fd9fc257ca7ecf9d32fb3fc075a52c9`; production-каталог — рівно 19
  рецептів.
- Старт 9L: чисте робоче дерево, гілка `master`, commit
  `c0c871bfe4739e4bdd9390b6096ffdbf9e5921d7`; production-каталог — рівно 19
  рецептів.
- Старт 9R: чисте робоче дерево, гілка `master`, commit
  `cc19db9d4cab7a7cc790c60a93ea4b5a7bc770ed`
  (`docs: research ninth recipe batch`); production-каталог — рівно 29
  рецептів, marker — `production-catalog-2026-07-24-batch-08`, schema — v1.
- Старт 9T: чисте робоче дерево, гілка `master`, commit
  `ceb039e0cd68351dc35b35205e3b13459af81496`
  (`docs: research tenth recipe batch`); production-каталог — рівно 33
  recipes, marker — `production-catalog-2026-07-24-batch-09`, schema — v1.
- Старт 9U: чисте робоче дерево, гілка `master`, commit
  `6e03736e38a0aa0fef822c2e3503c1d41eba8ba5`
  (`feat: add tenth production recipe batch`); production-каталог — рівно 37
  recipes, marker — `production-catalog-2026-07-25-batch-10`, schema — v1;
  production Batch 10 містить B10-01, B10-02, B10-03 і B10-07.
- Старт 9V: чисте робоче дерево, гілка `master`, commit
  `1b0294852543102910e5afbb5e992cffc2833e25`
  (`docs: research eleventh recipe batch`); production-каталог — рівно 37
  recipes, marker — `production-catalog-2026-07-25-batch-10`, schema — v1.
  Етап 9U завершено; Batch 11 research мав 12 candidates, 3 `accept`, 9
  `hold`, 0 `reject`, shortlist B11-01/B11-02/B11-03 і compatibility 108/108.
- Старт 9W: чисте робоче дерево, гілка `master`, commit
  `2eae86fa96cd42a711c9f0f5e23657a565d6ad2e`
  (`feat: add eleventh production recipe batch`); production — 40 recipes,
  Batch 11 production = 3 recipes і 27/27, total compatibility = 360/360,
  marker — `production-catalog-2026-07-25-batch-11`, schema — v1.
- Старт 9X: чисте робоче дерево, гілка `master`, commit
  `b5480addd15a9e9224b2a4bc41a39306c6ac1dc1`
  (`docs: research twelfth recipe batch`); production — 40 recipes,
  compatibility — 360/360, marker —
  `production-catalog-2026-07-25-batch-11`, schema — v1; Batch 12 research
  мав рівно один `accept` B12-06 і 11 `hold`.
- Старт 9Y: чисте робоче дерево, гілка `master`, commit
  `590d09f3bbbc8c0725b22ddc09ae4b813ad333f7`
  (`feat: add twelfth production recipe batch`); production — 41 recipe,
  compatibility — 369/369, marker —
  `production-catalog-2026-07-25-batch-12`, schema — v1.
- Старт 9AA: чисте робоче дерево, гілка `master`, commit
  `51761df2e5c203087e67297cbc1fc99ba120855c`
  (`feat: add thirteenth production recipe batch`); production — 42 recipes,
  compatibility — 378/378, marker —
  `production-catalog-2026-07-26-batch-13`, schema — v1.
- Старт 9AB: чисте робоче дерево, гілка `master`, commit
  `a2018234567eebf1c7314f6804e5e2c3b4b5e8e4`
  (`docs: research fourteenth recipe batch`); production — 42 recipes,
  compatibility — 378/378, marker —
  `production-catalog-2026-07-26-batch-13`, schema — v1; Batch 14 research мав
  1 `accept` B14-03, 11 `hold`, 0 `reject`.
- Старт 9AC: чисте робоче дерево, гілка `master`, commit
  `699f9ea427f74cc332b1768eb0f00768c51f4815`
  (`feat: add fourteenth production recipe batch`); production — 43 recipes,
  compatibility — 387/387, marker —
  `production-catalog-2026-07-27-batch-14`, schema — v1.
- Старт 9AE: чисте робоче дерево, гілка `master`, commit
  `afc0e7ed567205e7155bbeec4e998a870e74ba72`
  (`feat: add fifteenth production recipe batch`); production — 44 recipes,
  compatibility — 396/396, marker —
  `production-catalog-2026-07-27-batch-15`, schema — v1.
- Старт 9AF: чисте робоче дерево, гілка `master`, commit
  `2c254b4e73d7ce539eb6d6b58a850d41d5d5afc7`
  (`docs: research sixteenth recipe batch`); production — 44 recipes,
  compatibility — 396/396, останній recipe — `recipe-uguisu-tofu-gbc` без
  adaptations, marker — `production-catalog-2026-07-27-batch-15`, schema — v1.

## Реалізовано

### Підетап 9AP — двадцятий production-batch

- Append-only у research-порядку імпортовано лише B21-01/B21-02/B21-03 як
  `main`/`side`/`soup`; exact source-original formulas, yields, units,
  sequences, endpoints, optional policy й `adaptations: []` збережено.
- Додано 3 canonical institutional sources і 7 недубльованих products. Reused
  chicken breast, spinach, onion, olive oil, potato, salt, black pepper, garlic,
  leek і water; лише onion/leek розширено на source-native cup/tbsp.
- Exact vectors N/I/N/C/C/I/I/N/I, I/N/N/N/I/N/I/I/I,
  I/I/I/C/C/C/I/I/I перенесено без змін. №5п виправлено арифметично, а не
  медично: `2/23/29 + N + N + I = 2/24/31`; superseded `2/25/30` не
  відтворювали штучною зміною records.
- Production: 57 recipes, 513/513 compatibility; categories 16/10/8/6/8/2/5/2
  для main/breakfast/soup/dessert/side/snack/drink/bakery; marker batch 20,
  schema v1 і shopping storage key незмінні.
- Format, lint, focused 105, full 255, production/PWA build, shopping tests і
  catalog integrity успішні. Research Batch 22, push і deploy не починалися.

### Підетап 9AN — re-audit чинного NHS carrot soup

- Прямо перевірено canonical NHS page; зафіксовано повний field-by-field audit у
  `docs/EASY_CARROT_SOUP_REAUDIT.md` без переписування Batch 02/20 history.
- Computational carrot quantity виправлено 500 g → 8 piece; approximate 500 g
  лишено non-computational note. Product/unit schema змін не потребували.
- Optional pepper/coriander лишилися source-native `pinch`/`bunch`; required
  cheese total, ingredient identities, ID/slug/source/original status збережені.
- Compatibility repair торкнувся лише чотирьох cells цього recipe: №4 N→I,
  №5п N→I, №10 C→N, НЯК-загострення N→I. Final vector —
  I/I/I/C/I/N/I/I/I.
- Focused catalog і Ukrainian detail rendering coverage оновлено; production
  counts, marker, schema/storage і Batch 20 research totals незмінні.

### Підетап 9AM — двадцятий research-batch, виправлено

- Первинний audit мав duplicate-detection failure: B20-01 Easy Carrot Soup є
  exact B02-04 / production `recipe-easy-carrot-soup-nhs`, тому рішення
  виправлено на `reject` із reason «exact duplicate of an existing production
  recipe already imported through Batch 02».
- Додано B20-13 Creamy Potato Leek Soup з canonical MedlinePlus/NLM URL:
  genuinely new identity за URL, source, title, formula і method, але `hold`
  через дві mandatory product branches. Йому не присвоєно удаваний
  compatibility vector; critical soup gaps не закрито.
- Corrected decisions: 0 `accept`, 11 `hold`, 2 `reject`. Production shortlist
  порожній; Production Batch 20 заблоковано.
- Invalid B20-01 vector I/I/I/C/I/N/I/I/I збережено лише як audit trail.
  Existing production vector N/I/N/C/I/C/I/N/I і exact-500-g representation не
  змінено; canonical 8 carrots/about 500 g discrepancy відкладено до окремого
  re-audit Batch 02 evidence, current methodology, source і production data.
- Post-production source correction для B19-02 лишається без змін: 4 кльоцки
  total, 2 servings, 2 dumplings/serving, без вигаданої маси або adaptation.
- Production/code/tests не змінено: 54 recipes, 486/486 compatibility, marker
  `production-catalog-2026-07-28-batch-19`, schema v1 і
  `dieta26.shopping.v1` незмінні. Prettier check, ESLint zero warnings,
  targeted catalog integrity 83/83, full 14 files / 247 tests і production/PWA
  build успішні; known large-chunk warning не є blocking.
- Production Batch 20, Research Batch 21, recipe repair, push і deploy не
  виконувалися.

### Підетап 9AL — дев’ятнадцятий production-batch

- Append-only імпортовано лише accepted B19-02
  `recipe-easy-chicken-dumplings-myplate` /
  `prostyi-kuriachyi-sup-z-kliotskamy` / «Простий курячий суп із кльоцками»
  як source-original `soup`, `adaptations: []`. Збережено exact 2 servings,
  приблизно 257 г на порцію, 4 кльоцки загалом / по 2 на порцію, усі quantities,
  source-defined dash = 1/16 tsp, omitted optional 1/4 tsp soup salt і covered
  15-minute endpoint без вигаданого часу, маси кльоцки чи температури.
- Added ProductDefinition: `cooked-chicken-diced-unspecified`; reused:
  `all-purpose-flour`, `water`, `chicken-broth-reduced-sodium`,
  `black-pepper-ground`, `baking-powder`, `salt`, `milk-fat-free`. Лише flour
  і broth розширено на exact source-native `cup`; mass↔volume conversion та
  duplicate chicken-breast identity не створено.
- Added RecipeSource `myplate-easy-chicken-dumplings`: USDA MyPlate /
  University of Illinois Extension Service, exact HTTPS canonical URL,
  `institutional_verified`, `culinary`, accessed 2026-07-28.
- Exact vector I/C/I/C/C/N/I/I/I перенесено без reclassification. Final
  C/I/N: №4 7/17/30, №5 15/30/9, №5п 2/22/30, №8 21/28/5, №9 14/29/11,
  №10 28/11/15, №12 11/22/21, НЯК-загострення 1/19/34,
  НЯК-ремісія 5/49/0. №5п лишився з 2 C, flare — з 1 C; compatible soup для
  обох критичних профілів досі немає.
- Production totals: 54 recipes, 486/486 compatibility; categories — main 15,
  breakfast 10, soup 7, dessert 6, side 7, snack 2, drink 5, bakery 2;
  vegetarian/chicken/fish = 40/7/7. Marker —
  `production-catalog-2026-07-28-batch-19`; persistence schema v1 і
  `dieta26.shopping.v1` незмінні.
- `npm.cmd run format`, `format:check`, lint zero warnings, targeted catalog/UI
  2 files / 97 tests, full 14 files / 247 tests, TypeScript/Vite/PWA build,
  catalog integrity і 10-entry / 705.78 KiB precache успішні. Main chunk
  700.17 kB має відомий non-blocking warning. Mobile/offline QA пропущено за
  append-only data-import convention без regression signal.
- Research Batch 20, push, deploy і persistence migration не виконувалися.

### Підетап 9AJ — вісімнадцятий production-batch

- Append-only у research-порядку додано B18-01
  `recipe-rice-porridge-tamu` / `rysova-kasha-tamu`, B18-03
  `recipe-scrambly-eggs-muffin-nhs` / `yaiechnia-z-bilym-mafinom` і B18-07
  `recipe-lime-coconut-chicken-msk` / `kuriache-file-laim-kokos`. Збережено
  exact yields 8/1/4, 4/8/11 ingredients, два 10-хвилинні етапи, NHS
  cooked-through endpoint і MSK 165°F/74°C + boiled/simmered marinade.
- Added ProductDefinition: `white-rice-unspecified`, `vegetable-oil-spread`,
  `cherry-tomato`, `mushroom-unspecified`, `yoghurt-plain-full-fat`,
  `english-muffin-white`, `coriander-ground`, `soy-sauce-low-sodium`,
  `sugar-unspecified`, `curry-powder`, `coconut-milk-unspecified-fat`. Reused:
  `water`, `salt`, `milk-low-fat`, `egg`, `milk-whole`,
  `chicken-breast-boneless-skinless`, `vegetable-oil`, `lime`,
  `cumin-ground`, `kosher-salt`, `coriander-fresh`.
- Єдині allowed-unit expansions: `water` + `cup`/`tbsp`, `milk-whole` +
  `tbsp`, `milk-low-fat` + `cup`. 2 lb курятини нормалізовано лише в mass
  family до 907.18474 г; mass↔volume conversion не застосовано.
- Added RecipeSource: `tamu-better-living-basics-rice-porridge` і
  `nhs-scrambly-eggs-muffin`, обидва `institutional_verified` з exact
  canonical URL. Existing `msk-low-fiber-diet` reused без зміни чи дубліката.
- Exact vectors: I/C/C/I/I/C/C/I/C; I/I/I/C/C/I/I/I/I;
  N/I/N/C/I/N/N/N/I. Final C/I/N: №4 7/16/30, №5 14/30/9,
  №5п 2/21/30, №8 20/28/5, №9 13/29/11, №10 28/11/14,
  №12 11/21/21, НЯК-загострення 1/18/34, НЯК-ремісія 5/48/0; кожен рядок = 53.
- Production totals: 53 recipes, 477/477; categories — main 15, breakfast 10,
  soup 6, dessert 6, side 7, snack 2, drink 5, bakery 2;
  vegetarian/chicken/fish = 40/6/7. Marker —
  `production-catalog-2026-07-27-batch-18`; persistence schema v1 і
  `dieta26.shopping.v1` незмінні.
- Structural fingerprints: previous 50 recipes `6462fd64`, 450 compatibility
  `463571aa`, all previous RecipeSource `7569da7b`; normalized previous
  ProductDefinition `8943c776` після віднімання лише трьох дозволених unit
  expansions. Нові recipes/products/sources appended.
- Format, format check, lint, focused catalog integrity 79/79, full suite
  14 files / 243 tests, TypeScript/production build та PWA precache 10 entries
  / 698.59 KiB успішні; main chunk 692.81 kB має той самий відомий
  non-blocking large-chunk warning. Mobile/offline browser QA пропущено: зміна
  append-only data/count assertions, повний suite, shopping/integrity та PWA
  build не дали runtime regression signal.
- Research Batch 19, push, deploy і persistence migration не виконувалися.

### Підетап 9AI — вісімнадцятий research-batch

- Institutional-first audit охопив 12 нових identities на 11 canonical URL;
  старі North Tees holds і production-дублікати NHS/Mayo відсіяно до
  присвоєння B18 ID.
- Прийнято лише B18-01, B18-03 і B18-07; 9 formula cards лишено `hold` через
  exact yield, branch, seasoning, quantity, endpoint або source-original
  blockers. Shortlist matrix — 27/27, C/I/N = 8/14/5.
- B18-01 prospective C для №5п; НЯК-flare лишається I через mandatory milk.
  Remaining production gap: по одному C для №5п і flare, обидва лише `side`;
  B18-01 міг би додати перший №5п-compatible breakfast.
- Production files, products, sources, compatibility, tests, UI, persistence,
  PWA і marker не змінено. Mobile/offline QA пропущено як нерелевантне для
  documentation-only research без runtime/data changes.

### Підетап 9AH — сімнадцятий production-batch

- Append-only імпортовано лише B17-08 `recipe-banana-bread-muffins-msk` /
  `bananovi-mafiny-msk` / «Бананові мафіни» як source-original `bakery` без
  adaptations. Збережено 12 порцій, 12 exact ingredients, source-native
  `cup`/`tsp`/`piece`, 350°F/177°C, 20–25 хвилин і endpoint golden + clean
  toothpick. B17-01…B17-07 і B17-09…B17-12 лишилися `hold` і не імпортовані.
- Reuse 7: `butter`, `brown-sugar`, `egg`, `vanilla-extract`,
  `baking-powder`, `cinnamon-ground`, `salt`. Added 5:
  `greek-yoghurt-plain-unspecified-fat`, `flour-unspecified`, `baking-soda`,
  `ginger-ground`, `banana-overripe-mashed`. Існуючий звичайний
  `yoghurt-plain-unspecified-fat` не є exact Greek-yogurt identity. Лише
  `butter` і `brown-sugar` отримали `cup`; schema/shopping formatter додали
  source-native `cup` без volume-to-mass conversion.
- Додано одну RecipeSource `msk-low-fiber-diet`: Memorial Sloan Kettering
  Cancer Center, canonical Low-Fiber Diet URL, `institutional_verified`,
  `culinary`, accessed 2026-07-27. Старі source objects не змінено.
- Compatibility vector перенесено без reclassification:
  I/I/N/I/N/C/I/I/I. Final C/I/N: №4 7/14/29, №5 13/28/9, №5п 1/20/29,
  №8 18/27/5, №9 12/27/11, №10 27/10/13, №12 10/20/20,
  НЯК-загострення 1/16/33, НЯК-ремісія 4/46/0; кожен рядок = 50.
- Production totals: 50 recipes, 450/450 compatibility; categories — main 14,
  breakfast 8, soup 6, dessert 6, side 7, snack 2, drink 5, bakery 2;
  vegetarian/chicken/fish = 38/5/7. Marker —
  `production-catalog-2026-07-27-batch-17`.
- Deterministic fingerprints підтвердили незмінність старих 49 recipes
  (`82de168c`), 441 compatibility records (`69955129`) і попередніх sources
  (`ae8e553e`). Product diff містить лише два дозволені unit expansions і
  п’ять append definitions. Persistence schema v1 та
  `dieta26.shopping.v1` незмінні.
- `npm.cmd run format`, format check, lint, catalog integrity 75/75, full suite
  14 files / 239 tests і `npm.cmd run build` успішні. PWA precache — 10 entries
  / 680,99 KiB; main chunk 674,78 kB має відомий non-blocking warning.
  Mobile/offline QA пропущено за convention для append-only data/unit import:
  UI count test, full suite, shopping calculation і PWA build пройшли без
  runtime regression signal.
- Research Batch 18, push, deploy і persistence migration не виконувалися.

### Підетап 9AF — шістнадцятий production-batch

- Append-only імпортовано B16-01/B16-02/B16-03/B16-04/B16-08 у research
  порядку як source-original recipes без adaptations: чотири UCLH smoothies
  по 1 порції з endpoint 1 хвилина до однорідності та Food Network/Giada Basic
  Polenta на 6 порцій із часом 5/25/30 хв і endpoint густої polenta з м’якою
  крупою. Шість `hold` і один `reject` не імпортовано.
- Повторно використано 8 ProductDefinition: `orange-juice`,
  `banana-small-ripe`, `water`, `apple`, `ginger-fresh`, `cinnamon-ground`,
  `salt`, `butter`; для banana/apple/ginger додано лише source-required `g`.
  Додано 8 definitions: `mango`, `avocado`, `pineapple-fresh`, `coconut-water`,
  `beetroot-small-raw`, `peach-canned-in-juice`,
  `yoghurt-plain-unspecified-fat`, `cornmeal-yellow`. Solid cup→g не
  застосовано: 1 3/4 US cups cornmeal = 414.02935 ml за чинною NIST-конвенцією.
- Додано 2 production sources: `uclh-low-fibre-diet-smoothies` і
  `food-network-basic-polenta`. Accepted production використовує 2 canonical
  URL; research Batch 16 загалом перевірив рівно 3 distinct URL, включно з OSU
  для hold cards. Твердження про чотири canonical URL виправлено.
- Compatibility: 45/45 перенесено без переоцінювання; total 441/441. Profile
  C/I/N totals: №4 7/13/29, №5 13/27/9, №5п 1/20/28, №8 18/26/5,
  №9 12/27/10, №10 26/10/13, №12 10/19/20, НЯК-загострення 1/15/33,
  НЯК-ремісія 4/45/0. B16-08 є першим production C для №5п і flare; rationale
  прямо враховує 1/2 tbsp несолоного вершкового масла на порцію.
- Старі 44 recipes/396 compatibility структурно незмінні й у тому самому
  порядку; старі RecipeSource незмінні, старі ProductDefinition незмінні крім
  трьох точкових allowed-unit expansions. Нові recipe/product/source об’єкти
  лише appended у потрібному порядку.
- Production totals: 49 recipes; category counts — 14 main, 8 breakfast,
  6 soup, 6 dessert, 7 side, 2 snack, 5 drink, 1 bakery. Marker —
  `production-catalog-2026-07-27-batch-16`; persistence schema v1 і
  `dieta26.shopping.v1` незмінні.
- `npm.cmd run format:check`, `npm.cmd run lint`, `npm.cmd test` (14 files /
  232 tests), `npm.cmd run build`, catalog integrity, deterministic structural
  comparison і PWA precache успішні. Build: main chunk 666,97 kB, precache 10
  entries / 673,36 KiB; відомий large-chunk warning non-blocking. Mobile/offline
  QA пропущено за умовою data import: runtime/UI/PWA regression не виявлено.
- Research Batch 17, push і deploy не виконувалися.

### Підетап 9AE — дослідження Recipe Batch 16

- Gap analysis 44 recipes: 14 main, 8 breakfast, по 6 soup/dessert/side,
  2 snack і по 1 drink/bakery; vegetarian/chicken/fish = 32/5/7. Серед main
  2 vegetarian, одна mixed chickpea/egg-led formula, 0 strict legume-only і
  0 tofu/soy-led.
- Production `compatible`: №4 6, №5 12, №5п 0, №8 16, №9 12, №10 22,
  №12 9, НЯК-загострення 0, НЯК-ремісія 3; coverage 396/396.
- Перевірено 12 unique canonical cards. Рішення: 5 `accept`
  B16-01/B16-02/B16-03/B16-04/B16-08, 6 `hold`, 1 `reject`.
- Shortlist compatibility заповнено 45/45; C/I/N = 12/26/7. B16-08 Basic
  Polenta уперше дає research-ready `compatible` для №5п і
  НЯК-загострення.
- Duplicate audit не виявив exact/redirect/mirror/prior-card/functional
  duplicates; старі hold-картки не перенумеровано.
- Production code/data не змінювалися: 44 recipes, 396/396 compatibility,
  marker `production-catalog-2026-07-27-batch-15`, schema v1.

### Підетап 9AC — дослідження Recipe Batch 15

- Gap analysis 43 recipes: 14 main, 8 breakfast, по 6 soup/dessert, 5 side,
  2 snack і по 1 drink/bakery; vegetarian/chicken/fish = 31/5/7. Серед main
  лише 2 vegetarian, одна mixed chickpea/egg formula і 0 tofu/soy-led.
- Production `compatible`: №4 6, №5 11, №5п 0, №8 15, №9 11, №10 22,
  №12 9, НЯК-загострення 0, НЯК-ремісія 3; coverage 387/387.
- Безпосередньо відкрито 12 unique canonical cards. Institutional-first
  пошук доповнено professional first-party sources після виключення старих
  B11 hold cards і нестачі точних institutional formulas.
- Рішення: 1 `accept` B15-03 Uguisu tofu; 10 `hold`; 1 `reject` B15-12 через
  відсутню quantity tofu. Shortlist compatibility — I/C/I/C/C/N/I/I/I.
- Duplicate audit проти 43 production recipes, source registry, Batch 01–14
  і 11 hold Batch 14: 0 exact/redirect/mirror/prior-card/functional duplicate.
- `npm.cmd run format:check`, lint, 14 test files / 222 tests, TypeScript/
  production build, catalog/compatibility integrity і PWA precache успішні.
  Precache — 10 entries (644,21 KiB); warning про 637,12 kB main chunk лишився
  відомим non-blocking.
- Production count, compatibility, marker і schema не змінено; tracked diff
  обмежений research docs, `PROGRESS` і `ROADMAP`. Production import Batch 15,
  push, deploy і Research Batch 16 не виконувалися.

### Підетап 9AB — чотирнадцятий production-batch

- Canonical NHS card `Egg shakshuka` повторно відкрито 2026-07-27 і звірено:
  <https://www.nhs.uk/healthier-families/recipes/shakshuka/>. Підтверджено 4
  порції, 15/30 хв, усі 15 quantities/units, послідовність і endpoint: густий
  соус, розм’якшений нут та схоплені білки яєць.
- Append-only імпортовано лише B14-03 «Шакшука з нутом, шпинатом і яйцями»
  (`recipe-egg-shakshuka-nhs`,
  `shakshuka-z-nutom-shpynatom-i-yaitsiamy`) як `original` без adaptations.
  B14-01/B14-02/B14-04…B14-12 зі статусом `hold` не імпортовано.
- Повторно використано 12 ProductDefinition. Додано 3 точні недубльовані
  definitions: `tomatoes-chopped-tinned`, `chickpeas-tinned-drained`,
  `spinach`; для наявного `coriander-fresh` додано source-native unit `g`.
  Source registry отримав рівно один institutional-verified record
  `nhs-egg-shakshuka`.
- Compatibility перенесено без переоцінювання: N/N/N/I/I/N/N/N/I. Новий
  рецепт має 9/9 клітинок; total — 387/387. Порядок і вміст попередніх 42
  recipes та 378 compatibility entries структурно збережено.
- Marker — `production-catalog-2026-07-27-batch-14`; app/shopping persistence
  schema — v1. Storage key, hydration, shopping calculation, pantry/purchased,
  routes, UI і PWA configuration не змінювалися.
- Formatter, `format:check`, lint, TypeScript/production build, повний test
  suite, catalog/compatibility/duplicate/source integrity і PWA precache
  успішні. Build precache — 10 entries; warning про main chunk 637.12 kB
  лишився non-blocking того самого характеру.
- Mobile QA 390×844 успішний: 43 cards; пошук і detail шакшуки; source yield,
  склад, процес і attribution; 8 порцій; optional salt/coriander; shopping
  quantities; reload persistence; PWA update й повторний офлайн reload.
  Horizontal overflow і console errors/warnings відсутні.
- Наступний етап — Research Recipe Batch 15. Research Batch 15, push і deploy
  не виконувалися.

### Підетап 9AA — дослідження Recipe Batch 14

- Gap analysis 42 recipes: 13 main, 8 breakfast, по 6 soup/dessert, 5 side,
  2 snack і по 1 drink/bakery; vegetarian/chicken/fish = 30/5/7, але серед
  main лише 1 vegetarian, legume-led main і tofu-led main — 0.
- Production `compatible`: №4 6, №5 11, №5п 0, №8 15, №9 11, №10 22,
  №12 9, НЯК-загострення 0, НЯК-ремісія 3; coverage 378/378.
- Відкрито 12 унікальних NHS Healthier Families canonical cards: усі
  vegetarian, 10 main/soup-main, 8 legume-led, 2 tofu/soy-led; adult
  applicability, exact ingredients, yield, process, endpoints і duplicate gate
  задокументовано.
- Рішення: B14-03 `Egg shakshuka` — `accept`; B14-01/B14-02/B14-04…B14-12 —
  `hold`; `reject` — 0. Shortlist точно дорівнює B14-03: 4 порції, 15/30 хв,
  sauce thick, chickpeas softened, egg whites set; exact optional salt і
  coriander representable без adaptation.
- Hold blockers: approximate/conditional water, unmeasured pepper/spray/taste,
  handfuls або tin without mass, product/state branches, thumb-size ginger і
  внутрішня суперечність rice yield. Жоден blocker не виправлявся мовчки.
- Duplicate audit: 12 unique IDs/URLs/identities, 0 exact, redirect, mirror,
  prior-card або functional duplicates проти 42 production recipes і Batch
  01–13.
- Research compatibility — 108/108, C/I/N = 5/47/56. B14-03 має
  N/N/N/I/I/N/N/N/I. Орієнтовно 3 нові ProductDefinition і 1 RecipeSource
  потрібні лише під час окремого production import; у цьому diff їх немає.
- Formatter, `format:check`, lint, TypeScript/production build і 14 test files /
  218 tests успішні. PWA precache — 10 entries; відомий warning про main chunk
  629.33 kB лишився non-blocking. Mobile QA не виконувався, бо production code
  і data не змінювалися.
- Production count 42, compatibility 378/378, marker Batch 13 і schema v1
  незмінні; production import Batch 14, Research Batch 15, push і deploy не
  виконувалися.

### Підетап 9Z — тринадцятий production-batch

- Повторно відкрито canonical MedlinePlus card `Tofu Banana Pudding`:
  <https://medlineplus.gov/recipes/tofu-banana-pudding/>. Підтверджено 7 порцій
  по 1/2 cup (120 г), 15 хвилин, 0 хвилин термічної обробки, чотири обов’язкові
  інгредієнти, гладке блендування, охолодження та холодильник для залишків не
  пізніше ніж через 2 години.
- Append-only імпортовано лише B13-02 «Банановий пудинг із тофу»
  (`recipe-tofu-banana-pudding-medlineplus`, `bananovyi-pudynh-iz-tofu`) як
  `original` без adaptations. Source formula збережено: 16 oz silken tofu
  точно нормалізовано як 453.59232 г за чинним коефіцієнтом, 3 стиглі банани,
  2 tbsp цукру та 1 tsp vanilla.
- `banana-ripe` і `sugar-granulated` повторно використано. Додано два
  мінімальні ProductDefinition: `tofu-silken` для окремої identity шовкового
  тофу та `vanilla-unspecified`, оскільки source не уточнює extract/pod і його
  не можна підміняти на наявні спеціалізовані definitions.
- До source registry додано рівно один institutional-verified record
  `medlineplus-tofu-banana-pudding`; publisher — MedlinePlus, U.S. National
  Library of Medicine, author attribution — Food Hero, дата доступу —
  2026-07-26.
- Усі 9 research compatibility decisions перенесено без зміни:
  C/C/I/C/N/C/C/I/I. Кожна клітинка має rationale та медичні source IDs;
  adaptations відсутні.
- Production count — 42, compatibility — 378/378. Попередні 41 recipe і старі
  369 compatibility entries незмінні; B13-01 та B13-03…B13-12 відсутні у
  production. Marker — `production-catalog-2026-07-26-batch-13`, persistence
  schema — v1, storage key і shopping semantics не змінено; Batch 12 selections,
  servings, optional policy та pantry/purchased marks гідратуються, а старий
  marker лишається stale.
- `format:check`, lint, TypeScript/build і 14 test files / 218 tests успішні.
  Production build створив PWA precache із 10 entries; main chunk — 629.33 kB
  (gzip 166.94 kB). Лишився лише відомий non-blocking Vite warning про chunk
  понад 500 kB.
- Mobile QA 390×844 успішний: catalog/search/card/detail/source, масштабування
  7→14 порцій, shopping calculation, pantry→purchased і persistence після
  reload працюють; усі 9 compatibility statuses видимі, `NaN`/`undefined`,
  horizontal overflow і console errors відсутні. PWA оновила precache та
  повторно відкрилася з локально збереженим станом.
- Research Batch 14, push і deploy не виконувалися.

### Підетап 9Y — дослідження Recipe Batch 13

- Для 41 production recipe перераховано categories: 13 main, 8 breakfast, 6
  soup, по 5 dessert/side, 2 snack і по 1 drink/bakery;
  vegetarian/chicken/fish = 29/5/7, серед main лише 1 vegetarian;
  legume/tofu-led production = 0.
- Production `compatible`: №4 5, №5 10, №5п 0, №8 14, №9 11, №10 21,
  №12 8, НЯК-загострення 0, НЯК-ремісія 3; coverage 369/369.
- Безпосередньо перевірено рівно 12 нових Food Hero/MedlinePlus canonical
  cards: 7 main, 6 vegetarian main, 6 legume-led і 2 tofu-led.
- Рішення: B13-02 Tofu Banana Pudding — `accept`; 11 — `hold` через конкретні
  serving, solid-volume або ingredient-branch blockers; `reject` — 0.
  Shortlist точно дорівнює одному accept.
- Duplicate audit проти 41 production recipe, source registry та Batch 01–12:
  12 unique IDs/URLs/identities, 0 exact/redirect/mirror/prior/functional
  duplicates.
- Compatibility matrix 12×9 = 108/108, усі entries мають rationale; C/I/N =
  14/47/47. Adaptations не створено.
- Створено `RECIPE_CANDIDATES_BATCH_13.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_13.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_13.md`. Production count — 41,
  compatibility — 369/369, marker — Batch 12, schema — v1; production/code/
  schema/tests/UI/persistence/configuration не змінено.
- Production-імпорт Batch 13 і research Batch 14 не розпочато. Push і deploy
  не виконувалися.

### Підетап 9X — дванадцятий production-batch

- Повторно відкрито canonical MedlinePlus card
  `https://medlineplus.gov/recipes/apple-sandwiches/`; title, publisher,
  author, yield, serving size, ingredients, quantities, timing, steps і
  refrigeration instruction відповідають Batch 12 source audit.
- Append-only імпортовано лише B12-06 «Яблучні сендвічі»
  (`recipe-apple-sandwiches-medlineplus`, `yabluchni-sendvichi`): 2 порції,
  serving size 1/2 яблука (110 г), 10 хвилин підготовки, 0 хвилин
  приготування; 1 середнє яблуко, 2 ст. л. арахісової пасти і 1 ст. л.
  родзинок; шість складених пар скибок і refrigeration не пізніше ніж через
  2 години.
- Додано один source record
  `medlineplus-apple-sandwiches`. ProductDefinition `apple` повторно
  використано; додано лише `peanut-butter` і `raisins` із source-authored
  volume units. Generic raisins не об’єднано з окремим продуктом
  `sultanas`, що має іншу source identity та mass unit.
- Усі 9 compatibility records імпортовано без змін рішення research:
  N/I/N/I/N/C/I/N/I. Batch 12 production coverage — 9/9, загальний coverage —
  369/369. Adaptations порожні.
- Production-каталог містить рівно 41 recipe; порядок попередніх 40
  збережено. Рівно 11 Batch 12 `hold` URLs/identities відсутні в production.
  Marker оновлено до `production-catalog-2026-07-25-batch-12`, persistence
  schema лишилася v1, storage key не змінено.
- Formatter, `format:check`, lint, typecheck, 14 test files / 213 tests,
  production build і PWA precache з 10 entries успішні. Відомий Vite warning
  про chunk понад 500 kB лишився non-blocking.
- Production preview перевірено на 390×844: каталог показує 41 recipe, пошук
  знаходить єдину нову card; detail має 3 ingredients, 9 compatibility
  records, no adaptations і canonical source link. Додавання в shopping,
  calculation (6 ч. л. арахісової пасти, 3 ч. л. родзинок), local persistence
  після reload, відсутність horizontal overflow і чиста console підтверджені.
- Research Batch 13, push і deploy не виконувалися.

### Підетап 9W — дослідження Recipe Batch 12

- На поточних 40 recipes перераховано categories: 13 main, 8 breakfast, 6
  soup, по 5 dessert/side і по 1 snack/drink/bakery. За основою:
  vegetarian/chicken/fish = 28/5/7, але серед main лише 1 vegetarian проти 5
  chicken і 7 fish; legume/tofu-led production = 0.
- Production status counts перераховано для всіх дев’яти profiles; №5п і
  НЯК-загострення мають 0 `compatible`. Structural coverage — 360/360.
- Безпосередньо відкрито 11 MedlinePlus/NLM cards і 1 King Arthur Baking
  test-kitchen formula. Рівно 12 unique IDs/URLs/identities; 5 candidates
  спрямовані на vegetarian main/soup-main, окремо досліджено snack, drink,
  bakery, grain/vegetable side та egg breakfast.
- Рішення: B12-06 Apple Sandwiches — `accept`; решта 11 — `hold` через
  конкретні solid-volume, range, branch або unmeasured-liquid blockers;
  `reject` — 0. Shortlist точно дорівнює одному accept.
- Duplicate audit проти 40 production recipes, source registry і Batch
  01–11: exact URL/redirect/mirror/prior-card/functional duplicates — 0.
- Compatibility matrix — 12 × 9 = 108/108, кожна клітинка має status і
  rationale; C/I/N = 15/41/52. Adaptations не створено.
- Створено `RECIPE_CANDIDATES_BATCH_12.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_12.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_12.md`. Production count — 40, marker —
  Batch 11, schema — v1; code/schema/tests/UI/persistence/configuration diff
  відсутній.
- Production-імпорт Batch 12 і research Batch 13 не починалися. Push і deploy
  не виконувалися.

### Підетап 9V — одинадцятий production-batch

- Повторно відкрито canonical MedlinePlus cards B11-01, B11-02 і B11-03.
  Source title, publisher, URL, yield, serving size, ingredients, quantities,
  times, temperatures, endpoints, cooling і storage відповідають Batch 11
  source audit.
- Append-only імпортовано:
  - B11-01 «Запечені пастернак і морква»
    (`recipe-roasted-parsnips-carrots-medlineplus`,
    `zapecheni-pasternak-i-morkva`) — 6 порцій, 6 ingredients; 400°F, два
    етапи 10–15 хвилин до м’якості, золотистості й місцями підрум’янення;
  - B11-02 «Картопляні часточки зі спеціями»
    (`recipe-potato-wedges-medlineplus`,
    `kartopliani-chastochky-zi-spetsiiamy`) — 8 порцій, 6 ingredients; 450°F,
    30 хвилин і source-authored fork test;
  - B11-03 «Яйце, зварене круто»
    (`recipe-perfect-hard-cooked-egg-medlineplus`,
    `iaitse-zvarene-kruto`) — 1 порція, 1 ingredient; повне кипіння,
    medium/large/extra-large 9/12/15 хвилин і негайне охолодження.
- Source fidelity: 3/4 lb пастернаку й моркви точно перераховано як
  340,1942775 г кожного; три великі baking potatoes лишилися у `piece`;
  process water яйця не стала shopping ingredient; cooling/storage
  (refrigerate ≤2 h, peeled ≤2 days, shell ≤1 week) збережено. Усі три recipes
  мають `originStatus: original`, порожні `adaptations` і
  `medically_checked`.
- Повторно використано `carrot`, `salt`, `garlic-powder`,
  `black-pepper-ground`, `paprika-ground`, `chili-powder`, `onion-powder` та
  `egg`. Додано `parsnip` (окремий коренеплід), `vegetable-oil` (generic
  vegetable oil, не olive oil) і `potato-baking-large` (large baking potato,
  не Russet/medium/salad potato). Duplicate canonical names та IDs відсутні.
- Додано source records `medlineplus-roasted-parsnips-carrots`,
  `medlineplus-potato-wedges` і `medlineplus-perfect-hard-cooked-eggs`;
  normalized canonical URLs унікальні. Source records Batch 11 раніше не
  існували.
- Перенесено exact audited compatibility matrix 3 × 9 = 27/27 без
  `compatible_with_adaptation`; total production coverage — 40 × 9 = 360/360.
  Дев’ять `hold` URLs та recipes B11-04…B11-12 відсутні в production.
- Production count — 40, попередні 37 IDs і порядок незмінні. Marker —
  `production-catalog-2026-07-25-batch-11`; app і shopping persistence schema
  — v1, storage key — `dieta26.shopping.v1`. Saved Batch 10 marker читається
  як stale без міграції.
- Targeted catalog/persistence suite — 2 files / 65 tests. Повна suite — 14
  files / 207 tests. Formatter, `format:check`, lint, typecheck, production
  build, recipe/product/source/reference/orphan integrity, scaling, shopping і
  persistence reload успішні.
- Build: main chunk 618.60 kB (gzip 164.85 kB); PWA precache — 10 entries /
  626.12 KiB. Лишився відомий non-blocking Vite warning про chunk понад
  500 kB.
- Mobile QA 390×844 на чистому production origin підтвердила 40 cards, три
  detail routes, canonical source links, ingredients 6/6/1, compatibility
  9/9, повну egg time/cooling/storage branch і відсутність adaptations.
  Shopping додав усі три recipes, розрахував 3 large baking potatoes,
  340,1942775 г carrot і parsnip, 1 egg та 12 tsp vegetable oil; process water
  виключено. Selection і calculated list відновилися після reload.
  Horizontal overflow, `NaN`, `undefined`, console warnings і console errors
  відсутні.
- Schemas, diet profiles, compatibility methodology, calculation/shopping
  semantics, UI implementation, routes, PWA та service worker не змінювалися.
  Batch 12, push і deploy не виконувалися.

### Підетап 9U — дослідження Recipe Batch 11

- На 37 production recipes перераховано categories: 13 main, 7 breakfast, 6
  soup, 5 dessert, 3 side і по 1 snack/drink/bakery. Серед mains: 7 fish, 5
  chicken, 1 vegetarian; за основою каталогу vegetarian/chicken/fish =
  25/5/7. Dairy `contains/lactose_free/optional` = 21/15/1.
- Підтверджено structural compatibility coverage 333/333. №5п і
  НЯК-загострення не мають жодного production `compatible`; головні catalog
  gaps — vegetarian mains, pulses/tofu/bulgur, cooked vegetable sides,
  вимірюваний домашній snack і нова egg technique.
- Безпосередньо відкрито 12 унікальних canonical pages MedlinePlus/NLM
  (Food Hero) та University of Maine Cooperative Extension. Зафіксовано
  source-native yield, serving size, ingredients, branches, process water,
  temperature/time, endpoints, cooling/storage/reheating і blockers.
- Рішення: `accept` — B11-01 roasted parsnips/carrots, B11-02 potato wedges,
  B11-03 hard-cooked egg; `hold` — B11-04…B11-12 через конкретні marinade/
  product branches, solid-volume quantities, unmeasured spray/process liquid
  або dash. Rejects — 0. Shortlist точно дорівнює трьом accepts.
- Duplicate gate проти 37 production recipes, Batch 01–10, accepted/hold/
  rejected records і source registry: 12 унікальних IDs, 12 унікальних URLs,
  0 exact, redirects, mirrors, prior candidates або functional duplicates.
  Near matches мають задокументовані material differences.
- Compatibility matrix містить 12 × 9 = 108/108 конкретних assessments;
  source-original recipes не змінено й adaptations не створювалися.
- Створено `RECIPE_CANDIDATES_BATCH_11.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_11.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_11.md`.
- Production count — 37; marker —
  `production-catalog-2026-07-25-batch-10`; persistence schema — v1.
  Production catalog, code, ProductDefinition, source registry, schemas,
  diet profiles, calculation, shopping, persistence, tests, UI, routes, PWA і
  configuration не змінювалися. Production-імпорт Batch 11, Batch 12, push і
  deploy не розпочиналися.

### Підетап 9T — десятий production-batch

- Повторно відкрито чотири canonical NHS Healthier Families cards; title,
  publisher, URL, yield, ingredients, quantities, optional branches, process,
  times і endpoints відповідають аудитам 9S.
- Імпортовано:
  - B10-01 «Вівсяна каша «Три ведмеді»»
    (`recipe-three-bears-breakfast-nhs`, `vivsiana-kasha-try-vedmedi`) — 4
    порції, 6 ingredients; endpoint: загущення, 3–4 хвилини слабкого кипіння,
    подати одразу;
  - B10-02 «Проста вівсянка на ніч» (`recipe-easy-overnight-oats-nhs`,
    `prosta-vivsianka-na-nich`) — 4 порції, 8 ingredients; endpoint:
    refrigerate overnight;
  - B10-03 «Просте бананове морозиво»
    (`recipe-easy-banana-ice-cream-nhs`, `proste-bananove-morozyvo`) — 4
    порції, 1 ingredient; endpoint: freeze щонайменше 2 години/overnight і
    подрібнити до гладкої кремової текстури;
  - B10-07 «Середземноморська картопля з овочами»
    (`recipe-mediterranean-potato-tray-bake-nhs`,
    `seredzemnomorska-kartoplia-z-ovochamy`) — 4 порції, 8 ingredients;
    endpoint: 200°C, 20 хвилин до м’якості, optional pesto +5 хвилин, подати
    одразу.
- B10-01 зберігає exact 1 litre молока як 1000 ml із видимою source note.
  B10-01/B10-02 зберігають measured fresh/frozen fruit branches. B10-07 має
  рівно п’ять measured optional ingredients; shopping виключає їх за
  замовчуванням і включає лише після явного перемикача.
- Додано 10 ProductDefinition: `yoghurt-low-fat-natural`,
  `cranberries-dried`, `apricots-ready-to-eat`, `sultanas`,
  `apple-juice-unsweetened`, `salad-potatoes`, `pine-nuts`, `aubergine`,
  `bell-pepper-red`, `red-pesto`. Інші ingredients використовують чинні
  canonical products.
- Додано source entries `nhs-three-bears-breakfast`,
  `nhs-easy-overnight-oats`, `nhs-easy-banana-ice-cream` і
  `nhs-mediterranean-potato-tray-bake`.
- Усі чотири recipes мають `originStatus: original`, порожні `adaptations`,
  `medically_checked` і повні audited matrices 9/9; разом 36/36 entries.
  Вісім hold URL/recipes відсутні в production registry/catalog.
- Production count — 37; попередні 33 IDs та порядок незмінні. Marker —
  `production-catalog-2026-07-25-batch-10`; schema — v1. Saved Batch 09 marker
  лишається читабельним і визначається чинним signature/catalog механізмом як
  stale без міграції.
- Targeted suite — 3 files / 74 tests; full suite — 14 files / 202 tests.
  Formatter, `format:check`, lint, explicit typecheck, catalog/reference/orphan
  integrity, calculation/shopping, persistence hydration і production build
  успішні.
- Build: main chunk 602.52 kB (gzip 161.53 kB), PWA precache — 10 entries /
  610.42 KiB. Лишився відомий non-blocking Vite warning про chunk понад 500 kB.
- Mobile QA 390×844 підтвердила 37 cards, чотири detail routes, повні
  ingredients/steps/source links, profile filters і прихований за замовчуванням
  `individual_tolerance`. Shopping додав усі чотири recipes, зберіг 8 порцій
  B10-01, агрегував 550 г oats і 2 л milk, виключив/увімкнув 5 optional,
  переніс pantry→purchased і відновив selection, optional policy, servings,
  calculated list та purchased mark після reload. Horizontal overflow,
  `NaN`, `undefined`, console warnings і console errors відсутні.
- Recipe/product schemas, diet profiles, compatibility methodology,
  calculation/shopping semantics, persistence schema, UI implementation,
  routes, PWA та service worker не змінювалися. Push і deploy не виконувалися;
  Batch 11 не розпочато.

### Підетап 9R — дев’ятий production-batch

- Повторно відкрито чотири canonical NHS Healthier Families cards і
  підтверджено відповідність Batch 09 source audit без редакційного
  переоцінювання.
- Імпортовано лише B09-01 «Чорничний смузі з бананом»
  (`recipe-blueberry-banana-smoothie-nhs`), B09-02 «Крампети з томатами та
  сиром» (`recipe-pizza-crumpets-nhs`), B09-04 «Теплі банани з йогуртом»
  (`recipe-warm-bananas-yoghurt-nhs`) і B09-12 «Морквяно-кабачкові мафіни»
  (`recipe-carrot-courgette-muffins-nhs`).
- Усі чотири recipes мають `originStatus: original`, порожні `adaptations` і
  повні audited compatibility matrices 9/9; разом 36/36 entries перенесено
  без переоцінювання. Вісім `hold_for_metric_data` не імпортовано.
- Source fidelity зберігає source-native yields, quantities, method,
  temperature та endpoints. Ванільний екстракт B09-01 позначено optional лише
  за прямою source note; B09-02 не отримав необов’язкових toppings; апельсин
  B09-04 лишився одним виміряним fruit для zest і juice; B09-12 зберігає
  180°C, 25–30 хвилин, firm-and-golden endpoint і freezing note до 3 місяців.
- Додано 12 мінімальних ProductDefinition і чотири per-recipe NHS source
  records. Повторно використано дев’ять чинних products; `milk-fat-free`
  розширено unit `tbsp`, `zucchini` — unit `g`. Duplicate й orphan products
  відсутні.
- Production count — 33; попередні 29 IDs і порядок незмінні. Catalog marker —
  `production-catalog-2026-07-24-batch-09`; schema — v1. Marker Batch 08
  перевірено як stale без зміни persistence алгоритму.
- Targeted suite — 5 files / 84 tests; full suite — 14 files / 197 tests.
  Formatter, `format:check`, lint без warnings і production build успішні.
  Main chunk — 582.82 kB (gzip 157.66 kB), PWA precache — 10 entries /
  591.18 KiB; лишився лише відомий Vite warning про chunk понад 500 kB.
- HTTP smoke з production base `/dieta26/` повернув 200 для shell, catalog,
  чотирьох detail routes і shopping. Mobile QA 390×844 підтвердила 33 cards,
  чотири detail pages, canonical NHS links, compatibility, відсутність
  horizontal overflow і чисту console. Shopping додав усі чотири recipes,
  агрегував 145 г spread; optional vanilla виключена за замовчуванням і
  включається явним перемикачем.
- Calculation core, shopping algorithm, UI implementation, routes, PWA,
  service worker і Batch 09 research documents не змінювалися. Push і deploy
  не виконувалися; Batch 10 не розпочато.

### Підетап 9P — восьмий production-batch

- Повторно відкрито canonical recipe cards Mayo Clinic; source title, publisher,
  author, yield, servings, ingredients, quantities, method, temperatures і
  endpoints не суперечать Batch 08 research audits.
- Імпортовано лише B08-03 «Запечена корнішська курка»
  (`recipe-roasted-cornish-hen-mayo`,
  `zapechena-kornishska-kurka`), B08-10 «Запечений буряк із чебрецем»
  (`recipe-thyme-roasted-beets-mayo`, `zapekanyi-buriak-z-chebretsem`) і
  B08-11 «Апельсинові скибочки з цитрусовим сиропом»
  (`recipe-orange-slices-citrus-syrup-mayo`,
  `apelsynovi-skibochky-z-tsytrusovym-syropom`).
- Усі три recipes мають `originStatus: original`, порожні `adaptations` і
  повні audited compatibility matrices 9/9; разом 27/27 entries перенесено без
  переоцінювання.
- Source fidelity: B08-03 зберігає 2 lb = 907.18464 г за затвердженою
  Batch 08 conversion, 375°F, endpoint 160°F та rest до 165°F і видалення
  шкіри; B08-10 зберігає explicit golden-or-red branch і два етапи 40 +
  5–10 хвилин при 400°F; B08-11 зберігає 1 1/2 cup = 354.882 мл соку,
  measured optional 2 tbsp liqueur, measured mint garnish і process water
  лише у видимій технологічній примітці.
- Додано мінімальні ProductDefinition: `cornish-hen-whole`, `orange-fresh`,
  `beet-medium`, `honey-dark`, `orange-liqueur`, `mint-fresh`. Повторно
  використано `garlic-clove`, `thyme-fresh`, `rosemary-fresh`, `kosher-salt`,
  `black-pepper-ground`, `olive-oil`, `salt`, `orange-juice`. Allowed units
  чинних definitions не розширювалися; duplicate й orphan products відсутні.
- Додано три per-recipe Mayo Clinic source records, оскільки чинний registry
  зберігає canonical title/URL/attribution окремо для кожної recipe card.
- Production count — 29; попередні 26 IDs і порядок незмінні. Catalog marker —
  `production-catalog-2026-07-24-batch-08`; schema — v1. Marker Batch 07
  перевірено як stale без зміни persistence алгоритму.
- Formatter і `format:check` успішні; lint — без warnings; targeted catalog/UI —
  2 files / 47 tests; targeted persistence — 2 files / 22 tests; full suite —
  14 files / 189 tests.
- Production build успішний: main chunk 563.63 kB, gzip 153.34 kB; PWA
  precache — 10 entries. Є лише відомий Vite warning про chunk понад 500 kB.
  `git diff --check` успішний.
- HTTP smoke повернув 200 для shell, catalog, трьох detail routes і shopping.
  Mobile QA 390×844 підтвердила 29 cards, три detail pages, читабельні
  quantities, canonical attribution/links, compatibility і додавання до
  shopping; horizontal overflow, stale warning після актуального стану та
  console warnings/errors відсутні.
- Calculation core, shopping logic, UI implementation, routes, PWA, service
  worker і research documents не змінювалися. Push і deploy не виконувалися;
  Batch 09 не розпочато.

### Підетап 9O — документальне дослідження Batch 08

- До нумерації відсіяно canonical cards, уже досліджені в Batch 01–07.
- Безпосередньо відкрито 12 нових Mayo Clinic recipe cards; зафіксовано
  publisher, byline, URL, yield, servings, повний склад, source-native
  quantities, method, stage times, temperature, endpoint, process water,
  unmeasured components і duplicate finding.
- Рекомендовано для окремого 9P лише B08-03, B08-10 і B08-11.
- B08-04…B08-09 і B08-12, крім B08-10/B08-11, лишено
  `hold_for_metric_data`; B08-01/B08-02 відхилено через недостатній poultry
  endpoint, а B08-01 також має integral wine.
- Compatibility заповнена 108/108 із чинними determinants і profile-source
  references. Original recipes не отримали автоматичних adaptations.
- Production catalog, ProductDefinition, source registry, calculation,
  shopping, UI, routes, PWA, marker і persistence schema не змінювалися.
- Створено `RECIPE_CANDIDATES_BATCH_08.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_08.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_08.md`.

### Підетап 9N — сьомий production-batch

- Повторно відкрито canonical recipe cards Mayo Clinic; назви, yield, servings,
  ingredients, quantities, method і endpoints не змінилися та не суперечать
  Batch 07 research audits.
- Імпортовано лише B07-07 «Запечена курка з бальзамічним соусом»
  (`recipe-balsamic-roast-chicken-mayo`), B07-08 «Палтус із
  томатно-базиліковою сальсою»
  (`recipe-halibut-tomato-basil-salsa-mayo`) і B07-09 «Білий морський окунь під
  грилем» (`recipe-broiled-white-sea-bass-mayo`). Canonical source URL усіх
  трьох додано до production source registry.
- Усі три recipes мають `originStatus: original`, порожні `adaptations` і
  повні audited compatibility matrices 9/9, разом 27/27 cells без
  переоцінювання.
- Збережено source-native quantities: B07-07 — whole chicken 4 lb =
  1814.36948 г, fresh rosemary branch 1 tbsp + 8 sprigs, vinegar 1/2 cup =
  118.294 мл і endpoint 165°F; B07-08 — 4 × 4 oz halibut = 453.59232 г,
  2 tomatoes, точні spoons і opaque endpoint; B07-09 — 2 × 4 oz sea bass =
  226.79616 г, точні spoons, 4-inch broiler distance і opaque endpoint.
- Cooking spray B07-08/B07-09 та pepper to taste B07-09 лишилися
  невиміряними технологічними примітками й не створюють shopping items.
  Process water у трьох recipe cards відсутня.
- Додано 6 ProductDefinition: `chicken-whole`, `tomato-fresh`, `basil-fresh`,
  `halibut-fillet`, `white-sea-bass-fillet` і
  `salt-free-herb-seasoning-blend`. Для наявних garlic, rosemary, oregano,
  lemon juice і brown sugar лише додано потрібні source-native units.
- Негативний registry test підтверджує відсутність URL B07-01…B07-06 і
  B07-10…B07-12. Integrity tests підтверджують 26 recipes, незмінні перші 23,
  унікальні ID/slug/source URL/product identity, відсутність orphan products,
  додатні quantities та повні ProductDefinition references.
- Точкові regression tests перевіряють 0.5×/1×/2× scaling, mass/volume/spoon/
  piece quantities, shopping aggregation, розділення unit families і
  виключення process materials. Перший цільовий прогін мав 56/57 через стару
  межу `slice(19)` у тесті Batch 06; після звуження незмінного Batch 06 до
  `slice(19, 23)` повтор пройшов 3 files / 57 tests. Повний прогін пройшов
  14 files / 184 tests.
- `format:check`, `lint`, production `build` і `git diff --check` пройшли.
  Build успішний; зберігається неблокувальне warning про minified chunk
  546.94 kB.
- HTTP smoke повернув 200 для app shell, catalog, трьох нових detail routes і
  shopping route. Visual QA актуального build на 390×844 підтвердила 26 cards,
  усі три нові detail pages, читабельні ingredients/quantities/source
  attribution, повні compatibility tables, додавання трьох recipes і
  розрахований shopping list. Horizontal overflow, перекритих основних кнопок,
  console warnings або errors немає. UI показав актуальний offline-ready стан;
  stale catalog не спостерігався. Screenshots збережено поза repository у
  локальному каталозі visual QA.
- Catalog marker — `production-catalog-2026-07-24-batch-07`; persistence schema
  version лишилася 1. Calculation core, shopping logic, UI, routes, PWA,
  service worker і Batch 07 research documents не змінювалися.
- B07-01…B07-06 і B07-10…B07-12 не імпортовано. Batch 08, push і deploy не
  виконувалися.

### Підетап 9M — Batch 07 research audit

- Виконано gap analysis усіх 23 production-рецептів: категорія, основа,
  консистенція, метод, найприродніші профілі та duplicate proximity.
- Відкрито й перевірено рівно 12 canonical Mayo Clinic recipe pages; snippets не
  використано як evidence. Створено `RECIPE_CANDIDATES_BATCH_07.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_07.md` і `RECIPE_COMPATIBILITY_AUDIT_BATCH_07.md`.
- `accept_for_9n`: B07-07, B07-08, B07-09. `hold_for_metric_data`: B07-02,
  B07-03, B07-04, B07-05, B07-10, B07-11, B07-12. B07-01 —
  `reject_duplicate` через точний збіг з C04; B07-06 — `reject` через integral
  white-wine sauce.
- Зафіксовано всі source-native quantities, дозволені exact conversions,
  endpoint/yield/source gaps, potential ProductDefinition без їх створення,
  duplicate audit проти production і Batch 01–06 та 108 окремих compatibility
  rationale.
- Production count 23 і catalog marker
  `production-catalog-2026-07-24-batch-06` не змінено. Візуальна перевірка не
  запускалася, бо етап змінює лише Markdown-документацію.
- Static audit підтвердив 12 candidate rows, 12 унікальних canonical URL,
  12 matrix rows / 108 profile cells і незмінні 23 production recipes.
  `format:check`, `lint`, 14 test files / 180 tests, production `build` та
  `git diff --check` пройшли; build лишив попереднє неблокувальне попередження
  про chunk 530.38 kB.

### Підетап 9L — шостий production-batch

- Імпортовано лише B06-01 «Вівсяна каша з бананом і малиною», B06-04 «Холодний
  картопляно-порейний суп-пюре», B06-07 «Запечена куряча грудка з бальзаміком і
  фетою» та B06-10 «Пряна камбала на пательні» як `original` без adaptations.
  Каталог розширено з 19 до 23 рецептів; попередні 19 ID і порядок не змінено.
- Додано 20 ProductDefinition. Повторно використано, зокрема, `oats`,
  `milk-fat-free`, `water`, `leek`, `onion-yellow`, `olive-oil`,
  `paprika-ground`, `kosher-salt`, `salt`, `sugar-granulated`,
  `black-pepper-ground` і `cumin-ground`; для чинних product definitions лише
  додано потрібні source units.
- B06-01 зберігає 200 г oats, 300 мл milk, 2 банани, 200 г raspberries і 4 tbsp
  yoghurt. Точні 750 мл води лишаються доступними в методі як process material,
  але не утворюють безглуздої shopping-позиції.
- B06-04 зберігає холодну подачу, 4 leeks, 1 onion, 4 potatoes, 946.3528 мл
  unsalted broth, 473.1764 мл evaporated skim milk, 14.7868 мл oil, mace і
  chives. Pepper to taste не отримав вигаданої кількості.
- B06-07 зберігає 680.38848 г chicken, 118.2941 мл balsamic vinegar,
  14.7868 мл oil, повний marinade composition, feta finish і endpoint 165°F
  (≈74°C). Невиміряне coating та вигадана retained marinade quantity у shopping
  не додані.
- B06-10 зберігає 226.79616 г sole і endpoint 145°F (≈63°C). Повний авторський
  spice batch 16 tsp видимий у кроках; shopping рахує лише використані 2 tsp:
  кожна з 10 спецій має точну частку 1/8, тому scaling дає 1/2/4 tsp на
  0.5×/1×/2× без overcount залишку.
- Усі чотири recipes мають погоджені audited compatibility matrices 9/9 без
  `compatible_with_adaptation`. Вісім hold URL мають негативні registry tests і
  не входять до production sources.
- Catalog marker послідовно оновлено до
  `production-catalog-2026-07-24-batch-06`; persistence schema version лишилася
  1. Тести покривають integrity, exact quantities, scaling, shopping warnings,
  pantry/purchased, stale/recalculate, reload та чотири detail routes.
- Цільовий прогін пройшов 3 files / 53 tests. Перший full run дав 178/180 через
  timeout двох наскрізних UI-тестів; обов’язковий незмінений повтор — 179/180,
  знову лише timeout обходу всіх recipe cards. Після пропорційного збільшення
  timeout цього тесту з 5 до 10 s повний прогін пройшов 14 files / 180 tests.
  `format:check`, `lint`, production `build` і `git diff --check` пройдено.
  Build залишив неблокувальне попередження про chunk 530.38 kB.
- HTTP-smoke production preview повернув 200 для app shell і чотирьох нових
  hash routes; актуальний bundle містить marker Batch 06 і нові назви. Повна
  visual QA актуального build на 390×844 лишилася непідтвердженою: доступний
  browser origin на port 4173 віддав stale service-worker каталог із 12
  рецептів, а нові чисті origins 4174/4175 повернули браузеру
  `net::ERR_CONNECTION_REFUSED`, хоча shell HTTP-check був успішним. На stale
  shell перевірено viewport 390×844 і відсутність horizontal overflow, але це
  не видається за перевірку актуальних 23 рецептів.
- B06-02/03/05/06 лишилися `hold_for_metric_data`, B06-08/09/11/12 —
  `hold_for_safety_endpoint`. Batch 07, push і deploy не починалися.

### Підетап 9K — Batch 06 research audit

- Перевірено рівно 12 нових candidates: NHS каша й fish pie; Mayo sweet-potato
  soufflé, carrot side, vichyssoise, corn pudding, poached peaches, три chicken
  cards і дві white-fish cards.
- Усі 12 canonical target URL фактично відкрито як повні recipe cards з
  ingredients, yield і method. Timeout, retry, inaccessible page, print fallback
  або snippet substitution не було.
- Створено `RECIPE_CANDIDATES_BATCH_06.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_06.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_06.md` із повними source-native quantities,
  metric/yield/safety gaps, duplicate registry, potential products і матрицею
  12×9.
- B06-01, B06-04, B06-07 і B06-10 отримали `accept_for_9l`; B06-02/03/05/06 —
  `hold_for_metric_data`; B06-08/09/11/12 — `hold_for_safety_endpoint`.
  Rejects і duplicate identities відсутні.
- Exact conversions обмежено oz→g, liquid volume→ml і °F→°C. Solid cup→g,
  piece→g, cooked→raw і package→drained conversions не вигадувалися.
- `format:check`, `lint`, production `build` і `git diff --check` пройдено.
  Перший незмінений full test run завершився 172/173: один UI-тест обходу 19
  recipe cards перевищив 5 s. Повторний повний запуск без зміни timeout або коду
  пройшов 14 files / 173 tests; обидва результати зафіксовано. Build лишив
  неблокувальне попередження про minified chunk понад 500 kB.
- Production-каталог, 19 чинних recipes, ProductDefinition, domain schemas,
  application code, UI, shopping, persistence і tests не змінено. 9L, push і
  deploy не починалися.

### Підетап 9J — п’ятий production-batch

- Імпортовано лише B05-05 «Пюре з цвітної капусти», B05-08 «Запечена курка з
  апельсином і розмарином» та B05-10 «Тако з білою рибою та томатільйо» як
  `original` без adaptations. Каталог розширено з 16 до 19 рецептів.
- Додано 13 ProductDefinition: `cauliflower-head`, `leek`,
  `chicken-breast-bone-in-skinless`, `chicken-leg-thigh-bone-in-skinless`,
  `orange-juice`, `rosemary-fresh`, `cabbage-napa`, `paprika-ground`,
  `chili-powder`, `pepper-fresno-red`, `lime`, `tomatillo-salsa` і
  `wheat-tortilla-6-inch`. Для чинного `butter` лише додано source unit `tsp`.
- Повторно використано `garlic-clove`, `butter`, `olive-oil`,
  `black-pepper-ground`, `cod-fillet`, `onion-yellow`, `cumin-ground` і
  `coriander-fresh`. Невиміряні pepper/salt to taste та process water/cooking
  spray не стали shopping ingredients.
- B05-08 зберігає два окремі bone-in chicken cuts по 680.38872 г кожний
  (3 × 8 oz), 78.862733 мл orange juice, fresh rosemary branch і endpoint
  165°F. B05-10 зберігає 340.19424 г cod і endpoint 145°F.
- Napa cabbage представлено один раз як 0.25 piece; source equivalent 1 1/2
  cups є note, не другою quantity. Tortillas лишилися у `piece`; mass для head,
  tortilla або chicken piece не вигадувалася.
- Усі три recipes мають повні audited compatibility matrices 9/9. Статуси та
  конкретні rationale попередніх 16 recipes не редагувалися.
- Catalog marker оновлено до `production-catalog-2026-07-22-batch-05`; tests
  покривають container/invariants, exact conversions, 0.5×/1×/2× scaling,
  shopping separation, fractional-piece warning, pantry/purchased,
  stale/recalculate, persistence reload і detail routes.
- B05-01/02/03/04/06/07/11/12 лишилися `hold_for_metric_data`, B05-09 —
  `hold_for_safety_endpoint`; їхніх URL та recipes у production container немає.
- Перевірки `format:check`, `lint`, повний `test -- --run` (14 files / 173
  tests), production `build` і `git diff --check` пройдено. Vite build залишив
  неблокувальне попередження про minified chunk понад 500 kB; build успішний.
- Production preview повернув HTTP 200 для app shell і трьох нових detail
  routes. Фактична visual перевірка 390×844, horizontal overflow і browser
  console не виконана: вбудований Browser не ініціалізувався через
  `Cannot redefine property: process`. HTTP-smoke не видається за visual QA.

Batch 06 production-імпорт не розпочато. Не починати 9L, push або deploy без
окремої прямої команди.

### Підетап 9I — Batch 05 research audit

- Перевірено рівно 12 нових institutional Mayo Clinic candidates: по 2 м'які
  сніданки, супи, овочеві гарніри/пюре, страви з курятини, страви з нежирної
  білої риби та м'які фруктові десерти/запіканки.
- Усі 12 direct target URL фактично відкрито як повні recipe cards. B05-05 і
  B05-11 після першого timeout успішно відкрито повторно; snippets не
  використовувалися як доказ ingredients, yield або method.
- Створено `RECIPE_CANDIDATES_BATCH_05.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_05.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_05.md` із повними source-native quantities,
  methods, yields, safety endpoints, duplicate registry, implementation notes і
  матрицею 12×9.
- Рішення: B05-05, B05-08 і B05-10 — `accept_for_9j`; B05-01/02/03/04/06/07/11/12
  — `hold_for_metric_data`; B05-09 — `hold_for_safety_endpoint`. Rejects і
  duplicates відсутні.
- B05-07 і B05-08 мають published chicken endpoint 165°F; B05-10 має fish
  endpoint 145°F. B05-09 має лише fork-flake criterion, тому numeric endpoint не
  вигадано.
- Production source code, чинні 16 рецептів, ProductDefinition, UI, shopping,
  persistence, PWA і routes не змінено. 9J, push і deploy не починалися.

На завершення 9I наступним кроком було окреме ручне рішення 9J; його фактичний
результат зафіксовано вище. Сам research-аудит production-код не змінював.

### Підетап 9H — четвертий production-batch

- Імпортовано лише B04-01 «Японська рисова каша окаю», B04-10 «Курячі тефтелі
  з фенхелем і пармезаном», B04-11 «Запечена тріска з лимоном і каперсами» та
  B04-12 «Морквяний суп-пюре на молоці» як `original` без adaptations.
- Каталог розширено з 12 до 16 рецептів. Кожен новий рецепт має 9/9
  compatibility зі статусами аудиту Batch 04; compatibility попередніх 12
  рецептів не змінювалася.
- Збережено точні source quantities: 50 г + 250 мл для okayu; 453.59237 г
  курячого фаршу; 0,25 цибулини з suggested purchase 1 шт. і fractional-piece
  warning; 4 × 6 oz тріски як 680.38848 г; 2 cups води морквяного супу як одна
  позиція 473.1764 мл.
- Збережено endpoints B04-10 165°F / приблизно 74°C та B04-11 145°F /
  приблизно 63°C або opaque/easily flakes. Невиміряний cooking spray і вода
  для промивання не стали shopping ingredients.
- Додано 7 ProductDefinition: `rice-short-grain-japanese`,
  `chicken-breast-ground`, `parmesan-grated`, `italian-seasoning`,
  `chicken-bouillon-low-sodium-granules`, `all-purpose-flour`, `capers`.
  Повторно використано `water`, `onion-yellow`, `garlic-clove`, `fennel-seeds`,
  `kosher-salt`, `black-pepper-ground`, `cod-fillet`, `lemon`, `butter`,
  `carrot`, `sugar-granulated`, `nutmeg-ground`, `milk-fat-free` і
  `parsley-fresh`; для `garlic-clove` додано source-native `tsp`.
- Integrity guard тепер вимагає 16 рецептів і перевіряє duplicate recipe ID,
  slug та identity, source ID/URL/identity і canonical product identity.
  Catalog marker — `production-catalog-2026-07-21-batch-04`.
- Автотести покривають Zod container, 16 recipes, uniqueness, повні матриці,
  scaling, shopping aggregation, fractional purchase warning, reserved water,
  food-safety endpoints, stale/recalculate, pantry/purchased і reload із новим
  рецептом. Результат: 14 test files / 165 tests.
- Перевірки `format:check`, `lint`, `test -- --run`, `build` і `git diff --check`
  пройдено. Production preview запущено; app shell, catalog і всі чотири нові
  detail routes повернули HTTP 200.
- Візуальна перевірка viewport 390×844, horizontal overflow і browser console
  лишилася неперевіреною: вбудований Browser не ініціалізувався через
  `Cannot redefine property: process`. HTTP-smoke не видається за візуальну
  перевірку.
- B04-08 зафіксовано як duplicate C07 із рішенням
  `hold_duplicate_and_metric`; B04-09 — `hold_for_metric_data`. Обидва URL та
  рецепти відсутні у production container.

Наступний крок не розпочато; потрібна окрема команда користувача. Не deploy.

### Підетап 9G — Batch 04 research audit

- Перевірено 12 дорослих professional/institutional напрямів і фактично
  відкрито 12 target URL; 11 recipe cards були readable, Cook for Your Life
  повернув 403 і зафіксований як `hold_for_source_access` без домислів.
- Створено `RECIPE_CANDIDATES_BATCH_04.md`, `RECIPE_SOURCE_AUDIT_BATCH_04.md`,
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_04.md` і
  `RECIPE_FOOD_SAFETY_AUDIT_BATCH_04.md`.
- Рішення: 6 `accept_for_decision`, 5 `hold`, 1 `reject`. Just One Cookbook
  Okayu — найкращий plain rice candidate; The Kitchn — найкращий verified
  chicken-safety method, але лишається metric/yield hold; Serious Eats лишається
  food-safety hold через 150°F без documented core hold.
- Mayo chicken sausage meatballs проходять safety audit з 165°F core endpoint;
  Mayo egg bake і soufflé мають set/firm-centre criteria. American Heart
  Association stuffed apples не перетворювалися на plain peeled fruit через
  major rewrite.
- Production source code, чинні 12 рецептів, demo fixtures, UI, shopping,
  persistence, PWA і routes не змінено. Імпорт не виконувався.

### Етап 9F — третій production-batch

- Ручне рішення зафіксовано як `approve_for_9f`: B03-03, B03-04, B03-11 і
  B03-12 імпортовано як `original` без adaptations. Решту Batch 03 не
  імпортовано.
- Production-каталог розширено з 8 до 12 рецептів: манна каша, паровий яєчний
  кастард, літній овочевий суп і картопляно-фенхелевий суп.
- B03-04 має `baseServings: 2` як editorial serving normalization діапазону 1–4;
  базові 2 eggs, 125 ml water і 1/2 tsp salt не змінено. Невиміряні serving
  suggestions зберігаються окремо й не входять до shopping ingredients.
- Додано 19 необхідних ProductDefinition. Повторно використано
  `milk-unspecified`, `water`, `onion-yellow`, `garlic-clove`,
  `vegetable-broth-unsalted`, `carrot`, `coriander-fresh`,
  `black-pepper-ground`, `potato-russet` і `milk-fat-free`; для п'яти чинних
  продуктів лише розширено дозволені source-native units.
- US cup volumes B03-11/B03-12 нормалізовано за чинним NIST-підходом без cup→g.
  Фенхель і картопля B03-12 лишилися у `piece`, оскільки надійної точної маси
  джерело не задає. Catalog marker — `production-catalog-2026-07-13-batch-03`.
- Кожен новий рецепт має повну матрицю 9/9 із чинними medical source IDs;
  попередні 8 рецептів та їх compatibility не змінено.
- B03-01, B03-02, B03-07 і B03-13 лишаються food-safety hold. Курячих рецептів
  Batch 03 та решти кандидатів у production UI немає; B03-05 лишається lead,
  B03-09 — reject.

### Підетап 9E — Batch 03 research audit

- Фактично відкрито й перевірено 14 дорослих/general-population сторінок: 6
  обов'язкових напрямів і 8 додаткових кандидатів; дитячих, baby-food та
  weaning-джерел у shortlist немає.
- Створено `RECIPE_CANDIDATES_BATCH_03.md`, `RECIPE_SOURCE_AUDIT_BATCH_03.md`,
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_03.md` і
  `RECIPE_FOOD_SAFETY_AUDIT_BATCH_03.md`.
- Рішення: 4 `accept_for_decision`, 9 `hold`, 1 `reject`. Ціль 6–9 accept не
  досягалася ціною послаблення metric, adaptation або food-safety правил.
- За суворими комбінаціями FSA B03-01, B03-02, B03-07 і B03-13 мають
  `hold_for_food_safety`; B03-10/B03-14 також не можуть бути імпортовані без
  окремого safety-рішення. B03-04 має придатний опис готовності fully set.
- Production-рецепти, `src/`, demo fixtures, UI, shopping, persistence, PWA і
  routes не змінювалися; production-каталог лишився на 8 рецептах.

### Етап 9D — другий production-batch

- Ручне рішення: B02-03/B02-04 `approve_for_9d`, `original`; B02-08
  `approve_for_9d`, `adapted`. Інші кандидати Batch 02 не імпортовано.
- Production-каталог розширено з 5 до 8 рецептів у тому самому container:
  проста вівсяна каша, оригінальний морквяний крем-суп і пашотована тріска в
  нежирному молоці.
- B02-08 містить 300 g cod (2 × 150 g), 500 ml low-fat milk і видиму редакційну
  DIETA26 adaptation `whole milk → low-fat milk`, severity `minor`. Salt лишено
  optional process note без shopping quantity.
- B02-03 зберігає загальну назву oats, 40 g + 275 ml milk і hob 5 min; serving
  variations не імпортовано. B02-04 зберігає onion, 500 g carrots, 1.2 l
  reduced-salt stock, 100 g lower-fat soft cheese; pepper/coriander optional.
- Додано 8 ProductDefinition: oats, unspecified-fat milk, carrot, reduced-salt
  vegetable stock, lower-fat soft cheese, pepper, coriander, low-fat milk.
  Повторно використано `cod-fillet` і `onion-yellow`; cod підтримує source-native
  piece і g без хибної конверсії між unit families.
- Контрольовані units `pinch` і `bunch` зберігають exact optional quantities без
  universal conversion. Catalog marker — `production-catalog-2026-07-13-batch-02`.
- Дитячі/weaning B02-01/B02-02/B02-06 лишаються якісними institutional audit-
  джерелами, але мають `hold_for_adult_source` і не показуються у production UI.

### Підетап 9C — Batch 02 research audit

- Перевірено 16 рецептурних напрямів і детально відкрито 15 сторінок; відібрано
  14 реальних кандидатів B02-01…B02-14 з інституційних або професійних джерел.
- Створено `RECIPE_CANDIDATES_BATCH_02.md`,
  `RECIPE_SOURCE_AUDIT_BATCH_02.md` і
  `RECIPE_COMPATIBILITY_AUDIT_BATCH_02.md`.
- Рішення: 8 `accept_for_decision`, 4 `hold`, 2 `reject`. Усі 14 кандидатів
  мають повну матрицю дев'яти профілів, concrete adaptation, medical source IDs,
  confidence і tolerance notes.
- C04: знайдено metric-first baked oatmeal B02-14, але replacement лишається
  `hold` через 9–12 servings і необхідність major adaptation.
- C07: B02-11 egg custard має exact metric, 4 servings, 200°C, 45 min / until
  set і прийнятий як `accept_for_decision` для ручного рішення.
- Universal cup→g не застосовано; непідтверджені gelatin sachet mass, oven
  temperature та exact yields залишені блокерами `hold`.
- Production-рецепти, demo fixtures, UI, shopping engine, persistence, PWA і
  routes не змінювалися; production-рецептів досі 5.

### Підетап 9B — перший production-batch

- Зафіксовано ручне рішення: `approve_for_9b` original only для C01, C02, C03,
  C05, C06; `hold_for_metric_source` для C04 і C07.
- Створено незалежний production container у
  `src/data/production/recipeCatalog.ts`: 5 рецептів, 22 ProductDefinition,
  5 кулінарних RecipeSource, повний AppDataContainer та integrity guard.
- Імпортовано: рисовий пудинг Great British Chefs; запечену тріску Mayo Clinic;
  яблучне пюре UMass Chan; гарбузовий суп Mayo Clinic; картопляне пюре з
  часником Mayo Clinic.
- Усі рецепти — `original`, `medically_checked`, без adaptation. Кожен має
  матрицю всіх 9 профілів і посилання на чинні medical source IDs. Клітинки,
  які вимагали б adaptation, встановлено в `not_compatible`.
- Catalog, detail, shopping calculation, hydration, persistence і reload
  переведено з demo на production data. Demo fixtures не видалено й не
  імпортуються production-модулем.
- Картка показує категорію, базові порції, original status, безумовно сумісні
  профілі та badge перевірки. Detail показує масштабовані точні кількості,
  стислий метод, notes, warnings, повну compatibility, attribution і прямий URL.
- Catalog marker: `production-catalog-2026-07-13-batch-01`.

## Editorial normalization

- C01: 4 порції; точні 100 g rice, 400 ml milk, 50 g sugar, 1 vanilla pod;
  невиміряне extra milk лишено process note.
- C02: 4 порції й 4 fillets у `piece`; діапазон кожного 4–5 oz / 113–142 g
  показано в note без вигаданої загальної маси; 1 lemon і 1 tsp Old Bay.
- C03: source yield ≈2 cups представлено як 4 порції ≈1/2 cup; 3 medium peeled
  apples у `piece`; точні tsp spices; ≈3/4 cup water лишено process note.
- C05: US volumes/mass переведено за зафіксованими NIST conversions; small onion
  лишено `piece`; фінальний endpoint — нагріти до гарячого, не кип’ятити, без
  вигаданих хвилин; 1 green onion — optional garnish.
- C06: 3 lb peeled potatoes = 1360.7772 g; 0.5 cup milk = 118.2941 ml; 6 garlic
  cloves у `piece`; 15 хв potatoes і 10 хв garlic можуть іти паралельно й не
  складені в 25; 2 tbsp parsley — optional garnish.

## Виключено із закупівель

- C01 extra milk: quantity джерелом не визначена.
- C02 cooking spray: невиміряна підготовка фольги/форми.
- C03 і C06 process water: приблизна/невиміряна, частково або повністю зливається.
- C05 і C06 black pepper: serving note без визначеної кількості.
- Green onion C05 і parsley C06: точні optional ingredients; за замовчуванням
  пропускаються чинною optional policy, але можуть бути явно включені.

## Перевірки

### Підетап 9AK

- `npm run format` і `npm run format:check` — успішно.
- `npm run lint` — успішно, zero warnings.
- `npm test -- --run src/data/production/recipeCatalog.test.ts` — 1 file /
  79 tests успішно; exact 53/477, nine-per-recipe, marker, schema, category,
  dietary-direction і profile totals повторно підтверджено.
- `npm test -- --run` — 14 files / 243 tests успішно.
- `npm run build` — TypeScript і Vite production build успішні; PWA
  generateSW має 10 precache entries / 698.44 KiB. Відомий warning про main
  chunk 692.65 kB non-blocking.
- `git diff --check` — успішно; scope містить лише п’ять дозволених docs,
  production/runtime/data/test diff відсутній.
- Mobile/offline browser QA пропущено: documentation-only research не змінює
  runtime, UI, production data, persistence або PWA configuration.

### Підетап 9AI

- `npm.cmd run format` і `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно, zero warnings.
- `npm.cmd test -- --run src/data/production/recipeCatalog.test.ts` — 1 file /
  75 tests успішно; exact 50/450, nine-per-recipe, marker, schema, category,
  dietary-direction і profile totals повторно підтверджено.
- `npm.cmd test` — 14 files / 239 tests успішно.
- `npm.cmd run build` — TypeScript і Vite production build успішні; PWA
  generateSW має 10 precache entries / 680.98 KiB, `sw.js` містить
  `precacheAndRoute`. Відомий warning про chunk 674.77 kB non-blocking.
- `git diff --check` — успішно; scope містить лише п’ять дозволених docs.
- Mobile/offline browser QA пропущено: documentation-only research не змінює
  runtime, UI, production data, persistence або PWA configuration.

### Підетап 9AH

- Canonical MSK Low-Fiber Diet повторно відкрито; yield, 12 quantities,
  sequence, 177°C, 20–25 хвилин і golden/clean-toothpick endpoint підтверджено.
- `npm.cmd run format` і `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно, zero warnings.
- `npm.cmd test -- src/data/production/recipeCatalog.test.ts --run` — 75/75;
  structural fingerprints, source, products, scaling, exact matrix/counts і
  marker пройшли.
- `npm.cmd test -- --run` — 14 test files / 239 tests успішно.
- `npm.cmd run build` — TypeScript і Vite production build успішні; PWA
  precache 10 entries / 680,99 KiB; main chunk 674,78 kB warning non-blocking.
- `git diff --check` — успішно. Mobile/offline QA пропущено для append-only
  production-data/unit import без UI/runtime/PWA regression signal.
- Schema v1, `dieta26.shopping.v1`, відсутність adaptations/held imports,
  Research Batch 18, push і deploy повторно підтверджено.

### Підетап 9AG

- `npm.cmd run format` і `npm.cmd run format:check` — успішно; усі matched
  files відповідають Prettier.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 232 tests успішно; catalog
  integrity лишився 49 recipes і 441/441 compatibility.
- `npm.cmd run build` — TypeScript project build і Vite production build
  успішні; PWA precache — 10 entries (673,36 KiB). Відомий warning про main
  chunk 666,97 kB лишився non-blocking.
- `git diff --check` — успішно; `git diff -- src` порожній. Scope містить
  лише три Batch 17 audit docs, `PROGRESS` і `ROADMAP`.
- Marker `production-catalog-2026-07-27-batch-16`, schema v1 і storage key
  `dieta26.shopping.v1` повторно підтверджено. Mobile/offline browser QA
  пропущено, бо production/runtime/data не змінювалися, а full tests і PWA
  production build пройшли.

### Підетап 9AE

- Canonical UCLH, Food Network і OSU Wexner sources повторно відкрито;
  quantities, yields, process, endpoints і зафіксовані blockers підтверджено.
- `npm.cmd run format`, `npm.cmd run format:check` і `npm.cmd run lint` —
  успішно без formatting або lint warnings.
- `npm.cmd test -- --run` — 14 test files / 226 tests успішно.
- `npm.cmd run build` — TypeScript і production build успішні; PWA precache
  містить 10 записів (651,36 KiB).
- `git diff --check` — успішно; diff обмежений research-документами Batch 16,
  `PROGRESS` і `ROADMAP`, production code/data/tests не змінено.
- Production integrity підтверджує 44 recipes, 396/396 compatibility, marker
  `production-catalog-2026-07-27-batch-15`, schema v1 і останній
  `recipe-uguisu-tofu-gbc` без adaptations. Mobile QA не виконувався, бо
  production code/data не змінювалися.
- Відомий Vite warning про main chunk 644,44 kB лишився non-blocking.

### Підетап 9G

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 160 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів (480,12 KiB).
- `git diff --check` — успішно.
- `git diff -- src` порожній; production integrity test підтверджує рівно 12
  рецептів. UI і demo fixtures не змінені.

### Етап 9F

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 160 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів (480,12 KiB).
- `git diff --check` — успішно.
- Production preview перевірено на 390×844: рівно 12 production cards; усі чотири
  нові detail-сторінки та source links; окремі невиміряні serving suggestions
  B03-04; масштабування B03-12 з 8 до 4 порцій; shopping-розрахунок із точними
  кількостями та округленням 0,5 цибулини фенхелю до придбання 1 шт.; reload
  відновлює вибір, 4 порції та розрахований список. Horizontal overflow,
  console warnings і console errors відсутні.

### Підетап 9E

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 156 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно; tracked diff поза `docs/` відсутній.
- Production integrity test підтверджує рівно 8 рецептів; `git diff -- src` порожній.

### Етап 9D

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 156 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно.
- Production preview перевірено на 390×844: рівно 8 production cards і правильний
  заголовок; три нові detail-сторінки, source links і повні матриці 9/9;
  адаптаційне розкриття B02-08; незалежне базове масштабування після переходів між
  рецептами; shopping 300 g cod + 500 ml low-fat milk без salt; optional pepper і
  coriander виключені за замовчуванням та включаються явним перемикачем; reload
  відновлює вибір і розрахунок; horizontal overflow і console errors відсутні.

### Підетап 9C

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 148 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно; tracked diff поза `docs/` відсутній.
- Production integrity test підтверджує рівно 5 рецептів; demo, UI, shopping,
  persistence, PWA і routes не змінені.

### Підетап 9B

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без warnings.
- `npm.cmd test -- --run` — 14 test files / 148 tests успішно.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів.
- `git diff --check` — успішно.
- Production preview перевірено на 390×844: 5 production cards; усі detail і
  source links; scaling; додавання всіх 5, calculation, contributions,
  optional, stale/recalculate, pantry/purchased і reload; horizontal overflow
  та console errors відсутні.

## Наступний крок

Підетап 9AT завершено: рівно B23-01, B23-05, B23-06, B23-08, B23-09 і B23-11
мають governance eligibility для можливого Production Batch 22. B23-02 і
B23-12 лишаються hold; B23-07 відхилено після повторного аудиту.

Наступний крок потребує окремої прямої команди користувача. Не імпортувати
Production Batch 22, не починати Research Batch 24, не виконувати push або
deploy.

## Research Recipe Batch 26 — №5п / НЯК-загострення

Завершено 2026-08-13 на clean `master`,
`00635b30212f67ee76d899930a8943529068f1c1`. Provenance preflight повного
Batch 24 diff: п’ять imports append-only; prior 69 recipes/621 records
незмінні; `lb` у schema потрібен лише canonical 1 lb tofu й проведений через
UI/shopping без conversion; сторонньої domain/persistence зміни немає.

Audit B26-01…12: 4 vegetarian mains, 3 soups, 3 genuine snacks, 2 flexible.
Result **1 accept / 0 hold / 11 reject**; accept B26-11 Frozen Strawberry
Yogurt. №5п і flare не отримують C. Projection 75 recipes / 675 records;
dessert 6→7; increment 3 C / 6 I / 0 N. Production лишається 74/209/69/666,
marker Batch 24, schema v1, `dieta26.shopping.v1`. Production Batch 25,
push/deploy/PR не виконано. Документи: `docs/RECIPE_CANDIDATES_BATCH_26.md`,
`docs/RECIPE_SOURCE_AUDIT_BATCH_26.md`,
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_26.md`.
