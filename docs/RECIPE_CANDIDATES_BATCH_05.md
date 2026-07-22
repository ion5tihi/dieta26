# DIETA26 — кандидати рецептів Batch 05

Дата дослідження: 2026-07-21. Це суто документальний аудит етапу 9I:
production-каталог, `ProductDefinition`, UI та persistence не змінювалися.

## Підсумкова таблиця

| ID | Категорія | Оригінальна / робоча українська назва | Джерело | Вихід | Metric readiness | Safety readiness | Рішення |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B05-01 | м'який сніданок | Overnight refrigerator oatmeal / Нічна вівсянка з яблуком і чіа | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/overnight-refrigerator-oatmeal/rcp-20197730) | 1 порція, 1 cup | недостатня: oats, applesauce, yogurt та apple задані cups без авторських мас | n/a | `hold_for_metric_data` |
| B05-02 | каша | 6-grain hot cereal / Гаряча каша із шести зернових | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/6-grain-hot-cereal/rcp-20197750) | 14 порцій по 1/2 cup | недостатня: п'ять сухих зернових/насіння задані cups або spoons без мас | n/a | `hold_for_metric_data` |
| B05-03 | суп | Creamy asparagus soup / Кремовий суп зі спаржею | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-asparagus-soup/rcp-20049771) | 6 порцій, ≈1 1/2 cups | недостатня: diced potatoes, onion, flour задані cups без мас | n/a | `hold_for_metric_data` |
| B05-04 | суп | Creamy butternut squash soup / Крем-суп із мускатного гарбуза | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-butternut-squash-soup/rcp-20197685) | 6 порцій по 1 cup | недостатня: chopped vegetables, roasted squash і cornstarch задані cups | n/a | `hold_for_metric_data` |
| B05-05 | овочеве пюре | Cauliflower mashed 'potatoes' / Пюре з цвітної капусти, порею та часнику | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/cauliflower-mashed-potatoes/rcp-20049924) | 4 порції по 1 cup | готова: exact pieces і teaspoons; optional process water не є shopping item | n/a | `accept_for_9j` |
| B05-06 | овочевий гарнір | Garlic cauliflower potato mash / Картопляно-цвітне пюре з часником | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-cauliflower-potato-mash/rcp-20197719) | 12 порцій по 1/2 cup | недостатня: Greek yogurt заданий 1/2 cup без маси; овочі можна зберегти pieces | n/a | `hold_for_metric_data` |
| B05-07 | курятина | Stuffed chicken breasts / Курячі грудки з яблучно-овочевою начинкою | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/stuffed-chicken-breasts/rcp-20049834) | 4 порції | недостатня: кілька chopped/dried solids задані cups/tablespoons без мас | готова: 165°F у найтовстішій частині | `hold_for_metric_data` |
| B05-08 | курятина | Orange-rosemary roasted chicken / Запечена курка з апельсином і розмарином | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-rosemary-roasted-chicken/rcp-20049687) | 6 порцій | готова: 6 × 8 oz курятини; spoons; 1/3 cup рідини | готова: 165°F | `accept_for_9j` |
| B05-09 | нежирна риба | Fish Veracruz / Біла риба «Веракрус» | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-veracruz/rcp-20125128) | 8 порцій | часткова: 2 lb fish точні; salsa й chopped solids потребують product-specific metric | недостатня: лише «flakes easily with a fork» | `hold_for_safety_endpoint` |
| B05-10 | нежирна риба | Fish tacos with tomatillo sauce / Тако з білою рибою та томатільйо | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-tacos-with-tomatillo-sauce/rcp-20049956) | 4 порції | готова: 12 oz fish, 1/4 head cabbage, spoons і 4 tortillas | готова: 145°F | `accept_for_9j` |
| B05-11 | м'який фруктовий десерт | Cool and creamy fruit dessert / Кремовий десерт із консервованих фруктів | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-fruit-dessert/rcp-20049657) | 4 порції, ≈1 cup | недостатня: yogurt 1/2 cup і coconut 4 tbsp без маси | n/a | `hold_for_metric_data` |
| B05-12 | фруктова запіканка | Summer fruit gratin / Запечені літні фрукти з вівсяно-мигдальною крихтою | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/summer-fruit-gratin/rcp-20049623) | 6 порцій, ≈3/4 cup | недостатня: mixed fruit, oats і almonds задані cups без мас | n/a | `hold_for_metric_data` |

## Результат production-рішення 9J

