# DIETA26 — source audit рецептів Batch 22

Дата доступу: 2026-07-29. Scope: рівно B22-01…B22-12. Усі evidence URLs
відкрито напряму; search snippets, reposts, mirrors, social/video-only pages та
AI summaries не використовувалися як recipe evidence.

## Canonical source index

| ID | Owner / source class | Canonical URL |
| --- | --- | --- |
| B22-01 | American Diabetes Association, Diabetes Food Hub / `institutional_verified` | <https://diabetesfoodhub.org/recipes/easy-perfectly-poached-chicken-breast> |
| B22-02 | American Cancer Society / `institutional_verified` | <https://www.cancer.org/cancer/risk-prevention/diet-physical-activity/eat-healthy/find-healthy-recipes/main-dishes/steamed-chicken-with-vegetables-and-rice.html> |
| B22-03 | University of Illinois Extension / `institutional_verified` | <https://extension.illinois.edu/diabetes/recipes/oven-poached-fish> |
| B22-04 | University of New Hampshire Extension / `institutional_verified` | <https://extension.unh.edu/blog/2019/12/baked-fish?page=1> |
| B22-05 | Memorial Sloan Kettering Cancer Center / `institutional_verified` | <https://www.mskcc.org/cancer-care/patient-education/chinese-inspired-menu> |
| B22-06 | UCLA Health Simms/Mann Center for Integrative Oncology / `institutional_verified` | <https://www.uclahealth.org/simms-mann-center/recipes/creamy-chicken-rice-soup> |
| B22-07 | U.S. Department of Veterans Affairs Nutrition and Food Services / `institutional_verified` | <https://www.nutrition.va.gov/docs/Recipes/SideDishes/Carrot-and-Coriander-SoupOCT2021.pdf> |
| B22-08 | PBS Food; professional author Mae Chandran / `professional_verified` | <https://www.pbs.org/food/recipes/chinese-chicken-congee> |
| B22-09 | VA Oncology Cookbook; Robin LaCroix, RD, CSO / `institutional_verified` | <https://www.nutrition.va.gov/NUTRITION/docs/Cookbooks/OncologyCookbookMar2024.pdf> |
| B22-10 | University of Illinois Extension / `institutional_verified` | <https://extension.illinois.edu/diabetes/recipes/white-rice-vegetables> |
| B22-11 | Food Hero, Oregon State University Extension / `institutional_verified` | <https://foodhero.org/recipes/mashed-carrots> |
| B22-12 | MedlinePlus, U.S. National Library of Medicine; Food Hero / `institutional_verified` | <https://medlineplus.gov/recipes/glazed-squash/> |

## Повний fidelity audit

### B22-01 — Easy Perfectly Poached Chicken Breast

- Yield/time/category: 4 servings, one 4-oz breast; prep 5 min, cook 20 min;
  `main`.
- Required formula: 4 cups low-sodium chicken broth; 1 medium yellow onion,
  quartered; 2 medium carrots, chopped; 2 celery stalks, chopped; 3 smashed
  garlic cloves; 1 bay leaf; 1/2 tsp kosher salt; 1/2 tsp black pepper; four
  boneless skinless chicken breasts, 4 oz each. Optional ingredients: none.
- Method/endpoint/texture: simmer broth and aromatics; add chicken, cover and
  hold on low 15–20 min to **165°F**; remove, rest, then slice or shred. Tender
  moist intact/shreddable chicken; vegetables and liquid are not a serving
  instruction.
- Mapping: exact oz masses can use the established deterministic 28.34952 g/oz
  mapping; `cup`, `piece`, `tsp`, `g` already exist. Existing product identities
  cover yellow onion, carrot/celery/garlic, bay, kosher salt, pepper,
  reduced-sodium chicken broth and boneless skinless breast. No new unit or
  required product is expected.
- Duplicate: unique versus production and B01–21, including B03-07 Washington
  Post Poached Chicken Breasts: different owner, aromatic ratio, yield and
  165°F covered-low sequence.
- Decision: **`accept`**. Fixed source-original formula, reproducible endpoint,
  `originStatus: original`, `adaptations: []`; no blocker.

### B22-02 — Steamed Chicken with Vegetables and Rice

- Yield/category: 4; `main`; source gives no aggregate prep/cook time.
- Required formula: 1 cup rinsed basmati or other rice; 1 thinly sliced lemon;
  1 lb boneless skinless breast in 1-inch strips; salt and freshly ground
  pepper; 1 thinly sliced carrot, zucchini and yellow squash; nonstick spray for
  basket. Optional soy/tamari dipping sauce is a separate serving suggestion.
- Method: cook rice by package directions; simmer 1–2 inches lemon water;
  spray basket, season/layer chicken and carrot, steam covered 8 min; add both
  squashes and steam 5 min until chicken cooked through and vegetables tender;
  serve with rice.
- Mapping/blockers: rice identity/method, spray amount and salt/pepper amounts
  are open; zucchini/squash skins are not removed. No exact computational
  formula or numeric safety endpoint can be reconstructed without invention.
