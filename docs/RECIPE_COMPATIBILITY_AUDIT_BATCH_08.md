# DIETA26 — compatibility audit рецептів Batch 08

Дата: 2026-07-24. Оцінено оригінальні recipes без adaptations. Статуси: `C`
compatible, `A` compatible_with_adaptation, `I` individual_tolerance, `N`
not_compatible. Посилання `H` означає чинні historical rules
`mnau-dietology-2023` + `nuph-therapeutical-nutrition`; `P` — також
`espen-pancreatitis-2024`; `F` — `ecco-ibd-diet-consensus-2025`,
`ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet`. Кожна клітина має
status, конкретний determinant і reference.

## Повна матриця 12 × 9

| ID | №4 | №5 | №5п | №8 | №9 | №10 | №12 | НЯК — загострення | НЯК — ремісія |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B08-01 | N — wine, whole rice/celery; H | N — integral wine and mixed bake; H | N — wine, wild rice, coarse texture; H+P | I — lean chicken but rice/wine load; H | I — two rice bases require portion control; H | I — unsalted broth helps, wine remains; H | N — wine/tarragon/allium stimulate; H | N — whole grains, celery, wine; F | I — mixed grains/allium only by tolerance; F |
| B08-02 | N — alliums, mushroom pieces, dry bake; H | I — lean packet but potato/alliums individual; H | N — coarse vegetables and seasoning; H+P | C — lean breast, vegetables, no measured fat; H | I — potato portion determines starch load; H | C — no added salt and lean packet; H | N — garlic/onion/oregano stimulate; H | N — skins, mushroom/alliums during flare; F | I — cooked vegetables only by tolerance; F |
| B08-03 | N — garlic, pepper, citrus roast; H | I — skin removed but roast/salt individual; H | N — whole roast and aromatics not strict gentle texture; H+P | I — lean serving but skin-on cooking; H | C — no concentrated starch/sugar; H | N — 3/4 tsp salt in small bird; H | N — garlic/citrus/pepper stimulate; H | N — aromatics and roast texture; F | I — skinless meat only by citrus/garlic tolerance; F |
| B08-04 | N — brown rice, mushrooms, sauté; H | I — oil/cheese and whole grain individual; H | N — whole grain, mushrooms, coarse garnish; H+P | I — vegetable-rich but rice/oil energy load; H | I — 1 cup dry rice controls carbohydrate load; H | I — low-sodium bouillon, cheese still determinant; H | N — nutmeg/mushroom/sauté not neutral; H | N — whole grain, asparagus, mushrooms; F | I — diverse whole-grain side by tolerance; F |
| B08-05 | N — pepper, garlic, sautéed mixed vegetables; H | I — puréed but sauté/spices individual; H | N — pepper/allium and roasted base; H+P | C — vegetable soup with only 2 tsp oil; H | C — no added sugar or concentrated starch; H | C — unsalted stock and no added salt; H | N — pepper, sage, nutmeg, garlic stimulate; H | N — allium/spinach mix despite purée; F | I — blended vegetables by personal tolerance; F |
| B08-06 | N — mustard, pepper, crust/sear; H | N — mayonnaise/cheese/crust and sear; H | N — fatty salmon, crust, mustard; H+P | I — salmon nutritious but cheese/mayo/oil energy-dense; H | C — minimal carbohydrate despite crumb; H | N — Dijon, Parmesan and 704 mg sodium/serving; H | N — mustard/pepper/crust stimulate; H | N — fatty fish, dairy, crumb crust; F | I — salmon/toppings only by tolerance; F |
| B08-07 | N — nut crust, pepper, sear; H | N — almond coating and pan-sear not gentle; H | N — nuts/flour crust and sear; H+P | I — lean breast but nuts/oil increase energy; H | I — flour coating modest but portion matters; H | I — added salt and coating prevent strict pass; H | N — nuts, garlic/onion powders, pepper; H | N — nut/flour crust and aromatics; F | I — chicken possible only by nut/spice tolerance; F |
| B08-08 | N — hot sauce, garlic, whole-grain crust; H | N — crisp coating/spices not gentle; H | N — drumsticks, flax, mustard/hot sauce; H+P | I — skinless but coating/oil spray energy uncertain; H | I — flour/flax coating needs portion control; H | N — mustard and 532 mg sodium/serving; H | N — hot sauce/paprika/pepper/garlic stimulate; H | N — seeds, crust, spice during flare; F | I — only by tolerance to coating/spice; F |
| B08-09 | N — cauliflower florets, crust, paprika; H | I — boiled first but cheese/crust individual; H | N — crucifer, crumb crust, cheese; H+P | I — vegetable side but oil/cheese/crumb add energy; H | I — small crumb load, portion still relevant; H | I — added salt/Parmesan prevent strict pass; H | N — lemon/paprika/crucifer may stimulate; H | N — crucifer florets and crumbs; F | I — cooked cauliflower only by tolerance; F |
| B08-10 | N — pepper and roasted chunks not soft purée; H | C — modest oil, tender baked vegetable; H | I — tender but fibrous chunks/pepper; H+P | C — vegetable side with 1 tbsp oil/4; H | C — no concentrated carbohydrate or sugar; H | I — added salt, otherwise simple; H | I — thyme/pepper may stimulate; H | N — beet fiber/chunks during flare; F | I — beet only by individual tolerance; F |
| B08-11 | N — citrus acid, zest, syrup; H | I — fat-free but concentrated citrus/honey; H | N — acid/syrup and intact fruit; H+P | N — honey/juice syrup is energy-dense; H | N — juice plus honey is concentrated sugar; H | C — negligible sodium/fat if optional liqueur omitted; H | N — citrus/zest strongly stimulate; H | N — acid and concentrated juice during flare; F | I — peeled citrus still depends on tolerance; F |
| B08-12 | N — baguette crust, berry pieces, nutmeg; H | I — baked low-fat custard but crust/berries individual; H | N — bread crust, berries and optional nuts; H+P | N — bread/sugar/oil breakfast is energy-dense; H | N — baguette plus sugar creates direct glycemic load; H | N — source reports 486 mg sodium/serving; H | N — nutmeg, crust, berry acidity stimulate; H | N — bread/berries/soy custard during flare; F | I — only by grain/berry/soy tolerance; F |

## Coverage and methodology

- 12 rows × 9 profiles = 108/108 populated entries.
- `A` не застосовано: жодна theoretical adaptation не підвищувала original.
- №4/№5п/НЯК flare оцінено суворо за texture, fiber, spice, acid і cooking
  method; №8/№9/№10 — за energy, carbohydrate і sodium determinants.
- Compatibility audit не змінює production compatibility і не є медичною
  рекомендацією.