2026-07-22 імпортовано лише три погоджені оригінали:

- B05-05 → `recipe-cauliflower-mash-mayo` / `piure-z-tsvitnoi-kapusty`;
- B05-08 → `recipe-orange-rosemary-roasted-chicken-mayo` /
  `zapechena-kurka-z-apelsynom-i-rozmarynom`;
- B05-10 → `recipe-fish-tacos-tomatillo-mayo` /
  `tako-z-biloiu-ryboiu-i-tomatilio`.

B05-01/02/03/04/06/07/11/12 лишилися `hold_for_metric_data`, B05-09 —
`hold_for_safety_endpoint`. Batch 05 не імпортовано повністю; production-каталог
містить рівно 19 рецептів.

## Повні source-native дані

Усі сторінки нижче відкрито повністю 2026-07-21. Організація — Mayo Clinic;
тип джерела — `institutional`; статус — `institutional_verified`. Там, де
сторінка окремо називає авторство, це executive wellness chef і registered
dietitians Mayo Clinic Healthy Living Program або chefs Dan Abraham Healthy
Living Center. В інших випадках відповідальним видавцем є Mayo Clinic.

### B05-01 — Overnight refrigerator oatmeal

- Інгредієнти: 1/3 cup skim milk (or soy milk); 1/4 cup unsweetened applesauce;
  1/4 cup old-fashioned rolled oats; 1/4 cup Greek low-fat plain yogurt; 1/4
  cup diced apples; 1 1/2 tsp dried chia seeds; 1/4 tsp cinnamon.
- Метод: скласти все у 1-pint jar, закрити, струсити до однорідності й охолодити
  overnight; подати chilled. Числова температура і точна тривалість не наведені.
- Невиміряні позиції: `overnight` як часовий endpoint. Усі продукти виміряні.
- Відтворюваність: так у source units; shopping calculation — ні без
  product-specific cup→g/ml для чотирьох solids/semi-solids. Yield однозначний.

### B05-02 — 6-grain hot cereal

- Інгредієнти: 1/2 cup uncooked pearl barley; 1/2 cup uncooked red wheat
  berries; 1/2 cup uncooked brown rice; 1/4 cup uncooked steel cut oats; 3 tbsp
  uncooked quinoa; 2 tbsp flaxseed; 1/2 tsp kosher salt; 1 1/2 quarts water.
- Метод: змішати, залити водою, довести до кипіння на medium; зменшити до low і
  simmer 45 min, occasionally stirring.
- Невиміряні позиції: немає. Відтворюваність у source units — так; shopping —
  ні без окремих мас п'яти різних зернових/насіння. 14 × 1/2 cup однозначні.

### B05-03 — Creamy asparagus soup

- Інгредієнти: 2 cups peeled diced potatoes; 1/2 lb fresh asparagus, 1/4-inch
  pieces; 1/2 cup chopped onion; 2 celery stalks, chopped; 4 cups water; 2 tbsp
  butter; 1/2 cup whole-wheat flour; 1 1/2 cups fat-free milk; lemon zest and
  cracked black pepper `to taste`.
- Метод: овочі й воду закип'ятити, накрити й simmer ≈15 min до tender; додати
  butter. Whisk flour+milk, повільно влити; medium-high, stir ≈5 min до thick.
- Невиміряні: zest і pepper `to taste`. Відтворюваність основи — так; shopping —
  ні для cup-based solids. Optional seasoning не агрегувати. Yield однозначний.

### B05-04 — Creamy butternut squash soup

- Інгредієнти: 1 tsp olive oil; 2 cups chopped onion; 1 cup chopped carrots; 1
  cup chopped celery; 4 cups roasted butternut squash; 2 cups water; 1 cup
  low-sodium vegetable broth; 3 tbsp brown sugar; 3/4 tsp kosher salt; 1/2 tsp
  cinnamon; 1/4 tsp nutmeg; 1/4 cup cornstarch; 1/4 cup cold water; 1/4 cup
  half-and-half.
- Метод: sauté onion/carrot/celery 5–10 min; додати squash, liquids, sugar і
  seasonings, simmer ≈15 min; blend; повернути до boil; вводити slurry по 1 tbsp
  до desired thickness; додати half-and-half.
- Невиміряні: фактично використана частка slurry залежить від консистенції.
  Відтворюваність — так, але shopping/aggregation має cup→mass gaps і ризик
  подвійно порахувати 1/4 cup slurry water окремо від 2 cups water.

