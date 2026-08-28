# DIETA26 — аудит джерел рецептів, Batch 30

Дата виконання: 2026-08-28. Тип роботи: bounded research-only / docs-only.
Production Batch 25 не розпочинався.

## Preflight

- branch: `master`;
- start HEAD: `c7f1246c29e0c2d71d7705630323d826ec15d1fd`;
- subject: `docs: correct twenty-ninth recipe audit`;
- parent: `73986bbce16dea614ac97b292eda696a73c0eba5`;
- worktree: clean; staging area: empty;
- live production: 74 recipes, 209 products, 69 recipe sources, 666/666
  compatibility records;
- category order `main / breakfast / soup / side / dessert / snack / drink /
  bakery`: `21 / 12 / 10 / 10 / 6 / 5 / 7 / 3`;
- types: 56 vegetarian / 9 chicken / 9 fish;
- marker `production-catalog-2026-07-30-batch-24`, persistence schema `v1`,
  storage key `dieta26.shopping.v1`.

Окремий targeted production-integrity test пройшов: 1 test passed, 122
skipped. Він безпосередньо перевіряє всі наведені totals, дев’ять live C/I/N
рядків, marker, schema і key.

## Pre-search historical exclusion set

До першого зовнішнього запиту прочитано production catalog та всі 87 файлів,
що відповідають
`docs/RECIPE_{CANDIDATES,SOURCE_AUDIT,COMPATIBILITY_AUDIT}_BATCH_01..29.md`.
Для Batch 01 враховано його historical IDs `C01`–`C12`; для Batch 02–29 —
усі `Bxx-xx`, а для raw-ledger batches — усі `Rxx-Lxx`.

Exact URL exclusion set визначено детерміновано: усі HTTPS/HTTP URL literals
у цих 87 документах нормалізовано до lowercase, без query, fragment і
кінцевого slash, відсортовано й deduplicated через PowerShell. Результат:
**343 URL**;
SHA-256 newline-joined set:
`93de3e72667e35d75dc2ef78c6ac32f9696606ff4a839b21e86cf1c39898b601`.
Це навмисно conservative set: medical-guidance URL у ньому теж не може стати
«новим» recipe URL.

Exact historical identity locator set містить **417** distinct IDs (`C01`–
`C12`, `B02-01`…`B26-12`, `R27-L01`…`R29-L20`, включно з усіма реально
наявними проміжними IDs). SHA-256 від `Sort-Object -Unique` newline-joined locator
set:
`b71bf917de6c12e1d9c6ae4f461e8a252296b4560e775cc32968013c3f14619d`.
Для identity comparison використовуються пов’язані з locator title,
publisher, formula і process, а не сам ID. Окремий live production identity
set містить **74** `recipe-*` IDs; SHA-256:
`53790cc01df001b0d03ee5c6621e6615b86087fb579d3e72a4ab3a6e0d145544`.

Спеціальні стани exclusion set:

- `B26-11 Frozen Strawberry Yogurt` (`I/C/I/C/I/C/I/I/I`) — єдиний
  pre-Batch-30 deferred recipe; його не переоцінюємо й не імпортуємо;
- `B28-01 Farina` permanently retired через відсутність recipe-specific exact
  yield; ID не перевикористовуємо, запис не включаємо до candidates, queue,
  totals або projections;
- усі 74 live production recipes виключено як imported identities.

Кожен result спочатку звіряється з normalized URL set, а потім — за canonical
identity (title + publisher + source formula/process) з historical locator set
і live production set. Historical або within-batch duplicate логуються у query
record, але не отримують `R30-Lxx`.

## Predefined bounded-search protocol

Цей protocol записано **до Q30-01** і до будь-якого зовнішнього пошуку.

Пошук виконується лише в порядку A → B → C:

1. A — plain skinless lean chicken, poached/steamed/gently boiled, без
   frying/browning/fat/sauce/acid/unquantified seasoning; exact formula, exact
   recipe-specific yield, deterministic process і source-supported safety
   endpoint;
