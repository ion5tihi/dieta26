# DIETA26 — compatibility-аудит Batch 06

Дата: 2026-07-24. Матриця оцінює саме оригінальні B06-01…B06-12, без автоматично
створених adaptations. Медичний сайт-видавець не робить рецепт автоматично сумісним
із профілем.

## Метод

Використано чинні 9 production-профілі й доменні значення:

- `C` — `compatible`;
- `A` — `compatible_with_adaptation`;
- `I` — `individual_tolerance`;
- `N` — `not_compatible`.

У кожній клітинці після статусу вказано rationale і determinant. №5п та НЯК у
загостренні оцінено суворо. `A` не застосовано: вилучення ягід, спецій, кислоти,
alliums, dairy, crust, seeds або topping змінювало б опублікований склад і вимагало
окремого ручного рецепта, якого 9K не створює.

## Повна матриця 12 × 9

| ID | №4 | №5 | №5п | №8 | №9 | №10 | №12 | НЯК — загострення | НЯК — ремісія |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B06-01 | N — raspberry seeds, oats і кисломолочний topping не є суворо щадною однорідною кашею; berries+oats+yoghurt | I — нежирна каша, але berry acidity/seed fiber і yoghurt індивідуальні; berries+lactose | N — непротерті oats, berry seeds і cold yoghurt; texture+fiber | I — skim milk/0% yoghurt, але banana+oats energy і portion tolerance; cereal+fruit | I — 2 bananas і oats визначають carbohydrate load; banana+oats | C — без доданої солі, жир мінімальний; no salt+skim dairy | I — м’яка каша, але кислі berries і cold topping індивідуальні; berries+temperature | N — berry seeds, oats і lactose під час flare; insoluble fiber+lactose | I — oats, berries і yoghurt лише за особистою переносимістю; fiber+lactose |
| B06-02 | N — panko crust, cheese, thyme/pepper/nutmeg і soufflé texture не суворо щадні; crust+spices | I — baked без frying, але Gruyère/butter і spices індивідуальні; cheese+fat | N — cheese, breadcrumbs, spices і не-протерта кірочка; fat+crust | I — vegetable base, але cheese/breadcrumbs збільшують energy/fat; Gruyère+panko | I — batat і panko формують carbohydrate load; starch+breadcrumbs | I — 1/4 tsp salt плюс Gruyère; sodium+cheese | I — firm baked dish, але pepper/nutmeg/thyme можуть стимулювати; spices | N — panko, cheese, dairy і seasonings під час flare; crust+lactose | I — batat м’який, але dairy/spices за переносимістю; cheese+seasonings |
| B06-03 | I — cooked carrot м’яка, але lemon/parsley і shredded texture індивідуальні; acid+shreds | C — 1 tsp butter на 4, варіння без browning; low fat+cooked carrot | I — cooked carrot можлива, але lemon/parsley і sweetener потребують переносимості; acid+herbs | C — низькокалорійний варений овоч, 1 tsp butter на 4; low energy | I — sugar substitute невизначений і carrot sweetness впливають на carbohydrate policy; sweetener | I — солі мало, але butter/salt не нульові; 1/8 tsp salt+butter | I — lemon і 4 tbsp parsley можуть бути подразнювальними; acid+herbs | N — shredded carrot, lemon і parsley не суворо low-residue; texture+acid | I — cooked carrot прийнятна лише за переносимістю lemon/herbs; carrot+acid |
| B06-04 | N — cold serving, leek/onion, pepper і sauté суперечать щадному напряму; cold+alliums+sauté | I — soup low-fat, але alliums, oil і dairy індивідуальні; leek+onion+milk | N — cold dairy soup з alliums, oil і mace; temperature+fat+spice | I — skim dairy й moderate oil, але creamy starch portion індивідуальна; potato+milk | I — potato і evaporated milk визначають carbohydrate load; starch+milk | C — unsalted broth, skim milk і лише 1 tbsp oil на 6; low sodium+low fat | I — smooth texture, але cold serving, alliums і mace; temperature+aromatics | N — leek/onion, lactose і cold serving під час flare; fermentable alliums+lactose | I — smooth soup можлива лише за переносимістю alliums/dairy; leek+milk |
| B06-05 | N — coarse cornmeal, raisins і чотири spices не дають нейтральної щадної каші; raisins+spices | I — майже без жиру, але raisins/maple syrup/spices індивідуальні; dried fruit+spices | N — coarse grain, raisins, added syrup і spices; fiber+sugar+spices | I — fat trace, але 1 cup і maple syrup/raisins дають energy load; portion+sugar | N — maple syrup і raisins створюють концентроване солодке навантаження; added sugar+dried fruit | C — sodium 56 mg/serving і fat trace; low sodium+low fat | N — cinnamon, nutmeg, clove і ginger не нейтральні; multiple spices | N — coarse cornmeal, raisins, spices і lactose під час flare; fiber+spices+milk | I — можлива лише за переносимістю grain/dried fruit/lactose; cornmeal+raisins |
| B06-06 | N — 1/2 cup sugar, unpeeled peach pieces і optional cinnamon не суворо щадні; sugar+fruit texture | I — без жиру, але концентрований syrup і fruit acidity індивідуальні; sugar+peach | N — високий added sugar і шматочки fruit без peeling instruction; sugar+texture | N — 156 kcal і 25 g added sugar на serving; concentrated sugar | N — sugar syrup плюс peach дають 38 g total sugar/serving; added sugar | I — sodium trace, але concentrated sugar не є нейтральним; sugar load | I — vanilla прийнятна, але optional cinnamon і syrup індивідуальні; spice+sugar | N — unpeeled fruit pieces і concentrated syrup під час flare; fruit fiber+sugar | I — poached fruit можливий за переносимістю skin/sugar; peach+syrup |
| B06-07 | N — balsamic acid, paprika/mustard, feta й refrigerated marinade не щадні; acid+spices+cheese | I — lean baked breast, але feta/oil/marinade індивідуальні; cheese+vinegar | N — vinegar, paprika, mustard, feta, salt і oil; acid+spices+fat | I — lean protein, але oil/feta і 279 kcal/serving потребують порційного контролю; feta+oil | I — 2 tbsp brown sugar і balsamic marinade створюють carbohydrate variability; sugar+vinegar | N — 1/2 tsp salt, feta і mustard формують sodium load; salt+feta | N — vinegar, paprika і dry mustard мають виразну стимулювальну дію; acid+spices | N — acidic marinade, spices і dairy під час flare; vinegar+paprika+feta | I — lean chicken можлива лише за переносимістю acid/spice/dairy; marinade+feta |
| B06-08 | N — wine, soy sauce, garlic, seeds і browned pineapple; alcohol+salt+aromatics | N — wine, sesame oil, sautéed pineapple і seeds не відповідають щадному original; alcohol+frying+seeds | N — alcohol, soy, garlic, sugar, seeds і sauté; multiple blockers | I — lean chicken, але sugar, wine sauce і seeds індивідуальні; sauce+seeds | I — brown sugar і pineapple визначають carbohydrate load; sugar+fruit | N — 3 tbsp soy sauce дають sodium determinant попри reduced-sodium label; soy sauce | N — white wine, garlic, oregano і soy sauce не нейтральні; alcohol+aromatics | N — alcohol, garlic, soy, seeds і browned fruit під час flare; sauce+seeds | I — можлива лише за переносимістю sauce/alcohol/seeds; pineapple-soy sauce |
| B06-09 | N — cracker crust, honey і paprika не є м’якою нейтральною chicken preparation; crust+sugar+spice | I — baked lean breast, але sweet crust/cracker sodium індивідуальні; honey+cracker | N — crust, honey і paprika; baked crust+added sugar | I — lean breast, але 4 tsp honey і crackers на 2 додають energy; coating | N — honey і saltine crackers формують швидке carbohydrate load; honey+refined cracker | I — lean protein, але saltine sodium і processed crust потребують контролю; crackers | I — paprika і browned crust можуть подразнювати; spice+crust | N — dry cracker crust, honey і paprika під час flare; texture+sugar+spice | I — лише за переносимістю crust/sugar; honey-cracker coating |
| B06-10 | N — cayenne/pepper/garlic, pan sear і salty blend несумісні зі щадним столом; hot spices+sear | N — blackened spice blend і pan cooking з oil; spices+pan sear | N — cayenne, pepper, garlic/onion powders, salt, sugar і sear; multiple blockers | I — lean fish і 1 tsp oil, але spice intensity індивідуальна; lean fish+spices | I — sugar у blend невеликий, але фактична використана частка і coating індивідуальні; spice batch | N — 2 tsp salt у prepared blend та 319 mg sodium/serving; salt-heavy blend | N — cayenne, pepper, garlic/onion powders і cumin виразно стимулювальні; hot spices | N — hot spices, pan sear і концентрована сіль під час flare; cayenne+sear | I — fish допустима лише за переносимістю дуже пряного coating; blackening blend |
| B06-11 | I — lean fish м’яка, але broiling і lemon acid індивідуальні; grill+citrus | C — без доданого жиру/солі, нежирна fish; lean fish+no fat | I — нежирна fish, але lemon і broiler crust не суворо нейтральні; citrus+dry heat | C — 100 kcal, 1 g fat, lean protein; low energy | C — 3 g carbohydrate, без added sugar; lean fish | C — 83 mg sodium, 1 g fat, без доданої солі; low sodium+low fat | I — lemon і thyme можуть подразнювати чутливих; citrus+herb | N — lemon acid і dry broiling під час flare, без moist neutral method; citrus+dry heat | I — lean fish можлива за переносимістю citrus; lemon+thyme |
| B06-12 | N — peas, cheese crust, pepper і неоднорідна composite texture; legumes+crust | I — low-fat dairy й baked method, але cheese/spread/peas індивідуальні; dairy+peas | N — peas, flour sauce, cheese crust і composite bake; fiber+crust+fat | I — 319 kcal і low-fat components, але potato/cheese portion індивідуальна; starch+cheese | I — 700 g potato+flour на 4 визначають carbohydrate load; potato+flour | I — reduced-fat products, але cheese/spread можуть додавати sodium; processed dairy | I — mild bake, але pepper/cheese crust і peas індивідуальні; crust+pepper | N — peas, lactose, cheese crust і неоднорідна texture під час flare; fiber+dairy | I — можлива за переносимістю peas/dairy і portion; composite fish pie |

## Determinant review

- Позитивний `C` виставлено лише там, де original composition і method прямо
  відповідають ключовому determinant профілю: B06-01/№10, B06-03/№5 і №8,
  B06-04/№10, B06-05/№10, B06-11/№5/№8/№9/№10.
- `I` не є рекомендацією. Він фіксує конкретну межу: lactose, berry/fruit fiber,
  alliums, кислоту, added sugar, sodium, dry heat, cheese, spice або portion.
- `N` для №5п і НЯК-загострення не пом’якшено через бажання мати більше accepted
  recipes. Найчастіші blockers: непротерта клітковина/seeds, dairy, alliums,
  crust, концентрований sugar, acid, frying/pan sear і strong spices.
- Source label `Low-fiber` у Mayo не переносився автоматично в compatibility:
  кожна клітинка оцінена за фактичним складом і технологією.
- Відсутність food-safety endpoint у B06-08/09/11/12 блокує production decision,
  але не замінює і не пом’якшує клінічну compatibility-оцінку.

Production-каталог і compatibility чинних 19 рецептів не змінено.
