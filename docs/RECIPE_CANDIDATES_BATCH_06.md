# DIETA26 — кандидати рецептів Batch 06

Дата дослідження: 2026-07-24. Це research-only підетап 9K: production-каталог,
`ProductDefinition`, доменні схеми, application code, UI, shopping і persistence не змінювалися.
Production-каталог до й після аудиту містить рівно 19 рецептів.

## Підсумкова таблиця

| ID | Категорія | Оригінальна / робоча українська назва | Publisher | Yield / base servings | Metric completeness | Safety endpoint | Рішення |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B06-01 | каша | Creamy banana porridge with mish-mash raspberries / Вівсяна каша з бананом і малиною | NHS Healthier Families | 6 порцій | повна: 200 g oats, 300 ml milk, 750 ml water, 200 g raspberries; banana `piece`, yoghurt `tbsp` збережені source-native | n/a | `accept_for_9l` |
| B06-02 | м’яка овочево-яєчна страва | Sweet potato souffle / Суфле з батату | Mayo Clinic | 6 порцій / 6 ramekins | неповна: panko, mashed sweet potato і Gruyère задані cups без авторських мас | центр твердий і злегка золотистий після ≈20 min при 375°F | `hold_for_metric_data` |
| B06-03 | овочевий гарнір | Sweet carrots / Солодка тушкована морква | Mayo Clinic | 4 порції по 1/2 cup | неповна: shredded carrots задані 2 cups; sugar substitute — `to taste` | n/a | `hold_for_metric_data` |
| B06-04 | суп-пюре | Cold potato-leek soup (vichyssoise) / Холодний картопляно-порейний суп-пюре | Mayo Clinic | 6 порцій, приблизно 1 cup | повна в source units: овочі `piece`, liquids/spoons точні; pepper `to taste` не є shopping quantity | картопля м’яка, суміш збита до однорідності; спеціальний safety endpoint не потрібний | `accept_for_9l` |
| B06-05 | круп’яна страва | Corn pudding / Кукурудзяна каша-пудинг | Mayo Clinic | 8 порцій, приблизно 1 cup | неповна: cornmeal/polenta 2 cups і raisins 1/2 cup без авторських мас | n/a | `hold_for_metric_data` |
| B06-06 | варений фруктовий десерт | Vanilla poached peaches / Персики, припущені з ваніллю | Mayo Clinic | 4 порції, по 1 peach | неповна: sugar 1/2 cup без авторської маси; fruit `piece` і liquid cup допустимі | fruit poached ≈5 min; microbiological endpoint не потрібний | `hold_for_metric_data` |
| B06-07 | курка без смаження | Balsamic feta chicken / Запечена куряча грудка з бальзамічним оцтом і фетою | Mayo Clinic | 6 порцій, по 1 breast | повна: 6 × 4 oz chicken, exact liquids/spoons; oz→g і рідинні cup/tbsp→ml є точними конверсіями | 165°F у найтовстішій частині | `accept_for_9l` |
| B06-08 | курка | Chicken with braised pineapple / Куряча грудка з припущеним ананасом | Mayo Clinic | 6 порцій, по 1 breast + toppings | повна в source units: 6 × 5 oz chicken, exact spoons/liquid/pieces | лише `until done` після ≈10 min microwave, без числової температури | `hold_for_safety_endpoint` |
| B06-09 | курка без обсмажування | Honey crusted chicken / Куряча грудка в медово-крекерній скоринці | Mayo Clinic | 2 порції, по 1 breast | повна в source units: 2 × 4 oz chicken, crackers `piece`, exact tsp | лише `cooked through`, 20–25 min при 375°F, без числової температури | `hold_for_safety_endpoint` |
| B06-10 | нежирна біла риба | Blackened sole / Пряна камбала на пательні | Mayo Clinic | 2 порції, по 4 oz fillet | повна: 2 × 4 oz fish, точні spoon quantities; excess spice blend явно лишається | flakes + 145°F | `accept_for_9l` |
| B06-11 | нежирна біла риба | Orange roughy with lemon and thyme / Помаранчевий великоголов із лимоном і чебрецем | Mayo Clinic | 2 порції, по 1 fillet | повна: 2 × 4 oz fish, lemon `piece`, thyme `tsp` | opaque throughout після 8–10 min grill; числової температури немає | `hold_for_safety_endpoint` |
| B06-12 | рибно-картопляна запіканка | Fabulous fish pie / Запіканка з білої риби під картопляним пюре | NHS Healthier Families | 4 порції | повна: основні продукти в g/ml; parsley `tbsp` і pepper `pinch` збережені source-native | лише golden top після 25–30 min при 200°C; endpoint риби відсутній | `hold_for_safety_endpoint` |

