# DIETA26 — source audit рецептів Batch 13

Дата доступу: 2026-07-26. Усі 12 canonical HTTPS pages відкрито безпосередньо
і перевірено за повним recipe body. B13-01, B13-07 і B13-08 — Food Hero,
Oregon State University Extension (`institutional_verified`, `culinary`);
решта — MedlinePlus, U.S. National Library of Medicine/NIH, з прямою Food Hero
атрибуцією (`institutional_verified`, `culinary`). Snippets, mirrors, comments
і notes-варіації не використано як base formula.

## Fidelity audit 12 canonical cards

### B13-01 — Tofu “Egg” Salad

- Yield 1 cup; prep/total 20 min; servings не наведені.
- Mandatory: 1 cup (3 oz) extra-firm tofu; 2 tbsp celery; 1 tbsp onion; по 1
  tbsp light mayonnaise і nonfat/lowfat yogurt; 1/4 tsp mustard; 1/2 tsp lemon
  juice; по 1/8 tsp salt/pepper. Optional: 1/8 tsp dill.
- Press/crumble tofu, mix vegetables; separately mix dressing, gently combine;
  use as sandwich/wrap/salad filling. Refrigerate within 2 h. Temperature і
  numeric endpoint не застосовні; qualitative endpoint — combined spread.
- Amounts fit `g`/`tbsp`/`tsp`; likely new tofu/celery/mayonnaise/mustard product
  definitions, other products reusable. Fidelity risks: source gives yield but
  no servings, so integer `baseServings` would be invented, and the
  nonfat/lowfat yogurt branch cannot be silently selected. Decision `hold`.

### B13-02 — Tofu Banana Pudding

- 7 servings; serving 1/2 cup (120 g); prep/total 15 min; cook 0.
- 16 oz silken tofu; 3 ripe bananas (2 mashed, 1 sliced); 2 tbsp sugar; 1 tsp
  vanilla. All mandatory; no branch or optional ingredient.
- Blend tofu, two bananas, sugar and vanilla until smooth; portion, cover and
  chill; sliced banana only at serving. Refrigerate leftovers within 2 h.
  Temperature/numeric endpoint not applicable; endpoint smooth and chilled.
- Exact source mass/pieces/spoons and integer servings are representable.
  Banana and sugar likely existing; silken tofu and vanilla likely new.
  Decision `accept`: no conversion, adaptation or unresolved process branch.

### B13-03 — Vegetarian Chili

- 8 servings; 1 cup (236 g); prep/cook/total 15/30/45 min.
- Mandatory formula: 2 tsp oil; 2 garlic cloves **or** 1/2 tsp powder; onion;
  pepper; 2 cups mushrooms; 1 cup corn, fresh/frozen/canned-drained; 15.5 oz
  pinto beans; 8 oz tomato sauce; 14.5 oz stewed tomatoes; 1/2 cup dry bulgur;
  1 cup water; measured oregano/cumin/chilli; 3/4 cup cheddar.
- Sauté 350°F for 6–8 min; add remaining except cheese; covered low 10–15 min
  until bulgur soft; add cheese; refrigerate within 2 h. Optional notes propose
  substitutions/toppings and unmeasured extra water; none silently selected.
- New bean/bulgur/mushroom products likely; many reusable. Solid cups, garlic
  branch and corn-state branch exceed current schema. Decision `hold`.

### B13-04 — Tortilla Casserole

- 12 servings; 1 wedge (138 g); prep/cook/total 15/15/30 min.
- 1 cup salsa; 8 oz tomato sauce; 15 oz black beans; 15 oz canned corn **or**
  1 cup frozen; 1/2 cup cilantro; four 10-inch tortillas; 1.5 cups (6 oz)
  low-fat Monterey Jack **or** Mexican-blend cheese; unmeasured oil/spray.
- Layer sauce, bean mix and cheese; 500°F, 12–15 min until cheese melts and
  filling is hot; refrigerate within 2 h. No numeric food-safety endpoint.
- Can masses and pieces fit, but salsa/cilantro cups, corn/cheese branches and
  unmeasured coating do not. Likely new tortilla/black-bean/salsa definitions.
  Decision `hold`.

### B13-05 — Pumpkin Ricotta Stuffed Shells

- 6 servings; 2 shells (163 g); prep/cook/total 20/45/65 min.
- 12 jumbo shells (half 12 oz package); 1.25 cups nonfat ricotta; 3/4 cup
  pumpkin; 1/2 cup Parmesan; 1/2 tsp garlic powder **or** 2 cloves; 2 tbsp
  basil; 1/4 tsp sage; salt/pepper; 1 cup pasta sauce.
- Cook shells per package; fill about 3 tbsp each; 350°F covered 30 min and
  uncovered 15 min. Refrigerate within 2 h. Endpoint is completion of authored
  bake stages; no numeric safety endpoint.
- Shell pieces and spices fit, but four solid/semi-solid cups and garlic branch
  do not. Likely new jumbo-shell/ricotta/sage definitions. Decision `hold`.

### B13-06 — Spinach and Black Bean Enchiladas

- 16 servings; 1/2 enchilada (139 g); prep/cook/total 15/20/35 min.
- 10 oz frozen spinach; 15 oz black beans; 1.5 cups corn; 3 green onions; 1/3
  cup cilantro; 2 cups mozzarella; 28 oz enchilada sauce; 8 whole-wheat
  tortillas; unmeasured pan spray. Notes offer separate sauce and tortilla
  variations, not silently merged into base.