### B05-05 — Cauliflower mashed 'potatoes'

- Інгредієнти: 1 head cauliflower; 1 garlic clove; 1 leek, white only, cut in 4;
  1 tsp butter; 2 tsp olive oil; pepper `to taste`.
- Метод: розібрати cauliflower; steam cauliflower, garlic і leek у воді до
  completely tender, ≈20–30 min; purée batches; за потреби додати little hot
  water; stir in fats; pepper to taste.
- Невиміряні: steaming water, optional hot water, pepper. Вони не повинні бути
  shopping ingredients. Exact 4 servings; source-native pieces/tsp достатні;
  size cauliflower не визначений, тому scaling pieces має явний variability risk.

### B05-06 — Garlic cauliflower potato mash

- Інгредієнти: 4 large russet potatoes; 2 medium cauliflower heads; 2 tbsp
  unsalted butter; 1/2 cup Greek yogurt; 1 1/2 tsp salt; 1 tsp fresh thyme; 1
  tsp garlic powder; pinch ground black pepper.
- Метод: окремо boil potatoes і cauliflower до fork tender, ≈10 min; drain;
  process cauliflower smooth ≈2 min; whip with potatoes ≈1 min; add remaining
  ingredients and stir ≈2 min.
- Невиміряні: boiling water. Exact 12 servings; pieces мають size qualifiers,
  але yogurt mass відсутня. Over-whipping є process risk, не yield ambiguity.

### B05-07 — Stuffed chicken breasts

- Інгредієнти: 3 tbsp seedless raisins; 1/2 cup chopped onion; 1/2 cup chopped
  celery; 1/4 tsp minced garlic; 1 bay leaf; 1 cup chopped apple with peel; 2
  tbsp chopped water chestnuts; 4 large skin-on boneless chicken breast halves,
  ≈5 oz each; 1 tbsp olive oil; 1 cup fat-free milk; 1 tsp curry powder; 2 tbsp
  all-purpose flour; 1 lemon in 4 wedges.
- Метод: oven 425°F; coat dish/skillet with spray; soak raisins in warm water;
  sauté vegetables 5 min, apple 2 min; stuff under skin; brown chicken ≈5 min
  each side; covered bake ≈15 min to 165°F; thicken sauce ≈5 min; sauce chicken
  and bake 10 min more.
- Невиміряні: cooking spray, soaking water, garnish role of lemon. Відтворювана
  й safety-ready; shopping blocked by cup/tbsp solids. Browning is shallow pan
  cooking, not deep frying. Exact 4 × ≈5 oz prevents main-ingredient ambiguity.

### B05-08 — Orange-rosemary roasted chicken

- Інгредієнти: 3 skinless bone-in breast halves, 8 oz each; 3 skinless bone-in
  legs with thigh pieces, 8 oz each; 2 garlic cloves; 1 1/2 tsp extra-virgin
  olive oil; 3 tsp fresh minced rosemary or 1 tsp dried; 1/8 tsp black pepper;
  1/3 cup orange juice.
- Метод: oven 450°F; cooking spray; rub/coat/season, pour juice; covered bake 30
  min; turn, uncovered bake 10–15 min until browned/cooked through or 165°F;
  baste and serve with pan juices.
- Невиміряні: cooking spray. Exact yield і 48 oz total; fresh/dried rosemary are
  mutually exclusive, not additive. Liquid cup→ml and oz→g are exact unit
  conversions; bone-in cuts must not aggregate with boneless chicken products.

### B05-09 — Fish Veracruz

- Інгредієнти: 2 lb whitefish fillets (tilapia/cod/sole/pollock/halibut); 1/4
  cup lime juice; 1/2 tbsp canola oil; 1 small onion; 1 small green bell pepper;
  1/4 cup jalapeno; 2 cups fresh salsa/pico de gallo; 1/2 cup no-salt tomato
  sauce; 1/2 cup ripe olives; 1 tbsp capers; 4 tbsp fresh or 4 tsp dried
  cilantro; 1 lime in 8 wedges.
- Метод: marinate fish ≥20 min; oven 425°F; sauté vegetables 2 min; boil sauce,
  simmer 1 min; bake fish ≈20 min until flakes easily with fork.
- Невиміряні: немає, але alternatives fish/cilantro require one explicit future
  selection. Exact 8 servings. Safety blocker: no internal temperature; fork
  flake criterion is recorded but not upgraded to an invented numeric endpoint.