## Повні source-native картки

Усі сторінки нижче фактично відкрито як повні recipe cards 2026-07-24. Метод переказано
власними словами зі збереженням технологічних параметрів. Дата публікації для двох NHS
карток на сторінці не вказана; для Mayo наведено дату, опубліковану самим видавцем.

### B06-01 — Creamy banana porridge with mish-mash raspberries

- Publisher/source: NHS Healthier Families; державне public-health джерело;
  [canonical URL](https://www.nhs.uk/healthier-families/recipes/banana-and-raspberry-porridge/);
  дата публікації не вказана, access 2026-07-24.
- Yield/base: serves 6; prep 10 min, cook 10 min.
- Інгредієнти: 200 g porridge oats; 300 ml skimmed milk; 750 ml water; 2 large ripe
  bananas; 200 g raspberries, thawed if frozen; 4 tbsp 0%-fat Greek yoghurt.
- Метод: oats, milk і water нагріти з постійним помішуванням до загущення; зменшити
  вогонь і simmer 3–4 min. Банани розім’яти; половину вмішати в кашу, другу половину
  змішати з трохи розчавленою малиною. Розділити на 6 теплих мисок, додати yoghurt і
  fruit mixture.
- Температура/endpoint/storage: числова температура не потрібна; endpoint — загущена
  каша після 3–4 min simmer. Для frozen fruit сторінка вимагає thawed state; строк
  зберігання не подано.
- Metric: авторські g/ml повні; banana лишається `piece`, yoghurt — `tbsp`. Жодної
  piece→g або yoghurt tbsp→g конверсії не робити.
- Потенційні нові ProductDefinition: `oats-porridge`, `banana-large-ripe`,
  `raspberry`, `greek-yoghurt-fat-free`. Повторно: `milk-fat-free`, `water`.
- Невизначеність/ризик: frozen/fresh raspberry — одна взаємовиключна гілка; large
  banana має природну piece variability; кисломолочне й ягоди впливають на
  compatibility, але не на відтворюваність.
- Duplicate check: не тотожний plain porridge B02-03, baked/overnight oatmeal або
  apple oatmeal: інші proportions, banana-raspberry composition, six-serving yield.
- Рішення: `accept_for_9l`.

### B06-02 — Sweet potato souffle

- Publisher/source: Mayo Clinic Staff; створено executive wellness chef і registered
  dietitians Mayo Clinic Healthy Living Program; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/sweet-potato-souffle/rcp-20197764);
  published 2016-06-07, access 2026-07-24.
- Yield/base: serves 6; six 8-ounce ramekins.
- Інгредієнти: 1/2 cup panko breadcrumbs; 4 cups mashed sweet potatoes; 1/2 tsp
  unsalted butter; 1 tsp chopped fresh thyme; 1/4 tsp salt-and-black-pepper mixture;
  pinch nutmeg; 1 1/3 cup skim milk; 1 1/2 tbsp cornstarch; 1/2 cup grated Gruyère;
  3 egg whites; unmeasured cooking spray.
- Метод: oven 375°F; ramekins покрити spray і panko. Sweet potato прогріти з butter і
  seasonings. Milk+cornstarch slurry довести разом із сумішшю до легкого кипіння,
  ввести cheese, розплавити й охолодити. Egg whites збити до firm peaks, обережно
  скласти із sweet potato, розподілити й bake ≈20 min.
