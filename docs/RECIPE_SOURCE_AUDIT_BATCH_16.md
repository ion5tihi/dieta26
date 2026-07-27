# DIETA26 — source audit рецептів Batch 16

Дата доступу: 2026-07-27. Усі canonical HTML/PDF sources відкрито
безпосередньо; snippets не використовувалися як recipe body. UCLH і OSU
класифіковано `institutional_verified`, `culinary`; Food Network/Giada —
`professional_verified`, `culinary`. UCLH cards призначені дорослим
пацієнтам low-fibre diet; OSU cookbook — дорослим після bariatric surgery.

## Canonical source classification

| Source | Publisher / author | Classification | Cards |
| --- | --- | --- | --- |
| [Low fibre diet](https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet) | University College London Hospitals NHS FT, Department of Nutrition and Dietetics | institutional medical publisher; full recipes on canonical patient page | B16-01…B16-07 |
| [Basic Polenta](https://www.foodnetwork.com/recipes/giada-de-laurentiis/basic-polenta-recipe-1915185) | Food Network; Giada De Laurentiis | professional first-party culinary card; exact yield/formula/process | B16-08 |
| [Bariatric Surgery Cookbook](https://medicine.osu.edu/-/media/files/wexnermedical/patient-care/healthcare-services/weight-management/bariatric-surgery/bariatriccookbook.pdf?hash=FD48C7CD36340370B552F70C703BC2DFE9B892D4&la=en) | The Ohio State University Wexner Medical Center | institutional medical cookbook; adult Step 2/3 recipes | B16-09…B16-12 |

Professional fallback was limited to B16-08 because institutional polenta
cards found in the first pass required an unspecified broth type, optional
milk/seasoning branch, oil range or open additional water. Food Network
supplies one exact source-original identity without those blockers.

## Fidelity audit

### B16-01 — Mango and Banana Smoothie

- 1 portion; 3.6 g fibre; no separate prep/cook/total time.
- 160 ml orange juice; 1 small banana (80 g); 2 mango slices (80 g), roughly
  chopped; 30 ml water.
- Put every ingredient in a blender and process exactly 1 min until smooth.
- No heat or food-safety endpoint applies. `accept`: exact quantities, states,
  one portion and smooth endpoint map without conversion or adaptation.

### B16-02 — Avocado and Pineapple Smoothie

- 1 portion; 3.1 g fibre; time not separately stated.
- 1/2 avocado (70 g), peeled/roughly chopped; 1/4 cup fresh pineapple (40 g),
  roughly chopped; 150 ml coconut water.
- Blend all ingredients exactly 1 min until smooth.
- Piece/cup descriptions have source mass cross-checks; production planning
  uses source mass, not an independent conversion. `accept`.

### B16-03 — Beetroot, Apple and Ginger Smoothie

- 1 portion; 3.2 g fibre; time not separately stated.
- 1 small raw beetroot (80 g), peeled/roughly chopped; 1 small apple (75 g),
  peeled, quartered and chopped; 1 tbsp grated ginger (2 g); 200 ml water.
- Blend all ingredients exactly 1 min until smooth.
- Exact states matter: beetroot remains raw, apple peeled, ginger fresh/grated.
  Fidelity `accept`; medical compatibility is not inferred from “smoothie”.

### B16-04 — Spiced Peach and Yoghurt Smoothie

- 1 portion; 2 g fibre; time not separately stated.
- 2 peaches canned in juice, roughly chopped (120 g); 1 plain yoghurt (125 g);
  1/2 tsp ground cinnamon.
- Blend all ingredients exactly 1 min until smooth.
- Source does not specify yoghurt fat/lactose variety; future
  ProductDefinition must remain unspecified rather than select low-fat.
  `accept`: identity is reproducible without inventing a variety.

### B16-05 — Roasted Red Pepper and Tomato Soup

- 5 portions; 5.3 g fibre/portion.
- 3 halved/deseeded red peppers; 1 halved unpeeled white onion; 4 unpeeled
  garlic cloves; 2 celery sticks; 500 g plum tomatoes; 450 ml vegetable stock;
  2 tbsp olive oil; 2 tbsp tomato puree; 1 tsp chilli flakes; 25 g butter;
  salt and pepper without quantities.
- Oven 200°C: roast pepper/onion/tomato/garlic 30 min until tender. Sauté celery
  in butter 4–5 min; combine stock/puree/chilli; peel roasted onion/garlic,
  blend everything smooth; season and gently simmer to comfortable serving
  temperature.
- `hold`: exact yield/process are outweighed by mandatory unmeasured salt and
  pepper. No guessed pinches.

### B16-06 — Chicken and Vegetable Soup

- 8 portions; 2 g fibre/portion.
- 1 medium diced onion; 2 diced garlic cloves; 2 tsp cooking oil; 1000 ml
  chicken stock; 1 whole chicken with no weight; 2 tsp cumin; 1/2 tsp
  coriander; 400 g vegetables expressed as an open seasonal/fresh/frozen/
  canned/leftover example (100 g skinless sweet potato, 100 g carrot, 200 g
  skinless butternut squash is only one example).
- Fry onion/garlic 5 min, spices 1 min; add chicken and remaining ingredients,
  boil then simmer approximately 120 min. Remove chicken, blend soup smooth,
  carve/return chicken and serve.
- `hold`: chicken purchase quantity and vegetable identity/state branch are
  unresolved; source does not define a single scalable formula.

### B16-07 — Fish Chowder

- 5 portions; 1.9 g fibre/portion.
- 2 back-bacon rashers with fat removed; 400 g cooked/flaked fresh haddock;
  1/2 pint tomato juice; 2 peeled/diced potatoes without size or mass; 1/2
  pint fish stock without vegetable bits; salt/pepper without amounts; 1 bay
  leaf; 2 cloves; 1/4 pint skimmed milk.
- Dry-fry/grill/oven-cook bacon and dice. Simmer all but milk 30 min; remove
  bay/cloves, add milk and reheat until hot.
- `reject`: mandatory pork violates the project’s initial-catalog restriction.
  Missing potato size/mass and seasoning quantities are independent blockers.

### B16-08 — Basic Polenta

- Food Network/Giada De Laurentiis; professional card; yield 6; prep 5 min,
  cook 25 min, total 30 min.
- 6 cups water; 2 tsp salt; 1 3/4 cups yellow cornmeal; 3 tbsp unsalted butter.
- Bring measured water to boil, dissolve salt, gradually whisk cornmeal.
  Reduce heat and cook/stir about 15 min until thick and cornmeal tender; turn
  off heat and melt in butter.
- No temperature or numeric food-safety endpoint is required. Source volumes
  remain source-native (`tbsp`/future exact volume unit mapping); no mass is
  invented. `accept`.

### B16-09 — Pureed Mushroom Chicken

- OSU adult Step 2; about 4 servings × 1/4 cup; 90 kcal/portion.
- 1 tbsp olive oil; 1 medium boneless/skinless chicken breast; 1/2 cup
  low-sodium cream of mushroom soup **plus more to desired consistency**;
  salt/pepper to taste; small paprika pinch or to taste.
- Oven 425°F; coat chicken, bake 10–12 min to 165°F core, cool/cut; blend with
  warmed soup until smooth, adding more soup as needed.
- `hold`: open soup volume and seasonings prevent exact shopping/scaling.
  Fahrenheit values are preserved as source-native audit evidence.

### B16-10 — Pureed Egg Salad

- OSU adult Step 2; 4 servings × 1/4 cup; 97 kcal/portion.
- 4 hard-boiled eggs; 2 tbsp reduced-fat mayonnaise; 2 tbsp plain Greek-style
  yoghurt; salt and pepper to taste.
- Slice/blend eggs until no large pieces, add remaining ingredients and blend
  smooth. No time/temperature is published; eggs enter already hard-boiled.
- `hold`: mandatory salt and pepper are unmeasured. Pickle juice/mustard tip is
  not selected as a hidden alternative.

### B16-11 — Breakfast Egg Muffin

- OSU adult Step 3; 6 muffins, serving size 1; 120 kcal/portion.
- Cooking spray without amount; 6 eggs; 1/2 cup chopped frozen spinach; 1/3
  cup cooked crumbled turkey bacon (about 5 slices); 1/3 cup shredded cheddar.
- Oven 375°F; spray 6 cups or use paper cups; whisk eggs about 1 min, combine,
  divide, bake 15–18 min until firm.
- `hold`: spray/paper-liner prep branch leaves no one exact source formula.
  Solid cups are retained as source-native volumes and not converted to mass.

### B16-12 — White Bean Chicken Chili

- OSU adult Step 3; 12 servings × 1 cup; 172 kcal/portion.
- 2 tbsp olive oil; 1 1/2 cups diced yellow onion; 1 green pepper; 1 tbsp
  cumin; 4 garlic cloves; 1 1/4 lb boneless skinless chicken breast; 1 cup
  rinsed canned mild green chiles; 2 1/2 cups drained low-sodium canned white
  beans (two 15 oz cans); 1 cup unsalted chicken stock; 1 tsp kosher salt;
  1/4 tsp pepper; unmeasured optional sour cream/cheese.
- Sauté vegetables/spice 4–5 + 1–2 min. Slow-cook chicken with measured split
  ingredients high 3 h or low 6 h; purée half the chiles/beans/stock 45 sec,
  add to pot; shred chicken. Source then requires seasoning as needed.
- `hold`: final open seasoning prevents a closed formula; optional toppings
  also lack amounts. The two slow-cooker times are source-authored modes, not
  an ambiguity.

## Audit result

Coverage: 12/12 recipe bodies on 3 accessible canonical sources. Decisions:
5 `accept`, 6 `hold`, 1 `reject`. No solid volume was changed to mass, no
package/piece/spray/taste became a fabricated number, Fahrenheit was not
replaced by Celsius, and no product branch or adaptation was silently chosen.