### B05-10 — Fish tacos with tomatillo sauce

- Інгредієнти: 12 oz whitefish (cod or tilapia); optional salt/pepper to taste;
  1/4 Napa cabbage head (1 1/2 cups); 1 tsp cumin; 2 tsp paprika; 1/2 tsp chili
  powder; 1/2 small yellow onion (1/4 cup); 2 tbsp cilantro; 2 diced red Fresno
  peppers; zest and juice of 1 lime (1/2 tsp + 1 tbsp); 4 tbsp tomatillo salsa;
  4 wheat tortillas, 6-inch, lightly grilled/toasted.
- Метод: optional seasoning; bake fish at 375°F ≈20 min to 145°F (source also
  offers grill); mix topping, flake fish, fill tortillas and serve immediately.
- Невиміряні: optional salt/pepper. Future import should use only the fully
  specified baked branch. Cabbage's 1/4 head is the shopping quantity and 1 1/2
  cups is descriptive duplicate, not a second ingredient.

### B05-11 — Cool and creamy fruit dessert

- Інгредієнти: 4 oz fat-free cream cheese; 1/2 cup plain fat-free yogurt; 1 tsp
  sugar; 1/2 tsp vanilla; one 15 oz can mandarin oranges, drained; one 14.5 oz
  can water-packed sliced peaches, drained; one 8 oz can water-packed pineapple
  chunks, drained; 4 tbsp toasted shredded coconut.
- Метод: beat dairy/sugar/vanilla smooth; drain and combine fruit; fold together;
  cover and refrigerate until well-chilled; garnish coconut and serve.
- Невиміряні: chilling duration; coconut is measured but functions as garnish.
  Exact 4 servings; can net weights must not be treated as drained weights.
  Yogurt/coconut product-specific metric data are absent.

### B05-12 — Summer fruit gratin

- Інгредієнти: filling — 1 lb pitted halved cherries; 4 cups peeled/pitted/sliced
  mixed stone fruit; 1 tbsp whole-wheat flour; 1 tbsp turbinado or light brown
  sugar. Topping — 1/2 cup rolled oats; 1/4 cup sliced almonds; 3 tbsp
  whole-wheat flour; 2 tbsp sugar; 1/4 tsp cinnamon; 1/8 tsp nutmeg; 1/8 tsp
  salt; 2 tbsp walnut or canola oil; 1 tbsp dark honey.
- Метод: oven 350°F; cooking spray on 9-inch/23-cm square dish; combine filling
  and topping separately; spread, top, bake 45–55 min until fruit bubbles and
  topping lightly browns.
- Невиміряні: cooking spray. Exact 6 servings; alternatives sugar/oil are
  mutually exclusive. Shopping blocked by cup-based mixed fruit/oats/almonds;
  mixed-fruit composition also creates aggregation variability.

## Duplicate registry

Normalized URL, title, publisher, main composition, method and recipe identity
were compared with all 16 production recipes and every Batch 01–04 candidate.

| Candidate | Result | Nearest known recipe | Determination |
| --- | --- | --- | --- |
| B05-01 | unique | C04/B04-07 baked oatmeals | chilled soak with yogurt/chia is a different method and identity |
| B05-02 | unique | B03-03 semolina; production porridges | six whole grains and 45-min simmer are materially distinct |
| B05-03 | unique | production carrot/pumpkin/potato-fennel soups | asparagus-potato milk-thickened soup has distinct main composition |
| B05-04 | unique | production pumpkin soup; B04-06 quibebe | roasted butternut, sauté base and slurry are a distinct published recipe |
| B05-05 | unique | production garlic mashed potatoes | cauliflower/leek purée has different principal vegetable and recipe identity |
| B05-06 | unique | B05-05 and production garlic mashed potatoes | deliberate hybrid cauliflower-potato mash; URL and ingredient ratio differ |
| B05-07 | unique | prior poached/roast chicken and chicken meatballs | stuffed skin-on breast with fruit sauce is distinct |
| B05-08 | unique | prior roast chicken C12 | exact Mayo orange-rosemary mixed-cut recipe, different URL/composition/method |
| B05-09 | unique | production cod recipes | Veracruz vegetable sauce and broad whitefish identity are distinct |
| B05-10 | unique | B05-09 and production cod | taco assembly, cabbage/tomatillo and 145°F baked branch are distinct |
| B05-11 | unique | prior applesauce/baked apple candidates | chilled dairy-and-canned-fruit dessert is distinct |
| B05-12 | unique | B03-08/B04-05 baked apples | mixed stone-fruit gratin with oat-almond topping is distinct |

