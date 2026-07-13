# DIETA26 — пакет ручного погодження рецептів, Batch 01

Дата повторної перевірки: 2026-07-13. Підетап: 9A.1. Стартовий commit:
`f1d9cea1d7f8c049522d0d8be1324651f00a7d4a`.

## Ручне рішення власника для 9B

Окремою прямою командою 2026-07-13 власник зафіксував остаточне рішення:

| ID | Рішення | Дозволений варіант |
| --- | --- | --- |
| C01 | `approve_for_9b` | лише оригінал |
| C02 | `approve_for_9b` | лише оригінал |
| C03 | `approve_for_9b` | лише оригінал |
| C04 | `hold_for_metric_source` | не імпортувати |
| C05 | `approve_for_9b` | лише оригінал |
| C06 | `approve_for_9b` | лише оригінал |
| C07 | `hold_for_metric_source` | не імпортувати |

Approval означає дозвіл внести конкретну оригінальну версію рецепта до
production-каталогу. Він не означає автоматичну сумісність з усіма профілями.
Оскільки адаптацій у batch 01 не створено, клітинки 9A, які вимагали adaptation,
у production-матрицях стали `not_compatible`. Наведені нижче таблиці 9A.1
збережені як історичний pre-approval audit і не замінюють production-дані.

## 1. Мета і межі

Документ готує ручне рішення щодо C01–C07 до будь-якого імпорту. Він не є
production data, медичною рекомендацією або дозволом почати 9B. `src/`, UI,
demo-каталог, shopping engine, persistence, PWA та маршрути не змінювалися.

Запитаний `docs/CONTENT_POLICY.md` у repository відсутній. Замість нього
застосовано чинні `AGENTS.md`, `docs/SOURCES_POLICY.md`,
`docs/RECIPE_IMPORT_CHECKLIST.md`, `docs/ARCHITECTURE.md` і Zod-схеми. Це
зафіксована межа, а не припущення про зміст відсутнього файла.

Повторно відкрито всі сім прямих HTTPS URL. Рецепти не зникли й кількісні дані
не змінилися. Виявлено одну помилку 9A: C03 має credit Rene Maserati. Її точково
виправлено в кандидатському та джерельному аудитах; джерело не замінювалося.

## 2. Правила прийняття рішень

- `approve` можливий лише з цілими `baseServings`, точними обов'язковими
  кількостями, дозволеними units, productId/state, source, adaptations,
  compatibility та відтворюваним часом/температурою, де вони потрібні.
- `piece` зберігається як `piece`; маса яблука, цибулі, яйця чи зубчика часнику
  не вигадується.
- Для volume-to-volume та mass-to-mass наведено значення NIST Appendix B.8:
  [1 US cup = 236.5882 ml, 1 avoirdupois oz = 28.34952 g,
  1 lb = 453.5924 g](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8).
  Це dimensional conversion, не оцінка густини продукту.
