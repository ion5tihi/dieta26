# Recipe Candidate Batch 24

Дата доступу до всіх web-джерел: **2026-07-30**. Це research-only пакет:
production recipes, products, sources, compatibility, marker, schema, storage,
UI і tests не змінено.

## Стартовий checkpoint

- branch `master`, clean tree;
- `e2e28eee61071985f55c7ecbbb17479d08137dea` —
  `feat: add twenty-second production recipe batch`;
- 65 recipes, 176 products, 60 culinary sources, 585/585 compatibility;
- marker `production-catalog-2026-07-30-batch-22`;
- persistence schema v1, key `dieta26.shopping.v1`;
- останній baseline: full 14 files / 284 tests, окремий TypeScript check,
  Vite/PWA build і catalog integrity — pass.

## Live gap analysis після Production Batch 22

Усі числа нижче повторно обчислено з `productionRecipes`,
`productionProducts`, `productionRecipeSources` і дев’яти
`dietCompatibility` кожного recipe.

### Категорії

| Category | Count | Частка |
| --- | ---: | ---: |
| main | 18 | 27.7% |
| breakfast | 12 | 18.5% |
| soup | 10 | 15.4% |
| side | 10 | 15.4% |
| dessert | 6 | 9.2% |
| drink | 5 | 7.7% |
| snack | 2 | 3.1% |
| bakery | 2 | 3.1% |

Категорії з менш як п’ятьма recipes: **snack 2, bakery 2**.

### Principal type і main composition

У повному каталозі: **47 vegetarian / 9 chicken / 9 fish**. Із 18 main:
**2 vegetarian / 8 chicken / 8 fish**. Серед vegetarian mains є 1
legume-led, 0 tofu/soy-led, 1 egg-led і 0 grain-led; shakshuka одночасно
legume- та egg-led, тому ці функціональні підрахунки перекриваються.

Практичний дисбаланс очевидний: 16/18 mains — poultry/fish, тоді як
protein-bearing vegetarian complete meals майже відсутні. У breakfast 9/12
ідентичностей належать до porridge/oat/grit/polenta family; дві grits formulas
і численні м’які каші роблять ще одну механічну варіацію низькопріоритетною.

### Live C/I/N та compatible coverage

`I` ніде не зараховано як compatible.

| Profile | C/I/N | main | breakfast | soup | side | dessert | snack | drink | bakery |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| №4 | 10/25/30 | 1 | 4 | 1 | 2 | 2 | 0 | 0 | 0 |
| №5 | 20/35/10 | 4 | 6 | 3 | 4 | 2 | 0 | 1 | 0 |
| №5п | 7/27/31 | 1 | 3 | 1 | 2 | 0 | 0 | 0 | 0 |
| №8 | 31/28/6 | 7 | 5 | 7 | 6 | 2 | 1 | 3 | 0 |
| №9 | 19/35/11 | 7 | 5 | 5 | 2 | 0 | 0 | 0 | 0 |
| №10 | 32/16/17 | 4 | 8 | 4 | 5 | 4 | 1 | 5 | 1 |
| №12 | 16/28/21 | 2 | 7 | 2 | 3 | 2 | 0 | 0 | 0 |
| НЯК, загострення | 6/25/34 | 1 | 2 | 1 | 2 | 0 | 0 | 0 | 0 |
| НЯК, ремісія | 11/54/0 | 1 | 5 | 2 | 2 | 1 | 0 | 0 | 0 |

Найнижче compatible coverage: flare 6, №5п 7, №4 10, remission 11. №5п
тепер має C-main/C-soup/C-breakfast/C-side; flare також має всі чотири.
Їхні порожні C-категорії однакові: **dessert, snack, drink, bakery**.

Усі zero/one C-cells: №4 main/soup = 1, snack/drink/bakery = 0; №5
snack/bakery = 0, drink = 1; №5п main/soup = 1,
dessert/snack/drink/bakery = 0; №8 snack = 1, bakery = 0; №9
dessert/snack/drink/bakery = 0; №10 snack/bakery = 1; №12
snack/drink/bakery = 0; flare main/soup = 1,
dessert/snack/drink/bakery = 0; remission main/dessert = 1,
snack/drink/bakery = 0.

## Selection strategy