- Температура/endpoint/storage: 375°F ≈190.6°C; центр firm і slightly golden.
  Сторінка дозволяє заздалегідь запекти/розім’яти batat і заморозити, але не дає
  тривалості чи температури зберігання.
- Metric gaps: solid cups для panko, mashed sweet potato і Gruyère; cup→g за
  сторонніми таблицями заборонено. Milk cup→ml точний; spoon spices можна зберегти.
- Потенційні нові ProductDefinition: `sweet-potato-mashed`, `panko`, `gruyere`,
  `egg-white`, `thyme-fresh`. Повторно: `butter`, `milk-fat-free`,
  `cornstarch`, `nutmeg-ground`.
- Невизначеність: serving-size text каже “1 slice”, хоча рецепт використовує 6
  ramekins; це editorial label inconsistency, не yield ambiguity.
- Duplicate check: не тотожний veggie egg bake C07/B04-08, spinach soufflé B04-09
  або steamed egg custard B03-04: sweet-potato base, egg-white foam і individual
  ramekins утворюють іншу identity.
- Рішення: `hold_for_metric_data`.

### B06-03 — Sweet carrots

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/sweet-carrots/rcp-20049722);
  published 2022-07-29, access 2026-07-24.
- Yield/base: serves 4; serving size 1/2 cup.
- Інгредієнти: 1/2 cup water; 1/8 tsp salt; 2 cups shredded carrots; 1 tsp butter;
  sugar substitute to taste; 1 tsp lemon juice; 4 tbsp chopped fresh parsley.
- Метод: water закип’ятити; додати salt і shredded carrots, накрити й cook ≈5 min,
  доки вода випарується. Зняти, вмішати butter, sweetener, lemon juice і parsley;
  подати одразу.
- Температура/endpoint/storage: boil, ≈5 min, water evaporated; storage не подано.
- Metric gaps: 2 cups shredded carrots без mass; sweetener `to taste` невиміряний.
  Liquid cup→ml точний, але не виправляє основний gap.
- Потенційні нові ProductDefinition: `carrot-shredded`, `sugar-substitute`,
  `lemon-juice`. Повторно: `water`, `salt`, `butter`, `parsley-fresh`.
- Невизначеність: natural sweetness залежить від невиміряного sweetener; parsley
  є обов’язковим source ingredient, не garnish-only.
- Duplicate check: не тотожний carrot soup B02-04/B04-12 або golden applesauce:
  shredded carrot side dish із випарюванням води має іншу identity.
- Рішення: `hold_for_metric_data`.

### B06-04 — Cold potato-leek soup (vichyssoise)

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/cold-potatoleek-soup-vichyssoise/rcp-20049767);
  published 2025-06-12, access 2026-07-24.
- Yield/base: serves 6; about 1 cup each.
- Інгредієнти: 4 leeks, white bottoms plus a little green; 1 medium onion; 1 tbsp
  olive oil; 4 medium potatoes, peeled and finely sliced; 4 cups unsalted chicken
  broth; 1/4 tsp ground mace; 2 cups chilled evaporated skim milk; 6 tbsp chopped
  chives; ground black pepper to taste.
- Метод: leeks+onion подрібнити; sauté в oil 5–7 min до tender/translucent без
  browning. Додати potatoes, broth, mace й cook до tender. Blend smooth, перелити й
  refrigerate. Перед подачею вмішати chilled milk; кожну порцію доповнити 1 tbsp
  chives і pepper.
- Температура/endpoint/storage: medium heat; 5–7 min для aromatics, potato endpoint
  tender, final smooth and chilled. Строк/температура refrigerating не подані.
- Metric: pieces з size qualifiers зберігаються; US liquid cups→946.3528 ml broth і
  473.1764 ml milk, tbsp oil→14.7868 ml — точні volume conversions. Pepper `to
  taste` не стає shopping quantity.
- Потенційні нові ProductDefinition: `evaporated-skim-milk`, `mace-ground`,
  `chives-fresh`. Повторно: `leek`, `onion-yellow`, `potato`, `olive-oil`,
  `chicken-broth-unsalted`, `black-pepper-ground`.
