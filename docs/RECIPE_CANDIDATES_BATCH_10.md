# DIETA26 — кандидати рецептів, партія 10

Дата дослідження: 2026-07-25. Межа етапу 9S: лише research/audit, без
production-імпорту, ProductDefinition, source registry, catalog marker, schema,
code, UI, routes або PWA-змін.

## Gap analysis чинного каталогу

У production є 33 рецепти: 12 основних страв (36.4%), 6 супів (18.2%), 5
сніданків (15.2%), 4 десерти (12.1%), 3 гарніри (9.1%) і по 1 напою,
перекусу та випічці (по 3.0%). Окремої вегетаріанської основної страви немає:
серед основних страв 5 курячих і 7 рибних; за основою всього каталогу
співвідношення vegetarian/chicken/fish становить 21/5/7.

Крупи представлені вівсом, рисом і манкою, але майже немає простих
масштабованих зернових гарнірів. Овочі численні, проте окремих простих
овочевих гарнірів лише три; бобові у production практично відсутні. Фрукти,
молочні продукти й яйця представлені, але дорослих швидких сніданків і
домашніх перекусів мало. М’які/протерті текстури добре покривають 6 супів,
каші, пюре й десерти; рідких страв 7, тоді як більшість каталогу має звичайну
текстуру. Домінують варіння, запікання, тушкування та гриль; холодних/no-cook
позицій лише один smoothie і фруктова подача.

Приблизно 19 рецептів зручно готувати партіями; 26 мають прості обов’язкові
metric quantities, але piece, dry-volume, branch і unmeasured seasoning
залишаються повторюваними blockers. Для №4, №5п і НЯК-загострення є м’які
страви, але мало нових простих білкових сніданків; для №8/№9/№10 бракує
простих рослинних main/side; для №5/№12 і НЯК-ремісії бракує різноманітних
помірно складних vegetarian варіантів із прозорими тригерами.

Пріоритет Batch 10: точні дорослі сніданки, no-cook перекус, яйцеві білкові
страви, вегетаріанські main/side, зернова страва та batch-cooking. Це
research-пріоритет, а не медична рекомендація чи зміна taxonomies.

## Критерії пошуку й duplicate gate

Перевагу надано окремим canonical cards NHS Healthier Families із yield,
повним складом і методом. До нумерації URL, назву, базову формулу, функцію й
процес порівняно з 33 production recipes та Batch 01–09. Tracking parameters
не використовувалися. Exact URL matches і functional duplicates відсутні.

## Рівно 12 досліджених кандидатів

Усі cards відкрито напряму 2026-07-25. NHS Healthier Families класифіковано
`institutional_verified`. Endpoint `N/A` означає, що числовий safety endpoint
не наведений і не був доданий від себе.

