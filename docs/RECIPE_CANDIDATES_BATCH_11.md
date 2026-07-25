# DIETA26 — кандидати рецептів, партія 11

Дата дослідження: 2026-07-25. Межа етапу 9U: лише research/documentation,
без production-імпорту, ProductDefinition, source registry, schema, code, UI,
tests, persistence, routes або PWA-змін.

## Gap analysis чинного каталогу

Production-каталог містить рівно 37 рецептів: 13 main (35.1%), 7 breakfast
(18.9%), 6 soup (16.2%), 5 dessert (13.5%), 3 side (8.1%) і по 1 snack,
drink та bakery (по 2.7%). Серед 13 main є 7 рибних, 5 курячих і лише 1
вегетаріанський; за основою всього каталогу співвідношення
vegetarian/chicken/fish становить 25/5/7. Яйце є основою лише одного
production-рецепта; 21 рецепт містить молочний компонент, 15 позначені
`lactose_free`, 1 має optional lactose.

Структурне покриття дев’яти профілів повне: 37 × 9 = 333/333. Розподіл
`compatible / individual_tolerance / not_compatible` за профілями:

| Профіль | C | I | N |
| --- | ---: | ---: | ---: |
| №4 | 5 | 9 | 23 |
| №5 | 10 | 20 | 7 |
| №5п | 0 | 15 | 22 |
| №8 | 13 | 19 | 5 |
| №9 | 10 | 20 | 7 |
| №10 | 17 | 10 | 10 |
| №12 | 6 | 14 | 17 |
| НЯК — загострення | 0 | 10 | 27 |
| НЯК — ремісія | 2 | 35 | 0 |

Каталог переобтяжений рибними/курячими main і вівсяними сніданками. Бобові,
тофу та булгур у production відсутні; окремих cooked vegetable sides лише
три. Домінують запікання, варіння, тушкування й гриль; немає hard-cooking
eggs, tofu baking/scramble, dry-roasted pulse snack або bulgur pilaf.
Приблизно 22 рецепти придатні до batch cooking, але більшість таких позицій —
супи, poultry/fish mains і каші. Після Batch 10 лишилися прогалини:
vegetarian main, вимірюваний pulse main/snack, простий grain side, cooked
vegetable side та недубльований білковий сніданок.

Пошуковий пріоритет Batch 11: прості рослинні main/side; бобові й tofu;
зернові, відмінні від імпортованих каш; exact cooked vegetables; домашній
вимірюваний snack; batch-cooking soup/main. Це research-пріоритет, не медична
рекомендація.

## Критерії пошуку й duplicate gate

До фіналізації кожну canonical card безпосередньо відкрито та порівняно з 37
production recipes, усіма кандидатами Batch 01–10, source registry,
hold/reject records і normalized URLs. Перевагу надано MedlinePlus/National
Library of Medicine, Food Hero / Oregon State University Extension,
NHLBI та University of Maine Cooperative Extension. Search snippets і
collection pages не є evidence.

## Рівно 12 досліджених кандидатів

