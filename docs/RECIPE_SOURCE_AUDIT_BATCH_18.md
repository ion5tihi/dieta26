# DIETA26 — source audit рецептів Batch 18

Дата доступу: 2026-07-27. Усі canonical HTML/PDF відкрито безпосередньо.
Snippets використовувалися лише для discovery, не як recipe body.

## Canonical source index

| IDs | Owner / class / context | Canonical URL |
| --- | --- | --- |
| B18-01 | Texas A&M AgriLife Extension / `institutional_verified` / family-adult SNAP-Ed | <https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/Better-Living-Basics-Newsletter-February-2025_Compress.pdf> |
| B18-02 | NHS Best Start in Life / `institutional_verified` / pediatric 6+ months | <https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/scrambled-egg/> |
| B18-03 | NHS Best Start in Life / `institutional_verified` / pediatric 7–9 months | <https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/scrambly-egg-on-muffins/> |
| B18-04 | South West London Integrated Medicines Optimisation Committee / NHS / `institutional_verified` / adult food-first | <https://swlimo.southwestlondon.icb.nhs.uk/clinical-guidance/nutrition-and-blood/nutrition/oral-nutritional-supplements/food-first-resources/> |
| B18-05 | UCLA Health Simms/Mann Center / `institutional_verified` / adult oncology | <https://www.uclahealth.org/simms-mann-center/recipes/creamy-carrot-sweet-potato-soup> |
| B18-06 | UCLA Health Simms/Mann Center / `institutional_verified` / adult oncology | <https://www.uclahealth.org/simms-mann-center/recipes/creamy-chicken-rice-soup> |
| B18-07, B18-08 | Memorial Sloan Kettering Cancer Center / `institutional_verified` / adult low-fibre oncology | <https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet> |
| B18-09 | Mayo Clinic Staff / `institutional_verified` / adult/general | <https://www.mayoclinic.org/healthy-lifestyle/recipes/southwestern-frittata/rcp-20049715> |
| B18-10 | University of Southern California WorkWell Center / `institutional_verified` / adult wellness | <https://workwell.usc.edu/eatwell-recipes/cooked-shrimp-clam-and-carrot-rice-porridge/> |
| B18-11 | UCLA Health Simms/Mann Center / `institutional_verified` / adult oncology | <https://www.uclahealth.org/simms-mann-center/recipes/greek-yogurt-macaroni-alfredo> |
| B18-12 | UCLA Health Simms/Mann Center / `institutional_verified` / adult oncology | <https://www.uclahealth.org/simms-mann-center/recipes/high-protein-pancakes> |

Total: 12 identities on **11 distinct canonical URL**. MSK is the only shared
page. No source is a blog, aggregator or Klopotenko recipe.

## Fidelity audit

### B18-01 — Rice Porridge

- Yield: 8 servings. Mandatory formula: 2 cups white rice, 1/2 tsp salt,
  6 cups + 2 cups water, 1/2 cup reduced-fat milk.
- Bring rice, salt and first water to a boil over medium-high, cook 10 min;
  add remaining water and milk, cook 10 min more, stirring frequently.
- One teaspoon sugar/sweetener per serving and fruit/nut toppings are explicitly
  optional. The planned closed branch omits them transparently.
- `accept`: exact yield, quantities, ordered two-stage thermal process and
  operationally reproducible timed endpoint; no conversion or adaptation.

### B18-02 — Scrambled Egg

- 1 small egg, 1 tbsp whole milk, 1 tsp vegetable-oil spread; prep 5 min,
  cook 3 min.
- Whisk egg/milk, melt spread over low heat, stir until scrambled; stop when
  cooked but not rubbery and cool for the infant.
- `hold`: stated yield is 1–2 portions. Future scaling cannot choose one without
  inventing the canonical yield.

### B18-03 — Scrambly Eggs on Muffins

- One portion: 1 egg, 1 tbsp full-fat milk, 2 cherry tomatoes, 2 mushrooms,
  1 tsp vegetable-oil spread, 1/2 tbsp plain full-fat yoghurt, 1/3 white
  English muffin; method additionally measures 2 tbsp cooking water.
- Soften vegetables in water for 2–3 min; use half the spread to scramble egg
  1–2 min until cooked through; add yoghurt, toast muffin, use remaining spread.
- `accept`: all totals and the split are resolvable; endpoints are soft
  vegetables and cooked-through egg. Pediatric context must remain explicit.

### B18-04 — Fortified Scrambled Egg

- One serving: 2 eggs, 1 tsp olive oil, 2 tsp dried skimmed milk powder and
  1 tbsp grated cheddar **or** Parmesan.
