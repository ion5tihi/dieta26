# DIETA26 — кандидати рецептів Batch 22

Дата дослідження: 2026-07-29. Це research-only batch: production-рецепти,
products, sources, compatibility records, marker, schema, storage key, code і
tests не змінювалися.

## Перевірений baseline і критичні прогалини

Дані повторно підраховано з чинного production-модуля: **57 recipes**, **170
products**, **53 canonical sources**, **513/513 compatibility records**.
Categories: main 16, breakfast 10, soup 8, dessert 6, side 8, snack 2, drink 5,
bakery 2. Marker — `production-catalog-2026-07-29-batch-20`; persistence schema
v1; storage key `dieta26.shopping.v1`.

| Профіль | C | I | N |
| --- | ---: | ---: | ---: |
| №4 | 7 | 20 | 30 |
| №5 | 15 | 32 | 10 |
| №5п | 2 | 24 | 31 |
| №8 | 23 | 28 | 6 |
| №9 | 16 | 30 | 11 |
| №10 | 28 | 12 | 17 |
| №12 | 11 | 25 | 21 |
| НЯК — загострення | 1 | 22 | 34 |
| НЯК — ремісія | 5 | 52 | 0 |

Колишнє очікування №5п `2/25/30` було арифметичною помилкою. Перевірений
розрахунок: **`2/23/29 + N + N + I = 2/24/31`**. Жоден вектор Production
Batch 20 не змінено.

№5п має C лише у `side` (Basic Polenta) і `breakfast` (Rice Porridge TAMU),
тому не має C-`soup` або C-`main`. НЯК-загострення має лише Basic Polenta
(`side`) і не має C-`soup`, C-`breakfast` або C-`main`. Статус
`individual_tolerance` прогалину не закриває.

## Compatibility-first funnel і duplicate gate

Переглянуто приблизно **67 canonical recipes** у колекціях UCLH Low Fibre,
MSK Low-Fiber/Bland/Chinese-inspired, Alberta Health Services, VA Nutrition,
MedlinePlus/Food Hero, American Diabetes Association, American Cancer Society,
UCLA Health Simms/Mann, Illinois/UNH/URI university extension, NHS/ICB та Cook
for Your Life at Fred Hutch. Snippets були лише discovery; формули відкрито на
canonical HTTPS page або PDF.

До B22-нумерації відсіяно 55 результатів. Material duplicates: MSK Easy Potato
Soup = production B17-09; MedlinePlus Perfect Hard-Cooked Eggs = production;
MSK Breakfast Egg Cups/Potato Frittata = B17-06/B17-07; UCLH Roasted Red
Pepper Soup/Chicken Vegetable Soup/Fish Chowder = B16-05…07; VA Asian
Ginger-Rice Soup = B20-04; North Tees Rice Pudding і Semolina/Ground Rice =
B02/B18. AHS Oven-Cooked Eggs не отримав ID: та сама одноінгредієнтна identity
hard-cooked egg, що й production MedlinePlus, лише інший спосіб нагрівання.

Інші pre-final exclusions: open stock/vegetable branches, package directions,
`to taste`/`as needed`, unmeasured spray, whole-chicken mass, rich cream,
alliums/spices, skins/coarse garnish, ≥3–7 g fibre per serving або source без
повного yield/method. Пошук refined-cereal та plain-egg breakfast не дав двох
нових candidates, які одночасно проходили duplicate/formula gate і мали
правдоподібний шлях до critical C: plain rice porridge та hard-cooked egg уже в
production, MSK/North Tees breakfast formulas уже досліджені, а нові egg
formulas містили whole-grain bread, dairy/fat або open spray/seasoning. Тому два
breakfast slots не заповнено слабкими sources; їх перенесено до soup/main.

Кожен B22 ID порівняно з 57 production recipes, усіма B01–21 і рештою B22 за
URL, owner/title, перекладом, formula/proportions, yield, method та endpoint.
Усі 12 numbered identities нові; duplicate result кожного — `unique`.

## Рішення B22-01…B22-12

