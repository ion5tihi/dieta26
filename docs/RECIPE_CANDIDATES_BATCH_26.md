# Research Recipe Batch 26 — №5п and UC-flare compatibility gaps

Дата доступу: **2026-08-13**. Research-only: production data не змінено.
Vector order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / НЯК-загострення /
НЯК-ремісія.

## Provenance preflight Production Batch 24

Старт: clean `master`, `00635b30212f67ee76d899930a8943529068f1c1`,
`feat: add twenty-fourth production recipe batch`. Повний diff 11 файлів
перевірено. `recipeCatalog.ts` append-only додає лише B25-04/06/08/09/11,
16 products, 5 sources і 45 compatibility records; два existing products
отримують лише потрібний `cup`. Попередні 69 recipes і перші 621 records
незмінні, що закріплено historical slices/fingerprints. Marker Batch 23→24;
schema v1, key `dieta26.shopping.v1`, payload і stale recovery незмінні.

`src/domain/schemas/primitives.ts` додає рівно `lb`, бо B25-04 вимагає 1 lb
drained firm tofu без вигаданої metric conversion. `recipeLabels.ts`,
`normalizeUnits.ts` і `buildShoppingCopyText.ts` лише проводять unit через UI
і shopping; `lb` лишається окремою canonical unit. Решта code changes — marker
і тести п’яти imports. Сторонньої domain/persistence поведінки немає.

## Portfolio and pre-screen

Рівно 4 vegetarian mains (01–04), 3 soups (05–07), 3 genuine source snacks
(08–10), 2 flexible dessert/side (11–12). Potential №5п targets: 01, 02, 03,
07, 11, 12; potential flare targets: 01, 02, 03, 05, 07, 11, 12. Це лише
pre-screen, не доказ C.