2. B — refined cereal cooked in water: farina, cream of wheat, refined
   semolina/rice/fine-corn cereal; exact cereal/water, без mandatory milk/fat,
   exact recipe-specific yield, fixed process, без unresolved product/method
   branch;
3. C — peeled low-residue vegetable, boiled/steamed soft and made into smooth
   purée/strained soup; без dairy/fat/acid/frying/hot spice; every mandatory
   consumed ingredient quantified, exact recipe-specific yield і deterministic
   process.

Hard bounds: максимум 30 distinct raw leads total, 10 per family, 12 final
candidates; unused family slots не переносяться. Для кожної family — максимум
8 distinct queries, не більше перших 20 visible results кожного query; stop at
10 leads, або після 3 consecutive properly targeted queries без нового
distinct institutional recipe lead, або за demonstrable saturation accessible
institutional result space.

Query IDs і raw-lead IDs призначаються continuous у фактичному порядку. Після
кожного query його completed record додається нижче **до наступного query**.
Якщо engine не показує total, записується `not exposed`; actual inspected range
не підміняється intended range. Inaccessible results позначаються. Snippet,
collection, category, guidance, food list, meal-plan mention або
non-recipe suggestion не отримують lead ID. Lead вимагає accessible
recipe-specific canonical page.

Для кожного registered lead gates виконуються лише в порядку: (1) primary
institutional source → (2) canonical identity → (3) adult/general
applicability → (4) complete quantified formula → (5) exact recipe-specific
yield → (6) reproducible process/safety → (7) duplicate → (8) №5п/UC-flare
medical OR screen → (9) `B30-xx`. Після earliest failure формальна перевірка
зупиняється; medical screen для gates 1–7 failure записується дослівно
`medical screen: not performed — failed earlier gate`.

## Contemporaneous query log

<!-- Completed query records are appended here before the next query. -->

### Q30-01

- execution date: 2026-08-28;
- exact query: `site:.gov OR site:.edu institutional recipe poached skinless chicken breast servings internal temperature water`;
- tool/engine: Codex web search;
- target family: A — plain lean chicken;
- total result count: not exposed;
- visible result count: 0; inspected range: none;
- reviewed institutional hits: none;
- new raw leads: none;
- historical/within-batch duplicates: none;
- continuation reason: first properly targeted query produced no institutional
  recipe lead; consecutive-zero count for A = 1/3.

### Q30-02

- execution date: 2026-08-28;
- exact query: `site:edu "poached chicken breast" recipe "servings" temperature`;
- tool/engine: Codex web search;
- target family: A — plain lean chicken;
- total result count: not exposed;
- visible result count: 14; inspected range: results 1–14;
- reviewed institutional hits: Texas A&M Dinner Tonight ingredient/category
  pages plus `Chicken and Gnocchi Dumplings` (the chicken is already poached
  and the recipe adds sautéing, oil, vegetables, beans and gnocchi); UC Davis
  school-lunch `Thai Chicken Napa Cabbage Salad` (school-only and the complete
  identity is an acidic/spicy dressed salad); Tulane University Goldring Center
  `Vietnamese Cabbage & Chicken Salad` at two equivalent PDF hosts (complete
  identity is an acidic/spicy salad with oil, fish sauce and Sriracha, not
  plain chicken). Other visible results were archives, newspapers, a non-recipe
  mention or a non-institutional collection;
- new raw leads: none; none of the accessible recipe identities belonged to
  the predefined plain-chicken family;
- historical/within-batch duplicates: the two Tulane PDF URLs expose the same
  canonical recipe identity and were treated as one within-query duplicate;
- continuation reason: second consecutive properly targeted query produced no
  new distinct institutional recipe lead; consecutive-zero count for A = 2/3.

### Q30-03

- execution date: 2026-08-28;
- exact query: `hospital university "plain poached chicken" recipe yield internal temperature`;
- tool/engine: Codex web search;
- target family: A — plain lean chicken;
- total result count: not exposed;
- visible result count: 18; inspected range: results 1–18;
- reviewed institutional hits: Stony Brook Medicine patient-menu PDFs (menu
  mention `Chopped Poached Chicken Breast`, no recipe identity/formula/yield);
  peer-reviewed PMC/Yangzhou University Wenchang-chicken experiment (research
  sample preparation, whole specialty birds, approximate ratio/time and no
  recipe-specific adult yield); Australian canteen menu-assessment guidance
  (generic note that plain poached chicken is a green choice, no recipe).
  Remaining visible hits were commercial/editorial recipes, training samples,
  magazines or unrelated mentions;
