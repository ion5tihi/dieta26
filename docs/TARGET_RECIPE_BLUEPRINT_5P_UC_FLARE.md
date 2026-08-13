# DIETA26 — цільовий blueprint рецептів для №5п і НЯК-загострення

Дата аудиту: 2026-08-13. Це документаційний аналіз live production-каталогу,
а не медична рекомендація, пошук нових рецептів чи дозвіл змінювати
опубліковану формулу. Оцінювати майбутній рецепт треба тільки **як
опубліковано**.

## 1. Межі, baseline і метод

Стартовий checkpoint: `master`,
`185be3e0aeb4700eb537b81dda718e2dfd9361ba`,
`docs: correct twenty-seventh recipe audit`, clean. Машинно підтверджено 74
recipes, 209 products, 69 recipe sources і 666/666 compatibility records;
категорії `main / breakfast / soup / side / dessert / snack / drink / bakery`
= `21 / 12 / 10 / 10 / 6 / 5 / 7 / 3`; типи = 56 vegetarian / 9 chicken / 9
fish; main = 5 / 8 / 8, vegetarian-main legume/tofu/egg/grain = 2/1/1/1.
Marker — `production-catalog-2026-07-30-batch-24`, persistence schema — `v1`,
storage key — `dieta26.shopping.v1`.

Порядок вектора нижче: №4 / №5 / №5п / №8 / №9 / №10 / №12 /
НЯК-загострення / НЯК-ремісія. `C` = compatible, `I` = individual tolerance,
`N` = not compatible. Матеріалом були production formula/process/yield,
production rationale, визначення двох профілів, пов’язані source audits і
виправлені документи Batch 27. Нового широкого вебпошуку не проводилося.

Рівні тверджень:

- **Level A — explicit rule:** прямо записано у чинному profile definition або
  його вже прийнятому authoritative evidence.
- **Level B — repeated production evidence:** повторюється у кількох live `C`,
  але не є універсальною клінічною нормою.
- **Level C — search heuristic:** практичний фільтр для підвищення hit rate;
  не медичний cutoff.

## 2. Точні множини `C`

`P` (№5п `C`, 7):

1. `recipe-basic-polenta-food-network` — Базова м’яка полента.
2. `recipe-rice-porridge-tamu` — Рисова каша на воді з молоком.
3. `recipe-steamed-cod-nmfs` — Тріска на парі під тиском.
4. `recipe-arrowroot-gruel-boland` — Рідка каша з ароруту.
5. `recipe-quick-grits-quaker` — Швидка каша з гоміні.
6. `recipe-old-fashioned-standard-grits-quaker` — Класична каша з гоміні.
7. `recipe-boiled-potatoes-act` — Відварена очищена картопля.

`F` (НЯК-загострення `C`, 9):

1. `recipe-basic-polenta-food-network` — Базова м’яка полента.
2. `recipe-steamed-cod-nmfs` — Тріска на парі під тиском.
3. `recipe-oyster-tea-no-1-boland` — Проціджений устричний відвар.
4. `recipe-quick-grits-quaker` — Швидка каша з гоміні.
5. `recipe-old-fashioned-standard-grits-quaker` — Класична каша з гоміні.
6. `recipe-boiled-potatoes-act` — Відварена очищена картопля.
7. `recipe-watermelon-cooler-medlineplus` — Кавуновий напій з апельсиновим
   соком.
8. `recipe-mini-apple-banana-muffins-nhs` — Мінімафіни з яблуком і бананом.
9. `recipe-watermelon-cranberry-agua-fresca-mayo` —
   Кавуново-журавлинна аґуа-фреска.

`P ∩ F` (5): Basic Polenta, Steamed Cod, Quick Grits, Old Fashioned Standard
Grits, Boiled Potatoes. `P \ F` (2): Rice Porridge, Arrowroot Gruel. `F \ P`
(4): Oyster-Tea No. 1, Watermelon Cooler, Mini apple and banana muffins,
Watermelon-cranberry agua fresca. Об’єднання містить кожен із наведених нижче
11 рецептів рівно один раз. Арифметика узгоджена:
`|P ∪ F| = |P| + |F| − |P ∩ F| = 7 + 9 − 5 = 11`.

## 3. Інвентар і аналіз формул об’єднання

### 3.1 Базова м’яка полента — обидва `C`