- Duplicate: unique. Decision: **`reject`**; structural incompleteness, not a
  one-blocker hold.

### B22-03 — Oven Poached Fish

- Yield/category: source publishes separate 2- and 4-serving scales; `main`.
  Two-serving formula is 1/2 lb firm white fish, 1/4 cup skim milk, 2 tbsp
  seasoned crumbs, black pepper, 2 tsp Parmesan and cooking spray; four-serving
  scale doubles measured items.
- Alternatives: haddock/flounder/sole/orange roughy/catfish; fresh or frozen;
  two yields. Pepper and spray are unmeasured.
- Method/endpoint: spray dish; arrange fish, pour milk, add crumb/pepper/cheese;
  bake 400°F about 15 min until white and hot through the thickest part.
- Mapping/duplicate: source units exist but no single fish/product, state,
  formula scale or exact prep-fat amount exists. Unique versus all prior fish.
- Decision: **`reject`**; several material branches prevent faithful import.

### B22-04 — Baked Fish

- Yield/time/category: 4 × 4 oz; prep 5 min, cook 25 min; `main`.
- Required formula: 1 lb fresh-or-frozen white fish (tilapia, halibut or cod);
  1/4 tsp paprika, garlic powder and onion powder; 1/8 tsp pepper and oregano;
  1/8 tsp thyme **or** basil; 1 tbsp lemon juice; 1 tbsp canola oil.
- Method/endpoint: thaw if needed; place in dish; combine seasoning/lemon/oil,
  coat fish; bake 350°F 20–25 min until **145°F** and flakes.
- Mapping/duplicate: quantities/endpoints are clear, but species/state and
  thyme/basil change product identity. Unique versus B19-08 and production fish.
- Decision: **`reject`**; more than one unresolved formula branch.

### B22-05 — Minced Chicken Congee (Jook)

- Yield/time/category: 4 × 1 cup; prep 10, marinade 30, cook 40, total 80 min;
  `soup`.
- Required formula: 1 cup jasmine **or** long-grain rice; 9 cups water; 12 oz
  chicken breast **or** thigh, minced; 2 tsp ginger strips; salt; marinade of 2
  tsp cornstarch, 1 tbsp oyster sauce, 2 tbsp water, 2 tbsp canola oil; garnish
  2–3 chopped spring onions.
- Method/endpoint: rinse rice; boil with water, vented-cover simmer about 30
  min; whisk 2–3 min; add marinated chicken and boil, then cook 5 min until
  cooked through; add ginger and salt to taste; garnish. Source method calls the
  listed canola oil “olive oil”. Soft broken-rice porridge with minced chicken.
- Mapping/duplicate: unique versus UW B17-11 congee, but rice, poultry, garnish
  range, open salt and oil-name contradiction prevent one formula.
- Decision: **`reject`**.

### B22-06 — Creamy Chicken & Rice Soup

- Yield/time/category: 6; prep 10 min, cook 30 min; `soup`.
- Required formula: 2 cups cooked shredded chicken; 1/2 cup uncooked white rice;
  1 small diced onion; 5 cups chicken broth; 1/2 cup heavy cream; mandatory salt
  and pepper to taste. One small diced carrot is explicitly optional.
- Method/endpoint: boil broth, cook rice 15 min; add onion and optional carrot,
  simmer 10 min until very soft; stir in chicken/cream and heat gently; season.
  Soft creamy rice soup.
- Mapping/duplicate: all fixed base units map; optional carrot can stay separate.
  Unique versus B21-08 and production soups. Required new products if imported:
  source-unspecified heavy cream and cooked shredded chicken only if existing
  identities cannot preserve those states; no new unit.
- Decision: **`hold`**. Precisely identified blocker: two mandatory consumed
  seasonings have no quantities. They cannot be silently omitted or guessed.

### B22-07 — Carrot and Coriander Soup

- Yield/time/category: 6 × ~2 cups; prep 10, cook 40, total 50 min; `soup`.
- Formula: 1 tbsp olive oil; 2 medium onions/about 2 cups; 1.5 lb carrots/about
  4 cups; 1 medium Russet **or** Yukon Gold potato, 6–8 oz; 2 tbsp coriander;
  1/2 tsp salt; pinch cayenne; 4 cups low-sodium vegetable broth; 1 cup water;
  1 tbsp lime juice; 1/2 tsp pepper; 6 tbsp cilantro **or** parsley.
- Method/endpoint: soften onion 5–7 min; add vegetables/spices 1–2 min; add
  liquids and simmer covered 20–25 min tender; blend thirds 2–3 min smooth;
  resimmer, add lime/pepper and top each bowl with 1 tbsp garnish.
- Mapping/duplicate: unique, but potato and garnish identities branch; 4 g
  fibre per serving remains after blending. Decision: **`reject`**.

### B22-08 — Chinese Chicken Congee

- Yield/time/category: 4; total 60 min; `soup`.
- Formula: 8 cups boiling water; 3/4 cup long-grain rice; 12 oz thin chicken
  breast; 2 tsp cornstarch; 1 tbsp oyster sauce; 2 tbsp water; 2 tbsp neutral
  oil; 6 sliced napa-cabbage leaves; **1.5 tsp salt or to taste**; 1/4 tsp white
  pepper; 1/2 oz ginger; 1 tbsp sesame oil; 2 green onions.