- Невизначеність/ризик: pieces vary; chill duration відсутня; холодна подача,
  alliums і lactose різко звужують compatibility, але не блокують original import.
- Duplicate check: не тотожний potato-fennel soup B03-12 чи asparagus/butternut
  soups: leek, evaporated milk, chilling і vichyssoise method визначають іншу card.
- Рішення: `accept_for_9l`.

### B06-05 — Corn pudding

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/corn-pudding/rcp-20166401);
  published 2026-01-24, access 2026-07-24.
- Yield/base: serves 8; about 1 cup each.
- Інгредієнти: 3 cups water; 3 cups skim milk; 2 cups coarse cornmeal or polenta;
  1/4 cup maple syrup; 1/4 tsp cinnamon; 1/8 tsp nutmeg; 1/8 tsp clove; 1/8 tsp
  ginger; 1/2 cup raisins.
- Метод: water+milk довести до boil; всипати cornmeal/polenta, усунути lumps і знову
  довести до boil. На low heat під кришкою cook 10–15 min, помішуючи. Вимкнути,
  додати решту, rest 10–15 min, перемішати й подати.
- Температура/endpoint/storage: boil → low heat 10–15 min → rest 10–15 min; storage
  не подано.
- Metric gaps: cornmeal/polenta і raisins мають лише cups; cup→g заборонено.
  Water/milk/syrup volumes можна точно перевести в ml.
- Потенційні нові ProductDefinition: `cornmeal-coarse`, `polenta-dry`,
  `maple-syrup`, `clove-ground`, `ginger-ground`, `raisin`. Повторно:
  `water`, `milk-fat-free`, `cinnamon-ground`, `nutmeg-ground`.
- Невизначеність: cornmeal або polenta — взаємовиключні source alternatives; raisins
  і spices обов’язкові та не можуть тихо вилучатися.
- Duplicate check: не тотожний semolina porridge B03-03, rice pudding C01 або
  six-grain cereal B05-02; інше зерно, ratio, fruit/spices і yield.
- Рішення: `hold_for_metric_data`.

### B06-06 — Vanilla poached peaches

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/vanilla-poached-peaches/rcp-20049725);
  published 2023-07-21, access 2026-07-24.
- Yield/base: serves 4; 1 peach (4 slices) each.
- Інгредієнти: 1 cup water; 1/2 cup sugar; 1 vanilla bean, split and scraped; 4 large
  peaches, pitted and quartered; mint leaves or cinnamon for garnish.
- Метод: water, sugar, vanilla pod+seeds гріти на low до розчинення sugar; simmer
  ≈10 min до загущення. Додати cut peaches, poach low ≈5 min, розподілити з liquid,
  optional garnish, подати одразу.
- Температура/endpoint/storage: low simmer 10 min + fruit 5 min; storage не подано.
- Metric gaps: sugar має solid cup без mass. Water cup→236.5882 ml точний; peaches і
  vanilla bean зберігаються pieces. Garnish невиміряний та optional.
- Потенційні нові ProductDefinition: `peach-large`, `vanilla-bean`. Повторно:
  `water`, `sugar-granulated`, `cinnamon-ground`, `mint-fresh`.
- Невизначеність: nectarines/apples/pears/apricots є alternatives, не частиною
  базової peach identity; mint/cinnamon — взаємовиключний optional garnish.
- Duplicate check: не тотожний golden applesauce C03, baked apples B03-08/B04-05 чи
  summer fruit gratin B05-12: інший fruit, sugar syrup і poaching method.
- Рішення: `hold_for_metric_data`.

### B06-07 — Balsamic feta chicken

- Publisher/source: Mayo Clinic Staff; executive wellness chef і registered
  dietitians Mayo Clinic Healthy Living Program; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-feta-chicken/rcp-20197661);
  published 2016-05-21, access 2026-07-24.