- Drain spinach; roll measured filling; 375°F 20 min until heated through and
  cheese bubbly; refrigerate within 2 h. No numeric endpoint.
- Masses/pieces fit; solid-volume corn/cilantro/cheese and spray do not. Likely
  new spinach/enchilada-sauce/tortilla definitions. Decision `hold`.

### B13-07 — Smashed Garbanzo Bean Salad

- Yield 3 cups; prep/total 20 min; servings не наведені.
- Two 15 oz cans garbanzos; 1/3 cup mayonnaise; 1 tsp soy sauce; 1 tbsp mustard;
  1/2 cup red onion; 1 celery stalk; 1/4 cup parsley **or** dill; 2 tbsp lemon;
  1 tbsp relish **or** pickle; optional 1/4 tsp salt; mandatory 1/4 tsp pepper.
- Mash to preferred texture, stir in remainder, refrigerate until serving and
  within 2 h. No thermal/numeric endpoint.
- Can masses, piece and spoons partly fit, but no servings plus herb and pickle
  branches block identity. Likely new garbanzo/relish definitions. `hold`.

### B13-08 — Vegetable and Rice Skillet Meal

- Makes 8 cups; prep 10, cook 30 min; servings не наведені.
- 1 tbsp oil; 1 cup onion; 1 tsp fresh ginger **or** 1/2 tsp ground; measured
  turmeric/cumin; 2 cups mixed vegetables from open examples; 1 large potato;
  1 cup dry white rice; 1 tsp salt; 2.5 cups water; 15.5 oz kidney beans.
- At 300°F cook aromatics 1 min; add remainder, boil, cover and simmer 20–25
  min; refrigerate within 2 h. Brown-rice and additions are variations.
- Open vegetable identity, ginger branch, solid cups and missing servings
  require editorial choices. Likely new kidney-bean/rice/ginger definitions.
  Decision `hold`.

### B13-09 — Kale and White Bean Soup

- 5 servings; 1 cup (241 g); prep/cook/total 15/15/30 min.
- 1 cup onion; 4 garlic cloves **or** 1 tsp powder; 1 tbsp margarine **or**
  butter; 2 cups any low-sodium broth; 1.5 cups cooked beans **or** 15 oz can;
  1.75 cups tomatoes **or** 14.5 oz can; 1 tbsp seasoning; 3 cups fresh/frozen
  kale.
- Sauté aromatics, boil broth/beans/tomatoes, covered simmer 5 min; add kale and
  seasoning 3–5 min until softened; refrigerate within 2 h.
- Yield/endpoints are clear, but six product/state branches and solid cups
  cannot map as one original. Likely new kale/white-bean definitions. `hold`.

### B13-10 — Autumn Squash Bisque with Ginger

- 10 servings; 1 cup (286 g); prep/cook/total 15/45/60 min.
- 2 tsp oil; 2 cups onion; 2 lb prepared winter squash; 2 pears **or** 15 oz
  canned; 2 garlic cloves; 2 tbsp fresh ginger **or** 1 tsp ground; 1/2 tsp
  thyme; 4 cups chicken **or** vegetable broth; 1 cup water; 1 tbsp lemon;
  1/2 cup nonfat yogurt.
- Sauté onion 3–4 min, other solids 1 min; covered low simmer 35–45 min until
  squash tender; purée, reheat, add lemon and measured yogurt; refrigerate
  within 2 h. Numeric safety endpoint absent, qualitative endpoints clear.
- Squash mass/pieces/spoons fit; pear/ginger/broth branches and yogurt volume do
  not. Likely new pear/winter-squash/ginger definitions. `hold`.

### B13-11 — Mashed Parsnips and Potatoes

- 6 servings; 1/2 cup (131 g); prep/cook/total 15/25/40 min.
- 1/2 lb parsnips; 1 lb potatoes; 1/2 cup low-fat yogurt **or** milk; measured
  salt/pepper/garlic; 1 tbsp margarine **or** butter.
- Scrub and “peel if needed”; simmer under process water 15–20 min until soft;
  drain, mash, mix and serve hot; refrigerate within 2 h.
- Vegetable masses and spoons fit; dairy/fat/peeling branches and dairy cup do
  not. Parsnip exists; potato/dairy reusable. Decision `hold`.

### B13-12 — Baked Zucchini with Tomato Sauce

- 8 servings; 1/2 cup (102 g); prep/cook/total 5/45/50 min.
- 2 medium zucchini; 14.5 oz diced tomatoes with juice; 2 tsp garlic powder
  **or** 8 cloves; 1/2 tsp salt; 1 tbsp Parmesan. Notes are variations.
- Slice 1/2-inch rounds; top and bake uncovered at 375°F for 35–40 min;
  refrigerate within 2 h. No separate qualitative or numeric doneness test.
- Pieces/can mass/spices fit; garlic branch and solid Parmesan tbsp do not.
  Zucchini likely new; tomato/Parmesan reusable. Decision `hold`.

## Audit result

Coverage: 12/12 accessible canonical pages, 12/12 recipe bodies, 12 unique
HTTPS URLs and identities. Decisions: 1 `accept`, 11 `hold`, 0 `reject`.
Nothing was converted from cup to mass, no branch was silently chosen, no
serving count or endpoint was invented, and no adaptation was created.