| ID | Original / робоча українська назва | Owner; category; yield | Preliminary critical screen | Рішення |
| --- | --- | --- | --- | --- |
| B22-01 | Easy Perfectly Poached Chicken Breast / Ніжно припущена куряча грудка | American Diabetes Association; `main`; 4 × 4 oz | lean, poached, 3 g fat; aromatic broth prevents critical C | `accept` |
| B22-02 | Steamed Chicken with Vegetables and Rice / Парова курка з овочами й рисом | American Cancer Society; `main`; 4 | steamed lean chicken/rice, but lemon, squash skins and open seasoning remain | `reject` — rice package directions, spray, salt/pepper unquantified |
| B22-03 | Oven Poached Fish / Риба, припущена в духовці з молоком | University of Illinois Extension; `main`; 2 or 4 | white fish and skim milk are promising; complete formula is not single-valued | `reject` — species, scale, crumb, spray and pepper branches |
| B22-04 | Baked Fish / Запечена біла риба з лимоном і травами | University of New Hampshire Extension; `main`; 4 × 4 oz | lean 145°F fish, but acid, oil and seasoning block critical C | `reject` — fish/species and thyme-or-basil branches |
| B22-05 | Minced Chicken Congee (Jook) / Рисовий congee з курячим фаршем | Memorial Sloan Kettering; `soup`; 4 × 1 cup | soft rice/chicken base, but 19 g fat, ginger/oyster sauce and open salt/garnish | `reject` — rice/chicken branches, salt, garnish range and canola/olive mismatch |
| B22-06 | Creamy Chicken & Rice Soup / Вершковий курячий суп із рисом | UCLA Health Simms/Mann; `soup`; 6 | low-fibre soft soup, but cream/allium/stock prevent critical C | `hold` — mandatory salt and pepper have no quantities |
| B22-07 | Carrot and Coriander Soup / Морквяний суп-пюре з коріандром | U.S. Department of Veterans Affairs; `soup`; 6 × ~2 cups | smooth, but 4 g fibre, allium, cayenne/lime and coarse garnish prevent C | `reject` — potato and cilantro/parsley branches |
| B22-08 | Chinese Chicken Congee / Китайський рисовий congee з куркою | PBS Food, Mae Chandran; `soup`; 4 | soft white-rice/chicken texture, but cabbage, oyster sauce, oils and seasoning prevent C | `hold` — `1½ tsp salt or to taste` is not one formula |
| B22-09 | Creamy Potato Soup / Вершковий картопляний суп | VA Oncology Cookbook; `soup`; 4 × 1½ cups | peeled potato can be gentle; 11 g fat, 4 g fibre, alliums/dairy prevent C | `reject` — broth, flour, milk and open seasoning branches |
| B22-10 | White Rice with Vegetables / Білий рис із цибулею та часником | University of Illinois Extension; `side`; 6 × ½ cup | refined rice/low fat, but sautéed alliums prevent critical C | `accept` — optional vegetables remain outside fixed base formula |
| B22-11 | Mashed Carrots / Морквяне пюре | Food Hero, Oregon State University Extension; `side`; 2½ cups | mashed texture is promising; complete identity/state is unresolved | `reject` — fresh/frozen/canned, fat, sweetener and process branches |
| B22-12 | Glazed Squash / Запечений глазурований гарбуз | MedlinePlus/NLM; Food Hero; `side`; 6 × 159 g | 2 g fibre but skin, pepper and roasting prevent unconditional C | `reject` — squash-species branch and unmeasured spray |

Result: **2 accept / 2 hold / 8 reject**. Exactly B22-01 and B22-10 are
eligible for a separately authorized future Production Batch 21, for catalog
variety only. Their vectors are **I/I/I/C/C/I/I/I/I** and
**I/I/I/C/I/C/I/I/I**. Neither gives C to №5п or flare, so research closes
zero critical gaps.

Recurring blockers were commercial stock composition/sodium, onion/garlic,
whole eggs or dairy/fat, skin/coarse vegetable matter, acid/spice, open
seasoning and species/product branches. Smooth blending did not erase fibre.
After research №5п still lacks C-`soup`/`main`; flare still lacks
C-`soup`/`breakfast`/`main`.

Production remains **57 recipes / 513 compatibility records**; marker, schema,
storage key and all Production Batch 20 vectors are unchanged. Production
Batch 21, Research Batch 23, push and deploy were not performed.
