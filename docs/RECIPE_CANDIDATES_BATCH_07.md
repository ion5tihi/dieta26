# DIETA26 — кандидати рецептів, партія 07

Дата дослідження: 2026-07-24. Межа етапу 9M: лише research/audit, без імпорту,
ProductDefinition, source registry, catalog marker, UI або PWA-змін.

## Gap analysis чинного production-каталогу

У каталозі 23 рецепти: breakfast 5, soup 6, main 8, side 2, dessert 2.
Для кожної identity перевірено категорію, основу, консистенцію, метод, профілі й
найближчі збіги.

| Production-рецепт | Категорія й основа | Консистенція / метод | Найприродніші профілі | Duplicate/gap finding |
| --- | --- | --- | --- | --- |
| Рисовий пудинг | dessert; рис+молоко | кремовий, повільне варіння | №5, №9, №12; lactose індивідуально | близький до рисових каш; не закриває фруктовий десерт |
| Запечена тріска | main; cod | м’яке філе, запікання у фользі | №4/5/8/9/10/12 залежно від суміші трав | одна з трьох cod identities; бракує іншої риби |
| Яблучне пюре | dessert; apple | однорідне пюре, тушкування | №4/5п/10/12, НЯК за переносимістю | єдиний plain fruit purée |
| Гарбузовий суп | soup; pumpkin | гладкий крем-суп, simmer+blend | №5/8/10, lactose індивідуально | один із шести супів; soup gap уже не пріоритет |
| Картопляне пюре з часником | side; potato | гладке пюре, boil+mash | №5/8/9/10/12 | близьке за роллю до cauliflower mash |
| Проста вівсяна каша | breakfast; oats | кремова, hob simmer | №9/12, інші індивідуально | близька до banana porridge; baked oats лишається іншою технологією |
| Морквяний крем-суп NHS | soup; carrot+cheese | м’який blended soup | №8/10 | майже той самий напрям, що Mayo carrot soup |
| Тріска в нежирному молоці | main; cod | волога, poach | №4/5/8/9/10/12 | відрізняється від baked cod методом; cod уже насичений |
| Манна каша | breakfast; semolina+milk | однорідна, simmer | №4/5/5п/10/12 | третій plain cereal напрям |
| Паровий яєчний кастард | breakfast; egg | дуже м’який, steam | №4/5/5п/8/9/12 | унікальна steam egg identity |
| Літній овочевий суп | soup; mixed vegetables | шматочковий, sauté+simmer | №8/9/10, НЯК ремісія індивідуально | єдиний chunky soup, але soup count високий |
| Картопляно-фенхелевий суп | soup; potato+fennel | blended, simmer | №10; решта індивідуально | близький до cold potato-leek soup |
| Окаю | breakfast; rice | дуже м’яка каша, soak+simmer+steam | №4/5/5п/10/12 | нейтральна rice porridge identity, не потрібен ще один congee |
| Курячі тефтелі | main; ground chicken | м’які кульки, bake до 165°F | №8/9; спеції/сир звужують інші | єдина ground-poultry identity |
| Тріска з лимоном і каперсами | main; cod | baked fillet+sauce | №8/9; acid/salt індивідуально | третя cod identity; не брати ще одну cod card |
| Морквяний суп Mayo | soup; carrot+milk | гладкий, simmer+blend | №5/8/10 | близький NHS carrot soup, але інша dairy base |
| Пюре з цвітної капусти | side; cauliflower | гладке, steam+purée | №8/10, інші індивідуально | друга mash side identity |
| Курка з апельсином і розмарином | main; chicken | запечені шматки, 165°F | №8/9; citrus індивідуально | не тотожна whole balsamic roast |
| Рибні тако | main; white fish+tortilla | baked fish, mixed/crisp serving | №8/9; інші здебільшого individual/N | унікальна composite identity, не щадна |
| Вівсянка з бананом і малиною | breakfast; oats+fruit | м’яка каша з seeds/cold topping | №10; інші за переносимістю | близька plain porridge, але fruit composition інший |
| Холодний картопляно-порейний суп | soup; potato+leek | гладкий, sauté+simmer+chill | №10; решта індивідуально/N | шостий soup; не шукати новий soup |
| Курка з бальзаміком і фетою | main; chicken breast | marinate+bake, 165°F | №8/9; acid/cheese звужують | balsamic roast нижче не duplicate: whole bird, no feta/marinade |
| Пряна камбала | main; sole | pan-seared fillet, 145°F | №8/9 individual; щадні N | broiled sea bass нижче має інший species, method і seasoning |