| ID | Назва / категорія | Publisher / canonical URL | Yield / час | Прогалина | Source endpoint | Рішення / blocker |
| --- | --- | --- | --- | --- | --- | --- |
| B10-01 | Three bears breakfast / breakfast | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/three-bears-breakfast/) | serves 4; prep 5, cook 8 min | простий дорослий зерновий сніданок | porridge thickens; simmer 3–4 min; serve immediately; safety N/A | `accept_for_9t`: exact required amounts, yield and reproducible method |
| B10-02 | Easy overnight oats / breakfast | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/easy-overnight-oats/) | serves 4; prep 10 min; chill overnight | no-cook batch breakfast | refrigerate overnight; safety N/A | `accept_for_9t`: exact required amounts and four servings |
| B10-03 | Easy banana ice cream / dessert-snack | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/easy-frozen-banana-ice-cream/) | serves 4; prep 5 min; freeze ≥2 h | однокомпонентний домашній перекус | freeze ≥2 h/overnight; blend smooth and creamy; safety N/A | `accept_for_9t`: four measured pieces, exact yield and process |
| B10-04 | Super scrambled eggs / breakfast | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/super-scrambled-eggs/) | serves 4; prep 5, cook 10 min | швидкий білковий сніданок | grill 8–10 min; eggs set ≈1 min; no numeric egg endpoint | `hold_for_metric_data`: mushrooms are `2 handfuls`; pepper later `to taste` |
| B10-05 | Meat-free cottage pie / vegetarian main | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/meat-free-cottage-pie/) | serves 4; prep 20, cook 35 min | vegetarian batch-cooking main | boil mash ≈20 min; filling 15–20 min; grill 8–10 min until browned | `hold_for_metric_data`: vegetable/chicken stock branch; pepper quantity absent |
| B10-06 | Veg mix with cheese sauce / vegetarian main-side | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/veg-mix-with-cheese-sauce/) | serves 4; prep 15, cook 20 min | овочевий side/main і steaming | steam 5–6 + ≈5 min until cooked with slight crunch; sauce thickens | `hold_for_metric_data`: sugar snaps/beans and milk-type branches |
| B10-07 | Mediterranean potato tray bake / vegetarian main-side | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/mediterranean-potato-bake/) | serves 4; prep 10, cook 25 min | scalable one-tray vegetarian batch dish | 200°C/fan 180°C; 20 min until tender; optional pesto +5 min | `accept_for_9t`: exact mandatory amounts; measured vegetables/pesto are explicitly optional and representable |
| B10-08 | Roasted root veg with beetroot and cucumber dips / snack-side | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/roasted-root-veg-with-beetroot-and-cucumber-dips/) | serves 4; prep 20, cook 35 min | vegetable side і homemade snack | 200°C/fan 180°C; roast 20+15 min until tender; dips chilled | `hold_for_metric_data`: black pepper has no quantity; cumin has mutually exclusive tsp branch |
| B10-09 | Herby pasta with veg / vegetarian main | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/herby-pasta-with-veg/) | serves 4; prep 15, cook 15 min | vegetarian grain main | pasta 10–12 min until just tender; sauce hot/smooth | `hold_for_metric_data`: tomatoes are `3 handfuls`; sugar-snap/bean branch |
| B10-10 | Super savoury rice / grain side-main | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/super-mixed-veg-rice/) | serves 4; prep 10, cook 30 min | simple rice dish and batch cooking | simmer 15–20 min until rice tender | `hold_for_metric_data`: vegetable/chicken stock branch and extra water `if necessary` |
| B10-11 | Sweet potato chips with simple salsa / snack-side | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/sweet-potato-chips-with-salsa/) | serves 4; prep 15, cook 35 min | simple vegetable side/snack | 200°C/fan 180°C; roast 35–40 min until tender | `hold_for_metric_data`: red onion or four spring onions is a product/quantity branch |
| B10-12 | No-pastry mini mushroom quiches / snack-breakfast | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/no-pastry-mini-mushroom-quiches/) | serves 4; prep 20, cook 15 min | soft egg snack and batch portions | 180°C/fan 160°C, 15 min until risen/brown; cool 10 min | `hold_for_metric_data`: large pinches and `a few stems` are unsupported quantities |

## Source fidelity й importability

Source-authored units, pieces, optional flags, alternatives, process water,
temperature, time and endpoints are preserved in the source audit. Solid
volumes, handfuls, pinches, produce mass, missing water and branches were not
converted or resolved. Alternative suggestions outside the base formula were
not promoted into ingredients.

## Рішення 9S і shortlist 9T

- `accept_for_9t` (4): B10-01, B10-02, B10-03, B10-07.
- `hold_for_metric_data` (8): B10-04, B10-05, B10-06, B10-08, B10-09,
  B10-10, B10-11, B10-12.
- `reject_duplicate` (0).
- `reject` (0).

Shortlist майбутнього 9T точно дорівнює множині `accept_for_9t`: **B10-01,
B10-02, B10-03, B10-07**. Production IDs і slugs не створювалися. Це не
дозвіл на production-імпорт.

## Duplicate audit

Є 12 унікальних Batch IDs і 12 унікальних canonical URLs. Exact matches із
Batch 01–09 або production registry: 0. Functional duplicates: 0.
Three-bears/overnight oats відрізняються від production oatmeal рідиною,
fruit structure і no-cook process; egg candidates відрізняються від steamed
custard; meat-free cottage pie не має production vegetarian main аналога;
potato tray bake/root vegetables відрізняються від mashed potato і beet side.
Усередині Batch 10 тотожних формул немає.

Production-каталог лишається на 33 recipes; marker і schema не змінено.