- new raw leads: none; no accessible institutional recipe-specific page met
  the family definition;
- historical/within-batch duplicates: the two Stony Brook PDFs repeat the same
  menu-only mention; no lead ID assigned;
- stop reason: third consecutive properly targeted query produced no new
  distinct institutional recipe lead; Family A stopped under the predefined
  3-zero rule at 3 queries, 0 raw leads.

### Q30-04

- execution date: 2026-08-28;
- exact query: `site:.gov OR site:.edu recipe "cream of wheat" water servings`;
- tool/engine: Codex web search;
- target family: B — refined cereal cooked in water;
- total result count: not exposed;
- visible result count: 0; inspected range: none;
- reviewed institutional hits: none;
- new raw leads: none;
- historical/within-batch duplicates: none;
- continuation reason: first properly targeted query produced no institutional
  recipe lead; consecutive-zero count for B = 1/3.

### Q30-05

- execution date: 2026-08-28;
- exact query: `hospital university recipe semolina cereal water yield servings`;
- tool/engine: Codex web search;
- target family: B — refined cereal cooked in water;
- total result count: not exposed;
- visible result count: 20; inspected range: results 1–20;
- reviewed institutional hits: Mount Saint Vincent University `Indian
  Semolina Breakfast (Veggie Upma)` (coarse semolina plus mandatory ghee/oil,
  pulses, onion, chilli and curry leaves; outside family); University of
  Rochester Medicine whole-buckwheat cereal (whole grain and water/milk
  branch; outside allowed refined cereals); Loma Linda University Health
  `Perfect Porridge` (amaranth + quinoa + polenta multi-grain identity, outside
  family); UK government early-years semolina (milk-based and restricted to
  ages 1–4); WHO-derived hospital-care PDF (sick-children formula with oilseed
  paste/sugar, pediatric-only). Hoshizaki hospital-congee pages were commercial
  equipment recipes and unresolved multi-formula branches; other hits were
  commercial, nutrition-database, academic-study or encyclopedia pages;
- new raw leads: none; no reviewed institutional identity was an allowed
  refined cereal cooked in water under the predefined family contract;
- historical/within-batch duplicates: none;
- continuation reason: second consecutive properly targeted query produced no
  new distinct institutional recipe lead; consecutive-zero count for B = 2/3.

### Q30-06

- execution date: 2026-08-28;
- exact query: `site:health.* OR site:nhs.uk OR site:va.gov "rice cereal" water recipe servings adult`;
- tool/engine: Codex web search;
- target family: B — refined cereal cooked in water;
- total result count: not exposed;
- visible result count: 18; inspected range: results 1–18;
- reviewed institutional hits: Guy’s and St Thomas’, Leeds, York, Cambridge,
  University Hospitals of North Midlands, UCLH, Blackpool, Frimley and other
  NHS pages/PDFs plus a VA medication page. They were bowel-preparation or
  low-fibre guidance, meal examples, pediatric advice, care-home material or a
  medication instruction—not recipe-specific cooked refined-cereal pages.
  Several specify dry crisped-rice cereal with milk, not cooked rice cereal in
  water;
- new raw leads: none;
- historical/within-batch duplicates: UCLH `Low fibre diet` and its recipe
  collection identity/URL were already in the Batch 27–29 historical exclusion
  corpus; the related NHS pages repeat meal guidance rather than new canonical
  recipes;
- stop reason: third consecutive properly targeted query produced no new
  distinct institutional recipe lead; Family B stopped under the predefined
  3-zero rule at 3 queries, 0 raw leads.

### Q30-07