- Source only says to combine and cook to the preferred texture.
- `hold`: unresolved cheese identity branch and absent cooked-through endpoint.

### B18-05 — Creamy Carrot-Sweet Potato Soup

- Four servings; 15 min prep, 25 min cook. Formula includes 1 tbsp butter or
  oil, 1 medium onion or leek, garlic with 1–2 tsp cross-reference, ginger,
  4 carrots, 1 sweet potato, 4 cups reduced-sodium broth, 1 cup whole milk or
  half-and-half, 1/2 tsp salt and optional pepper.
- Aromatics cook 3 min; vegetables simmer covered until very soft; blend smooth
  2–5 min, then add dairy/salt.
- `hold`: three mandatory identity branches and garlic range prevent one
  source-original formula despite excellent texture endpoint.

### B18-06 — Creamy Chicken & Rice Soup

- Six servings; 2 cups cooked shredded chicken, 1/2 cup uncooked white rice,
  optional small carrot, small onion, 5 cups chicken broth, 1/2 cup heavy cream,
  salt and pepper to taste.
- Rice cooks 15 min in boiling broth, onion/carrot simmer 10 min until very soft,
  then chicken and cream are gently heated.
- `hold`: mandatory final seasoning is unmeasured.

### B18-07 — Lime and Coconut Chicken

- Four servings: 2 lb boneless skinless chicken breast, 3 tbsp vegetable oil,
  1 lime including zest, 1 tsp cumin, 1.5 tsp coriander, 2 tbsp low-sodium soy
  sauce, 1.5 tsp kosher salt, 2 tbsp sugar, 2 tsp curry powder, 1/2 cup coconut
  milk and 4 tbsp chopped cilantro.
- Pound to 1/8 inch, marinate 1–2 h, brown both sides to 165°F/74°C. Reserved
  marinade is boiled, then simmered 2 min; authored lime/cilantro finish uses
  the measured totals.
- `accept`: fixed formula, yield, sequence and objective food-safety endpoint.

### B18-08 — Salmon Filet with Yogurt Avocado Sauce

- Four 3-oz salmon fillets plus measured avocado, Greek yoghurt, dill, garlic,
  lemon, oil and initial seasonings; 1 tbsp water is followed by “plus more”.
- Sauce is blended to desired consistency; fish is seasoned again and baked
  at 400°F/204°C about 8–10 min until just cooked through.
- `hold`: open water and unresolved repeated salt/pepper allocation.

### B18-09 — Southwestern Frittata

- Serves 2: half green or red pepper, 4 mushrooms, 6 egg whites, 1/2 cup salsa
  with 2 tbsp reserved, 1/2 cup cheddar.
- Vegetables sauté about 5 min, egg sets about 5 min, broiler finishes about
  5 min until cheese melts and egg is set.
- `hold`: pepper branch and unmeasured cooking spray.

### B18-10 — Cooked Shrimp, Clam, and Carrot Rice Porridge

- One serving: 3 oz uncooked white rice, 2 oz peeled/deveined shrimp, 3 oz
  clams, 1 oz carrot, 1 tbsp ginger, 1 tsp soy sauce, combined 1/4 tsp salt and
  pepper, 3 cups water.
- Rice simmers about 20 min; seafood cooks 5–10 min; carrot/ginger are stirred
  until cooked through.
- `hold`: salt/pepper split and clam purchase/state are not defined.

### B18-11 — Macaroni & Alfredo Sauce with Greek Yogurt

- Four servings: 1 lb elbow macaroni, 1.5 cups whole-milk Greek yoghurt,
  1/2 cup Parmesan plus more, garlic, parsley, open salt/pepper and reserved
  pasta water added by tablespoons to desired consistency.
- `hold`: multiple open quantities. UCLA also labels it adapted from MSK, so it
  fails this batch’s source-original admission rule independently.

### B18-12 — High Protein Pancakes

- Two servings: eggs, vanilla, plain-or-vanilla yoghurt, two unspecified scoops
  plain-or-vanilla whey, baking powder, optional cinnamon and pan oil.
- Small pancakes cook to bubbles ≈1 min and ≈30 sec on the second side.
- `hold`: scoop content, oil, two product branches and open serving toppings;
  UCLA labels it adapted from another recipe.

## Duplicate and decision result

Search covered all production IDs/slugs/names/source URLs and Batch 01–17
candidate/source audits, including spelling and functional variants. Exact,
redirect/mirror or prior-card duplicates among assigned B18 IDs: **0**. Old
North Tees holds and existing Mayo/NHS production cards were found and
excluded before numbering.

Fidelity result: **3 accept / 9 hold / 0 reject**. Only B18-01, B18-03 and
B18-07 may be considered by a separately authorized Production Batch 18.
