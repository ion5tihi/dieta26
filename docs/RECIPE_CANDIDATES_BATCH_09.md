# DIETA26 — кандидати рецептів, партія 09

Дата дослідження: 2026-07-24. Межа етапу 9Q: лише research/audit, без
production-імпорту, ProductDefinition, source registry, catalog marker, UI,
routes або PWA-змін.

## Gap analysis чинного каталогу

У production є 29 рецептів: 12 основних страв, 6 супів, 5 сніданків, 3
гарніри й 3 десерти. Окремих категорій напоїв, перекусів і випічки немає.
Основні страви переважно побудовані навколо птиці та риби; вегетаріанські
основні страви, цільнозернові гарніри й страви без термообробки представлені
слабко. М’які та пюреподібні страви й супи вже мають помітне покриття, зокрема
потенційно релевантне для столу №5п, тому новий batch не дублює цей сегмент.
Для НЯК у ремісії каталог має окремі потенційно придатні страви, але мало
простих рослинних варіантів із явно видимими індивідуальними тригерами.
Повторюються запікання, тушкування птиці/риби й супи; недопредставлені
змішування без нагрівання, короткий гриль, салати та невеликі домашні
перекуси.

Batch 09 тому охоплює 3 напої, 4 перекуси/випічки, 3 вегетаріанські основні
страви, 1 зерновий салат і 1 фруктовий десерт. Це research-пріоритет, а не
медична рекомендація і не зміна production-таксономії.

## Duplicate gate

Перед нумерацією URL, назву, основний склад, функціональний тип і метод кожної
картки порівняно з 29 production-рецептами та research Batch 01–08. Точних URL
і функціонально тотожних рецептур без кращих даних не знайдено. Найближчі
аналоги документовано в кожному рядку; жоден не перетинає поріг
`reject_duplicate`.

## Рівно 12 досліджених кандидатів

Усі canonical cards відкрито безпосередньо 2026-07-24. NHS Healthier Families
є institutional government health service; Mayo Clinic — institutional
medical source. Склад подано у вихідному порядку, без dry-volume-to-mass
перерахунків і без вибору одного варіанта з авторської гілки.