- Solid cups не перетворюються на g або ml для shopping engine без
  продуктоспецифічної інституційної маси. Загальна довідка USDA підтверджує, що
  portion weights залежать від food/data type, тому універсальна cup mass
  неприйнятна: [USDA FoodData Central documentation](https://fdc.nal.usda.gov/Foundation_Foods_Documentation/).
- Fahrenheit конвертується точно за формулою NIST `(°F - 32) / 1.8`; repeating
  decimals показані окремо від запропонованого значення.
- Якщо поле лишається діапазоном, approximate, `to taste`, альтернативою або
  невиміряною process quantity, кандидат отримує `hold_for_clarification`.

## 3. Зведена таблиця C01–C07

| ID | Назва | Джерело | Варіант | Найсуттєвіша адаптація | Результат нормалізації | Рішення | Невирішене питання |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C01 | Рисовий пудинг | Great British Chefs | `hold` | Low-fat milk або зменшення sugar змінює creaminess/structure (`moderate`) | Основні quantities вже `g/ml/piece`; contingency «додати ще молока» не кількісна | `hold_for_clarification` | Зафіксувати максимальну додаткову кількість milk або виключити contingency; погодити один adapted variant. |
| C02 | Запечена тріска | Mayo Clinic Staff | `hold` | Видалення Old Bay — єдиної приправи — суттєво змінює flavour profile (`moderate`) | Fish = 453.59232–566.9904 g на 4 fillets; range не дає одного amount; spray не виміряний | `hold_for_clarification` | Обрати одну масу кожного fillet і кількість/політику cooking spray. |
| C03 | Яблучне пюре | Rene Maserati / UMass Chan | `hold` | Вилучення turmeric, nutmeg і ginger разом — `moderate` | Apples/spices нормалізуються; water і yield залишаються approximate; servings відсутні | `hold_for_clarification` | Визначити exact yield/baseServings і точну retained-water quantity. |
| C04 | Запечена вівсянка | Mayo Clinic Staff | `hold` | Заміна rolled oats або значне зменшення sugar — `moderate`; для flare все одно `not_compatible` | Oil/spices/milk нормалізуються; solid cups applesauce, sugar, oats не підтверджені; egg branch і spray неоднозначні | `hold_for_clarification` | Продуктоспецифічні weights, один egg option і quantified pan treatment. |
| C05 | Гарбузовий суп | Mayo Clinic Staff | `hold` | Видалення onion як aromatic base — `moderate` | Volume/mass conversions визначені; onion лишається `piece`; final heating time не заданий | `hold_for_clarification` | Зафіксувати cookMinutes після milk і вирішити, чи garnish обов'язковий. |
| C06 | Картопляне пюре | Mayo Clinic Staff | `hold` | Зменшення/вилучення garlic із named dish — `moderate` | Potatoes/milk та measured ingredients нормалізовані; process water, pepper і final consistency не кількісні | `hold_for_clarification` | Зафіксувати total cookMinutes, prepMinutes і reproducible consistency; pepper зробити явним optional. |
| C07 | Яєчна запіканка | Mayo Clinic Staff | `hold` | Видалення whole-grain bread, spinach, onion/pepper і cheese для strict profiles — `major`, не дозволяти | Eggs/milk/spices/cheese частково визначені; solid cups, rosemary alternative і spray не нормалізовані | `hold_for_clarification` | Product-specific weights, один rosemary option і quantified pan treatment. |

Підсумок: `approve_for_9b` — 0; `approve_original_and_adapted_for_9b` — 0;
`hold_for_clarification` — 7; `reject` — 0.

## 4. Детальний розбір кандидатів

### C01 — How to make rice pudding

- URL: <https://www.greatbritishchefs.com/how-to-cook/how-to-make-rice-pudding>.
- Publisher/author: Great British Chefs; персональний автор не показаний,
  відповідальна редакція встановлена.
- Source servings/yield: 4 bowls; точного mass/volume yield немає.
- Time/temperature: prep не опубліковано; cook ≈30 min; stovetop medium→low,
  числової температури немає й для відтворення вона не обов'язкова.
- Стислий метод: рис повільно розварюється в молоці з sugar/vanilla до повної
  м'якості.
- Change check: рецепт і quantities не змінилися після 9A.
- Variant: `hold`. Оригінал технічно точний, але source дозволяє невиміряне
  extra milk, а adapted version ще не погоджена.

### C02 — Seasoned baked cod

- URL: <https://www.mayoclinic.org/healthy-lifestyle/recipes/seasoned-baked-cod/rcp-20049818>.
- Publisher/author: Mayo Clinic; Mayo Clinic Staff.
- Source servings/yield: 4 servings, 1 fillet per serving.
- Time/temperature: prep не опубліковано; bake ≈10 min; 350°F =
  176.666…°C, proposed `176.666666667`°C.
- Стислий метод: кожне fillet запікається у власному foil packet із lemon та
  seasoning. Herbs і measured fat у source відсутні; є лише unmeasured cooking
  spray для foil.
- Change check: без змін після 9A.
- Variant: `hold` через 4–5 oz range на кожне fillet і spray без quantity.

### C03 — Golden Applesauce

- URL: <https://www.umassmed.edu/nutrition/ibd-aid/desserts/golden-applesauce/>.
- Publisher/author: UMass Chan Center for Applied Nutrition; recipe & image
  credit Rene Maserati.
- Source servings/yield: `Makes ~2 cups`; servings не задано.
- Time/temperature: prep 10 min; cook 15–20 min; stovetop boil/simmer без
  числової temperature.
- Стислий метод: peeled apples simmer до м'якості й blend із частиною cooking
  liquid.
- Change check: quantities без змін; авторський credit виправляє помилку 9A.
- Variant: `hold` через approximate yield, variable retained water і відсутні
  integer baseServings.

### C04 — Baked oatmeal

- URL: <https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-oatmeal/rcp-20049931>.
- Publisher/author: Mayo Clinic; Mayo Clinic Staff; сторінка вказує походження
  з Good Books cookbook.
- Source servings/yield: 8 servings, serving size about 3/4 cup.
- Time/temperature: prep не опубліковано; bake 30 min; 350°F =
  176.666…°C, proposed `176.666666667`°C.
- Стислий метод: measured wet/dry mixture випікається одним шаром.
- Change check: без змін після 9A.
- Variant: `hold` через три solid-cup conversions, egg alternative та
  unmeasured cooking spray. Source не додає fruit, nuts або seeds; їх не слід
  вигадувати як adaptation.

### C05 — Pumpkin soup

- URL: <https://www.mayoclinic.org/healthy-lifestyle/recipes/pumpkin-soup/rcp-20049697>.
- Publisher/author: Mayo Clinic; Mayo Clinic Staff.
- Source servings/yield: 4 servings, serving size 1 cup.
- Time/temperature: prep не опубліковано; onion ≈3 min + simmer 5 min +
  unquantified heating after milk; числова temperature не потрібна.
- Стислий метод: onion softens in water, pumpkin/broth simmer, milk heats
  without boiling.
- Change check: без змін після 9A.
- Variant: `hold`. Source contains onion but no garlic, cream, butter or oil;
  попередня термообробка — water-softening, не sautéing.

### C06 — Garlic mashed potatoes

- URL: <https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-mashed-potatoes/rcp-20049783>.
- Publisher/author: Mayo Clinic; Mayo Clinic Staff.
- Source servings/yield: 8 servings, serving size about 1 cup.
- Time/temperature: prep не опубліковано; potatoes ≈15 min, garlic ≈10 min;
  total/parallel cook time не визначено; stovetop temperature не числова.
- Стислий метод: peeled potatoes і garlic boil separately, then combine with
  fat-free milk and margarine to desired consistency.
- Change check: без змін після 9A.
- Variant: `hold`. Source uses margarine, not butter/cream; milk is fat-free;
  salt відсутня; pepper `to taste`; desired consistency не має endpoint.

### C07 — Veggie egg bake

- URL: <https://www.mayoclinic.org/healthy-lifestyle/recipes/veggie-egg-bake/rcp-20125130>.
- Publisher/author: Mayo Clinic; Mayo Clinic Staff.
- Source servings/yield: 6 servings.
- Time/temperature: prep не опубліковано; bake 30 + 15 min, cool 10 min;
  375°F = 190.555…°C, proposed `190.555555556`°C.
- Стислий метод: egg/milk mixture combines with drained vegetables and bread,
  bakes covered, then finishes with cheese.
- Change check: без змін після 9A.
- Variant: `hold` через solid cups, rosemary alternative і unmeasured cooking
  spray. Видалення кількох structural components для strict profiles є major,
  тому таку adapted version не пропонувати.

## 5. Таблиці нормалізації

`—` у proposed amount/unit означає, що production value не можна визначити без
припущення. Product IDs є пропозиціями для майбутнього 9B і не створені у code.

### C01

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pudding rice | 100 | g | `dry` | `rice-pudding-dry` | 100 g | 100 | `g` | source metric | `high` | Required. |
| whole milk | 400 | ml | `raw` | `milk-whole` | 400 ml | 400 | `ml` | source metric | `high` | Extra milk contingency has no limit. |
| caster sugar | 50 | g | `dry` | `sugar-caster` | 50 g | 50 | `g` | source metric | `high` | Required. |
| vanilla pod | 1 | pod | `whole` | `vanilla-pod` | 1 piece | 1 | `piece` | source count | `high` | Seeds used; pod count remains piece. |
| extra milk if needed | “a little” | — | `raw` | `milk-whole` | — | — | — | none | `low` | Blocking unquantified contingency. |

### C02

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cod fillets | 4 × 4–5 | oz | `fillet` | `cod-fillet` | 453.59232–566.9904 g total | — | — | NIST mass factor | `high` range / `low` single value | Range blocks scaling. |
| lemon | 1 | piece | `whole` | `lemon` | 1 piece | 1 | `piece` | source count | `high` | Cut into 4 wedges. |
| Old Bay/seasoning blend | 1 | tsp | `dry` | `seafood-seasoning-blend` | 1 tsp | 1 | `tsp` | allowed source unit | `high` | Alternative blend composition unknown. |
| cooking spray | unquantified | spray | `unspecified` | `cooking-spray` | — | — | — | none | `low` | Required pan treatment, blocking. |

### C03

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| medium apples | 3 | piece | `peeled` | `apple` | 3 piece | 3 | `piece` | source count | `high` | Peeled, cored, chopped. |
| cinnamon | 1.5 | tsp | `dry` | `cinnamon-ground` | 1.5 tsp | 1.5 | `tsp` | allowed source unit | `high` | — |
| turmeric | 0.5 | tsp | `dry` | `turmeric-ground` | 0.5 tsp | 0.5 | `tsp` | allowed source unit | `high` | — |
| nutmeg | 0.5 | tsp | `dry` | `nutmeg-ground` | 0.5 tsp | 0.5 | `tsp` | allowed source unit | `high` | — |
| fresh ginger | 1 | tsp | `raw` | `ginger-fresh` | 1 tsp | 1 | `tsp` | allowed source unit | `high` | Grated. |
| water | about 0.75 | cup | `unspecified` | `water` | ≈177.44115 ml | — | — | NIST volume factor, but source approximate | `low` | Cover level and retained amount vary. |

### C04

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| canola oil | 1 | tbsp | `raw` | `canola-oil` | 1 tbsp | 1 | `tbsp` | allowed source unit | `high` | — |
| unsweetened applesauce | 0.5 | cup | `unspecified` | `applesauce-unsweetened` | — | — | — | no product-specific weight | `low` | Solid/semi-solid cup blocks. |
| brown sugar | 0.333… | cup | `dry` | `brown-sugar` | — | — | — | no product-specific packed-state weight | `low` | Packing state unspecified. |
| egg substitute OR egg whites | 2-equivalent OR 4 | egg/piece | `raw` | `egg-white` | 4 piece only if branch selected | — | — | source alternative | `low` | Must select one branch. |
| rolled oats | 3 | cup | `dry` | `rolled-oats` | — | — | — | no product-specific weight | `low` | Solid cup blocks. |
| baking powder | 2 | tsp | `dry` | `baking-powder` | 2 tsp | 2 | `tsp` | allowed source unit | `high` | — |
| cinnamon | 1 | tsp | `dry` | `cinnamon-ground` | 1 tsp | 1 | `tsp` | allowed source unit | `high` | — |
| skim milk | 1 | cup | `raw` | `milk-skim` | 236.5882 ml | 236.5882 | `ml` | NIST volume-to-volume | `high` | No density conversion. |
| cooking spray | generous, unquantified | spray | `unspecified` | `cooking-spray` | — | — | — | none | `low` | Blocking pan treatment. |

### C05

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| water | 0.75 | cup | `unspecified` | `water` | 177.44115 ml | 177.44115 | `ml` | NIST volume-to-volume | `high` | Divided. |
| small onion | 1 | piece | `raw` | `onion-yellow` | 1 piece | 1 | `piece` | source count | `high` | Chopped; size remains source descriptor. |
| pumpkin puree | 15 | oz | `unspecified` | `pumpkin-puree` | 425.2428 g | 425.2428 | `g` | NIST mass factor | `high` | Can size is exact net mass. |
| unsalted vegetable broth | 2 | cup | `unspecified` | `vegetable-broth-unsalted` | 473.1764 ml | 473.1764 | `ml` | NIST volume-to-volume | `high` | — |
| cinnamon | 0.5 | tsp | `dry` | `cinnamon-ground` | 0.5 tsp | 0.5 | `tsp` | allowed source unit | `high` | — |
| nutmeg | 0.25 | tsp | `dry` | `nutmeg-ground` | 0.25 tsp | 0.25 | `tsp` | allowed source unit | `high` | — |
| fat-free milk | 1 | cup | `raw` | `milk-fat-free` | 236.5882 ml | 236.5882 | `ml` | NIST volume-to-volume | `high` | — |
| black pepper | 0.125 | tsp | `dry` | `black-pepper-ground` | 0.125 tsp | 0.125 | `tsp` | allowed source unit | `high` | Garnish. |
| green onion top | 1 | piece | `raw` | `green-onion-top` | 1 piece | 1 | `piece` | source count | `high` | Garnish. |

### C06

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| russet potatoes | 3 | lb | `peeled` | `potato-russet` | 1360.7772 g | 1360.7772 | `g` | NIST mass factor | `high` | Cubed. |
| garlic cloves | 6 | piece | `peeled` | `garlic-clove` | 6 piece | 6 | `piece` | source count | `high` | Boiled separately. |
| fat-free milk | 0.5 | cup | `raw` | `milk-fat-free` | 118.2941 ml | 118.2941 | `ml` | NIST volume-to-volume | `high` | — |
| trans-fat-free margarine | 1 | tbsp | `unspecified` | `margarine-trans-fat-free` | 1 tbsp | 1 | `tbsp` | allowed source unit | `high` | Not butter. |
| black pepper | to taste | — | `dry` | `black-pepper-ground` | — | — | — | none | `low` | Must become explicit optional note or exact amount. |
| parsley | 2 | tbsp | `raw` | `parsley-fresh` | 2 tbsp | 2 | `tbsp` | allowed source unit | `high` | Chopped garnish. |
| boiling water | enough to cover | — | `unspecified` | `water` | — | — | — | process quantity | `low` | Drained, but source amount is unquantified. |

### C07

| Source ingredient | Source amount | Source unit | State | Proposed productId | Exact converted | Proposed amount | Unit | Basis | Confidence | Note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| frozen chopped spinach | 1 | cup | `drained` | `spinach-frozen-chopped` | — | — | — | no matching product-specific drained weight | `low` | Thawed and pressed. |
| large eggs | 4 | piece | `raw` | `egg-whole` | 4 piece | 4 | `piece` | source count | `high` | — |
| large egg whites | 4 | piece | `raw` | `egg-white` | 4 piece | 4 | `piece` | source count | `high` | — |
| skim milk | 1 | cup | `raw` | `milk-skim` | 236.5882 ml | 236.5882 | `ml` | NIST volume-to-volume | `high` | — |
| dry mustard | 1.5 | tsp | `dry` | `mustard-dry` | 1.5 tsp | 1.5 | `tsp` | allowed source unit | `high` | — |
| dried OR fresh rosemary | 1 tsp OR 1 tbsp | tsp/tbsp | `dry`/`raw` | `rosemary` | source alternatives | — | — | source alternative | `low` | Must select state and branch. |
| salt-free spice blend | 0.5 | tsp | `dry` | `salt-free-spice-blend` | 0.5 tsp | 0.5 | `tsp` | allowed source unit | `high` | Composition unknown. |
| black pepper | 0.25 | tsp | `dry` | `black-pepper-ground` | 0.25 tsp | 0.25 | `tsp` | allowed source unit | `high` | — |
| whole-grain bread | 6 | slice | `unspecified` | `whole-grain-bread` | 6 piece | 6 | `piece` | source count | `moderate` | Crust removed; slice size unspecified. |
| chopped onion | 0.25 | cup | `raw` | `onion-yellow` | — | — | — | no product-specific weight | `low` | Solid cup blocks. |
| diced red pepper | 0.5 | cup | `raw` | `red-bell-pepper` | — | — | — | no product-specific weight | `low` | Solid cup blocks. |
| reduced-fat Swiss cheese | 4 | oz | `unspecified` | `swiss-cheese-reduced-fat` | 113.39808 g | 113.39808 | `g` | NIST mass factor | `high` | Thinly sliced. |
| cooking spray | unquantified | spray | `unspecified` | `cooking-spray` | — | — | — | none | `low` | Blocking pan treatment. |

## 6. Реєстр адаптацій

| ID | Candidate | Original | Proposed change | Profiles | Taste | Texture | Technology | Severity | Recognizable base | Manual approval |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A01-LACTOSE | C01 | whole milk | lactose-free whole milk | №4, №5п, НЯК за переносимістю | мінімальний | мінімальний | без змін | `minor` | yes | yes |
| A01-FAT | C01 | whole milk | low-fat/fat-free milk | №5, №5п, №8, №10 | менш creamy | нижча creaminess, може змінити absorption | час/рідина можуть потребувати re-test | `moderate` | yes | yes |
| A01-SUGAR | C01 | 50 g sugar | суттєво зменшити або вилучити | №8, №9 | значний | можлива зміна viscosity | потрібен re-test | `moderate` | yes | yes |
| A02-SEASON | C02 | 1 tsp Old Bay/blend | прибрати або замінити однією mild herb | №4, №5п, НЯК-загострення | значний: це єдина seasoning | без змін | без змін | `moderate` | yes | yes |
| A02-LEMON | C02 | 1 lemon | прибрати lemon для intolerance | №4, №5п, НЯК-загострення | помітний | без змін | packet bake без змін | `minor` | yes | yes |
| A03-SPICES | C03 | turmeric + nutmeg + ginger | вилучити три активні spices | №4, №5, №5п, №8, №9, №10, №12, НЯК-загострення | значний | без змін | без змін | `moderate` | yes, applesauce core remains | yes |
| A03-CINNAMON | C03 | 1.5 tsp cinnamon | зменшити/вилучити за переносимістю | НЯК-загострення/ремісія | помітний | без змін | без змін | `minor` | yes | yes |
| A04-MILK | C04 | skim milk | lactose-free skim milk | profiles with lactose intolerance | мінімальний | мінімальний | без змін | `minor` | yes | yes |
| A04-SUGAR | C04 | 1/3 cup brown sugar | суттєво зменшити | №8, №9 | значний | moisture/browning можуть змінитися | потрібен bake re-test | `moderate` | yes | yes |
| A04-OATS | C04 | rolled oats | fine/quick oats | №4/№5п only hypothetically | помірний | структурно м'якша | absorption/bake time changes | `moderate` | yes | yes; не дає flare compatibility автоматично |
| A05-MILK | C05 | fat-free milk | lactose-free fat-free milk | №4, №5п, НЯК | мінімальний | мінімальний | без змін | `minor` | yes | yes |
| A05-GARNISH | C05 | pepper + green onion top | вилучити garnish | №4, №5п, №12, НЯК-загострення | помірний | без змін | без змін | `minor` | yes | yes |
| A05-ONION | C05 | 1 small onion, water-softened | вилучити onion | №4, №5п, НЯК-загострення | значний: aromatic base | трохи тонша body | recipe balance requires re-test | `moderate` | yes, pumpkin remains | yes |
| A06-MILK | C06 | fat-free milk | lactose-free fat-free milk | №4, №5п, НЯК | мінімальний | мінімальний | без змін | `minor` | yes | yes |
| A06-GARLIC | C06 | 6 cloves | суттєво зменшити/вилучити | №4, №5п, НЯК | значний; named flavour | майже без змін | puree balance re-test | `moderate` | borderline name change | yes |
| A06-PEPPER | C06 | pepper to taste | вилучити або formal optional | №4, №5п, №12, НЯК-загострення | малий | без змін | без змін | `minor` | yes | yes |
| A07-DAIRY | C07 | skim milk | lactose-free skim milk | profiles with lactose intolerance | мінімальний | мінімальний | без змін | `minor` | yes | yes |
| A07-CHEESE | C07 | 4 oz Swiss cheese | зменшити/вилучити | №5п, НЯК за переносимістю | значний | top/set змінюються | finish stage changes | `moderate` | yes | yes |
| A07-STRICT | C07 | bread, spinach, onion, pepper, cheese/spices | вилучити кілька structural components | №4, №5п, НЯК-загострення | радикальний | радикальний | mixture/set змінюються | `major` | no | не дозволяти як adaptation цього recipe |
| A07-PAN | C07 | unmeasured cooking spray | quantified oil або tested liner | усі | мінімальний | можливе sticking/browning | pan release method changes | `minor` | yes | yes |

Moderate: A01-FAT, A01-SUGAR, A02-SEASON, A03-SPICES, A04-SUGAR,
A04-OATS, A05-ONION, A06-GARLIC, A07-CHEESE. Major: A07-STRICT. Жодна
moderate/major adaptation не схвалена цим документом.

## 7. Матриці сумісності

Source IDs наведені з production diet profiles. Confidence оцінює лише
відповідність профілю, не лікувальний ефект. Усі кандидати лишаються `hold` на
рівні імпорту незалежно від окремих позитивних cells.

### C01

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `individual_tolerance` | Soft rice texture, але milk/sugar tolerance varies. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №5 | `compatible_with_adaptation` | Gentle cooking; whole milk потребує A01-FAT. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | A01-FAT | `moderate` |
| №5п | `individual_tolerance` | Soft texture possible only after clinical permission; milk/sugar not universal. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | — | `low` |
| №8 | `not_compatible` | Whole milk + 50 g sugar in original. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `high` |
| №9 | `not_compatible` | Added sugar conflicts with historical profile logic. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `high` |
| №10 | `compatible_with_adaptation` | Gentle dish; lower-fat milk needed. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A01-FAT | `moderate` |
| №12 | `compatible` | Soft boiled dish without frying/spicy additions. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| НЯК — загострення | `individual_tolerance` | Low rough fiber, but lactose/sugar tolerance varies. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | — | `moderate` |
| НЯК — ремісія | `individual_tolerance` | Dairy and sweetness remain personal tolerance issues. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

### C02

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `compatible_with_adaptation` | Lean soft fillet; Old Bay/lemon need removal. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A02-SEASON, A02-LEMON | `moderate` |
| №5 | `compatible_with_adaptation` | Foil-baked lean fish; seasoning control needed. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | A02-SEASON | `high` |
| №5п | `compatible_with_adaptation` | Lean fillet is neutral only without spice blend/lemon if intolerant. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | A02-SEASON, A02-LEMON | `moderate` |
| №8 | `compatible_with_adaptation` | Lean protein, but commercial blend composition/sodium unknown. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A02-SEASON | `moderate` |
| №9 | `compatible_with_adaptation` | No carbohydrate garnish; blend composition unknown. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A02-SEASON | `moderate` |
| №10 | `compatible_with_adaptation` | Lean fish; sodium/seasoning needs control. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A02-SEASON | `high` |
| №12 | `compatible_with_adaptation` | Simple bake after removing stimulating blend. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A02-SEASON | `moderate` |
| НЯК — загострення | `compatible_with_adaptation` | Low-fiber fillet; seasoning/lemon require tolerance-aware removal. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | A02-SEASON, A02-LEMON | `moderate` |
| НЯК — ремісія | `individual_tolerance` | Fish can fit a varied diet, but recipe-level universal status is unsupported. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

### C03

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `compatible_with_adaptation` | Peeled smooth apple fits texture; active spices do not. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A03-SPICES | `high` |
| №5 | `compatible_with_adaptation` | Soft fruit puree after spice simplification. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | A03-SPICES | `moderate` |
| №5п | `compatible_with_adaptation` | Fat-free puree; ginger/nutmeg/turmeric removed. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | A03-SPICES | `moderate` |
| №8 | `compatible_with_adaptation` | No added sugar; simplify spices. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A03-SPICES | `moderate` |
| №9 | `compatible_with_adaptation` | No added sugar; no personal carb target implied. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A03-SPICES | `moderate` |
| №10 | `compatible_with_adaptation` | Unsalted soft puree after spice simplification. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A03-SPICES | `high` |
| №12 | `compatible_with_adaptation` | Soft dish after removing active spices. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A03-SPICES | `moderate` |
| НЯК — загострення | `compatible_with_adaptation` | Peeled blended fruit fits texture; spice tolerance varies. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | A03-SPICES, A03-CINNAMON | `moderate` |
| НЯК — ремісія | `individual_tolerance` | Fruit/spice tolerance is individual. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

### C04

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `not_compatible` | Dense rolled-oat texture and fiber. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `high` |
| №5 | `individual_tolerance` | Low-fat bake, but coarse oats/sweetness vary. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | — | `moderate` |
| №5п | `not_compatible` | Dense fibrous bake is not a neutral early option. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | — | `moderate` |
| №8 | `compatible` | Portioned skim-milk oatmeal; no personal weight goal is created. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №9 | `individual_tolerance` | Mayo diabetes tag does not prove universal fit with brown sugar. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `low` |
| №10 | `compatible` | Low-fat, non-salty baked option. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №12 | `compatible` | Baked without frying or hot spices. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| НЯК — загострення | `not_compatible` | Dense rolled oats/fiber; adaptations do not justify a positive tag. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | — | `high` |
| НЯК — ремісія | `individual_tolerance` | Oats may be reintroduced according to tolerance. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

### C05

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `individual_tolerance` | Blended texture helps, but onion/pumpkin/milk tolerance varies. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №5 | `compatible_with_adaptation` | Low-fat water-softened soup after garnish removal. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | A05-GARNISH | `high` |
| №5п | `individual_tolerance` | Fat-free soup possible, but onion and milk prevent universal fit. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | — | `low` |
| №8 | `compatible` | Low-fat, low-sodium source version; no restrictive target created. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №9 | `compatible` | No added sugar; defined 1-cup serving, without personal carb target. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №10 | `compatible_with_adaptation` | Unsalted broth/fat-free milk; remove pepper garnish. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A05-GARNISH | `high` |
| №12 | `compatible_with_adaptation` | Soft soup after garnish removal. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A05-GARNISH | `moderate` |
| НЯК — загострення | `individual_tolerance` | Blended texture, but onion/pumpkin fiber/milk vary. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | — | `moderate` |
| НЯК — ремісія | `individual_tolerance` | Vegetable and dairy tolerance is individual. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

### C06

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `individual_tolerance` | Peeled mash is soft; six garlic cloves/milk may not be tolerated. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №5 | `compatible_with_adaptation` | Boiled low-fat mash after garlic/pepper adjustment. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | A06-GARLIC, A06-PEPPER | `moderate` |
| №5п | `individual_tolerance` | Soft low-fat mash, but garlic/milk prevent universal fit. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | — | `low` |
| №8 | `compatible` | Source is low-fat/low-sodium; no personal portion target. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №9 | `individual_tolerance` | Mayo diabetes tag is insufficient for universal potato portion compatibility. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `low` |
| №10 | `compatible_with_adaptation` | Low-sodium mash after pepper removal. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A06-PEPPER | `high` |
| №12 | `compatible_with_adaptation` | Soft boiled dish after garlic/pepper simplification. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | A06-GARLIC, A06-PEPPER | `moderate` |
| НЯК — загострення | `individual_tolerance` | Peeled mash is low-fiber; garlic/dairy tolerance varies. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | — | `moderate` |
| НЯК — ремісія | `individual_tolerance` | Garlic/dairy tolerance remains personal. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

### C07

| Profile | Status | Причина | Source IDs | Adaptation | Confidence |
| --- | --- | --- | --- | --- | --- |
| №4 | `not_compatible` | Whole-grain bread, spinach, onion, pepper, browned cheese. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `high` |
| №5 | `individual_tolerance` | Baked, but cheese/spinach/whole grains complicate fit. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | — | `moderate` |
| №5п | `not_compatible` | Complex whole-grain/vegetable/cheese bake is not a neutral early option. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | — | `moderate` |
| №8 | `compatible` | Portioned eggs, skim milk, reduced-fat cheese; no weight target. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №9 | `individual_tolerance` | Mayo diabetes tag does not settle bread/cheese portion fit. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `low` |
| №10 | `compatible` | Baked reduced-fat dish without added salt. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| №12 | `compatible` | Non-fried baked method within historical reference. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | — | `moderate` |
| НЯК — загострення | `not_compatible` | Whole grains, spinach, onion, pepper; major rewrite is prohibited. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | — | `high` |
| НЯК — ремісія | `individual_tolerance` | Fiber/dairy tolerance is individual. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | — | `moderate` |

## 8. Невирішені питання

- C01: unmeasured extra milk; no single approved adaptation.
- C02: 4–5 oz range per fillet; unmeasured cooking spray; blend composition.
- C03: approximate yield, no baseServings, variable water retained after drain.
- C04: solid-cup masses, egg branch, cooking spray, prep time.
- C05: final heating duration and garnish policy.
- C06: total/parallel cook time, prep time, endpoint consistency, pepper policy.
- C07: solid-cup masses, rosemary branch, cooking spray, bread slice standard.
- Repository: `docs/CONTENT_POLICY.md` is absent.

Непідтверджені conversions: C03 approximate water; C04 applesauce, brown sugar,
rolled oats; C07 drained spinach, chopped onion, diced red pepper. C02 fish mass
conversion itself підтверджена, але source range не дозволяє single amount.

## 9. Результат ручного погодження

| ID | Decision | Результат |
| --- | --- | --- |
| C01 | `approve_for_9b` | Оригінал імпортовано; невиміряне додаткове молоко лишилося process note. |
| C02 | `approve_for_9b` | Оригінал імпортовано як 4 філе з діапазоном маси в примітці; spray — process note. |
| C03 | `approve_for_9b` | Оригінал імпортовано як 4 редакційні порції з виходу ≈2 cups; вода — process note. |
| C04 | `hold_for_metric_source` | Не імпортовано; потрібне інше метричне джерело. |
| C05 | `approve_for_9b` | Оригінал імпортовано; зелена цибуля — точний optional garnish. |
| C06 | `approve_for_9b` | Оригінал імпортовано; паралельні 15/10 хв не складено; parsley — optional garnish. |
| C07 | `hold_for_metric_source` | Не імпортовано; потрібне інше метричне джерело. |

## 10. Межі виконаного імпорту

До production внесено рівно C01, C02, C03, C05 і C06 у вихідних версіях.
Адаптацій не створено. C04 і C07 залишаються `hold_for_metric_source`; наступний
пошук не входив до 9B.