| ID | Source title / робоча назва / категорія | Publisher / canonical URL | Yield / час | Endpoint | Рішення / точна причина |
| --- | --- | --- | --- | --- | --- |
| B11-01 | Roasted Parsnips and Carrots / Запечені пастернак і морква / side | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/roasted-parsnips-and-carrots/) | 6 servings; prep 5, cook 30, total 35 min | 400°F; 10–15 + 10–15 min, tender and golden | `accept`: exact yield, two exact masses, measured oil/seasonings and reproducible endpoint |
| B11-02 | Potato Wedges / Картопляні часточки зі спеціями / side-snack | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/potato-wedges/) | 8 servings; prep 10, cook 30, total 40 min | 450°F, 30 min; fork test noted | `accept`: 3 measured pieces, exact seasoning formula, yield and authored bake endpoint |
| B11-03 | Perfect Hard-Cooked Eggs / Яйце, зварене круто / breakfast-side | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/perfect-hard-cooked-eggs/) | 1 serving; prep 5, cook 20, total 25 min; serving 1 egg (50 g) | full boil; covered rest 9/12/15 min by size; immediate cooling | `accept`: yield and serving size resolve 1 egg; exact size-time branch, cooling and storage are reproducible |
| B11-04 | Baked Tofu / Запечений маринований тофу / vegetarian main | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/baked-tofu/) | 6 servings; prep 60, cook 30, total 90 min; 3 oz (92 g) | marinate ≥30 min; 350°F ≈30 min until firm/lightly browned | `hold`: mutually exclusive soy-honey/soy-lime marinades plus vinegar, sweetener and oil branches prevent one source-original formula |
| B11-05 | Tofu Scramble / Скрембл із тофу та шпинатом / breakfast-main | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/tofu-scramble/) | 5 servings; prep 10, cook 10, total 20 min; 1 cup (206 g) | vegetables tender 5–7 min; tofu heated through | `hold`: mandatory onion/bell pepper are dry-volume only and garlic has clove/powder branch |
| B11-06 | Mushroom Bulgur Pilaf / Булгур із грибами та шпинатом / grain side-main | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/mushroom-bulgur-pilaf/) | 6 servings; prep 10, cook 45, total 55 min; 2/3 cup (159 g) | covered 15–20 min until bulgur tender/liquid absorbed | `hold`: bulgur, mushrooms and spinach have only solid-cup quantities; broth is “any type” |
| B11-07 | Savory Oatmeal / Несолодка вівсянка з сиром і овочами / breakfast | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/savory-oatmeal/) | 5 servings; prep 15, cook 30, total 45 min; 1/2 cup (142 g) | simmer 25–30 min until liquid absorbed and oats tender | `hold`: oats, cheese, onion and tomato are solid-volume only; milk is nonfat/1% branch |
| B11-08 | Veggie Stew / Овочеве рагу / vegetarian main-side | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/veggie-stew/) | 8 servings; prep 15, cook 30, total 45 min; 1 cup (176 g) | covered slow simmer 30 min until carrot/potato tender | `hold`: broth is “any type” and source requires unmeasured extra broth/water if dry |
| B11-09 | Dry Roasted Garbanzo Beans / Сухо запечений нут / snack | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/dry-roasted-garbanzo-beans/) | 8 servings; prep 10, cook 30, total 40 min; 1/2 cup (108 g) | 400°F, 30–40 min until crisp/brown; cool | `hold`: mandatory cooking spray is unmeasured and garlic has powder/clove branch |
| B11-10 | Roasted Asparagus / Запечена спаржа / side | [MedlinePlus, NLM; Food Hero recipe](https://medlineplus.gov/recipes/roasted-asparagus/) | 6 servings; prep 10, cook 15, total 25 min; 1/2 cup (123 g) | 400°F, 12–15 min until lightly browned | `hold`: mandatory salt and pepper are one unquantified “dash” |
| B11-11 | Pasta with Garlic Spinach and White Beans / Паста зі шпинатом і білою квасолею / vegetarian main | [University of Maine Cooperative Extension](https://extension.umaine.edu/food-health/recipes/pasta-with-garlic-spinach-and-white-beans/) | 8 servings; serving 1 cup; times not stated | pasta per package; garlic 1–2 min; spinach wilted; combined hot | `hold`: oil type branch, garlic 4–6-clove range and 5 cups spinach lack one exact scalable formula |
| B11-12 | Minestrone Soup / Суп мінестроне з квасолею / soup-main | [University of Maine Cooperative Extension](https://extension.umaine.edu/food-health/recipes/minestrone-soup/) | 8 servings; serving 1 cup; cook 20–25 min; prep/total not stated | covered boil, then covered low simmer 20–25 min | `hold`: 1/2 cup dry pasta has no mass and extra water “if needed” is unmeasured |

## Рішення 9U і shortlist

- `accept` (3): B11-01, B11-02, B11-03.
- `hold` (9): B11-04, B11-05, B11-06, B11-07, B11-08, B11-09, B11-10,
  B11-11, B11-12.
- `reject` (0).

Shortlist наступного можливого production-етапу точно дорівнює множині
accepts: **B11-01, B11-02, B11-03**. B11-01 закриває exact root-vegetable
side, B11-02 — вимірюваний домашній potato side/snack з іншою технологією,
B11-03 — недубльовану одноінгредієнтну egg technique. Це не дозвіл на імпорт.

## Duplicate audit

Є 12 унікальних Batch IDs і 12 унікальних normalized canonical URLs. Exact
URL, redirect, mirror, prior hold/reject і same-card matches із Batch 01–10
та production registry: **0**. Exact/functional duplicates усередині Batch
11: **0**.

Найближчі перетини зафіксовано, але вони не тотожні:

- B11-01 перетинається з B10-08 і production B10-07 за roasting/root
  vegetables; відмінність — лише parsnip/carrot, exact mass і сухе
  seasoning без dips/potato/nuts.
- B11-02 перетинається з B10-11 і production B10-07 за potato wedges/tray;
  відмінність — baking potato зі шкіркою, п’ять exact dry seasonings і
  відсутність salsa/інших овочів.
- B11-03 перетинається з production steamed egg custard і B10-04/B10-12;
  відмінність — ціле яйце у шкаралупі, hot-water rest і cooling/storage.
- B11-06/B11-07 перетинаються з кашами лише за зерном; bulgur pilaf і savory
  steel-cut oats мають інші рідину, garnish і endpoint.
- B11-08/B11-12 перетинаються з production vegetable soups; intact stew та
  bean-pasta minestrone не є blended carrot/pumpkin/potato soups.
- B11-11 близький до B10-09/B09-08 за pasta, але spinach/white-bean formula
  створює окремий pulse main.

Production-каталог лишився на 37 recipes; marker —
`production-catalog-2026-07-25-batch-10`, persistence schema — v1.