- execution date: 2026-08-28;
- exact query: `site:.edu OR site:.gov recipe peeled vegetable puree water servings boiled smooth`;
- tool/engine: Codex web search;
- target family: C — smooth peeled vegetable preparation;
- total result count: not exposed;
- visible result count: 0; inspected range: none;
- reviewed institutional hits: none;
- new raw leads: none;
- historical/within-batch duplicates: none;
- continuation reason: first properly targeted query produced no institutional
  recipe lead; consecutive-zero count for C = 1/3.

### Q30-08

- execution date: 2026-08-28;
- exact query: `hospital recipe "carrot puree" water yield servings peeled boiled`;
- tool/engine: Codex web search;
- target family: C — smooth peeled vegetable preparation;
- total result count: not exposed;
- visible result count: 19; inspected range: results 1–19;
- reviewed institutional hits: Spectrum Health Culinary Medicine / Health
  Meets Food `Sweet Potato and Carrot Puree` PDF (new lead `R30-L01`);
  Pancreatic Cancer Action Network `Carrot Purée` page/PDF (mandatory olive
  oil, unquantified salt/pepper and title-equivalent two-host result; outside
  family); NHS Fife puréed-food booklet (carrot formula has butter, cream and
  unquantified seasoning); Harvard/CIA `Carrot Kibbeh` PDF (carrot purée is a
  component of a fat/seasoning/bulgur dish and uses salt/pepper to taste).
  Remaining hits were commercial/editorial or pediatric-only pages;
- new raw leads: `R30-L01` — `Sweet Potato and Carrot Puree`, Spectrum Health
  Culinary Medicine, canonical PDF
  `https://assets.contentstack.io/v3/assets/blt7b132cfc09cf5e18/bltf6444cc5e24ef654/Sweet_Potato_and_Carrot_Puree.pdf`;
- historical/within-batch duplicates: PanCAN page and PanCAN PDF are the same
  canonical carrot-purée identity; neither gets a lead ID. Exact URL and title
  search found no historical or live duplicate of `R30-L01`;
- continuation reason: query produced one new distinct institutional lead;
  consecutive-zero count for C resets to 0; Family C continues.

### Q30-09

- execution date: 2026-08-28;
- exact query: `site:hospital OR site:health OR site:edu recipe peeled parsnip puree water servings boiled smooth`;
- tool/engine: Codex web search;
- target family: C — smooth peeled vegetable preparation;
- total result count: not exposed;
- visible result count: 17; inspected range: results 1–17;
- reviewed institutional hits: University of Rochester parsnip purée page/PDF
  (mandatory olive oil, fried sage, unquantified salt/pepper); Oregon State
  Extension parsnip soup and mashed parsnips/potatoes (mandatory oil,
  margarine/butter, dairy and seasonings); South Dakota State recipes
  (butter/soy milk/garlic plus unquantified pepper); Tufts-hosted secondary
  Epicurious celeriac/parsnip/potato purée (milk, butter and unquantified
  salt/pepper); University of Alaska Extension generic root-vegetable guidance
  (multiple vegetable/method branches and generic conversion yields, not one
  canonical formula); Cornell beet-parsnip mash (oil/milk); other university
  pages were guidance or recipes outside family;
- new raw leads: none;
- historical/within-batch duplicates: University of Rochester page and PDF are
  the same parsnip-purée identity; no lead ID assigned;
- continuation reason: first consecutive targeted query after `R30-L01`
  produced no new distinct institutional recipe lead; consecutive-zero count
  for C = 1/3.

### Q30-10

- execution date: 2026-08-28;
- exact query: `hospital university recipe "sweet potato puree" water "servings" peeled boiled`;
- tool/engine: Codex web search;
- target family: C — smooth peeled vegetable preparation;
- total result count: not exposed;
- visible result count: 19; inspected range: results 1–19;
- reviewed institutional hits: UC Berkeley International House cookbook
  `Sweet Potato Puree` (mandatory 1.5 sticks butter, salt/pepper/honey/maple
  syrup to taste and serving range 5–6); Emeril’s Culinary Garden teaching
  cookbook (mandatory syrup, butter, cream, lemon, ginger and seasoning).
  Other visible results were commercial/editorial, appliance manuals,
  pediatric-only recipes, a magazine or a children’s contest cookbook;
