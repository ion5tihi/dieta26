# DIETA26 — кандидати рецептів Batch 03

Дата аудиту: 2026-07-13. Межа підетапу 9E: лише research/documentation; жоден
кандидат не імпортований. Усі 14 сторінок орієнтовані на дорослих або загальне
населення. Дитячі, baby-food і weaning-джерела до shortlist не включалися.

## Зведена таблиця

| ID | Рецепт / категорія | Джерело й автор | Adult | Metric / yield | Версія | Food safety | Перспективні профілі | Рішення | Невирішене питання |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B03-01 | Poached Chicken / куряча грудка | RecipeTin Eats, Nagi Maehashi | так | 2 × 250 g; 2 breasts | original, optional aromatics можна не брати | fail | №4, №5, №8, №9, №10, №12 | `hold_for_food_safety` | Residual heat без обов'язкового core check не доводить FSA time/temperature. |
| B03-02 | Tender Poached Chicken / куряча грудка | Serious Eats, Daniel Gritzer | так | 680 g bone-in, skin-on; 2 servings | original | fail | №9; решта переважно tolerance/not compatible | `hold_for_food_safety` | 150°F endpoint не містить потрібного FSA hold 65°C/10 min. |
| B03-03 | Semolina Porridge / манна каша | North Wild Kitchen, Nevada Berg | так | 1 l milk + 120 g semolina; 4 servings | original | n/a | №4/№5/№5п/№10/№12 — лише tolerance | `approve_for_9f` | Імпортовано original з 3 tbsp sugar, 2 tbsp butter і 1/4 tsp salt; toppings не входять до бази. |
| B03-04 | Steamed “Water Egg” Custard / парова яєчна страва | Food52, Hetty Lui McKinnon; Test Kitchen-Approved | так | 2 eggs + 125 ml water; serves 1–4 | original | pass with doneness criterion | №4, №5, №8, №9, №12 | `approve_for_9f` | Імпортовано original; 2 порції — editorial normalization, rice/serving suggestions не входять до базових закупівель. |
| B03-05 | Basic Congee / рисова каша | The Kitchn, Lawrence Wang | так | 1 cup rice + 8 cups water; 4 servings / ≈6 cups | original | n/a | №8/№9/НЯК remission — tolerance only | `hold_for_adaptation_review` | Plain base потребує вилучити ginger, garlic, scallion, soy, sesame oil і pepper: major rewrite. |
| B03-06 | Semolina Porridge / манна каша | Arla UK recipe team | так | 60 g semolina + 400 ml milk; yield absent | original | n/a | №5/№10/НЯК remission — tolerance only | `hold_for_servings` | Немає servings/yield; blueberries, honey і cardamom є частиною recipe card. |
| B03-07 | Poached Chicken Breasts / куряча грудка | The Washington Post, Olga Massov; tested by author, liquid adapted from ATK | так | 2 breasts / 1 lb total; serves 4 | original | fail under strict FSA combinations | №8, №9 | `hold_for_food_safety` | 165°F ≈73.9°C core без 75°C/30 s або іншої зафіксованої FSA-комбінації; seasoned liquid також не є plain/low-sodium. |
| B03-08 | Baked Apples with Cherries and Almonds / запечене яблуко | Mayo Clinic Staff | так | 6 apples / 1¾ lb; serves 6 | original | n/a | №5/№10/НЯК remission — tolerance only | `hold_for_metric_data` | 1/3 cup dried cherries потребує product-specific mass; plain peeled version була б major rewrite. |
| B03-09 | Chocolate Baked Oatmeal / запечена вівсянка | King Arthur Baking, David Turner | так | metric-first; one 8-inch pan, servings absent | original | n/a | НЯК remission — tolerance only | `reject` | Cocoa, maple syrup, banana, oil і chocolate є структурною базою; plain version — major new recipe. |
| B03-10 | Baked Berry Oatmeal / запечена вівсянка | MedlinePlus / NLM, recipe from Food Hero | так | US cups; 6 servings | original | incomplete: golden top не доводить set centre | №5/№10/№12/НЯК remission — tolerance | `hold_for_metric_data` | Oats, sugar, milk і berries задані cups; також потрібне окреме food-safety рішення. |
| B03-11 | Summer Vegetable Soup / кабачково-овочевий суп | Mayo Clinic Staff | так | exact pieces + volume measures; serves 8 | original | n/a | №8, №9, №10 | `approve_for_9f` | Імпортовано original chunky soup із sauté, garlic, cumin, pepper і lemon zest. |
| B03-12 | Potato-Fennel Soup / картопляний суп-пюре | Mayo Clinic Staff | так | 1 large fennel bulb ≈2 lb, 2 potatoes, exact liquids; serves 8 | original | n/a | №10; інші — tolerance/not compatible | `approve_for_9f` | Імпортовано original із fennel, sauté, red onion, fennel seeds і lemon. |
| B03-13 | Baked Chicken Meatballs / курячі фрикадельки | Good Food team | так | 500 g thighs; 20 balls / serves 4 | original | incomplete | №8/НЯК remission — tolerance only | `hold_for_food_safety` | Лише “cooked through”, без core temperature; breast/gentle version і вилучення sauce/pasta — major. |
| B03-14 | Spinach and Mushroom Soufflé / сирно-яєчне суфле | Mayo Clinic Healthy Living Program executive chef + dietitians | так | 4 ramekins; serves 4; mostly US volume | original | incomplete: 30 min/375°F без centre-set/core criterion | №5/№8/№9/№10/№12 — tolerance | `hold_for_metric_data` | Cups spinach/mushrooms/panko не дають чесного scaling; також потрібне окреме food-safety рішення. |

## Підсумок рішень

- `approve_for_9f`: 4 — B03-03, B03-04, B03-11, B03-12; усі імпортовано як
  `original`.
- hold: 9 — B03-01, B03-02, B03-05, B03-06, B03-07, B03-08, B03-10,
  B03-13, B03-14.
- `reject`: 1 — B03-09.

Ручне рішення 9F не змінює 9 hold і 1 reject. B03-01/B03-02/B03-07/B03-13
лишаються food-safety hold; B03-05 лишається lead для рисової каші, а B03-09 —
reject. Решта Batch 03 не імпортована.

## Рекомендації для ручного рішення

1. Найкраща рисова каша серед фактично перевірених — B03-05 як технологічне
   джерело, але не для імпорту: потрібне окреме доросле plain metric джерело без
   major вилучення ароматиків.
2. Найкраща манна каша — B03-03: exact metric і servings; розглядати original,
   не приховуючи sugar/butter.
3. Найкращий із перевірених напрямів курячої грудки — B03-07 завдяки термометру,
   але 165°F без зафіксованої витримки не доводить сувору FSA-комбінацію, а
   seasoned poaching liquid не є plain recipe; кандидат лишається hold.
4. Найкраща яєчна страва — B03-04: adult, named author, test-kitchen approval,
   2 eggs + 125 ml water і явний fully-set centre criterion.
