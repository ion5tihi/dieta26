# DIETA26 — source audit рецептів Batch 17

Дата доступу: 2026-07-27. Усі 8 canonical HTML/PDF URL відкрито
безпосередньо; snippets не використовувалися як recipe body. Усі джерела —
`institutional_verified`, `culinary`.

## Canonical source classification

| Source | Publisher / owner | Cards |
| --- | --- | --- |
| Five CHOC recipe cards linked in the candidate table | CHOC Children’s Hospital of Orange County, now part of Rady Children’s Health | B17-01…B17-05 |
| [Low-Fiber Diet](https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet) | Memorial Sloan Kettering Cancer Center | B17-06…B17-09 |
| [Radiation Oncology Recipes](https://healthonline.washington.edu/sites/default/files/record_pdfs/Radiation-Oncology-Recipes-ENTIRE.pdf) | UW Medicine Nutrition Clinic / Radiation Oncology; clinician review 03/2013 | B17-10…B17-11 |
| [Soup Recipes](https://www.leedsth.nhs.uk/patients/resources/soup-recipes-dietetics-nutrition-adult-therapies/) | Leeds Teaching Hospitals NHS Trust, Department of Nutrition and Dietetics; reviewed 04/06/2025 | B17-12 |

CHOC має п’ять окремих canonical recipe URL; MSK і UW мають окремі named
cards усередині однієї page/PDF. Загалом — **8 distinct canonical URL**, не 12.

## Fidelity audit

### B17-01 — Scrambled Egg “Rice Bowl”

- Stated 2 servings, each 3/4 cup; prep 5, cook 10 min.
- 1 egg; 0.25 cup cooked white rice; 1 tsp olive oil **or** butter; pinch
  salt; optional finely chopped cooked carrots **or** zucchini.
- Heat fat, beat/scramble egg, stir in rice/vegetables to warm; serve soft.
- `hold`: source branch cannot be silently chosen. More importantly, one egg
  and 1/4 cup rice do not reproducibly yield two 3/4-cup bowls; nutrition also
  cannot resolve the formula. Evidence needed: corrected quantities/yield.

### B17-02 — Chicken Ginger & Rice Soup

- 4 servings × 1 cup; prep 15, cook 20 min.
- 1 tbsp optional olive oil or broth for sautéing; 1 tbsp grated ginger; 2
  garlic cloves, optionally omitted; 1 cup carrot; 1 cup zucchini **or** baby
  spinach; 0.5 cup uncooked jasmine rice; 6 cups low-sodium chicken broth; 2
  cups cooked shredded chicken breast; optional 2 tbsp lemon; salt/pepper to
  taste; open optional garnish list.
- Sauté vegetables 5 min, add broth/chicken and simmer 10 min, then source says
  stir in **cooked** rice and herbs; serve warm.
- `hold`: branches/open quantities plus direct uncooked-vs-cooked rice
  contradiction. No research correction is permissible.

### B17-03 — Herb-Steamed White Fish with Rice

- 4 servings; prep 5, cook 15 min; serving = 4 oz fish + 3/4 cup rice.
- 1 lb white fish (cod **or** tilapia); 3 cups cooked white rice; 0.5 tsp salt
  divided; 0.25 tsp dried parsley; 0.25 tsp dried dill; 1 small bay leaf; 2
  tbsp low-sodium chicken **or** vegetable broth.
- 375°F/190°C; season fish with 1/4 tsp salt/herbs, add broth/bay, foil-cover,
  bake 15–20 min until opaque/flaky; discard bay; warm rice and apply remaining
  salt **if needed**.
- `hold`: two identity branches and conditional salt allocation prevent one
  exact source-original ProductDefinition/ingredient list.

### B17-04 — Creamy Chicken and Rice Bowls with Zucchini

- 4 × 1-cup bowls; prep 10, cook 15 min.
- 3 cups cooked white rice; 12 oz cooked diced chicken breast; 1 cup cooked,
  deseeded, diced zucchini; 0.25 cup lactose-free milk; 1 cup low-sodium
  chicken broth; salt to taste.
- Warm rice/chicken/zucchini/broth until very soft; stir in milk.
- `hold`: mandatory salt is unmeasured. Canonical substitution notes refer to
  pasta, plant milk and pumpkin/yellow squash not present in the displayed
  formula, so they cannot establish a reliable branch.

### B17-05 — Golden Turmeric Rice Porridge

- 2 × 3/4-cup servings; prep 10, cook 10 min.
- 0.5 cup cooked jasmine rice; 0.75 cup oat milk **or** broth; 0.25 tsp
  turmeric; pinch cinnamon **or** cumin; 1 tsp olive oil **or** ghee.
- Warm all ingredients over low heat until creamy; then sweeten with maple
  syrup or top with chicken for savoury use, without quantities.
- `hold`: three mandatory branches plus open finishing ingredients mean there
  is no single scalable formula despite useful breakfast concept.

### B17-06 — Breakfast Egg Cups

- 6 servings; 1 small peeled russet potato; 8 eggs; 0.5 cup 2% **or** fat-free
  cottage cheese; 2 oz cheddar; 1 small bell pepper; 2 tbsp ketchup; cooking
  spray without quantity.
- Microwave diced potato 5 min and rest 5; combine; divide across 12 muffin
  wells; 350°F/177°C for 15–18 min until golden.
- `hold`: exact consumed/prep formula requires measured pan fat and one
  cottage-cheese variant. Liner alternative does not resolve ingredient branch.

### B17-07 — Potato Frittata

- 2 servings; cooking spray; 1 medium Yukon Gold **or** russet potato; four
  eggs described as one whole egg plus three whites; 0.25 cup lactose-free
  milk; optional open garlic/paprika/oregano/salt/pepper set; 0.25 cup soy
  cheese. Separate optional egg-product substitution is not part of baseline.
- Cook potato until fork-tender, about 10 min; add egg mixture and cook 5–8
  min until firm.
- `hold`: unmeasured spray, potato branch and open seasoning set. Evidence
  needed: one canonical variant with exact quantities.

### B17-08 — Banana Bread Muffins

- 12 servings; no separate prep/total time; 210 kcal, 1 g fibre per serving.
- 0.5 cup/one stick softened butter; 0.75 cup brown sugar; 0.5 cup plain Greek
  yogurt; 2 eggs; 0.5 cup mashed overripe banana; 1 tsp vanilla extract; 2
  cups flour; 1 tsp baking powder; 0.5 tsp cinnamon; 0.5 tsp salt; 0.25 tsp
  baking soda; 0.25 tsp ground ginger.
- 350°F/177°C. Whisk wet and dry groups separately, combine, divide across 12
  lined wells; bake 20–25 min until golden and a center toothpick is clean.
- `accept`: explicit integer yield, closed ingredient set, exact source-native
  quantities, complete sequence, temperature/time and dual endpoint. Generic
  `flour`, `butter` and plain Greek yogurt remain generic; production must not
  silently narrow their variants.

### B17-09 — Easy Potato Soup

- 2 servings; 1 baking potato such as Russet **or** Yukon Gold; 2 cups bone
  broth. Potato has no size/mass; broth species is not defined.
- 400°F/204°C, bake about 30 min until flesh gives slightly; cool/skin. Boil
  broth, blend with potato smooth, serve warm.
- `hold`: excellent process/endpoint cannot repair missing purchase quantity
  and ambiguous potato/broth identities.

### B17-10 — Egg Drop Soup

- 3 servings; 5 cups chicken stock **or** water; 1 tsp soy sauce; 2 tbsp
  medium-dry sherry; one 2-inch fresh-ginger piece; 1 garlic clove; 1 cup/1 oz
  dried fine egg noodles; 2 eggs; 1–2 scallions; 1.5 tsp sesame oil **or to
  taste**; final salt without quantity.
- Boil base/aromatics and discard ginger/garlic; noodles about 4 min tender;
  stream eggs and simmer about 1 min until cooked; finish scallion/oil/salt.
- `hold`: liquid branch, range and open oil/salt prevent exact import.

### B17-11 — Chinese Chicken and Rice Porridge (Congee)

- 6 servings; whole chicken in pieces without mass; 10 cups chicken stock; 3
  tbsp Chinese rice wine **or** medium-dry sherry; ginger slice; 3 scallions;
  0.5 tsp salt; 1 cup long-grain rice; open optional ginger/scallion/oil.
- Method unexpectedly boils chicken with **water**, cooks 20 min until meat is
  just cooked, strains; rice simmers covered about 1 h 45 min to oatmeal
  consistency; thin with water if needed, season with salt, add toppings.
- `hold`: missing chicken mass, stock/water contradiction, wine branch and
  unmeasured thinning/final seasoning. This is not a resurrection of a prior
  candidate; its canonical identity is distinct from the old congee hold.

### B17-12 — Chicken, Pea and Noodle Soup

- 5 servings, about 200 ml each. 1000 ml low-salt chicken stock; 60 g dry
  vermicelli; 150 g cooked shredded chicken breast; 60 g cooked frozen peas;
  60 g cooked frozen sweetcorn; black pepper to season; small bunch parsley.
- Heat stock; add solids; cook until pasta is just tender; season and stir in
  parsley. Source owner is Leeds Department of Nutrition and Dietetics.
- `hold`: pepper and parsley are mandatory but unmeasured. Exact source
  quantities, not a guessed pinch/bunch conversion, are required.

## Result and import boundary

Source fidelity result: **1 accept / 11 hold / 0 reject**. Only B17-08 may
enter a future production-import task. Its prospective compatibility audit is
9/9 in the companion document. None of the hold concepts may be imported
until its publisher supplies the evidence named above. No source record,
product, recipe, compatibility cell or production marker changed in this task.