- Yield/base: serves 6; 1 breast each.
- Інгредієнти: 6 chicken breasts, 4 oz each; 1/2 cup balsamic vinegar; 2 tbsp brown
  sugar; 1 tbsp olive oil; 1 tbsp paprika; 1 tsp chopped fresh thyme; 1/2 tsp
  kosher salt; 1/4 tsp dry mustard; 6 tbsp crumbled feta; unmeasured cooking spray
  або olive oil for coating.
- Метод: oven 375°F; tray lightly coat. Chicken змішати з vinegar, sugar, oil і
  seasonings; refrigerate marinade ≥20 min. Bake 15 min або до 165°F; додати по
  1 tbsp feta на breast і подати.
- Температура/endpoint/storage: 375°F ≈190.6°C; refrigerator marinade ≥20 min;
  thermometer through thickest breast, 165°F ≈73.9°C. Storage після cooking не
  подано.
- Metric: chicken 24 oz→680.38848 g exact; vinegar 1/2 US cup→118.2941 ml; oil 1
  tbsp→14.7868 ml. Dry spoon quantities і feta tablespoon лишаються source-native;
  spray/coating не перетворюється на вигадану shopping quantity.
- Потенційні нові ProductDefinition: `balsamic-vinegar`, `brown-sugar`,
  `mustard-dry`, `feta-crumbled`, `thyme-fresh`. Повторно:
  `chicken-breast-boneless-skinless`, `olive-oil`, `paprika-ground`,
  `kosher-salt`.
- Невизначеність/ризик: “spray or olive oil” є невиміряним process alternative;
  marinade liquid не можна трактувати як соус, спожитий повністю; feta/salt/vinegar
  формують compatibility determinants.
- Duplicate check: не тотожний stuffed chicken B05-07, orange-rosemary chicken
  B05-08 або попереднім poached chicken cards: інші marinade, bake і feta finish.
- Рішення: `accept_for_9l`.

### B06-08 — Chicken with braised pineapple

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/oriental-chicken-with-braised-pineapple-ring/rcp-20049688);
  published 2021-05-19, access 2026-07-24.
- Yield/base: serves 6; 1 breast + 1 pineapple ring + 1/2 tsp seeds.
- Інгредієнти: 3 tbsp cornstarch; 3 tbsp brown sugar; 3/4 tsp oregano; 3 crushed
  garlic cloves; 1 1/2 tsp sesame oil; 3 tbsp reduced-sodium soy sauce; 1 1/2 cups
  white wine; 6 skinless boneless chicken breasts, 5 oz each; 6 pineapple rings;
  3 tsp sunflower seeds; unmeasured cooking spray.
- Метод: starch, sugar, aromatics, oil, soy sauce й wine збити. Chicken проколоти в
  microwave-safe dish, залити mixture, cover і microwave ≈10 min `until done`.
  Pineapple окремо sauté зі spray ≈5 min до browned; подати chicken з ring і seeds.
- Температура/endpoint/storage: microwave power не задана; ≈10 min, лише `done`.
  Pineapple medium heat ≈5 min. Storage не подано.
- Metric: chicken 30 oz→850.4856 g, wine cup→354.8823 ml, spoons/pieces exact in
  source units. Microwave power і 165°F відсутні — safety не можна домислити.
- Потенційні нові ProductDefinition: `sesame-oil`, `soy-sauce-reduced-sodium`,
  `white-wine`, `pineapple-ring`, `sunflower-seed`. Повторно:
  `cornstarch`, `brown-sugar`, `oregano-dried`, `garlic-clove`,
  `chicken-breast-boneless-skinless`.
- Невизначеність: microwave performance залежить від wattage/thickness; sauce
  retention невідома; alcohol і seeds обмежують compatibility.
- Duplicate check: не тотожний orange-rosemary chicken B05-08 чи balsamic chicken
  B06-07: microwave sauce, pineapple and wine визначають окрему identity.
- Рішення: `hold_for_safety_endpoint`.

### B06-09 — Honey crusted chicken

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/honey-crusted-chicken/rcp-20049790);
  published 2020-07-03, access 2026-07-24.