- new raw leads: none;
- historical/within-batch duplicates: Cuisinart US and Canada pages were the
  same commercial identity; no lead ID assigned;
- continuation reason: second consecutive targeted query after `R30-L01`
  produced no new distinct institutional recipe lead; consecutive-zero count
  for C = 2/3.

### Q30-11

- execution date: 2026-08-28;
- exact query: `hospital university recipe "turnip puree" water yield servings peeled boiled`;
- tool/engine: Codex web search;
- target family: C — smooth peeled vegetable preparation;
- total result count: not exposed;
- visible result count: 18; inspected range: results 1–18;
- reviewed institutional hits: University of Vermont Extension turnip soufflé
  (bacon, cheese, eggs, butter/parmesan pan preparation and frying; not the
  target identity); Library of Congress historical newspaper scan (butter,
  flour, milk and unquantified seasoning); other results were commercial,
  editorial, pediatric-only, archived cookbook or academic-study material;
- new raw leads: none;
- historical/within-batch duplicates: two Food Network `Buttered Turnip Puree`
  pages are title/formula near-duplicates; no lead ID assigned;
- stop reason: third consecutive targeted query after `R30-L01` produced no
  new distinct institutional recipe lead; Family C stopped under the
  predefined 3-zero rule at 5 queries, 1 raw lead.

## Raw-lead provenance and ordered gates

### R30-L01 — Sweet Potato and Carrot Puree

- family: C — smooth peeled vegetable preparation;
- title/publisher: `Sweet Potato and Carrot Puree`, Spectrum Health Culinary
  Medicine; the card also identifies `Health Meets Food` as source;
- canonical URL:
  `https://assets.contentstack.io/v3/assets/blt7b132cfc09cf5e18/bltf6444cc5e24ef654/Sweet_Potato_and_Carrot_Puree.pdf`;
- access date/query: 2026-08-28 / `Q30-08`;
- source evidence: accessible two-page recipe-specific PDF; page 1 identifies
  `© Spectrum Health 09.2018`, Spectrum Health culinary-medicine contact and
  `Presented by Culinary Medicine`;
- adult/general applicability: general Culinary Medicine recipe card; it has
  no infant, pediatric, school-meal or other restricted-population label and
  presents an ordinary warm side dish. It therefore supports a general
  audience that includes adults;
- exact formula: 1 1/2 pounds peeled sweet potatoes cut into small cubes; 1 cup
  washed, peeled carrots sliced into coins; 1/4 cup water. Separately, 3 quarts
  boiling water are process water for cooking and are strained, not consumed;
- exact recipe-specific yield: 8 servings; serving size 1/2 cup;
- process: boil 3 quarts water; cook carrots about 10 minutes or until
  fork-tender and set aside; cook sweet potatoes in boiling water 10 minutes,
  strain and combine with carrots; blend vegetables with the measured 1/4 cup
  water until smooth; serve warm;
- safety: no poultry/meat safety endpoint applies. Vegetable process has a
  fixed sequence, carrot physical endpoint, sweet-potato time, straining and
  final smooth endpoint;
- nutrition stated by source per 1/2-cup serving: 70 kcal, 0 g total fat,
  55 mg sodium, 17 g carbohydrate, 3 g fibre, 5 g sugars and 1 g protein;
- duplicate evidence: normalized URL absent from the 343-URL historical set;
  exact URL/title search across `docs/` and production catalog returned no
  match. It is distinct from live plain boiled potatoes, carrot soups,
  sweet-potato/leek soup and roasted carrot/parsnip recipes because this
  identity has two peeled roots, no allium/stock/dairy/fat/seasoning, a smooth
  blend and an exact 8 × 1/2-cup yield;
- ordered gate result: G1 pass → G2 pass → G3 pass → G4 pass → G5 pass → G6
  pass → G7 pass → G8 pass (`№5п C`, `UC flare C`) → G9 `B30-01`;
- final disposition: `B30-01`, final candidate; decision `accept`.

No gate was evaluated out of order. Because `R30-L01` passed gates 1–7, the
medical screen was performed. There are no excluded registered leads, so the
literal earlier-gate phrase is not needed for any row.

