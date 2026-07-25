# DIETA26 — кандидати рецептів, партія 12

Дата дослідження: 2026-07-25. Межа етапу 9W: лише
research/documentation. Production-каталог, ProductDefinition, source
registry, schemas, code, tests, UI, persistence, configuration та
dependencies не змінювалися.

## Початкова контрольна точка

- Гілка `master`; HEAD `2eae86fa96cd42a711c9f0f5e23657a565d6ad2e`,
  `feat: add eleventh production recipe batch`; дерево було чистим.
- Production: 40 recipes; Batch 11 = рівно B11-01…B11-03; compatibility
  Batch 11 = 27/27, total = 360/360.
- Marker `production-catalog-2026-07-25-batch-11`; app/shopping persistence
  schema v1.
- Дев’ять `hold` Batch 11 не імпортовано; adaptations Batch 11 не створено.
  Research Batch 12 і production-імпорт до 9W не починалися.

## Gap analysis 40 production recipes

Фактичний розбір `productionRecipes`, а не перенесення старого підсумку:

| Категорія | Кількість | Частка |
| --- | ---: | ---: |
| main | 13 | 32.5% |
| breakfast | 8 | 20.0% |
| soup | 6 | 15.0% |
| dessert | 5 | 12.5% |
| side | 5 | 12.5% |
| snack | 1 | 2.5% |
| drink | 1 | 2.5% |
| bakery | 1 | 2.5% |

За основою страви: vegetarian/chicken/fish = **28/5/7**. Серед 13 main:
7 fish, 5 chicken і лише 1 vegetarian. Як окремі protein determinants:
fish — 7 recipes, chicken — 5, egg-led — 2; dairy трапляється у 21 recipe,
але часто не є основним білком. Legume-, tofu- та інші soy-led production
recipes — **0**. Отже plant-protein main лишається головною структурною
прогалиною, попри велику загальну кількість vegetarian страв.

| Профіль | compatible | individual_tolerance | not_compatible |
| --- | ---: | ---: | ---: |
| №4 | 5 | 9 | 26 |
| №5 | 10 | 23 | 7 |
| №5п | 0 | 16 | 24 |
| №8 | 14 | 21 | 5 |
| №9 | 11 | 21 | 8 |
| №10 | 20 | 10 | 10 |
| №12 | 8 | 14 | 18 |
| НЯК — загострення | 0 | 11 | 29 |
| НЯК — ремісія | 3 | 37 | 0 |

Усі 40 × 9 = 360 клітинок заповнені. №5п і НЯК-загострення справді не
мають жодного `compatible`. Категорії з 0–2 recipes: snack, drink і bakery
по 1; невідомих production-категорій немає. Надмірно повторюються fish/
chicken baked mains, oats breakfasts, potato dishes, blended root-vegetable
soups і dairy-containing formulas. Відсутні production legumes, tofu,
quinoa та повноцінний plant-protein main; snack, drink і neutral bakery
лишаються одиничними.

## Рівно 12 нових кандидатів