- Identity: `recipe-basic-polenta-food-network` / `bazova-miaka-polenta`;
  `side`; vegetarian; 6 порцій. [Basic Polenta, Food Network / Giada De
  Laurentiis](https://www.foodnetwork.com/recipes/giada-de-laurentiis/basic-polenta-recipe-1915185).
- Формула: 6 US cups води (1419.5292 ml), 2 tsp солі, 1 3/4 US cups жовтої
  кукурудзяної крупи (414.02935 ml), 3 tbsp несолоного масла. Principal starch
  — refined cornmeal; protein/produce/acid/sugar/whole grain/skin/seed/legume —
  немає; dairy/fat — масло, 1/2 tbsp на published serving; liquid — вода.
- Процес: кип’ятіння, поступове введення крупи, ≈15 min частого помішування до
  густої повністю м’якої каші; масло розтоплюють поза вогнем. Не пюрується і не
  проціджується, але endpoint гладкий; frying/sauté/browning/roast/crust немає;
  подача тепла.
- №5п `C`: закрита м’яка низьковолокниста формула і точно розподілений жир.
  Flare `C`: гладка формула без skins/seeds/legumes/acid/spice; масло враховане
  в порції. Це спостереження, не fat cutoff.
- Вектор: `C/C/C/I/I/N/C/C/C`.

### 3.2 Рисова каша на воді з молоком — лише №5п `C`

- Identity: `recipe-rice-porridge-tamu` / `rysova-kasha-tamu`; `breakfast`;
  vegetarian; 8 порцій. [Rice Porridge, Texas A&M AgriLife
  Extension](https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/Better-Living-Basics-Newsletter-February-2025_Compress.pdf).
- Формула: 2 cups білого рису, 1/2 tsp солі, 8 cups води, 1/2 cup reduced-fat
  milk. Principal starch — refined white rice; dairy/protein — нежирне молоко,
  1 tbsp/serving; доданих fat/sugar/acid/spice/produce/residue немає. Optional
  sweetener і toppings не входять до обраної published branch.
- Процес: boil; 10 min, потім додати 2 cups води й молоко та варити ще 10 min,
  часто помішуючи. М’яка розварена intact-grain каша; без frying/browning/crust.
- №5п `C`: переважно водяна м’яка каша, мала виміряна молочна частка, без
  доданого жиру/спецій. Flare `I`: mandatory lactose не підтримує unconditional
  `C` під час активних симптомів.
- Вектор: `I/C/C/I/I/C/C/I/C`.

### 3.3 Тріска на парі під тиском — обидва `C`

- Identity: `recipe-steamed-cod-nmfs` / `triska-na-pari-pid-tyskom`; `main`;
  fish; 6 порцій із 2 lb/907.18474 g. [Steamed Cod, National Marine Fisheries
  Service](https://spo.nmfs.noaa.gov/Fishery%20Leaflets/leaflet269.pdf).
- Формула: lean cod fillet, 1 tsp солі, 1 cup окропу. Principal protein —
  приблизно 151 g raw cod/serving; starch/produce/dairy/fat/sugar/acid/spice/
  residue немає; water є паровою основою.
- Процес: pressure steam 8 min at 15 lb, release до zero pressure; цілі вологі
  філе подають гарячими; соус не входить. Без frying/browning/roast/crust.
- №5п `C`: пісна біла риба, волога пара, без fat/fibre/acid. Flare `C`: м’який
  вологий білок без plant fibre, dairy, added fat або spice.
- Вектор: `I/C/C/C/C/I/C/C/C`.

### 3.4 Рідка каша з ароруту — лише №5п `C`

- Identity: `recipe-arrowroot-gruel-boland` / `ridka-kasha-z-arorutu`; `soup`;
  vegetarian; 1 невелика порція. [A Handbook of Invalid Cooking, Mary A.
  Boland / Johns Hopkins Hospital Training-School](https://www.gutenberg.org/cache/epub/54568/pg54568-images.html).
- Формула: 1 tbsp arrowroot starch, 1/4 tsp salt, scant 1 tsp sugar, 1 cup hot
  + 2 tbsp cold water, 1 cup milk of unspecified fat. Principal starch —
  refined arrowroot; dairy/protein/liquid — milk; added sugar present; added
  fat/produce/acid/spice/residue — немає. Cinnamon/nutmeg/lemon/sherry є іншими
  variations і не входять до fixed formula.
- Процес: slurry, 20 min boil, milk heated to boiling point, full strain,
  immediate warm serving. Гладка рідка проціджена текстура; без frying/crust.
- №5п `C`: проціджений дрібний крохмаль без грубої клітковини або added fat.
  Flare `I`: ціла cup milk із невизначеною жирністю/лактозою лишається
  tolerance-dependent. Невизначена жирність не використовується як доказ
  дозволеної молочної жирності.
- Вектор: `I/C/C/C/I/I/C/I/C`.

### 3.5 Проціджений устричний відвар — лише flare `C`

- Identity: `recipe-oyster-tea-no-1-boland` /
  `protsidzhenyi-ustrychnyi-vidvar`; `soup`; fish; 1 невелика порція. Те саме
  канонічне джерело Boland.
- Формула: 8 fresh oysters, 1 cup cold water, 1/8 tsp salt. Protein base —
  shellfish extract; starch/produce/dairy/fat/sugar/acid/spice/fibre немає;
  optional toast/cracker виключено.
- Процес: oysters finely minced, slowly brought to boil, 5 min simmer, liquid
  fully strained and served hot. Кінцева текстура — прозора рідина; без
  frying/browning/crust.
- №5п `I`: concentrated extractive oyster liquid не є neutral unconditional
  formula. Flare `C`: fully strained fibre-free liquid without milk, fat,
  allium or garnish.
- Вектор: `I/I/I/C/C/I/I/C/C`.

### 3.6–3.7 Дві каші Quaker з гоміні — обидва `C`

- Identities: `recipe-quick-grits-quaker` / `shvydka-kasha-z-homini` і
  `recipe-old-fashioned-standard-grits-quaker` /
  `klasychna-kasha-z-homini`; `breakfast`; vegetarian; по 4 порції.
  [Quick Grits](https://www.quakeroats.com/products/hot-cereals/grits/quick-grits)
  і [Old Fashioned Standard
  Grits](https://www.quakeroats.com/products/hot-cereals/grits/grits-old-fashioned),
  Quaker Oats.
- Формула кожної: 1 cup точної branded refined-hominy identity + 4 cups water.
  Optional 1/4 tsp salt і serving suggestions виключено. Dairy/protein/fat/
  sugar/acid/spice/produce/skins/seeds/whole grain/legume немає.
- Процес: slowly stir into briskly boiling water, cover and cook to thickened:
  Quick 5–7 min, Old Fashioned 15–20 min. Гладка м’яка каша; без frying,
  browning або crust; тепла подача.
- №5п `C`: refined water starch і smooth thickened endpoint. Flare `C`: немає
  dairy/fat/coarse fibre/seeds/garnish. Різні product identity і time window
  зберігають два окремі production recipes.
- Вектор кожної: `C/C/C/C/I/C/C/C/C`.

### 3.8 Відварена очищена картопля — обидва `C`

- Identity: `recipe-boiled-potatoes-act` / `vidvarena-ochyshchena-kartoplia`;
  `side`; vegetarian; 2 порції з 3 medium potatoes. [The Mixing Bowl, ACT
  Government](https://www.act.gov.au/__data/assets/pdf_file/0004/2163388/The-Mixing-Bowl_-Healthy-Recipes-for-One-or-Two.pdf).
- Формула: 3 peeled, quartered medium potatoes + 1 litre water. Principal
  starch/produce — peeled potato; protein/dairy/fat/sugar/acid/salt/spice,
  skin/seed/bran/whole grain/legume немає.
- Процес: bring to boil, simmer around 15 min until soft through, drain. Intact
  quarters, але повністю м’які й без шкірки; без frying/browning/roast/crust.
- №5п `C`: peeled, water-boiled, soft, unseasoned. Flare `C`: soft low-residue
  texture without skin, dairy or fat.
- Вектор: `C/C/C/C/I/C/C/C/C`.

### 3.9 Кавуновий напій з апельсиновим соком — лише flare `C`

- Identity: `recipe-watermelon-cooler-medlineplus` /
  `kavunovyi-napii-z-apelsynovym-sokom`; `drink`; vegetarian; 3 × 1 cup (194
  g). [Watermelon Cooler, MedlinePlus/NLM / Food
  Hero](https://medlineplus.gov/recipes/watermelon-cooler/).
- Формула: 3 cups seed-removed watermelon + 1/2 cup orange juice. Produce and
  liquid only; no dairy/fat/added sugar/spice; raw fruit and citrus acid are
  present; seeds removed.
- Процес: blend until completely smooth, drink immediately; leftovers chilled
  within 2 h. Не strained; cold/room-temperature serving; no heat/crust.
- №5п `I`: citrus acidity і fruit sugar are tolerance-dependent. Flare `C`:
  smooth seedless drink, published 1 g fibre/serving, no solid residue.
- Вектор: `I/C/I/C/I/C/I/C/C`.

### 3.10 Мінімафіни з яблуком і бананом — лише flare `C`

- Identity: `recipe-mini-apple-banana-muffins-nhs` /
  `mini-mafiny-z-yablukom-i-bananom`; `bakery`; vegetarian; 12 mini muffins.
  [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/mini-apple-and-banana-muffins/).
- Формула: 150 g refined plain flour, 1.5 tsp baking powder, 50 g caster sugar,
  100 ml semi-skimmed milk, 1 egg, 40 g lower-fat spread, one peeled chopped
  apple and one mashed banana. Vanilla and 1/2 tsp mixed-spice-or-cinnamon are
  optional. Principal starch — refined wheat; protein/dairy — egg/milk;
  measured fat/sugar present; peeled/mashed fruit; no whole grain, nuts,
  legumes or retained seeds/skin.
- Процес: mix only to combine; 12 cases; bake 20–25 min at 200°C (fan 180°C)
  until risen/golden; cool fully. Soft small crumb, але baked surface present;
  no frying/sautéing.
- №5п `I`: fruit sugar і spread make use tolerance-dependent. Flare `C`: one
  small portion, refined flour, peeled apple, mashed banana and published 0.7 g
  fibre. Це observed value, не universal cutoff.
- Вектор: `I/C/I/C/I/C/I/C/C`.

### 3.11 Кавуново-журавлинна аґуа-фреска — лише flare `C`

- Identity: `recipe-watermelon-cranberry-agua-fresca-mayo` /
  `kavunovo-zhuravlynna-agua-freska`; `drink`; vegetarian; 6 × about 3/4 cup.
  [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/watermeloncranberry-agua-fresca/rcp-20049628).
- Формула: 2.5 lb seedless rindless watermelon (source equivalent about 7
  cups), 1 cup fruit-sweetened cranberry juice/nectar, 1/4 cup fresh lime
  juice, 1 lime cut into six garnish wedges. Produce/liquid only; no dairy/fat
  or separately added sugar; acids and fruit sweetness present; seed/rind
  removed.
- Процес: blend, pass fully through fine sieve, mix juices, chill until very
  cold, garnish. Final texture is strained liquid; no heat/crust.
- №5п `I`: cranberry/lime acidity and fruit sugar are tolerance-dependent.
  Flare `C`: source-tagged low-fibre, fine-strained seedless drink with
  published 1 g fibre/serving. Source tag supports the formula fact but does
  not replace profile evidence.
- Вектор: `I/C/I/C/I/C/I/C/C`.

## 4. Валідація 16 позитивних записів

Перевірено рівно 16 profile-records: 7 №5п `C` + 9 flare `C`. Усі мають exact
production formula, published process/yield, profile-linked source IDs і
окремий rationale. Формули не залежать від unpublished substitution. Для
optional branches production явно фіксує обрану source branch; для
Watermelon Cooler насіння видаляють, для Agua Fresca є fine sieve, для
картоплі — peeling, для grits optional salt виключено.

**Blueprint anomalies: 0.** Жоден чинний `C` не потребує compatibility-
correction task. Водночас audit не перетворює 1/2 tbsp butter, 0.7/1 g fibre,
1 tbsp reduced-fat milk або будь-яку published serving на клінічний cutoff.
Властивості, яких рецепт не містить, нічого не доводять: water-only grits не
доводять заборону dairy; steamed cod не доводить заборону всіх рослинних
продуктів.

## 5. Blocker taxonomy і повне покриття non-`C`

Нижче кожний запис має один primary blocker, обраний з exact formula/process і
stored rationale. `multiple interacting factors` застосовано лише там, де
один чинник спотворив би rationale. Це контрольована mutually-exclusive
primary mapping, тому суми дорівнюють кількості records; у практичному
screening один рецепт може мати додаткові secondary blockers.

### №5п `I`: 31/31

| Primary blocker | Count | Production recipe IDs |
| --- | ---: | --- |
| Lactose/dairy dependence | 4 | `recipe-rice-pudding-gbc`, `recipe-poached-cod-low-fat-milk-gbc`, `recipe-semolina-porridge-nwk`, `recipe-spiced-peach-yoghurt-smoothie-uclh` |
| Irritating seasoning/allium | 3 | `recipe-pumpkin-soup-mayo`, `recipe-garlic-mashed-potatoes-mayo`, `recipe-broiled-white-sea-bass-mayo` |
| Insoluble/coarse fibre | 2 | `recipe-simple-porridge-dbth`, `recipe-sweet-potato-leek-soup-msk` |
| Multiple interacting factors | 5 | `recipe-easy-carrot-soup-nhs`, `recipe-carrot-soup-mayo`, `recipe-scrambly-eggs-muffin-nhs`, `recipe-easy-chicken-dumplings-myplate`, `recipe-easy-perfectly-poached-chicken-breast-ada` |
| Whole egg/yolk load | 2 | `recipe-steamed-water-egg-custard-food52`, `recipe-perfect-hard-cooked-egg-medlineplus` |
| Portion/stage dependence | 1 | `recipe-japanese-rice-porridge-okayu-joc` |
| Skins/seeds/residue | 3 | `recipe-halibut-tomato-basil-salsa-mayo`, `recipe-blueberry-banana-smoothie-nhs`, `recipe-three-bears-breakfast-nhs` |
| Serving temperature | 1 | `recipe-easy-banana-ice-cream-nhs` |
| Legume/soy tolerance | 2 | `recipe-tofu-banana-pudding-medlineplus`, `recipe-uguisu-tofu-gbc` |
| Acidity | 3 | `recipe-mango-banana-smoothie-uclh`, `recipe-watermelon-cooler-medlineplus`, `recipe-watermelon-cranberry-agua-fresca-mayo` |
| Coarse/intact texture | 1 | `recipe-thyme-roasted-beets-mayo` |
| Sautéing | 1 | `recipe-white-rice-vegetables-illinois-extension` |
| Concentrated extract/stock | 1 | `recipe-oyster-tea-no-1-boland` |
| Added/concentrated sweetness | 1 | `recipe-mini-apple-banana-muffins-nhs` |
| Whole grain/crisp texture | 1 | `recipe-baked-tortilla-chips-medlineplus` |

### №5п `N`: 36/36

| Primary blocker | Count | Production recipe IDs |
| --- | ---: | --- |
| Irritating seasoning | 2 | `recipe-seasoned-baked-cod-mayo`, `recipe-golden-applesauce-umass` |
| Frying/sautéing/searing | 3 | `recipe-summer-vegetable-soup-mayo`, `recipe-blackened-sole-mayo`, `recipe-warm-bananas-yoghurt-nhs` |
| Multiple interacting factors | 9 | `recipe-potato-fennel-soup-mayo`, `recipe-chicken-sausage-meatballs-mayo`, `recipe-cod-lemon-capers-mayo`, `recipe-cold-potato-leek-soup-mayo`, `recipe-balsamic-feta-chicken-mayo`, `recipe-potato-wedges-medlineplus`, `recipe-banana-bread-muffins-msk`, `recipe-lime-coconut-chicken-msk`, `recipe-baked-stuffed-chicken-spinach-goat-cheese-bwh` |
| Insoluble/fermentable fibre | 3 | `recipe-cauliflower-mash-mayo`, `recipe-easy-overnight-oats-nhs`, `recipe-tofu-bok-choy-mayo` |
| Roasting/browning/crust | 4 | `recipe-orange-rosemary-roasted-chicken-mayo`, `recipe-roasted-cornish-hen-mayo`, `recipe-pizza-crumpets-nhs`, `recipe-roasted-parsnips-carrots-medlineplus` |
| Raw produce | 2 | `recipe-fish-tacos-tomatillo-mayo`, `recipe-beetroot-apple-ginger-smoothie-uclh` |
| Skins/seeds | 2 | `recipe-banana-raspberry-porridge-nhs`, `recipe-apple-sandwiches-medlineplus` |
| Acidity | 2 | `recipe-balsamic-roast-chicken-mayo`, `recipe-orange-slices-citrus-syrup-mayo` |
| Whole grain/seed grain | 2 | `recipe-carrot-courgette-muffins-nhs`, `recipe-quinoa-risotto-arugula-parmesan-mayo` |
| Legumes/nuts/coconut | 4 | `recipe-mediterranean-potato-tray-bake-nhs`, `recipe-egg-shakshuka-nhs`, `recipe-black-bean-burgers-chipotle-ketchup-mayo`, `recipe-banana-boats-medlineplus` |
| Concentrated fat | 1 | `recipe-avocado-pineapple-smoothie-uclh` |
| Dairy fat | 1 | `recipe-creamy-mashed-potatoes-ahs` |
| Dehydrated/coarse texture | 1 | `recipe-baked-apple-chips-medlineplus` |

### НЯК-загострення `I`: 26/26

| Primary blocker | Count | Production recipe IDs |
| --- | ---: | --- |
| Lactose/dairy dependence | 6 | `recipe-rice-pudding-gbc`, `recipe-poached-cod-low-fat-milk-gbc`, `recipe-semolina-porridge-nwk`, `recipe-spiced-peach-yoghurt-smoothie-uclh`, `recipe-rice-porridge-tamu`, `recipe-arrowroot-gruel-boland` |
| Multiple interacting factors | 7 | `recipe-pumpkin-soup-mayo`, `recipe-easy-carrot-soup-nhs`, `recipe-carrot-soup-mayo`, `recipe-banana-bread-muffins-msk`, `recipe-scrambly-eggs-muffin-nhs`, `recipe-easy-chicken-dumplings-myplate`, `recipe-easy-perfectly-poached-chicken-breast-ada` |
| Irritating seasoning/allium | 1 | `recipe-garlic-mashed-potatoes-mayo` |
| Insoluble/coarse fibre | 2 | `recipe-simple-porridge-dbth`, `recipe-sweet-potato-leek-soup-msk` |
| Whole egg/yolk load | 2 | `recipe-steamed-water-egg-custard-food52`, `recipe-perfect-hard-cooked-egg-medlineplus` |
| Portion/symptom-stage dependence | 1 | `recipe-japanese-rice-porridge-okayu-joc` |
| Serving temperature | 1 | `recipe-easy-banana-ice-cream-nhs` |
| Legume/soy tolerance | 2 | `recipe-tofu-banana-pudding-medlineplus`, `recipe-uguisu-tofu-gbc` |
| Acidity | 1 | `recipe-mango-banana-smoothie-uclh` |
| Dairy fat | 1 | `recipe-creamy-mashed-potatoes-ahs` |
| Sautéing | 1 | `recipe-white-rice-vegetables-illinois-extension` |
| Whole grain/crisp texture | 1 | `recipe-baked-tortilla-chips-medlineplus` |

### НЯК-загострення `N`: 39/39

| Primary blocker | Count | Production recipe IDs |
| --- | ---: | --- |
| Irritating seasoning | 2 | `recipe-seasoned-baked-cod-mayo`, `recipe-chicken-sausage-meatballs-mayo` |
| Phase-only/individual evidence | 1 | `recipe-golden-applesauce-umass` |
| Multiple interacting factors | 8 | `recipe-summer-vegetable-soup-mayo`, `recipe-potato-fennel-soup-mayo`, `recipe-orange-rosemary-roasted-chicken-mayo`, `recipe-cold-potato-leek-soup-mayo`, `recipe-balsamic-feta-chicken-mayo`, `recipe-potato-wedges-medlineplus`, `recipe-lime-coconut-chicken-msk`, `recipe-baked-stuffed-chicken-spinach-goat-cheese-bwh` |
| Acidity | 3 | `recipe-cod-lemon-capers-mayo`, `recipe-balsamic-roast-chicken-mayo`, `recipe-orange-slices-citrus-syrup-mayo` |
| Insoluble/fermentable fibre | 3 | `recipe-cauliflower-mash-mayo`, `recipe-easy-overnight-oats-nhs`, `recipe-tofu-bok-choy-mayo` |
| Raw produce | 2 | `recipe-fish-tacos-tomatillo-mayo`, `recipe-beetroot-apple-ginger-smoothie-uclh` |
| Skins/seeds/residue | 5 | `recipe-banana-raspberry-porridge-nhs`, `recipe-halibut-tomato-basil-salsa-mayo`, `recipe-blueberry-banana-smoothie-nhs`, `recipe-three-bears-breakfast-nhs`, `recipe-apple-sandwiches-medlineplus` |
| Frying/dry heat/browning/crust | 6 | `recipe-blackened-sole-mayo`, `recipe-broiled-white-sea-bass-mayo`, `recipe-roasted-cornish-hen-mayo`, `recipe-pizza-crumpets-nhs`, `recipe-warm-bananas-yoghurt-nhs`, `recipe-roasted-parsnips-carrots-medlineplus` |
| Coarse/dehydrated texture | 2 | `recipe-thyme-roasted-beets-mayo`, `recipe-baked-apple-chips-medlineplus` |
| Whole grain/seed grain | 2 | `recipe-carrot-courgette-muffins-nhs`, `recipe-quinoa-risotto-arugula-parmesan-mayo` |
| Legumes/nuts/coconut | 4 | `recipe-mediterranean-potato-tray-bake-nhs`, `recipe-egg-shakshuka-nhs`, `recipe-black-bean-burgers-chipotle-ketchup-mayo`, `recipe-banana-boats-medlineplus` |
| Concentrated fat | 1 | `recipe-avocado-pineapple-smoothie-uclh` |

## 6. Три target blueprints

### Candidate likely to receive №5п `C`

| Level | Screening rule |
| --- | --- |
| A | Use only a complete published formula; assess the actual stage/tolerance clinically, never prescribe fasting or a home progression algorithm. |
| A | Prefer boiling, moist steaming, gentle stewing or non-aggressive baking and a soft texture; frying/aggressive browning is high risk. |
| A | Formula with acute symptoms, vomiting or inability to eat is outside the app and requires the medical team. |
| B | Favour refined rice/corn/hominy/arrowroot or peeled potato, cooked to soft/thickened/strained endpoint. |
| B | Favour measured lean white fish steamed in water; current strongest protein evidence is cod without fat, acid or seasoning. |
| B | Keep added fat absent or exactly measured and modest in the published serving; observed compatible values are not a cutoff. |
| C | Screen out whole grains, skins/seeds, legumes/nuts, coarse raw produce, acidic sauces, pungent seasonings and multi-component stocks early. |
| C | Treat whole egg/yolk, lactose, dairy fat, fruit sweetness, temperature and serving size as tolerance-dependent facts unless exact evidence supports `C`. |
| C | Usually assign `N` when the published formula structurally combines frying/browning/crust with coarse fibre, acid/spice or concentrated fat. |
| C | Before candidate ID require exact product identities, all incorporated water/fat quantified, fixed branch, yield and reproducible endpoint. |

### Candidate likely to receive НЯК-загострення `C`

| Level | Screening rule |
| --- | --- |
| A | Texture and type/amount of fibre may be adapted to symptoms; low-fibre use is temporary, not a permanent universal diet. |
| A | Favour simple boiling/stewing/baking, blending or mincing; peeled and well-cooked plant foods may be easier to tolerate. |
| A | Diet does not induce remission by itself and cannot replace medication or clinical care. |
| B | Favour smooth refined cereal, peeled soft potato, moist lean fish, or completely strained liquid without solid residue. |
| B | Seed removal, peeling, mashing, blending and especially fine straining recur in live `C`; blending alone does not remove fibre. |
| B | Current `C` includes dairy-free formulas and one small refined-flour bake with measured milk/egg/fat; this does not prove universal dairy tolerance. |
| C | Screen out skins, seeds, bran, whole grain, nuts/legumes, raw coarse vegetables, dried fruit and dehydrated/crisp textures first. |
| C | Treat lactose, whole egg/yolk, acidic fruit, alliums/spices, cold serving and portion as individual-tolerance facts. |
| C | Usually assign `N` when residue remains structurally high or when coarse fibre combines with acid/spice, frying/browning or concentrated fat. |
| C | Require exact fibre-relevant preparation facts: peeled or not, seedless or not, strained or merely blended, intact or mashed, and published portion. |

### Candidate likely to receive `C` for both

| Level | Screening rule |
| --- | --- |
| A | Use only neutral moist processes and a complete source-original formula; no unpublished omission/substitution may create compatibility. |
| A | Preserve clinical caveats: both profiles are contextual modes, not universal menus or numerical prescriptions. |
| B | Strongest shared structures are water-cooked refined cereal to a smooth endpoint, peeled potato boiled soft, and lean white fish steamed without added fat/acid/spice. |
| B | Shared `C` evidence repeatedly lacks skins, seeds, whole grain, legumes/nuts, raw garnish, frying and crust. Absence is a pattern, not a universal prohibition. |
| C | Highest-yield lead is a short mandatory list: one refined starch or one lean protein, quantified water, optional measured salt only, and a physical soft endpoint. |
| C | Dairy/lactose, whole egg, added sweetness, acidic juice and concentrated stock should trigger separate №5п and flare review rather than automatic rejection. |
| C | A formula usually forces `N` when it has multiple structural blockers; a single tolerance-dependent factor usually supports `I`, not invented adaptation. |
| C | Candidate ID gate requires institutional primary source, canonical identity, quantities, yield, process, duplicate audit and credible preliminary `C/I`, `I/C` or `C/C`. |

## 7. Ranked archetypes for a future Batch 28

| Rank | Archetype / target | Supporting live evidence | Favourable features; predictable blockers | Duplicate risk; category; priority |
| ---: | --- | --- | --- | --- |
| 1 | Precisely portioned lean white fish, steamed/poached in measured water, no sauce — both | `recipe-steamed-cod-nmfs` | Moist lean protein; blockers: species ambiguity, fat, acid, spice, stock, garnish | High against cod/fish catalog; `main`; **high** |
| 2 | Water-only refined cereal cooked to smooth thickened endpoint — both | `recipe-quick-grits-quaker`, `recipe-old-fashioned-standard-grits-quaker`; `recipe-basic-polenta-food-network` supports texture | Closed starch/water formula; blockers: whole grain, package directions, optional dairy/fat branch | High narrow-family duplication; `breakfast` or `side`; **high** |
| 3 | Peeled root vegetable boiled in measured water until soft, no dairy/fat — both | `recipe-boiled-potatoes-act` | Peeling + moist softness; blockers: skin, roasting, crust, butter/cream | Medium; `side`/`soup`; **high** |
| 4 | Refined white-rice preparation, mostly water, exact small low-fat dairy identity or dairy-free — №5п | `recipe-rice-porridge-tamu`; shared cereal pattern | Soft refined starch; blockers: lactose branch, toppings, concentrated stock, sautéed alliums | High for plain porridge, medium for a distinct `main`; **high** |
| 5 | Fully strained refined-starch gruel with exact dairy identity — №5п | `recipe-arrowroot-gruel-boland` | No coarse fibre; blockers: unspecified milk fat, added sweetness, spice variation | Medium; `soup`; **medium** |
| 6 | Fully strained clear liquid from a precisely defined lean protein, no garnish/allium/fat — flare | `recipe-oyster-tea-no-1-boland` | Fibre-free liquid; blockers: extract concentration, sodium, protein identity | Medium; `soup`; **medium** |
| 7 | Seedless smooth or fine-strained fruit drink with exact juice identity and serving — flare | `recipe-watermelon-cooler-medlineplus`, `recipe-watermelon-cranberry-agua-fresca-mayo` | No solid residue; blockers: acid, natural/concentrated sugar, cold serving; weak №5п path | High within watermelon/smoothie catalog; `drink`; **low** |
| 8 | Small soft refined-flour bake with peeled/mashed fruit and exact dairy/egg/fat — flare | `recipe-mini-apple-banana-muffins-nhs` | Low-residue portion; blockers: whole grain, seeds, crust, fat/sugar/lactose | Medium-high; `bakery`/`snack`; **low** |

Medical relevance outranks category balancing. Duplicate risk is checked against
all 74 live identities, formula fingerprints and prior B01–B27 decisions.

## 8. Proposed Research Batch 28 protocol — not started

### Source priority

1. Hospital recipe manuals with adult GI/pancreatic and complete quantified
   formulas.
2. Pancreatic-surgery or pancreatitis dietetics programs with explicit
   post-acute recipes, not generic advice pages.
3. Adult low-residue/acute-IBD materials with formula, yield and process.
4. Post-operative GI recipe books from hospitals/health systems.
5. Public-health or university medical-centre collections with adult-usable
   recipes and canonical pages/PDFs.
6. Government extension or recognized professional culinary sources only when
   medical classification can still be established from project profile
   evidence.

### Focused query families

- `site:<hospital-domain> pancreatitis recipe steamed white fish ingredients servings`
- `site:<hospital-domain> pancreatic surgery recipe rice porridge exact yield`
- `site:<institution-domain> low residue strained soup recipe ingredients`
- `site:<institution-domain> ulcerative colitis flare peeled potato recipe`
- `site:<medical-center-domain> low fibre refined cereal recipe water servings`
- `filetype:pdf hospital GI recipe booklet strained broth yield`
- `filetype:pdf post operative gastrointestinal recipes steamed fish`
- `site:<public-health-domain> soft diet refined rice recipe no frying`

Do not use a generic “healthy recipes” query or unqualified “low-fibre
recipes” search. Every query binds a formula/process archetype.

### Hard evidence gate before a B28 ID

A raw lead receives no candidate ID until it has exact canonical identity,
primary institutional source, all mandatory ingredients and incorporated
liquid/fat quantified, no unresolved ingredient branch, no package-controlled
process, complete yield, reproducible method/endpoint and duplicate check. It
must also have credible separately recorded preliminary compatibility satisfying
`№5п = C OR flare = C`. Formula incompleteness makes medical status
indeterminate; it cannot be repaired by guessing.

### Stop rules

- Stop promoting leads when no credible target `C` remains.
- Do not manufacture 12 candidates or weaken formula, duplicate or evidence
  gates to fill capacity.
- Preserve every rejected/raw lead in a stable ledger with canonical URL and
  controlling failure.
- Record preliminary №5п and flare classifications separately and keep the OR
  gate explicit.
- Complete per-lead medical evidence before selection, not afterward.
- Stop an archetype search when remaining results are duplicates, advice-only,
  package-dependent or lack exact yield/process.

## 9. Future screening decision table

| Formula complete | Duplicate | №5п | UC flare | OR gate | Outcome |
| --- | --- | --- | --- | --- | --- |
| yes | no | C | I | pass | may receive candidate ID after all evidence checks |
| yes | no | I | C | pass | may receive candidate ID after all evidence checks |
| yes | no | C | C | pass | may receive candidate ID after all evidence checks |
| yes | no | I | I | fail | do not promote |
| yes | yes | C | I/C | pass medically | reject as duplicate; medical pass does not override duplicate |
| no | no | C claimed | I/C | apparent pass | reject/hold raw lead; formula gate overrides claim |
| no | unknown | indeterminate | indeterminate | cannot calculate | no candidate ID; obtain complete formula or stop |
| yes | no | N | C | pass | may receive candidate ID for flare only |
| yes | no | C | N | pass | may receive candidate ID for №5п only |
| yes | no | N | N | fail | do not promote |

## 10. Deferred queue and recommendation

B26-11 remains accepted and deferred. No B27 recipe is accepted; the combined
deferred queue still contains only B26-11. No production import is performed;
live production remains 74 recipes and 666 compatibility records. Product or
source projections are intentionally not recalculated. Production Batch 25 і
Research Batch 28 are not started.

Recommended next action: authorize a separate **Research Batch 28** only when
the team is ready to execute the hard evidence gate above, beginning with the
top three archetypes and stopping as soon as credible target `C` leads are
exhausted. Do not start Production Batch 25 merely to import deferred B26-11.