## Query-to-lead reconciliation

| Query | Family | New raw leads | Duplicate/non-lead result summary |
| --- | --- | --- | --- |
| Q30-01 | A | ∅ | no visible results |
| Q30-02 | A | ∅ | Tulane two-host identity; salads/archives outside family |
| Q30-03 | A | ∅ | Stony Brook repeated menu mention; guidance/experiment/non-institutional results |
| Q30-04 | B | ∅ | no visible results |
| Q30-05 | B | ∅ | institutional whole/multi-grain, milk/fat or pediatric results outside family |
| Q30-06 | B | ∅ | historical UCLH and related guidance-only NHS pages |
| Q30-07 | C | ∅ | no visible results |
| Q30-08 | C | `{R30-L01}` | PanCAN page/PDF same oil-based carrot-purée identity |
| Q30-09 | C | ∅ | Rochester page/PDF same oil/sage identity; other fat/dairy/generic results |
| Q30-10 | C | ∅ | Cuisinart duplicate commercial identity; other fat/dairy/pediatric results |
| Q30-11 | C | ∅ | Food Network near-duplicate commercial identities; no target lead |

All query IDs are continuous `Q30-01`–`Q30-11`; all raw-lead IDs are
continuous and consist only of `R30-L01`. Zero-lead queries are Q30-01–07 and
Q30-09–11 (10 total). Query count by family A/B/C = **3/3/5**; raw-lead count
by family A/B/C = **0/0/1**. Total queries = 11; total raw leads = 1.

## Exact nested sets and numeric funnel

- raw leads `R = {R30-L01}`;
- source pass `S = {R30-L01}`;
- identity pass `I = {R30-L01}`;
- adult-applicability pass `A = {R30-L01}`;
- formula pass `F = {R30-L01}`;
- exact-yield pass `Y = {R30-L01}`;
- process/safety pass `P = {R30-L01}`;
- duplicate-check pass `D = {R30-L01}`;
- medical denominator `M = {R30-L01}`;
- №5п C `C5p = {R30-L01}`;
- UC flare C `Cuc = {R30-L01}`;
- medical OR pass `O = {R30-L01}`;
- final candidates `B = {B30-01}`, with mapping
  `R30-L01 → B30-01`.

Strict nesting is verified:
`R ⊇ S ⊇ I ⊇ A ⊇ F ⊇ Y ⊇ P ⊇ D = M ⊇ O`, and every set in that chain is
the singleton `{R30-L01}`. Under the stable mapping, `O = {R30-L01}` equals
final `B = {B30-01}`. Numeric funnel:
**1 → 1 → 1 → 1 → 1 → 1 → 1 → 1 = 1 → 1 = 1**.

## Primary-blocker partition

The excluded raw set is `E = R \ O = ∅`. Earliest-primary-blocker sets are:

- source `E1 = ∅`;
- identity `E2 = ∅`;
- adult applicability `E3 = ∅`;
- formula `E4 = ∅`;
- yield `E5 = ∅`;
- process/safety `E6 = ∅`;
- duplicate `E7 = ∅`;
- medical OR failure `E8 = ∅`.

All eight sets are pairwise disjoint; their union is `∅ = E`; arithmetic
`0+0+0+0+0+0+0+0 = 0 = |E|`. Thus every excluded lead (there are none) has
exactly one blocker, while the only raw lead is accounted for by the final-pass
set rather than falsely assigned a blocker. Full raw reconciliation:
`|E| + |O| = 0 + 1 = 1 = |R|`.

## Bounded-search stopping statement

Family A stopped at 3 queries/0 leads and Family B at 3/0 under the three-zero
rule. Family C produced one lead on its second query and then stopped after
three consecutive zero-lead queries, for 5 queries/1 lead. No family exceeded
8 queries or 10 leads; total 11 queries, 1 lead and 1 final candidate are below
the 30-lead and 12-candidate hard caps. Unused slots were not transferred.

This was a bounded screen of the exact recorded queries and visible ranges.
**Complete exhaustion of the institutional source space was not proven and is
not claimed.**