| ID | Source title / робоча назва | Publisher / canonical URL | Категорія | Yield / час | Endpoint | Рішення |
| --- | --- | --- | --- | --- | --- | --- |
| B12-01 | Indian Lentils and Pasta / Індійська сочевиця з дрібною пастою | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/indian-lentils-and-pasta/> | vegetarian main | 6; 10 + 45 = 55 min; 1 cup (252 g) | lentils 25 min; pasta ≈10 min until tender | `hold` — dry lentils, pasta й cilantro задані solid-volume; garlic та pasta мають branches |
| B12-02 | Lentil Taco Filling / Сочевичне наповнення для тако | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/lentil-taco-filling/> | vegetarian main | 8; 10 + 30 = 40 min; 1/4 cup (71 g) | lentils tender 20–30 min; uncovered 5–10 min until thick | `hold` — unmeasured extra water plus garlic, herb and broth branches |
| B12-03 | Vegetarian Tofu Enchiladas / Вегетаріанська енчілада з тофу | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/vegetarian-tofu-enchiladas/> | vegetarian main | 8; 30 + 30 = 60 min; 1 piece (233 g) | tortillas 250°F/10 min; filled dish 350°F/≈30 min; rest 5 min | `hold` — tofu package range, sauce branch і three mandatory solid-volume toppings |
| B12-04 | Black Bean Soup / Суп із чорної квасолі | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/black-bean-soup/> | vegetarian soup-main | 12; 15 + 45 = 60 min; 1 cup (255 g) | covered 20 min; after seasoning another 10 min, serve hot | `hold` — bean/cilantro solid volumes, garlic/lime branches and hot sauce “to taste” |
| B12-05 | Southwestern Stuffed Potatoes / Картопля з квасолею, кукурудзою та сальсою | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/southwestern-stuffed-potatoes/> | vegetarian main | 4; 5 + 10 = 15 min; 1 half (250 g) | potato microwaved 8–10 min until fork-tender; filling heated 2–3 min | `hold` — beans, salsa, corn and cheese are mandatory solid-volume quantities; cheese has branch |
| B12-06 | Apple Sandwiches / Яблучні сендвічі з арахісовою пастою | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/apple-sandwiches/> | snack | 2; prep/total 10 min; 1/2 apple (110 g) | cut 12 slices, assemble six pairs; no cooking | `accept` — exact piece/tbsp formula, authored yield and reproducible assembly fit schema unchanged |
| B12-07 | Baked Cauliflower Tots / Запечені кульки з цвітної капусти | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/baked-cauliflower-tots/> | snack-side | 3; 10 + 20 = 30 min; 5 tots (110 g) | ≈15 pieces; 400°F/20 min until cooked through | `hold` — cauliflower and cheese are solid-volume only; preparation surface includes unmeasured spray branch |
| B12-08 | Summer Breeze Smoothie / Літній смузі з полуницею та ананасом | MedlinePlus, NLM; NHLBI / <https://medlineplus.gov/recipes/summer-breeze-smoothie/> | drink | 3; total 5 min; 1 cup | blend until smooth | `hold` — yogurt and crushed pineapple are cup-only without source mass; schema cannot retain solid/semi-solid volumes |
| B12-09 | Classic Sandwich Bread / Класичний хліб для сендвічів | King Arthur Baking, PJ Hamel / <https://www.kingarthurbaking.com/recipes/classic-sandwich-bread-recipe> | bakery | 1 loaf; prep 12, bake 30–40, total 2 h 42 min | rise to 1 inch above pan; 350°F; 190°F centre; cool on rack | `hold` — water is 113–152 g and butter/oil plus milk-fat branches prevent one source-original formula |
| B12-10 | Stovetop Quinoa / Кіноа на плиті | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/stovetop-quinoa/> | side | 4; 5 + 25 = 30 min; 3/4 cup (161 g) | simmer 12 min; rest 5–10 min until absorbed/desired texture | `hold` — dry quinoa is one solid cup with no source mass |
| B12-11 | Baked Tomatoes with Cheese / Запечені помідори з сиром | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/baked-tomatoes-with-cheese/> | side | 4; 5 + 10 = 15 min; 2 slices (99 g) | 400°F, 5–10 min until cheese bubbles and browns | `hold` — cheese is solid-volume and open type; garlic form branch is unresolved |
| B12-12 | Veggie Skillet Eggs / Яйця з овочами на пательні | MedlinePlus, NLM; Food Hero / <https://medlineplus.gov/recipes/veggie-skillet-eggs/> | breakfast-main | 6; 5 + 5 = 10 min; 1 wedge (139 g) | vegetables soft; eggs set ≈6 min; cut six wedges | `hold` — herb, garlic, cheese and mixed-vegetable branches plus solid-volume vegetables |

## Рішення і shortlist

- `accept` (1): **B12-06**.
- `hold` (11): B12-01…B12-05, B12-07…B12-12.
- `reject` (0).

Shortlist точно дорівнює множині accepts:

| ID | Source / українська назва | Yield / endpoint | Чому schema достатня | Майбутня категорія / орієнтовно нові ProductDefinition | Головні compatibility limitations |
| --- | --- | --- | --- | --- | --- |
| B12-06 | Apple Sandwiches / Яблучні сендвічі з арахісовою пастою | 2 servings; six assembled pairs, no cook | `piece` + exact `tbsp`; baseServings 2; no range, branch, invented mass or adaptation | snack; орієнтовно 2 нові (apple, raisins), peanut butter може бути reused | raw peel/fibre, nuts, fat and carbohydrate load; flare/№4/№5п unsuitable |

ProductDefinition не створювалися; оцінка `2` є planning estimate, а не
production-рішення. Production-імпорт Batch 12 потребує окремого завдання.

## Duplicate audit

Є 12 унікальних Batch IDs, canonical URLs і recipe identities. Порівняно з
40 production recipes, source registry та research Batch 01–11:

- exact URL, redirect, mirror, renamed prior candidate і same-card match: 0;
- B12-01/B12-02 — lentil pasta/filling, відмінні від bean-pasta B11-11/12;
- B12-03 — layered tofu enchilada, не baked/marinated tofu B11-04;
- B12-04 — intact black-bean/lime soup, не vegetable/minestrone soups;
- B12-05 — microwave potato with bean-corn filling, не baked Mediterranean
  potato main або spiced wedges;
- B12-06 — raw apple/peanut sandwich, не applesauce, baked apple or crumpet;
- B12-07 — bound cauliflower pieces, не cauliflower mash;
- B12-08 — strawberry-pineapple-yogurt drink, не production blueberry
  smoothie; formula and fruit identity differ;
- B12-09 — yeast sandwich loaf, не muffins or prior oatmeal bakes;
- B12-10 — plain simmered quinoa, не prior quinoa salad;
- B12-11 — tomato slices baked under cheese, не tomato-cheese crumpet;
- B12-12 — vegetable skillet egg wedges, не steamed custard or hard-cooked
  egg.

Production count лишився 40; marker — Batch 11; persistence schema — v1.
Batch 13 не розпочато.