| ID | Canonical title / institution | Category / target | Yield | Decision | Vector |
| --- | --- | --- | --- | --- | --- |
| B26-01 | [Easy Manicotti](https://medlineplus.gov/recipes/easy-manicotti/), MedlinePlus/NLM; Food Hero | main / №5п+flare | 14 × 1 shell (123 g) | reject | I/I/I/C/I/N/I/I/I |
| B26-02 | [Skillet Mac and Cheese](https://medlineplus.gov/recipes/skillet-mac-and-cheese/), MedlinePlus/NLM; Food Hero | main / №5п+flare | 4 × 1 cup (275 g) | reject | I/I/I/I/I/I/I/I/I |
| B26-03 | [Classic Macaroni and Cheese](https://medlineplus.gov/recipes/classic-macaroni-and-cheese/), MedlinePlus/NLM; NHLBI | main / №5п+flare | 8 × 1 cup | reject | I/C/I/C/I/C/I/C/I |
| B26-04 | [Pasta Caprese](https://medlineplus.gov/recipes/pasta-caprese/), MedlinePlus/NLM; NHLBI | main / gentle method | 4 × about 2¼ cups | reject | N/I/N/I/I/C/I/N/I |
| B26-05 | [Curried Pumpkin Soup](https://medlineplus.gov/recipes/curried-pumpkin-soup/), MedlinePlus/NLM; Food Hero | soup / flare | 8 × ¾ cup (223 g) | reject | I/I/I/C/I/I/I/I/I |
| B26-06 | [Spring Fling Vegetable Chowder](https://medlineplus.gov/recipes/spring-fling-vegetable-chowder/), MedlinePlus/NLM; Food Hero | soup / gentle simmer | 8 × 1 cup (240 g) | reject | N/I/N/C/I/I/I/N/I |
| B26-07 | [Creamy Soup](https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet), Memorial Sloan Kettering | soup / №5п+flare | 2 servings | reject | I/I/I/I/I/I/I/I/I |
| B26-08 | [Corn Pancakes](https://medlineplus.gov/recipes/corn-pancakes/), MedlinePlus/NLM; Food Hero | snack / genuine | 6 × one 6-inch pancake (111 g) | reject | N/I/N/I/I/N/I/N/I |
| B26-09 | [Berry Blast Off](https://medlineplus.gov/recipes/berry-blast-off/), MedlinePlus/NLM; Food Hero | snack / genuine | 4 × 1 cup (158 g) | reject | N/I/N/C/I/I/I/N/I |
| B26-10 | [My Personal Pizza](https://medlineplus.gov/recipes/my-personal-pizza/), MedlinePlus/NLM; Food Hero | snack / genuine | 1 pizza (99 g) | reject | I/I/I/C/I/I/I/I/I |
| B26-11 | [Frozen Strawberry Yogurt](https://medlineplus.gov/recipes/frozen-strawberry-yogurt/), MedlinePlus/NLM; Food Hero | dessert / flexible; №5п+flare | 7 × ½ cup (126 g) | accept | I/C/I/C/I/C/I/I/I |
| B26-12 | [Winter Squash and Carrot Purée](https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet), Memorial Sloan Kettering | side / flexible; №5п+flare | 4 servings | reject | I/I/I/C/I/C/I/I/I |

Result: **1 accept / 0 hold / 11 reject**.

## Full formulas and exact decisions

### B26-01 — Easy Manicotti

14 servings. One 8-oz package/14 shells; 1 egg; one 15-oz carton low-fat
ricotta or cottage cheese; 6 oz/about 1½ cups mozzarella; ½ cup fresh parsley
or 3 tbsp dried; ¼ tsp each salt/pepper; 1 tbsp Italian seasoning; ½ tsp garlic
powder or 2 cloves; one 24–26-oz jar/3 cups pasta sauce. At 350°F, cook pasta
per package, mix filling, put an unspecified amount sauce under shells, fill
each with about 2–3 rounded tsp, cover with sauce, bake 10–15 min until bubbly,
rest 10 min; chill within 2 h. **Reject:** package process and three required
identity branches prevent one source-original formula.

### B26-02 — Skillet Mac and Cheese

4 servings. 2 cups water; 1½ cups macaroni; 1 tsp butter or margarine; 2 tbsp
flour; ¼ tsp salt; ¼ tsp dry mustard or 1 tsp prepared; 1¼ cups nonfat or 1%
milk; 1¼ cups/5 oz cheddar. Boil water in 10-inch non-stick pan; add pasta/fat,
cover and low-simmer 5 min; whisk dry ingredients with ¼ cup then remaining
milk; uncover until most water is gone; add slurry/cheese until melted, bubbly,
thick; chill within 2 h. **Reject:** three required identity branches.

### B26-03 — Classic Macaroni and Cheese

8 servings. 2 cups macaroni; ½ cup onion; ½ cup fat-free evaporated milk; 1
lightly beaten medium egg; ¼ tsp pepper; 1¼ cups/4 oz low-fat sharp cheddar;
required cooking spray. Cook pasta per package without salt. Spray casserole
and saucepan; sauté onion about 3 min; mix; bake 350°F 25 min or bubbly; rest
10 min. **Reject:** package process plus unidentified/unmeasured spray.

### B26-04 — Pasta Caprese

4 × about 2¼ cups. 8 oz whole-wheat thin spaghetti; 1 tbsp olive oil; 4 large
tomatoes; ¼ cup basil in ⅛-inch slivers; 3 oz part-skim mozzarella; 8 pitted
black olives. Boil 3 quarts water in 4-quart pan; cook per package shortest
time, about 6 min; reserve 1 cup, drain, add oil and only enough water to coat;
mix remainder and serve now. **Reject:** package process and variable consumed
water amount.

### B26-05 — Curried Pumpkin Soup

8 × ¾ cup. ½ lb mushrooms; ½ cup onion; 2 tbsp margarine/flour; 1 tsp curry;
3 cups vegetable broth; 15-oz pumpkin; 12-oz evaporated milk; 1 tbsp honey; ½
tsp salt; ¼ tsp each pepper/nutmeg; optional chives. Sauté mushrooms/onion in
margarine; add flour/curry then broth; boil/stir 2 min until thick; add rest
and heat through. **Reject:** canonical canned-or-bouillon broth and pumpkin/
cooked-squash branches plus unspecified evaporated-milk fat prevent a fixed
medically auditable identity.

### B26-06 — Spring Fling Vegetable Chowder

8 × 1 cup. 1 tbsp oil; 1 small onion; 2 cups fresh/frozen asparagus; 1 peeled
large potato; 3 cups any-type low-sodium broth or water; 15-oz cream corn; 1
cup frozen or canned/drained peas; optional ½ tsp each salt/pepper; ½ cup
cheddar. Sauté vegetables about 10 min; add liquid/corn, cover/simmer about 10
min until potato tender; add peas/options 2–3 min; top cheese. **Reject:**
multiple required ingredient branches and unidentified cheese/liquid.

### B26-07 — Creamy Soup

2 servings: 1 cup Basic White Sauce; ½ cup puréed or baby-food vegetables
(green bean/squash/mushroom/asparagus examples); required salt/pepper to taste;
optional herbs. White sauce makes 4 servings: 1 cup milk (skim/1%/whole/
lactose-free/fortified non-dairy), 2 tbsp any oil or butter, 2–3 tbsp flour.
Cook fat/flour low until smooth/bubbly, remove/add milk, return to boil and
stir 2–3 min until thick; combine. **Reject:** vegetable/milk/fat identities,
flour amount and required seasonings remain open.

### B26-08 — Corn Pancakes

6 × one 6-inch pancake. ½ cup each cornmeal/flour; 1 tbsp baking powder; ½ tsp
salt; 2 eggs; ½ cup nonfat or 1% milk; 2 cups cooked canned/frozen/fresh corn.
Mix, **lightly grease** pan and cook at medium/300°F until golden each side;
chill within 2 h. **Reject:** grease is unidentified/unmeasured; milk/corn
identities branch.

### B26-09 — Berry Blast Off

4 × 1 cup. 1 cup strawberries; 1 cup low-fat granola; 1 cup blueberries **or
other fruit**; 1 cup low-fat plain yogurt. Layer ¼ portions, serve immediately,
chill within 2 h. **Reject:** required fruit identity is open; note further
branches fruit among frozen/thawed, canned/drained and fresh.

### B26-10 — My Personal Pizza

1 pizza. ½ English muffin; 1½ tbsp spaghetti or pizza sauce; 1 tbsp grated
cheese; 4 tbsp vegetables, fruits and/or cooked meat. At 400°F lightly toast,
top, bake 5–7 min until browned/melted, cool slightly. **Reject:** required
topping is an open category that may include prohibited meat; sauce/cheese
identities also unresolved.

### B26-11 — Frozen Strawberry Yogurt

7 × ½ cup/126 g. 4 cups unsweetened frozen strawberries; 1 cup nonfat plain
yogurt; 3 tbsp sugar. Blend 2–4 min until creamy. Serve now or freeze airtight/
in molds up to one month; frozen product becomes very firm and is scraped into
bowls. **Accept:** fixed formula, yield, bounded process, texture and storage.

### B26-12 — Winter Squash and Carrot Purée

4 servings. One ≤3-lb butternut squash halved/seeded; 3 small sliced carrots;
1 sliced garlic clove; ¼ tsp thyme; 1 tbsp unsalted butter; 2 cups water;
salt/pepper to taste. Put squash on **lightly-oiled** sheet; bake 350°F 45 min
or soft. Cover/boil carrot mixture, low-simmer 20 min or tender; purée with
scooped squash; season, put in **buttered** dish, dot butter, bake 20 min or
hot. **Reject:** oil, dish butter and seasonings unmeasured; one tablespoon
butter cannot be assigned between two uses without invention.

## Duplicate audit and projection

All 74 production recipes and B01–B25 decisions were searched by URL, title,
ID/slug and fingerprint. Before numbering, prior Tofu Banana Pudding,
Pumpkin Ricotta Shells, Autumn Squash Bisque, Green Pea Soup, Zesty Tomato
Soup, Creamy Potato Leek Soup, Mashed Potatoes, Baked Tomatoes and Cauliflower
Tots were removed. No numbered identity is duplicate or deliberate re-audit.

Only B26-11 accepted: recipes **74+1=75**; compatibility **666+9=675**;
categories **21/12/10/10/7/5/7/3**; types **57/9/9**; mains **5/8/8** and
vegetarian-main subtypes **2/1/1/1** unchanged. It is I, not C, for №5п and
flare, so all three accepted C lists (№5п/flare/both) are empty. This is a
structural dessert increase only. Production remains 74/209/69/666.