Висновок: Batch 07 зміщено до двох vegetarian mains, трьох різних poultry,
трьох fish, двох breakfast і двох fruit/custard desserts. Супи не включено,
бо їхня частка вже найбільша. Відхилення від «щадного» напряму допускається
лише як чесно позначений hold/reject, а не як вигадана adaptation.

## Рівно 12 досліджених кандидатів

Усі URL відкрито як канонічні recipe pages Mayo Clinic, не як snippets.
`accept_for_9n` означає лише готовність до майбутнього ручного рішення.

| ID | Назва / категорія | Publisher, автор, URL | Yield і source-native quantities | Метод / endpoint | Metric, нові products, ambiguity | Duplicate audit | Рішення |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B07-01 | Baked oatmeal / breakfast | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-oatmeal/rcp-20049931) | serves 8; 1 tbsp oil; 1/2 cup applesauce; 1/3 cup brown sugar; egg substitute for 2 eggs or 4 whites; 3 cups oats; 2 tsp baking powder; 1 tsp cinnamon; 1 cup skim milk | mix; sprayed dish; 350°F, uncovered 30 min; serving ≈3/4 cup | solid cups lack author masses; alternative egg branch. Potential: unsweetened applesauce, egg substitute. | URL already appeared as C04 Batch 01 and was not imported; same identity, therefore cannot be a new candidate | `reject_duplicate` |
| B07-02 | Banana oatmeal pancakes / breakfast | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/banana-oatmeal-pancakes/rcp-20197673) | serves 4, 3 pancakes; 1/2 cup oats; 1 cup water; 2 tbsp oil/sugar; 1/2 cup each whole-wheat/AP flour; leaveners/spices; 1/2 cup milk; 1/4 cup yogurt; 1 banana; 1 egg | soak oats 1–2 min; mix; 1/4 cup batter; griddle ≈2 min then 2–3 min | oats/flours/yogurt have solid-volume gaps. Potential: whole-wheat flour, fat-free yogurt. | no production/prior URL or same batter identity | `hold_for_metric_data` |
| B07-03 | Broccoli cheddar bake / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/broccoli-cheddar-bake/rcp-20049747) | serves 6; 4 cups broccoli; 1/2 cup onion; 2 tbsp water; 1½ cups egg substitute; 1 cup milk; 1 cup cheddar; 1/2 tsp pepper | sauté 5–8 min; water bath; 350°F ≈45 min until centre knife clean; stand 10 min | broccoli/onion/cheese masses absent; extra process water is «as little as possible». Potential: egg substitute, cheddar. | distinct from steamed egg custard and non-production veggie egg bake | `hold_for_metric_data` |
| B07-04 | Polenta with roasted Mediterranean vegetables / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/polenta-with-roasted-mediterranean-vegetables/rcp-20049695) | serves 6; zucchini/eggplant/pepper pieces; 6 mushrooms; 2 tbsp+1 tsp oil; 6 cups water; 1½ cups polenta; 2 tsp margarine; spinach 10 oz; tomatoes/olives pieces; 2 tsp oregano | broil vegetables 5–8 min; cook polenta 5 min; 350°F bake 10 min + assembled 10 min | dry polenta cup has no mass; 10 oz spinach may become 283.4952 g. Potential: coarse polenta, sun-dried tomato, olive. | no production/prior canonical identity | `hold_for_metric_data` |
| B07-05 | Hearty chicken bowl / main | Mayo Clinic Healthy Living Program; executive wellness chef/dietitians; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/hearty-chicken-bowl/rcp-20152940) | serves 4; measured oil; carrots/onion/mushrooms/rice/stock/beets/squash/greens mostly in cups; 2 chicken breasts ×4 oz | vegetables ≈10 min; wild rice ≈40 min; chicken ≈3 min/side to 165°F; roots 15–20 min; assemble bowl | numerous solid cups; visible method mentions balsamic/cranberries not reliably quantified in ingredient card. Potential: wild rice, beets, beet greens. | bowl composition and wild-rice/root method unique | `hold_for_metric_data` |
| B07-06 | French country chicken / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/french-country-chicken/rcp-20049778) | serves 4; 4 breasts ×4 oz; 2 tbsp oil; 4 shallots/≈4 tbsp; 1/4 lb mushrooms; 1 tbsp flour; 1/4 cup white wine; 1/2 cup stock; rosemary; parsley | sauté vegetables; reduce/thicken sauce ≈5 min; sauté chicken ≈5 min to 170°F | masses convertible, but alcohol/white wine is integral to sauce. Potential: shallot. | unique country sauce, not duplicate | `reject` — alcohol and sautéed wine sauce conflict with project direction; removing it changes identity |
| B07-07 | Balsamic roast chicken / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-roast-chicken/rcp-20049638) | serves 8; whole chicken ≈4 lb; rosemary 1 tbsp fresh or 1 tsp dried + 8 sprigs; garlic; 1 tbsp oil; 1/8 tsp pepper; 1/2 cup vinegar; 1 tsp sugar | 350°F, 20–25 min/lb ≈1 h 20 min to 165°F; reduce sauce without boiling; discard skin before serving | 4 lb→1814.36948 g; liquid cup→118.294 ml; choose one explicit rosemary branch at import. Potential: whole chicken. | B06-07 is breast+feta+marinade; this is whole roast, under-skin herbs, separate glaze | `accept_for_9n` |
| B07-08 | Halibut with tomato basil salsa / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/halibut-with-tomato-basil-salsa/rcp-20049671) | serves 4; 2 tomatoes; 2 tbsp basil; 1 tsp oregano; 1 tbsp garlic; 2 tsp oil; 4 halibut fillets ×4 oz | top fish; 350°F 10–15 min until opaque when tested with knife | 16 oz→453.59232 g; pieces/spoons exact; spray is process material. Potential: halibut fillet. | species, fresh tomato-herb topping and method differ from all cod/sole cards | `accept_for_9n` |
| B07-09 | Broiled white sea bass / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/broiled-white-sea-bass/rcp-20049750) | serves 2; 2 sea-bass fillets ×4 oz; 1 tbsp lemon juice; 1 tsp garlic; 1/4 tsp salt-free herb blend; pepper to taste | rack 4 inches from broiler; 8–10 min until opaque by knife | 8 oz→226.79616 g; pepper remains optional/unmeasured note; spray process-only. Potential: sea-bass fillet, salt-free herb blend. | not B06-11 orange roughy: species and garlic/herb composition differ; not production sole | `accept_for_9n` |
| B07-10 | Mediterranean fish fillets / main | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/mediterranean-fish-fillets/rcp-20125107) | serves 4; tomatoes/onion pieces; capers/vinegar/oil spoons; 1/4 cup feta; zucchini piece; 4 white-fish fillets ×4 oz; 1/2 tsp lemon pepper | broil zucchini 1 min/side; fish 3 min, flip, then 3–6 min until springy | feta solid cup lacks mass; «white fish» species unresolved. Potential: reduced-fat feta, lemon pepper. | no same tomato-feta-zucchini foil identity | `hold_for_metric_data` |
| B07-11 | Poached pears / dessert | Mayo Clinic; Mayo Clinic Staff; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/poached-pears/rcp-20049694) | serves 4; 1 cup orange juice; 1¼ cups apple juice; spices; 4 pears; 1/2 cup raspberries; 2 tbsp zest | peel/core; gentle simmer in juices ≈30 min, turn; do not boil | juices may convert exactly to ml; raspberry solid cup lacks mass. Potential: pear, apple juice. | distinct fruit, liquid and intact poached texture versus applesauce/peaches | `hold_for_metric_data` |
| B07-12 | Lemon pudding cakes / dessert | Mayo Clinic; Healthy Living Program chef/dietitians; [canonical](https://www.mayoclinic.org/healthy-lifestyle/recipes/lemon-pudding-cakes/rcp-20197725) | serves 6; 2 eggs; 1/4 tsp salt; 3/4 cup sugar; 1 cup milk; 1/3 cup lemon juice; 3 tbsp flour; 1 tbsp zest; 1 tbsp butter | separate eggs; fold whites; six 6-oz cups in water bath; 350°F 40–45 min until tops golden/firm | sugar solid cup lacks mass; source gives no numeric egg-custard core endpoint. Potential: none beyond existing basics. | no production lemon custard/baked pudding identity | `hold_for_metric_data` (secondary safety uncertainty retained) |

## Рішення 9M

- `accept_for_9n` (3): B07-07, B07-08, B07-09.
- `hold_for_metric_data` (7): B07-02, B07-03, B07-04, B07-05, B07-10,
  B07-11, B07-12.
- `reject_duplicate` (1): B07-01.
- `reject` (1): B07-06.
- `hold_for_yield`, `hold_for_source_access`, `hold_for_safety_endpoint`: 0
  primary decisions (secondary safety notes do not create a second decision).

Жоден рецепт не імпортовано. Дослідження не є медичною рекомендацією.