- Method/endpoint: bring 8 cups water to a boil, add rice, reduce to medium-high,
  partially cover, and cook 25 min without excessive stirring. Slice the chicken
  and marinate it with cornstarch, oyster sauce, 2 tbsp water, and 2 tbsp oil.
  Whisk the cooked rice over medium-high heat for 3 min; add napa cabbage for 1
  min; add the chicken gradually while separating the pieces, and cook 1 min
  while adding the measured salt and white pepper. Add ginger and stir 30 sec;
  finish with sesame oil and green onion. No serving suggestion is folded into
  ingredients.
- Mapping/duplicate: unique versus B17-11 and B22-05 by cabbage, ratios and PBS
  method. `oz` can map deterministically; no new unit. Decision: **`hold`**:
  salt has an exact-value/open-value branch, so one source-original formula is
  not frozen. No compatibility vector is assigned.

### B22-09 — Creamy Potato Soup

- Yield/time/category: 4 × 1.5 cups; 15/25/40 min; `soup`.
- Formula: 3 peeled russets (about 3 cups/1 lb); 1 small onion; 2 large carrots;
  2 celery stalks; 2 cups chicken **or** vegetable broth; 2 tbsp butter; 2 tbsp
  all-purpose **or** whole-wheat flour; 1.5 cups dairy **or** non-dairy milk;
  1/4 cup sour cream; salt/pepper to taste.
- Method/endpoint: simmer vegetables in broth covered 15 min; make butter-flour
  roux, whisk milk and thicken 2–3 min; combine 3–5 min, stir sour cream and
  season. Blending about 2 min is optional; otherwise soup stays chunky.
- Mapping/duplicate: unique, but broth/flour/milk/texture and seasoning branches
  yield materially different recipes. Decision: **`reject`**.

### B22-10 — White Rice with Vegetables

- Yield/category: 6 × 1/2 cup; separate prep/cook time absent; `side`.
- Fixed required formula: 1/2 tbsp vegetable oil; 1/2 medium chopped onion; 1
  tsp minced garlic; 1 cup long-grain white rice; 2 cups hot water; 1/2 tsp
  salt. Optional: 1/2 cup fresh/frozen corn, peas, carrots or peppers; omitted
  source-faithfully from the accepted base formula.
- Method/endpoint: sauté oil/onion/garlic/rice; add hot water and salt, boil;
  cover and simmer 15 min without stirring; if used, optional vegetables cook 5
  min; turn rice, cover, switch heat off and rest 15 min. Soft, separate rice.
- Mapping: `tbsp`, `tsp`, `cup`, `piece` exist; vegetable oil, yellow onion,
  garlic, white rice, water and salt exist. No new product/unit is required.
- Duplicate: unique versus production rice porridge and rice pudding, and all
  prior pilaf/rice formulas: sautéed allium base and dry-rest sequence differ.
- Decision: **`accept`**; complete fixed base formula, `originStatus: original`,
  `adaptations: []`; no blocker.

### B22-11 — Mashed Carrots

- Yield/time/category: 2.5 cups; prep 5, cook 30 min; `side`; no per-serving
  count is published.
- Formula: 3 cups sliced carrots represented as 6–8 fresh **or** 16 oz frozen
  **or** two 14.5-oz cans; 2 tsp margarine **or** butter; 2 tsp honey **or**
  brown sugar; 1/4 tsp salt; 1/8 tsp pepper; optional 1/2 tsp seasoning.
- Method/endpoint: fresh carrots steam/boil, frozen follow package/microwave/
  steam/boil, canned drain/rinse/reheat; cook very soft, drain, mash smooth and
  stir in chosen ingredients.
- Mapping/duplicate: unique, but state, count/mass, process, fat and sweetener
  branches cannot form one recipe. Decision: **`reject`**.

### B22-12 — Glazed Squash

- Yield/time/category: 6; 2 one-inch slices/159 g each; prep 5, cook 20, total
  25 min; `side`.
- Formula: cooking spray; 2 lb winter squash (acorn, butternut, delicata or
  other); 3 tbsp brown sugar; 1/4 tsp each salt and pepper.
- Method/endpoint: halve/scoop seeds, leave source skin state unchanged, cut
  one-inch slices; spray foil; season both sides; bake 400°F 4–6 min, turn, then
  15–20 min until tender. Soft interior with glazed roasted surface.
- Mapping/duplicate: unique. Squash identity and spray quantity are unresolved;
  species also changes edible skin/product identity. Decision: **`reject`**.

## Import boundary

Final fidelity result: **2 accept / 2 hold / 8 reject**. Only B22-01 and
B22-10 are eligible for a separately authorized Production Batch 21. Holds
cannot be repaired by silently fixing seasoning quantities; rejects require
multiple editorial choices or reconstruction. No ProductDefinition,
RecipeSource, recipe, compatibility cell, marker, schema or storage key changed.