- Yield/base: serves 2; 1 breast each.
- Інгредієнти: 8 saltine crackers, each about 2-inch square; 1 tsp paprika; 2
  boneless skinless chicken breasts, 4 oz each; 4 tsp honey; unmeasured cooking
  spray.
- Метод: oven 375°F; dish lightly coat. Crackers crush і змішати з paprika. Chicken
  покрити honey, притиснути cracker mixture з обох боків. Bake 20–25 min до lightly
  browned and `cooked through`; подати одразу.
- Температура/endpoint/storage: 375°F ≈190.6°C, 20–25 min; numerical poultry core
  endpoint відсутній. Окреме source warning: honey не давати дітям до 1 року.
- Metric: chicken 8 oz→226.79616 g; crackers pieces, honey/paprika tsp зберігаються.
  Safety gap не можна закрити зовнішнім числом у source card.
- Потенційні нові ProductDefinition: `saltine-cracker`, `honey`. Повторно:
  `paprika-ground`, `chicken-breast-boneless-skinless`.
- Невизначеність: cracker absorption/size задані лише приблизно; spray
  невиміряний; crisp coating і added sugar є compatibility determinants.
- Duplicate check: не тотожний будь-якій попередній baked chicken card: honey +
  cracker crust і two-serving yield унікальні.
- Рішення: `hold_for_safety_endpoint`.

### B06-10 — Blackened sole

- Publisher/source: Mayo Clinic Staff; executive wellness chef і registered
  dietitians Mayo Clinic Healthy Living Program; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/blackened-sole/rcp-20197679);
  published 2026-05-22, access 2026-07-24.
- Yield/base: serves 2; 1 × 4-ounce fillet each.
- Інгредієнти: 2 tsp paprika; 2 tsp onion powder; 2 tsp salt; 1 tsp thyme; 1 tbsp
  garlic powder; 1 tbsp sugar; 1 tsp pepper; 1 tsp oregano; 1/2 tsp cumin; 1/2 tsp
  cayenne; 1 tsp olive oil; 2 sole fillets, 4 oz each.
- Метод: усі dry seasonings змішати; на top side кожного fillet нанести лише 1 tsp
  blend. Pan medium-high з oil; seasoned side cook ≈1 min, flip, heat medium,
  cover 2–3 min. Решта суміші явно зберігається для іншої страви.
- Температура/endpoint/storage: flakes when done і thermometer 145°F ≈62.8°C.
  Storage готової риби/залишку spice mix не подано.
- Metric: fish 8 oz→226.79616 g exact; усі spoons source-native. Не масштабувати
  весь spice batch як фактично спожиту кількість: recipe готує blend, але на цю
  страву використовує 2 tsp.
- Потенційні нові ProductDefinition: `sole-fillet`, `onion-powder`,
  `garlic-powder`, `cayenne-ground`. Повторно: `paprika-ground`, `salt`,
  `thyme-dried`, `sugar-granulated`, `black-pepper-ground`, `oregano-dried`,
  `cumin-ground`, `olive-oil`.
- Невизначеність/ризик: excess blend потребує явного implementation representation
  як prep batch/leftover, щоб shopping не показував його як consumption; cayenne,
  high salt і pan sear роблять compatibility вузькою.
- Duplicate check: не тотожний baked cod C02/B04-11, poached cod B02-08 або fish
  Veracruz/tacos: sole, blackening blend і covered pan method інші.
- Рішення: `accept_for_9l`.

### B06-11 — Orange roughy with lemon and thyme

- Publisher/source: Mayo Clinic Staff; institutional;
  [canonical URL](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-roughy-with-lemon-and-thyme/rcp-20049795);
  published 2018-06-09, access 2026-07-24.
- Yield/base: serves 2; 1 fillet each.
- Інгредієнти: 2 orange roughy fillets, 4 oz each; 1 lemon cut into 4 wedges; 1 tsp
  chopped fresh thyme; unmeasured cooking spray.