No normalized URL or recipe identity duplicate was found; no `hold_duplicate`
decision is required. Similarity is recorded to prevent later title-based false
matches.

## Результат 9J та implementation notes

Only B05-05, B05-08 and B05-10 imported as `original`; adaptations відсутні.

### B05-05

- `baseServings`: 4.
- New ProductDefinition: `cauliflower-head`, `leek`.
- Reuse canonical: `garlic-clove`, `butter`, `olive-oil`; `butter` отримав
  source-native `tsp`. Black pepper to taste і process water не стали
  Ingredients через відсутність source quantities.
- Source units/conversions: `piece`, `tsp`; no product-specific conversion.
- Optional/non-shopping: pepper to taste; steaming/adjustment water.
- Expected tests: exact 4-serving scaling, piece rounding/warnings, optional
  exclusion, water exclusion, identity uniqueness, persistence reload.
- Risk: head/leek size variability and fractional-piece shopping on scaling.

### B05-08

- `baseServings`: 6.
- New ProductDefinition: `chicken-breast-bone-in-skinless`,
  `chicken-leg-thigh-bone-in-skinless`, `orange-juice`, `rosemary-fresh`.
- Reuse canonical: `garlic-clove`, `olive-oil`, `black-pepper-ground`; cooking
  spray stays non-shopping.
- Source units/conversions: 8 oz each → 226.79624 g each; 1/3 US cup juice →
  78.862733 ml; tsp remains source-native. Fresh/dried rosemary must be one
  source-authored choice, never aggregated together.
- Expected tests: 165°F/≈74°C endpoint, mixed-cut scaling, liquid conversion,
  alternative rosemary branch, shopping separation of bone-in cuts.
- Risk: six servings contain two different cuts; do not collapse to generic
  boneless chicken or infer edible meat mass from bone-in purchase mass.

### B05-10

- `baseServings`: 4.
- New ProductDefinition: `cabbage-napa`, `paprika-ground`, `chili-powder`,
  `pepper-fresno-red`, `lime`, `tomatillo-salsa`, `wheat-tortilla-6-inch`.
- Reuse canonical: `cod-fillet`, `onion-yellow`, `cumin-ground`,
  `coriander-fresh`; останній already supports source-native `tbsp`. Salt і
  black pepper to taste лишилися невиміряними notes, не Ingredients.
- Source units/conversions: 12 oz fish → 340.19424 g; source `piece`, `tsp`,
  `tbsp`; 1/4 cabbage head is canonical quantity, 1 1/2 cups is not additive.
- Optional/non-shopping: salt/pepper to taste; no grill branch in initial tests.
- Expected tests: baked 375°F/≈191°C branch, 145°F/≈63°C endpoint, 4-serving
  scaling, cabbage duplicate-quantity guard, tortilla piece aggregation.
- Risk: fish alternative must be fixed; fractional cabbage/onion purchases and
  zest+juice from the same lime need duplicate-source aggregation tests.

## Holds and exact unresolved questions

- B05-01: obtain publisher-backed mass/volume equivalents for oats, applesauce,
  yogurt and diced apple; universal cup conversion is prohibited.
- B05-02: obtain product-specific masses for barley, wheat berries, brown rice,
  steel-cut oats, quinoa and flaxseed.
- B05-03: obtain masses for diced potato, chopped onion and whole-wheat flour.
- B05-04: obtain masses for chopped onion/carrot/celery, roasted squash,
  cornstarch and half-and-half; define how unused slurry is represented.
- B05-06: obtain an author-backed mass for 1/2 cup Greek yogurt.
- B05-07: obtain masses for raisins, chopped onion/celery/apple/water chestnuts
  and flour; cooking spray/soaking water remain non-shopping.
- B05-09: obtain a numeric source safety endpoint for fish; separately resolve
  product-specific metric values for salsa, jalapeño, olives and sauce.
- B05-11: obtain product-specific metric values for yogurt and coconut and keep
  can net weight distinct from drained fruit weight.
- B05-12: obtain masses for mixed stone fruit, oats and almonds and define the
  selected fruit mixture for deterministic aggregation.

Reject list: none. The sources are institutional and complete enough to audit;
metric/safety gaps are holds, not grounds to invent data or reject quality.
