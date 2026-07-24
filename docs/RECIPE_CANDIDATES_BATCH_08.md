# DIETA26 — кандидати рецептів, партія 08

Дата дослідження: 2026-07-24. Межа етапу 9O: лише research/audit, без
production-імпорту, ProductDefinition, source registry, catalog marker, UI,
routes або PWA-змін.

## Відбір і duplicate gate

Перед нумерацією перевірено 26 production-рецептів і research Batch 01–07.
Повторні картки baked oatmeal, 6-grain cereal, creamy butternut squash soup,
Fish Veracruz, honey-crusted chicken, vanilla poached peaches, poached pears,
Mediterranean fish fillets, overnight oatmeal і sweet-potato soufflé відсіяно.
Фінальні B08-01…B08-12 мають нові canonical URL та recipe identity.

## Рівно 12 досліджених кандидатів

Усі canonical cards відкрито безпосередньо на Mayo Clinic. Publisher — Mayo
Foundation for Medical Education and Research; byline — Mayo Clinic Staff.
Часи prep/cook/total окремими полями сторінки не подані, тому нижче наведено
лише source-authored times із method; відсутні поля не вигадано.

| ID | Назва / категорія | Canonical URL | Yield / servings | Повний source-authored склад | Метод, температура, endpoint | Process / unmeasured | Duplicate finding | Рішення |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B08-01 | Baked chicken and wild rice / main | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-chicken-and-wild-rice-with-onion-and-tarragon/rcp-20049636) | serves 6; ≈1½ cups | 1 lb chicken breast; 1½ cups celery; 1½ cups pearl onions; 1 tsp tarragon; 2 cups broth; 3/4 cup white rice; 3/4 cup wild rice; 1½ cups white wine | chicken/vegetables ≈10 min; soak rice 30 min; covered 300°F bake 60 min; «tender» only | extra broth «if too dry» has no amount; no poultry core endpoint | distinct chicken-rice casserole | `reject` |
| B08-02 | Italian chicken and vegetable packet / main | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/italian-chicken-and-vegetable-packet/rcp-20135324) | serves 4; 1/2 packet | 8 oz chicken breast; 1 zucchini; 1 medium potato; 1 onion; 1 carrot; 1/2 cup mushrooms; 1 tsp garlic powder; 1 tsp Italian seasoning **or** oregano | two packets; 350°F, 45 min, until chicken and vegetables tender | cooking spray unmeasured; seasoning branch unresolved; no poultry core endpoint | distinct parchment-packet identity | `reject` |
| B08-03 | Roasted Cornish hen / main | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-cornish-hen/rcp-20197741) | serves 4; 4 oz | 2 lb Cornish hen; 1 orange; 2 garlic cloves; 1 tsp thyme; 1 tsp rosemary; 3/4 tsp kosher salt; 1/4 tsp pepper | 375°F, 30–45 min to 160°F; covered rest 10–15 min to 165°F; skin removed for serving | none; orange stuffing remains part of recipe | not whole balsamic chicken: species, citrus stuffing and rest endpoint differ | `accept_for_9p` |
| B08-04 | Brown rice pilaf / side | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/brown-rice-pilaf-with-asparagus-and-mushrooms/rcp-20049647) | serves 6; ≈1¼ cups | 1 tbsp oil; 1 cup brown rice; 3 cups water; 1 tsp bouillon; 1 small onion (≈1/2 cup); 1/2 lb mushrooms (≈2 cups); 1/8 tsp nutmeg; 1/2 lb asparagus (≈2 cups); 2 tbsp Swiss cheese; 1/2 cup parsley | sauté rice; covered simmer 30 min; add asparagus 5 min; cheese and garnish | extra water «as needed» is process water without amount | no production whole-grain pilaf | `hold_for_metric_data` |
| B08-05 | Roasted squash soup / soup | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-squash-soup/rcp-20049957) | serves 4; ≈2 cups | 1 small squash; 2 tsp oil; 1 cup celery; 1½ cups onion; 1½ cups spinach; 2 garlic cloves; 1 cup carrot; 4 cups stock; 1 tsp sage; 1/2 tsp nutmeg; 1 tsp pepper | squash 400°F/40 min; vegetables sautéed; simmer, purée, return to simmer | no process water; squash and chopped solid masses absent | differs from pumpkin, carrot and potato purées by squash/greens composition | `hold_for_metric_data` |
| B08-06 | Dijon Parmesan crusted salmon / main | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/dijon-parmesan-crusted-salmon/rcp-20197715) | serves 4; 4 oz | 1/4 cup Dijon; 2 tbsp mayonnaise; 1/4 cup Parmesan; 1/4 cup panko; 4 salmon fillets ×4 oz; 1/4 tsp salt; 1/4 tsp pepper; 2 tsp oil | sear 1 min; 375°F bake ≈6 min until flakes with fork | no process water; cheese/panko solid cups lack mass | first salmon fillet identity; not cod/sole/halibut/sea bass | `hold_for_metric_data` |
| B08-07 | Almond crusted chicken / main | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/almond-crusted-chicken/rcp-20197655) | serves 4; 1 breast | 3/4 cup almonds; 1/2 cup flour; 1 tsp thyme; 1 tsp onion powder; 1 tsp garlic powder; 1/2 tsp salt; 1/2 tsp pepper; 1/2 cup milk; 4 breasts ×4 oz; 1 tbsp oil | coat, pan-sear both sides, then 400°F bake ≈10 min to 165°F | cooking spray unmeasured; almond/flour masses absent | unique nut crust; no production equivalent | `hold_for_metric_data` |
| B08-08 | Crispy baked chicken legs / main | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/crispy-baked-chicken-legs/rcp-20166398) | serves 5; 2 legs | 1/2 cup buttermilk; 1/4 cup Dijon; 3 garlic cloves; 1 tsp hot sauce; 10 skinless legs; spray; 1/2 cup whole-wheat flour; 1/4 cup flax; 1½ tsp paprika; 1 tsp thyme; 1 tsp baking powder; 2 tbsp sage; pepper to taste | marinate 30 min–8 h; rack-bake 425°F 40–50 min to 165°F | spray and pepper unmeasured; drumstick mass absent | distinct cut/coating; not roasted breast or whole bird | `hold_for_metric_data` |
| B08-09 | Parmesan roasted cauliflower / side | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/parmesan-roasted-cauliflower/rcp-20197731) | serves 6; 1/2 cup | 1/2 cup panko; 1/4 cup Parmesan; 2 tbsp oil; 1 tsp lemon zest; 1 tsp basil; 1/4 tsp paprika; 1/4 tsp salt; 3 cups cauliflower | boil cauliflower 3 min; 375°F bake ≈15 min to light-brown crust | pot water and cooking spray are process-only; solid masses absent | not cauliflower mash: intact florets and crumb crust | `hold_for_metric_data` |
| B08-10 | Thyme roasted beets / side | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/thyme-roasted-beets/rcp-20197766) | serves 4; 1/2 cup | 2 medium golden **or** red beets; 1 tbsp oil; 1 tsp thyme; 1/4 tsp salt; 1/4 tsp pepper | foil-bake 400°F/40 min until tender; peel/chunk; roast 5–10 min until hot | explicit beet variety branch; no hidden process ingredient | no beet side or same roasted identity | `accept_for_9p` |
| B08-11 | Orange slices with citrus syrup / dessert | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-slices-with-citrus-syrup/rcp-20049616) | serves 4; ≈1 orange with syrup | 4 oranges; zest of 1 orange; 1½ cups orange juice; 2 tbsp honey; optional 2 tbsp orange liqueur; 4 mint sprigs | blanch zest 1 min; juice/honey syrup ≈5 min; zest 3–5 min; chill up to 3 h | water «to cover» and cold plunge water are process water; liqueur is measured optional; mint measured garnish | fruit-syrup dessert differs from applesauce and rice pudding | `accept_for_9p` |
| B08-12 | Baked blueberry French toast / breakfast | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-blueberry-french-toast/rcp-20049934) | serves 5; 2 slices | 12-inch baguette; 4 egg whites; 1 cup soy milk; 1/4 tsp nutmeg; 1 tsp vanilla; 3/4 cup blueberries; 4 tbsp brown sugar; 1 tbsp oil; optional 1/4 cup pecans | cut 10 slices; soak ≥8 h; 400°F bake ≈20 min until berry liquid bubbles | cooking spray unmeasured; bread/berry/optional pecan masses absent; no centre-set egg endpoint | unique breakfast casserole, not oatmeal | `hold_for_metric_data` |