- Метод: broiler/grill; rack 4 inches from heat; dish coat. На fish вичавити 2 lemon
  wedges, посипати thyme; grill 8–10 min до opaque throughout; подати з remaining
  wedges.
- Температура/endpoint/storage: broiler setting чисельно не заданий; distance 4
  inches, time 8–10 min, endpoint opaque by knife. Numeric core endpoint absent.
- Metric: fish 8 oz→226.79616 g; lemon `piece`, thyme `tsp`; spray process-only.
- Потенційні нові ProductDefinition: `orange-roughy-fillet`. Повторно:
  `lemon`, `thyme-fresh`.
- Невизначеність: species availability; broiler output varies; numeric safety
  endpoint cannot be borrowed from another card at this stage.
- Duplicate check: не тотожний seasoned baked cod C02 або lemon-caper cod B04-11:
  species, grill method і minimal lemon-thyme composition інші.
- Рішення: `hold_for_safety_endpoint`.

### B06-12 — Fabulous fish pie

- Publisher/source: NHS Healthier Families; державне public-health джерело;
  [canonical URL](https://www.nhs.uk/healthier-families/recipes/fabulous-fish-pie/);
  дата публікації не вказана, access 2026-07-24.
- Yield/base: serves 4; prep 20 min, cook 50 min.
- Інгредієнти: 700 g potatoes, peeled/chopped; 425 ml 1%-fat milk; 25 g lower-fat
  spread; 25 g plain flour; 2 tbsp chopped fresh parsley; 100 g frozen peas; pinch
  black pepper; 300 g coley, pollock or other fish fillets; 25 g reduced-fat mature
  cheddar.
- Метод: potatoes boil 15–20 min до tender, drain і mash із 2 tbsp відміряного
  milk. Oven 200°C / fan 180°C / gas 6. Решту milk, spread і flour довести до boil,
  безперервно помішуючи до bubbling/thick; додати optional parsley, peas, pepper.
  Raw fish chunks у dish покрити sauce, mash і cheese; bake 25–30 min до golden top.
- Температура/endpoint/storage: 200°C (fan 180°C), 25–30 min, але endpoint описує
  лише top. Числовий або fish-specific doneness endpoint відсутній; storage немає.
- Metric: основні продукти мають g/ml; 2 tbsp milk є частиною 425 ml, не додатковою
  покупкою. Parsley `tbsp` і pepper `pinch` зберігаються source-native.
- Потенційні нові ProductDefinition: `fish-coley-fillet`, `fish-pollock-fillet`,
  `spread-lower-fat`, `peas-frozen`, `cheddar-reduced-fat`. Повторно:
  `potato`, `milk-low-fat-1-percent`, `all-purpose-flour`, `parsley-fresh`,
  `black-pepper-ground`.
- Невизначеність: майбутній імпорт має обрати один вид fish, не агрегувати
  alternatives; parsley optional; cooking in sauce маскує візуальний fish endpoint.
- Duplicate check: не тотожний жодній baked/poached cod card: це composite
  fish-sauce-potato bake з окремим yield і method.
- Рішення: `hold_for_safety_endpoint`.

## Duplicate review

Кожну identity порівняно з усіма 19 production-рецептами, кандидатами Batch 01–05 і
рештою Batch 06 за publisher, URL, складом, proportions, yield та method. Збігів
canonical URL або фактичної recipe identity немає. Найближчі напрями — B06-01 проти
B02-03, B06-04 проти B03-12, B06-07/08/09 проти попередніх chicken cards і
B06-10/11/12 проти попередніх white-fish cards — мають інші ключові інгредієнти,
proportions та технологію. `reject_duplicate` не застосовано.

## Результат 9K

- `accept_for_9l`: B06-01, B06-04, B06-07, B06-10.
- `hold_for_metric_data`: B06-02, B06-03, B06-05, B06-06.
- `hold_for_safety_endpoint`: B06-08, B06-09, B06-11, B06-12.
- Rejects: немає.

Ці статуси дозволяють лише майбутнє ручне рішення 9L. На 9K жодного кандидата не
імпортовано й жодної adaptation не створено.