Портфель спочатку додає чотири distinct vegetarian mains, з них три
legume-bearing. Далі він перевіряє 8 recipes для bakery/snack/drink/dessert.
П’ять formulas (B24-05/06/07/09/11) мають plausibly gentle/low-fibre path для
№5п або flare без адаптації. Sources: MyPlate 2, AHA 2, MedlinePlus 2,
Mayo 2, NHS 1, King Arthur 1, UHN 1, Colorado State University 1.
Narrow families: lentil/black-bean burger 2, watermelon drink 2; решта по 1.

## Candidate summary

Canonical vector order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / flare /
remission.

| ID | Source | Category | Yield | Decision | Vector | Blocker or value |
| --- | --- | --- | --- | --- | --- | --- |
| B24-01 | [Tastee Burgers](https://www.myplate.gov/recipes/supplemental-nutrition-assistance-program-snap/tastee-burgers), MyPlate/WSU Extension | main | 8 × 238 g | reject | N/I/N/I/I/I/I/N/I | protein-bearing lentil burger; butter-or-margarine branch is structural |
| B24-02 | [Black Beans and Rice](https://recipes.heart.org/en/recipes/black-beans-and-rice), AHA | main | 4 × 1½ cups | reject | N/I/N/C/I/C/I/N/I | legume-rice entrée; garlic branch and package-controlled rice |
| B24-03 | [Leek and Mushroom Orzo](https://medlineplus.gov/recipes/leek-and-mushroom-orzo/), NLM/Food Hero | main | 9 × ½ cup / 151 g | reject | N/I/N/I/I/I/I/N/I | distinct creamy orzo; chicken-or-vegetable broth branch |
| B24-04 | [Black bean burgers with chipotle ketchup](https://www.mayoclinic.org/healthy-lifestyle/recipes/black-bean-burgers-with-chipotle-ketchup/rcp-20049605), Mayo Clinic | main | 6 burgers | accept | N/I/N/I/I/I/I/N/I | complete bean/rice/pecan patty with sauce and fixed endpoints |
| B24-05 | [Corn Bread](https://www.myplate.gov/web/web/recipes/corn-bread), MyPlate/Cornell Extension | bakery | 12 × 2-inch square | reject | I/C/I/C/I/C/C/C/C | low-fibre bakery candidate; pan grease has no quantity |
| B24-06 | [Watermelon Cooler](https://medlineplus.gov/recipes/watermelon-cooler/), NLM/Food Hero | drink | 3 × 1 cup / 194 g | accept | I/C/I/C/I/C/I/C/C | exact two-ingredient, seedless, smooth drink |
| B24-07 | [Mini apple and banana muffins](https://www.nhs.uk/healthier-families/recipes/mini-apple-and-banana-muffins/), NHS | bakery | 12 muffins | accept | I/C/I/C/I/C/I/C/C | fixed refined-flour mini muffin; optional flavourings remain optional |
| B24-08 | [Frozen Yogurt Bark](https://recipes.heart.org/en/recipes/frozen-yogurt-bark), AHA | snack | 8 | reject | N/I/N/C/I/C/I/N/I | new frozen snack; sweetener and berry branches are structural |
| B24-09 | [Watermelon-cranberry agua fresca](https://www.mayoclinic.org/healthy-lifestyle/recipes/watermeloncranberry-agua-fresca/rcp-20049628), Mayo Clinic | drink | 6 × ~¾ cup | accept | I/C/I/C/I/C/I/C/C | exact low-fibre strained drink, distinct from B24-06 |
| B24-10 | [Popovers](https://www.kingarthurbaking.com/recipes/popovers-recipe), King Arthur Baking | bakery | 12 medium | reject | I/I/I/I/I/I/I/I/I | exact method but milk-fat branch and unmeasured pan grease |
| B24-11 | [Banana Yogurt Cookie Delight](https://www.uhn.ca/PrincessMargaret/PatientsFamilies/Patient_Family_Library/diet_nutrition/Documents/PMCF_GoesDownEasyRecipeEBook.pdf#page=19), UHN | dessert | 8 | reject | I/C/I/I/I/C/I/C/C | adult oncology/digestive-health dessert; yogurt and spice branches |
| B24-12 | [No Bake Pumpkin Bites](https://www.chhs.colostate.edu/krnc/recipes/snacks/), Colorado State University | snack | 25 bites | reject | N/I/N/I/I/I/I/N/I | practical snack; flax/wheat-germ and honey/maple branches |

Result: **4 accept / 0 hold / 8 reject**. Production Batch 23 eligibility:
**B24-04, B24-06, B24-07, B24-09**.

## Full source facts and formulas

### B24-01 — Tastee Burgers

Institution: USDA MyPlate; source attribution Favorite Recipes for Family
Meals, Washington State University Extension. Adult/general formula, 8
servings, 238 g each. Ingredients: 1¼ cups dry lentils; 3 cups water; 1 cup
chopped onion; 1 cup grated carrot; 3 cups breadcrumbs; 1 egg; 1 tsp garlic
powder; ½ tsp oregano; ½ tsp salt; 3 tbsp **margarine or butter**; 4 oz sliced
cheddar. Rinse lentils; boil water; covered low cook 15 min; add onion/carrot
and cook another 15 min until tender; cool slightly; mix crumbs, egg and
seasonings; melt chosen fat; drop rounded ½-cup portions, flatten, brown both
sides until firm/golden; add cheese; serve and refrigerate leftovers within
2 h. No authored temperature. Reject: the mandatory fat identity is not
single-valued; extra evidence would need a source-authored fixed choice.

### B24-02 — Black Beans and Rice

American Heart Association, professional health organization; adult/general.
4 servings of 1½ cups; prep 10, cook 35, total 45 min. Ingredients: 2 cups
uncooked instant brown rice; ¼ cup lime juice; 2 tsp plus 2 tbsp extra-virgin
olive oil, divided; ½ tsp salt; 1 finely chopped medium onion; 2 minced garlic
cloves **or** 1 tsp jarred minced garlic; 2 tsp cumin; 1 tsp chili powder; one
15-oz can no-salt-added black beans, rinsed/drained; optional 2 tbsp cilantro
and 2 tbsp oregano. Prepare rice by package directions without salt/margarine;
whisk lime, 2 tsp oil and salt; cook onion 3 min, garlic 1 min, spices 1 min,
warm beans, then combine with rice/dressing and optional herbs. Reject:
mandatory garlic identity branches and water/time are delegated to an
unspecified instant-rice package.

### B24-03 — Leek and Mushroom Orzo

MedlinePlus/NLM, Food Hero recipe; adult/general. 9 servings, ½ cup (151 g);
prep 15, cook 30, total 45 min. Ingredients: 2 cups chopped leeks; 1 tbsp oil;
2 cups sliced mushrooms; 1 cup dry orzo; 2 cups **chicken or vegetable**
broth; 1½ cups chopped tomato; 3 tbsp cream cheese; 1 tsp garlic powder; ¼ tsp
each salt and pepper. Sauté leeks ≈5 min until soft; mushrooms ≈5 min until
soft; toast orzo ≈3 min; add broth, boil, simmer ≈8 min until almost tender;
add tomato ≈2 min until tender; off heat stir in remaining ingredients; serve
warm and refrigerate within 2 h. Reject: broth determines vegetarian identity,
sodium and compatibility, but the source does not choose it.

### B24-04 — Black bean burgers with chipotle ketchup

Mayo Clinic Staff; professional medically affiliated culinary source;
adult/general. Serves 6, one prepared burger. Ingredients: 1¼ cups dried black
beans, soaked overnight and drained; 3 cups water; 1 bay leaf; 2 peeled,
seeded, diced Roma tomatoes; 1 chopped yellow onion; 4 minced garlic cloves;
1 tbsp tomato paste; 1 tbsp wine vinegar; 1 minced chipotle in adobo; 1¾ tsp
cumin; ½ tsp salt; 1½ tbsp canola oil; ½ red bell pepper; ½ cup cooked brown
rice; ¼ cup chopped pecans; 1 sliced green onion; 1 beaten egg; ¾ cup fresh
whole-grain breadcrumbs; 6 whole-grain buns; 6 tomato slices; 6 red-onion
slices; 3 Bibb lettuce leaves, halved. Simmer beans partially covered 60–70
min until tender; discard bay. Boil then uncovered-simmer ketchup ≈5 min until
thick. Sauté onion 4 min and pepper/garlic 3 min; cool. Coarsely process beans,
vegetables, rice, pecans, green onion and cumin; fold in egg/crumbs; form six
¾-inch patties; pan-cook once-turned 7–9 min total until browned and heated
through; assemble exactly. Accept: formula, yield, temperature-independent
endpoints and timing are bounded; no branch or package dependence.

### B24-05 — Corn Bread

USDA MyPlate; Cornell University Cooperative Extension, Division of
Nutritional Sciences. Adult/family; 12 servings, 2-inch square. Ingredients:
1 cup cornmeal; 1 cup all-purpose flour; 2 tbsp sugar; 1 tbsp baking powder; 1
egg; ¼ cup vegetable oil; 1 cup skim milk. Heat to 425°F/218°C; **grease** an
8×9-inch pan; combine dry ingredients; beat egg; add liquids, mix; pour; bake
20–25 min until firm or centre pick clean. Listed flavour variations are not
baseline. Reject: source consumes pan grease but gives neither identity nor
quantity; no structured-field timing issue is involved.

### B24-06 — Watermelon Cooler

MedlinePlus/NLM; Food Hero; adult/general. 3 servings, each 1 cup (194 g);
prep/total 5 min, cook 0. Ingredients: 3 cups cubed seed-removed watermelon;
½ cup orange juice. Blend tightly covered until smooth; drink immediately;
refrigerate leftovers within 2 h. The note that two oranges yield about ½ cup
does not change the ingredient identity. Accept: complete two-item formula,
yield, no required temperature, and reproducible smooth endpoint.

### B24-07 — Mini apple and banana muffins

NHS Healthier Families, government health service; family recipe suitable for
adults. Makes 12; prep 20, cook 25 min. Ingredients: 150 g plain flour; 1½ tsp
baking powder; 50 g caster sugar; 100 ml semi-skimmed milk; 1 egg; optional 1
tsp vanilla; 40 g melted lower-fat spread; 1 medium peeled/cored/chopped apple;
1 medium mashed banana. Optional ½ tsp mixed spice/cinnamon is separate. Heat
to 200°C/fan 180°C; put 12 paper cases in tray; combine dry; whisk liquids;
combine with fruit without overmixing; portion; bake 20–25 min until risen and
golden; cool on rack. Accept: optional items remain optional; fixed base,
yield, range and endpoint are representable without invented precision.

### B24-08 — Frozen Yogurt Bark

American Heart Association; professional health organization; adult/general.
8 servings; prep/total shown as 5 min plus overnight freeze. Ingredients: 1½
cups fat-free plain Greek yogurt; 2 tbsp **honey or maple syrup**; 2 tbsp
chopped unsalted almonds; ½ cup chopped mango; ½ cup blueberries; ¼ cup
**blackberries or raspberries**. Whisk yogurt/sweetener; spread thinly on
parchment in 13×9×2-inch dish; press nuts and fruit; cover and freeze
overnight; break and eat immediately (melts after ≈15 min). Reject: two
mandatory identity branches prevent one source-original formula.

### B24-09 — Watermelon-cranberry agua fresca

Mayo Clinic Staff; *The New Mayo Clinic Cookbook* formula; adult/general and
explicitly tagged low-fibre. Serves 6, about ¾ cup. Ingredients: 2½ lb seedless
watermelon, rind removed and diced (≈7 cups); 1 cup fruit-sweetened cranberry
juice/nectar; ¼ cup lime juice; 1 lime cut into 6 slices. Blend watermelon
smooth; fine-sieve to remove pulp; stir in juices; refrigerate until very cold;
serve in chilled glasses with one lime slice. Accept: fixed formula and yield;
the chill endpoint replaces a nonexistent need for cook temperature/time.

### B24-10 — Popovers

King Arthur Baking, recipe by PJ Hamel; recognized professional baking source.
Selected published standard muffin-pan path yields 12 medium; prep 5, bake
35–40, total 45 min. Ingredients: 4 large eggs warmed in hot water 10 min; 1½
cups/340 g **skim, low-fat or full-fat milk**; ¾ tsp salt; 1½ cups/180 g
all-purpose flour; 3 tbsp/43 g melted butter. Sweet butter is optional and not
baseline. Heat to 450°F/232°C; **grease pan thoroughly**; whisk egg/milk/salt,
add flour until frothy, stir butter, fill ⅔–¾; bake unopened 20 min; reduce to
350°F/177°C for 10–15 min until deep golden; vent and serve. Reject: mandatory
milk identity branches and unmeasured grease remain despite bounded time.

### B24-11 — Banana Yogurt Cookie Delight

University Health Network/Princess Margaret Cancer Centre, *Goes Down Easy*,
adult oncology and digestive-health context. Makes 8; 1 g fibre/serving.
Ingredients: 36 vanilla wafers; 2 bananas in ½-inch slices; two 175 g
containers of low-fat **vanilla, peach or plain yogurt**; ¼ tsp **cinnamon or
nutmeg**. Line an 8-inch dish with crumbled wafers; layer banana and yogurt;
sprinkle selected spice; cover and refrigerate overnight. Lactose-free yogurt,
other cookies and Greek yogurt are tips, not baseline. Reject: the baseline
still contains mandatory yogurt-flavour and spice branches. Special
population is adult and appropriate for research, but no therapeutic claim is
transferred.

### B24-12 — No Bake Pumpkin Bites

Colorado State University Kendall Reagan Nutrition Center; university
nutrition program; adult/general. Yield 25, serving 1 bite. Ingredients: 1 cup
rolled oats; ⅔ cup toasted coconut flakes; ⅓ cup peanut butter; ½ cup ground
**flaxseed or wheat germ**; ½ cup chocolate chips; ¼ cup **honey or maple
syrup**; 1 cup pumpkin purée; ½ cup dried cranberries; 1 tsp chia seeds; 1 tsp
vanilla. Mix; chill 30 min; roll 1-inch balls; refrigerate up to one week or
freeze up to three months. Reject: two mandatory branches are structural and
cannot be resolved by schema precedent.

## Duplicate and product feasibility gate

All titles, formula/process identities and URLs were compared with 65
production recipes and B01–B23 candidates. B24-01/B24-04 are the permitted two
burger-family candidates but differ materially: lentil skillet patties versus
black-bean/rice/pecan patties with authored chipotle ketchup. B24-06/B24-09
are the permitted two watermelon drinks: unstrained orange blend versus
fine-strained cranberry-lime agua fresca. None is a seasoning-only rename,
garnish swap or formula already numbered earlier.

| ID | Reusable product identities | Likely new definitions / unit risks |
| --- | --- | --- |
| B24-01 | water, onion, carrot, egg, garlic powder, oregano, salt, butter, cheddar | dry lentils, breadcrumbs; unresolved margarine/butter |
| B24-02 | olive oil, salt, onion, garlic, cumin, chili powder, cilantro | instant brown rice, black beans, lime juice; package directions |
| B24-03 | leek, oil, mushroom, tomato, cream cheese, garlic powder, salt, pepper | dry orzo; unresolved broth identity |
| B24-04 | water, bay, Roma tomato, onion, garlic, tomato paste, cumin, salt, bell pepper, egg | dried black beans, wine vinegar, chipotle, canola oil, cooked brown rice, pecans, whole-grain crumbs/buns, Bibb lettuce; existing units suffice |
| B24-05 | cornmeal, flour, sugar, baking powder, egg, vegetable oil, skim milk | no food unit extension; missing grease identity/quantity |
| B24-06 | orange juice | seedless watermelon prepared as measured cup; `cup` required |
| B24-07 | flour, baking powder, sugar, milk, egg, vanilla, lower-fat spread, apple, banana | no unit extension; prepared fruit states need exact aliases |
| B24-08 | Greek yogurt, honey, mango, blueberries, raspberries | almonds, maple syrup/blackberry branches; solid `cup` definitions |
| B24-09 | watermelon, lime | fruit-sweetened cranberry nectar and lime juice; `lb/cup` can use existing authoritative conversion contract only |
| B24-10 | egg, salt, flour, butter, milk | milk-fat branch; unmeasured grease; no new enum unit |
| B24-11 | banana, cinnamon, nutmeg | exact vanilla wafer and yogurt flavour identity branches |
| B24-12 | oats, peanut butter, honey, pumpkin, vanilla | coconut, flax/wheat germ, chocolate chips, maple syrup, cranberries, chia; solid cups are schema-representable with product-specific allowed units |

No production ID, ProductDefinition, RecipeSource, unit, conversion or
compatibility record was created.

## Second decision audit

Every reject was checked against the canonical card, source notes, package/
manufacturer dependency and production precedents for `prepMinutes: 0`,
ranges, approximate/endpoint-controlled time, conversions and shared sources.
No recipe was rejected for a missing standalone prep total, range,
approximation or temperature irrelevant to its method. B24-04/06/07/09 remain
accepts. The eight rejects remain structural: authored identity branch,
package-dependent process, or consumed unmeasured pan fat. **No decision
changed; original and post-second-audit totals are both 4/0/8.**

## Portfolio result and production protection

- exactly 12 unique IDs, B24-01…B24-12;
- exactly 4 vegetarian mains; B24-01/02/04 are protein-bearing;
- 8 underrepresented non-main candidates;
- at least four plausible №5п/flare candidates: B24-05/06/07/09/11;
- max two per publisher and narrow family;
- accepted eligibility: B24-04, B24-06, B24-07, B24-09;
- production remains **65 / 176 / 60 / 585**, marker Batch 22, schema/key v1;
- Production Batch 23 and Research Batch 25 were not started.