## Source fidelity й дозволені перерахунки

- Дозволено лише `1 lb = 453.59232 g`, `1 oz = 28.34952 g`,
  `1 US cup = 236.588 ml` для рідин і точне `(°F−32)×5/9`.
- B08-03: 2 lb hen → 907.18464 g; 160°F → 71.1°C, 165°F → 73.9°C.
- B08-06: salmon 16 oz → 453.59232 g. B08-07: chicken 16 oz →
  453.59232 g. B08-02: chicken 8 oz → 226.79616 g.
- Solid cups, piece masses and density conversions не виконувалися. Process
  water, cooking spray, `to taste`, garnish та optional ingredient збережено
  окремо й не перетворено на вигадані shopping amounts.

## Рішення 9O

- `accept_for_9p` (3): B08-03, B08-10, B08-11.
- `hold_for_metric_data` (7): B08-04, B08-05, B08-06, B08-07, B08-08,
  B08-09, B08-12.
- `reject_duplicate` (0).
- `reject` (2): B08-01, B08-02 — chicken card не має достатнього
  source-authored food-safety endpoint; B08-01 також містить integral wine.

## Unresolved blockers

- author masses для dry rice, crumbs, flour, nuts, chopped vegetables і berries;
- mass основного продукту для drumsticks та squash;
- unresolved ingredient branches B08-02/B08-10;
- source-authored poultry endpoint B08-01/B08-02 і egg-centre endpoint B08-12;
- unmeasured process liquid/spray там, де це прямо зазначено.

Production-каталог лишається на 26 рецептах; Batch 08 не імпортовано.