| ID | Назва / категорія | Canonical URL | Yield / час | Повний source-authored склад | Метод, температура, endpoint | Process / unmeasured / duplicate finding | Рішення |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B09-01 | Blueberry and banana smoothie / drink | [NHS](https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-smoothie/) | serves 4; prep 5 min; total не подано | 75 g blueberries (fresh or frozen); 2 small ripe bananas; 400 ml semi-skimmed milk; 0.5 tsp vanilla extract | blend a few seconds; serve at once; temperature and safety endpoint N/A | no process water; source note permits omission of vanilla, but base list measures it; distinct first production drink | `accept_for_9r` |
| B09-02 | Pizza crumpets / snack | [NHS](https://www.nhs.uk/healthier-families/recipes/pizza-crumpets/) | serves 4; prep 5 min; cook 5 min | 4 crumpets; 4 tbsp tomato purée; 4 tomatoes; 2 tsp dried mixed herbs; 40 g reduced-fat hard cheese; 1 pinch black pepper | grill underside ≈2 min; topped side 2 min; cheese ≈1 min until melted and bubbling; safety endpoint N/A | optional substitution/add-on notes are not base ingredients; distinct crumpet snack, not a production main pizza | `accept_for_9r` |
| B09-03 | Blueberry and banana muffins / bakery-snack | [NHS](https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-muffins/) | makes 8; prep 10 min; cook 25 min; method says 25–30 min | 125 g lower-fat spread; 2 tbsp semi-skimmed milk; 1 tsp vanilla; 2 eggs; 1 banana; 50 g apple purée; 100 g self-raising flour; 1 tsp mixed spice; 50 g soft brown **or** light muscovado sugar; 75 g dried blueberries; 75 g oats | 180°C / fan 160°C; bake 25–30 min until firm and golden; cool on rack; egg is baked in matrix, source endpoint is visual | process water only in optional homemade-purée note; unresolved sugar product branch; distinct baked snack, not oatmeal or French toast | `hold_for_metric_data` |
| B09-04 | Warm bananas and yoghurt / dessert | [NHS](https://www.nhs.uk/healthier-families/recipes/warm-bananas-and-yoghurt/) | serves 4; prep 5 min; cook 3 min | 20 g low-fat spread; 4 ripe bananas; zest and juice of 1 orange; 4 tbsp low-fat Greek-style yoghurt | medium-low fry 2 min; add juice 30–40 sec; divide and top; safety endpoint N/A | no process water or hidden garnish; distinct warm fruit dessert, not applesauce or citrus syrup | `accept_for_9r` |
| B09-05 | Creamy hummus dip with pitta and vegetable sticks / snack | [NHS](https://www.nhs.uk/healthier-families/recipes/creamy-hummus-dip-with-pitta-bread-and-vegetable-sticks/) | serves 1; prep 10 min; total not stated | 2 heaped tbsp tinned chickpeas; juice 1/2 lemon; 1 tbsp low-fat Greek-style yoghurt; 1 tbsp olive oil; 1/4 tsp paprika (or to taste); 1/4 tsp cumin (or to taste); 1 garlic clove; 1 large wholemeal pitta; 1 small carrot; 1 celery stick | blend until smooth; serve with pitta and sticks; refrigeration note allows preparation the previous evening; endpoint N/A | “heaped” chickpea volume and two `or to taste` branches cannot be normalized exactly; lunchbox extras excluded; no production hummus/dip | `hold_for_metric_data` |
| B09-06 | Veggie spag bol / main | [NHS](https://www.nhs.uk/healthier-families/recipes/veggie-spag-bol-recipe/) | serves 4; prep 20 min; cook 35 min | 300 g frozen vegetarian mince; 1 onion; 2 garlic cloves; 1 tsp red **or** green chilli; 2 celery sticks; 1 carrot; 1 aubergine; 1 stock cube + 400 ml water; 1 can chopped tomatoes; 2 tsp herbs; 2 tbsp purée; 200 g mushrooms; 250 g wholemeal spaghetti; 1 pinch pepper | bring sauce to boil; partially covered simmer 25–30 min; pasta 10–12 min or pack directions | extra water “if needed” is unmeasured process water; tomato can has no mass; chilli colour branch retained; differs from production poultry/fish mains | `hold_for_metric_data` |
| B09-07 | Vegetable jalfrezi / main | [NHS](https://www.nhs.uk/healthier-families/recipes/vegetable-jalfrezi/) | serves 4; prep 20 min; cook 40 min | 2 tsp oil; 2 onions; 1 apple; 1 garlic clove; 2 tbsp jalfrezi paste; 1 carrot; 1 green pepper; 400 g tomatoes; 3 handfuls cauliflower; 410 g chickpeas in water, drained; 300 ml vegetable **or** chicken stock; 180 g brown rice; 50 g peas; optional 2 tbsp coriander; 4 tbsp yoghurt; 1 pinch pepper | sauté 3–4 min; simmer 25–30 min; rice ≈30 min; peas 2–3 min; leftovers cool quickly, refrigerate ≤3 days and reheat thoroughly | extra stock/water “if needed”; cauliflower handfuls and drained chickpea mass unresolved; stock branch and optional coriander explicit; unique pulse curry | `hold_for_metric_data` |
| B09-08 | Pasta ratatouille bake / main | [NHS](https://www.nhs.uk/healthier-families/recipes/pasta-ratatouille-bake/) | serves 4; prep 20 min; cook 45 min | 200 g macaroni; 1 tbsp olive oil; 2 onions; 1 garlic clove; 1 tsp dried **or fresh** oregano; 1 tsp dried **or fresh** basil; 4 tomatoes; 4 courgettes; 200 g green beans (fresh, frozen or canned); 125 ml vegetable **or** chicken stock; 25 g vegetarian hard cheese; 1 pinch pepper | 180°C / fan 160°C; pasta per pack; vegetables simmer 5 min; bake 30–35 min; endpoint N/A | pasta process water unmeasured; herb-form, bean-form and stock branches retained; distinct vegetarian pasta bake | `hold_for_metric_data` |
| B09-09 | Quinoa salad / grain salad-side | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/quinoa-salad/rcp-20125126) | serves 4; serving ≈2 cups; stage times 10 + 5 min; prep/total absent | 1 cup quinoa; 2 cups water; juice 1 lemon (≈2 tbsp); 1 garlic clove; 1/4 tsp pepper; 2 tbsp olive **or** canola oil; 1 cucumber; 1 pint cherry tomatoes; 1/3 cup parsley; 1/4 cup red onion; 1/2 cup reduced-fat feta | boil, covered simmer ≈10 min until tender; stand covered 5 min; cool; mix | water is measured recipe liquid; dry quinoa, tomato pint and chopped solid cups lack author masses; oil branch explicit; no production quinoa salad | `hold_for_metric_data` |
| B09-10 | Green smoothie / drink | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/green-smoothie/rcp-20049958) | serves 4; serving 6 fl oz; times absent | 1 banana; juice 1 lemon (≈4 tbsp); 1/2 cup strawberries; 1/2 cup other berries such as blackberries or blueberries; 2 oz spinach (≈2 cups); mint to taste; 1 cup cold water **or ice** | blend or juice to purée; endpoint N/A | solid berry cups, mint to taste and water/ice branch unresolved; differs from B09-01 by spinach/citrus/water base, so not duplicate | `hold_for_metric_data` |
| B09-11 | Orange dream smoothie / drink | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-dream/rcp-20049615) | serves 4; serving 1 cup / 8 fl oz; blend ≈30 sec; prep/total absent | 1.5 cups orange juice; 1 cup light vanilla soy milk; 1/3 cup silken **or** soft tofu; 1 tbsp dark honey; 1 tsp orange zest; 1/2 tsp vanilla; 5 ice cubes; 4 orange segments (≈1/2 orange) | blend ≈30 sec until smooth/frothy; garnish each glass; endpoint N/A | tofu dry-volume and silken/soft branch unresolved; measured garnish retained; distinct soy-citrus drink | `hold_for_metric_data` |
| B09-12 | Carrot and courgette muffins / savoury bakery-snack | [NHS](https://www.nhs.uk/healthier-families/recipes/carrot-and-courgette-muffins/) | serves/makes 8 muffins; prep 15 min; cook 30 min; method says 25–30 min | 125 g lower-fat spread; 2 tbsp skimmed milk; 2 large eggs; 100 g carrot; 100 g courgette; 100 g wholemeal self-raising flour; 1 tsp baking powder; 1 tsp mixed dried herbs; 75 g oats | 180°C / fan 160°C; bake 25–30 min until firm and golden; cool on rack; egg is baked in matrix, source endpoint is visual | no process water, optional ingredient or branch; distinct savoury vegetable muffin | `accept_for_9r` |

## Source fidelity й дозволені перерахунки

- Вихідні `g`, `ml`, `tsp`, `tbsp`, `cup`, `fl oz`, `oz`, `piece`, `can`,
  `pint` і `handful` збережено як authored units.
- У research не перераховано тверді cup/tablespoon/pint/handful у масу. Для
  B09-10 лише source-authored `2 oz spinach` може бути точно переведено як
  56.69904 g на 9R; наведені автором `≈2 cups` не є основою конверсії.
- Process water, pack directions, `to taste`, optional і mutually exclusive
  branches не перетворено на вигадані shopping amounts.

## Рішення 9Q і shortlist 9R

- `accept_for_9r` (4): B09-01, B09-02, B09-04, B09-12.
- `hold_for_metric_data` (8): B09-03, B09-05, B09-06, B09-07, B09-08,
  B09-09, B09-10, B09-11.
- `reject_duplicate` (0).
- `reject` (0).

Shortlist майбутнього 9R дорівнює множині `accept_for_9r`: **B09-01, B09-02,
B09-04, B09-12**. Це не дозвіл на production-імпорт.

## Unresolved blockers

- B09-03: взаємовиключний тип цукру без права тихо вибрати один продукт.
- B09-05: нестандартний `heaped tablespoon` chickpeas і `or to taste` для
  спецій.
- B09-06: відсутня маса банки помідорів; додаткова вода не виміряна.
- B09-07: cauliflower у handfuls і 410 g can без drained mass; stock branch.
- B09-08: dried/fresh herb branches, fresh/frozen/canned beans і stock branch.
- B09-09: dry quinoa, tomato pint та chopped solid cups без author masses.
- B09-10: berry cups, mint `to taste`, water/ice branch.
- B09-11: tofu у solid cup і silken/soft branch.

## Discovered discrepancies

Неблокувальних невідповідностей у Batch 01–08 або production catalog під час
9Q не виявлено. Попередні документи й дані не змінювалися.

Production-каталог лишається на 29 рецептах; Batch 09 не імпортовано.
