# DIETA26 — source audit рецептів Batch 07

Дата доступу: 2026-07-24. Усі 12 canonical pages відкрито напряму. Search
snippets не використано як evidence. Publisher для всіх — Mayo Foundation for
Medical Education and Research; сторінки мають відповідального institutional
publisher, byline та повну recipe card.

## Реєстр доступу й відтворюваності

| ID | Canonical URL | Авторство / дата на сторінці | Повнота card | Yield, time, endpoint | Source verdict |
| --- | --- | --- | --- | --- | --- |
| B07-01 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-oatmeal/rcp-20049931> | Mayo Clinic Staff; 2021-11-13 | title, 8 ingredients, directions, nutrition | serves 8; 350°F/30 min | access pass; duplicate fail |
| B07-02 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/banana-oatmeal-pancakes/rcp-20197673> | Mayo Clinic Staff; 2016-04-29 | 15 ingredients, directions, serving size | serves 4; 3 pancakes; timed griddle | access/yield pass; metric hold |
| B07-03 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/broccoli-cheddar-bake/rcp-20049747> | Mayo Clinic Staff; 2022-07-27 | 7 ingredients, water-bath directions | serves 6; 350°F ≈45 min; knife clean | access/yield pass; metric hold |
| B07-04 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/polenta-with-roasted-mediterranean-vegetables/rcp-20049695> | Mayo Clinic Staff; 2021-05-19 | complete vegetable/polenta card | serves 6; broil 5–8, bake 10+10 min | access/yield pass; metric hold |
| B07-05 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/hearty-chicken-bowl/rcp-20152940> | Healthy Living Program chef/dietitians; 2025-04-08 | title, quantities and multi-stage method visible | serves 4; chicken 165°F | access/yield/safety pass; metric/card-consistency hold |
| B07-06 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/french-country-chicken/rcp-20049778> | Mayo Clinic Staff; 2026-03-13 | complete ingredient and sauce method | serves 4; chicken 170°F | source pass; project reject |
| B07-07 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-roast-chicken/rcp-20049638> | Mayo Clinic Staff; 2019-06-14 | complete whole-bird card | serves 8; 20–25 min/lb, 165°F | full pass |
| B07-08 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/halibut-with-tomato-basil-salsa/rcp-20049671> | Mayo Clinic Staff; 2020-02-18 | complete 6-ingredient card | serves 4; 350°F 10–15 min; opaque by knife | full pass under source-authored fish endpoint |
| B07-09 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/broiled-white-sea-bass/rcp-20049750> | Mayo Clinic Staff; 2024-10-31 | complete 5-ingredient card | serves 2; 4-inch broiler distance, 8–10 min, opaque | full pass under source-authored fish endpoint |
| B07-10 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/mediterranean-fish-fillets/rcp-20125107> | Mayo Clinic Staff; 2024-10-02 | complete 9-ingredient foil card | serves 4; 1+3+3–6 min; springy | access/yield pass; metric/species hold |
| B07-11 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/poached-pears/rcp-20049694> | Mayo Clinic Staff; 2021-05-19 | complete 6-ingredient card | serves 4; gentle simmer ≈30 min | access/yield pass; metric hold |
| B07-12 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/lemon-pudding-cakes/rcp-20197725> | Healthy Living Program chef/dietitians; 2016-04-19 | complete 8-ingredient card | serves 6; 350°F 40–45 min; golden/firm tops | access/yield pass; metric hold |

## Ingredient-level normalization audit

Тут фіксуються лише дозволені точні операції: oz/lb→g, liquid measure→ml,
piece, °F→°C та явно використана частка. Solid cup→g не застосовано.

| ID | Exact conversions allowed | Source-native quantities that must remain | Blocker / ambiguity |
| --- | --- | --- | --- |
| B07-01 | 350°F→176.7°C | applesauce/sugar/oats in cups; egg alternatives | solid masses absent; already C04 identity |
| B07-02 | water/milk liquid cups→ml; 350°F absent | oats, two flours, yogurt in cups; banana/egg pieces | product-specific solid masses absent |
| B07-03 | water/milk/egg-substitute liquid measures→ml; 350°F→176.7°C | broccoli, onion, cheddar in cups | three shopping solids cannot be normalized |
| B07-04 | spinach 10 oz→283.4952 g; water→ml; 350°F→176.7°C | polenta 1½ cups; vegetables as sized pieces | polenta dry mass absent |
| B07-05 | chicken 8 oz→226.79616 g; stock→ml | vegetables/wild rice/walnuts in cups | solid masses and balsamic/cranberry card inconsistency |
| B07-06 | chicken 16 oz→453.59232 g; mushrooms 1/4 lb→113.39808 g; liquids→ml; 170°F→76.7°C | shallots as 4 pieces/≈4 tbsp; herb branch | wine is essential, not a conversion problem |
| B07-07 | chicken 4 lb→1814.36948 g; vinegar 1/2 cup→118.294 ml; 350°F→176.7°C | garlic piece, spoons, 8 sprigs; explicit rosemary alternatives | future import must choose, not combine, one rosemary branch |
| B07-08 | fish 16 oz→453.59232 g; 350°F→176.7°C | tomatoes as 2 pieces; herb/oil spoons | parenthetical tomato volume is descriptive, not extra quantity |
| B07-09 | fish 8 oz→226.79616 g; lemon juice tbsp→ml | garlic/herb blend spoons; pepper «to taste» note | spray and pepper are not invented shopping amounts |
| B07-10 | fish 16 oz→453.59232 g; liquids→ml | feta 1/4 cup; vegetable pieces | feta mass and fish species absent |
| B07-11 | orange juice 1 cup→236.588 ml; apple juice 1¼ cups→295.735 ml | 4 pears; raspberries 1/2 cup; spices/zest | raspberry mass absent |
| B07-12 | milk/lemon juice→ml; 350°F→176.7°C | sugar 3/4 cup; flour tbsp; egg pieces | sugar mass absent; no numeric custard core endpoint |

Cooking spray, water-bath water and water added only to prevent drying are process
materials, not purchasable ingredients. No storage claims were added where a page
did not state them.

## Duplicate/source registry audit

Canonical URLs were compared against production source records and Batch 01–06.
B07-01 exactly repeats Batch 01 C04 URL and recipe identity, so its only valid
decision is `reject_duplicate`. The other 11 URLs are unique. Similarity checks:
B07-07 vs B06-07 differs in cut, feta, marinade and roast method; B07-08/09/10
vs existing cod/sole cards differ in species, composition and method; B07-11 vs
B06-06 differs in fruit and poaching liquid; B07-12 has no prior custard-dessert
identity.

## Decision register

| Decision | IDs | Evidence basis |
| --- | --- | --- |
| `accept_for_9n` | B07-07, B07-08, B07-09 | canonical full card, exact yield, representable quantities, source-authored endpoint |
| `hold_for_metric_data` | B07-02, B07-03, B07-04, B07-05, B07-10, B07-11, B07-12 | at least one required shopping solid lacks author mass |
| `reject_duplicate` | B07-01 | exact prior URL and identity C04 |
| `reject` | B07-06 | integral alcohol/wine sauce and sauté direction |

There is exactly one primary decision per candidate. No import occurred.
