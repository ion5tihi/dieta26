# DIETA26 — source audit рецептів Batch 21

Дата доступу: 2026-07-28. Scope: рівно B21-01…B21-12. Усі canonical HTTPS
sources відкрито безпосередньо; search snippets, aggregators і reposts не є
recipe evidence.

## Canonical source index

| ID | Owner / class | Canonical URL |
| --- | --- | --- |
| B21-01 | Brigham and Women’s Hospital, BWH Pavilion / `institutional_verified` | <https://www.brighamandwomens.org/patients-and-families/meals-and-nutrition/bwh-nutrition-and-wellness-hub/recipes/baked-stuffed-chicken-with-spinach> |
| B21-02 | Alberta Health Services Nutrition Services / `institutional_verified` | <https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-hcp-creamy-mashed-potatoes.pdf> |
| B21-03 | Memorial Sloan Kettering Cancer Center / `institutional_verified` | <https://www.mskcc.org/nutrition-cancer/recipes/sweet-potato-and-leek-soup> |
| B21-04 | Memorial Sloan Kettering Cancer Center / `institutional_verified` | <https://www.mskcc.org/nutrition-cancer/recipes/creamy-banana-smoothie> |
| B21-05 | MedlinePlus, U.S. National Library of Medicine; Food Hero / `institutional_verified` | <https://medlineplus.gov/recipes/oven-baked-salmon/> |
| B21-06 | Alberta Health Services Nutrition Services / `institutional_verified` | <https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-lemon-dill-fish.pdf> |
| B21-07 | Brigham and Women’s Hospital, BWH Food Service / `institutional_verified` | <https://www.brighamandwomens.org/patients-and-families/meals-and-nutrition/bwh-nutrition-and-wellness-hub/recipes/chicken-with-a-light-marinade> |
| B21-08 | Alberta Health Services Nutrition Services / `institutional_verified` | <https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-chicken-and-rice-soup.pdf> |
| B21-09 | Alberta Health Services Nutrition Services / `institutional_verified` | <https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-low-sodium-chicken-soup.pdf> |
| B21-10 | MedlinePlus, U.S. National Library of Medicine; Food Hero / `institutional_verified` | <https://medlineplus.gov/recipes/mashed-potatoes/> |
| B21-11 | Alberta Health Services; Julie van Rosendaal for Apple Magazine / `institutional_verified` | <https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-maple-mashed-potatoes-with-turnips-and-parnsips.pdf> |
| B21-12 | Memorial Sloan Kettering Cancer Center / `institutional_verified` | <https://www.mskcc.org/nutrition-cancer/recipes/overnight-oats> |

## Повний fidelity audit

### B21-01 — Baked Stuffed Chicken with Spinach and Goat Cheese

- Yield/time/category: 2 servings, one 6-oz breast each; `main`; published
  prep/cook totals absent.
- Required formula: 2 boneless skinless chicken breasts × 6 oz; 1 oz goat
  cheese; 3 oz baby spinach; 1/8 cup chopped onion; 1 tsp Mrs. Dash; 2 tsp
  olive oil. Optional ingredients: none.
- Method/endpoint/texture: flatten breasts to 1/4 inch; sauté spinach/onion in
  1 tsp oil and cool; mix with cheese; stuff and fold; use remaining oil to
  brown both sides, then bake at 375°F about 20 min to **165°F**. Tender intact
  stuffed breast with browned exterior.
- Notes/risks: no serving suggestion forms part of formula. Current schema
  stores mass in grams; future import can preserve each exact source mass with
  the already tested deterministic 28.34952 g/oz mapping, without a new unit,
  rounding or a guessed density conversion. New product identities: goat cheese
  and Mrs. Dash; spinach/onion/oil/chicken can reuse existing identities.
- Duplicate gate: unique against all 54 production and B01–20; not a renamed
  stuffed chicken because owner, spinach/goat-cheese ratio and 165°F sequence
  are distinct.
- Decision: **`accept`**; source-original, fixed and reproducible. Blockers:
  none. `originStatus: original`; adaptations `[]`.

### B21-02 — Creamy Mashed Potatoes

- Yield/category: 3 × 1 cup/268 g; `side`; separate prep time absent; about
  10 min initial heating + 30 min covered simmer.
- Required formula: 1/4 cup skim milk powder; 1 cup half-and-half cream;
  3 medium potatoes, peeled/cubed; 1/2 tsp salt; 1/8 tsp black pepper;
  1/4 cup grated cheddar. Optional ingredients: none.
- Method/endpoint/texture: make milk-powder paste with a small portion of the
  measured cream; add remaining cream, potatoes and seasoning; low heat 10 min;
  cover/simmer, stirring, about 30 min until tender; mash and top with cheese.
  Smooth rich mash with grated-cheese finish.
- Notes/risks: all source units exist (`cup`, `piece`, `tsp`); no quantity is
  converted. Future import needs `skim-milk-powder`, `half-and-half-cream` and
  source-unspecified grated cheddar products; `potato-medium`, salt and pepper
  are reusable. No new enum unit.
- Duplicate gate: unique versus production Garlic Mashed Potatoes and prior
  cauliflower/parsnip mashes: different source, one-pot cream cooking, milk
  powder and cheddar endpoint.
- Decision: **`accept`**; complete original formula. Blockers: none.

### B21-03 — Sweet Potato and Leek Soup

- Yield/category: 6 servings; `soup`; source publishes no separate prep/cook
  totals.
- Required formula: 2 tbsp olive oil; 2 tbsp chopped garlic; 1/3 cup thinly
  sliced onion; 3 tbsp chopped leek (white/light-green); 5 cups water; 1/2 cup
  vegetable stock; 1 medium steamed sweet potato. Optional pumpkin-flavoured
  oil is a serving suggestion and excluded.
- Method/endpoint/texture: sauté garlic about 30 sec; sauté onion/leek until
  translucent; add liquids, boil and simmer 5–10 min; cool and purée allium
  mixture smooth; separately pulse sweet potato smooth, combine, boil and
  simmer 5 min. Fully smooth purée soup.
- Notes/risks: the note about canned/jarred sweet potato is an alternative, not
  part of the fixed fresh-steamed formula. Existing olive oil, garlic, onion,
  leek and water may be reused with source-native allowed-unit extensions;
  new products are medium steamed sweet potato and vegetable stock of
  unspecified sodium. No new unit.
- Duplicate gate: unique versus B17-09 potato soup and B20-13 potato-leek soup:
  sweet potato, three-allium ratio, water-led liquid and double-purée sequence
  differ materially.
- Decision: **`accept`**; source-original and reproducible. Blockers: none.

### B21-04 — Creamy Banana Smoothie

- 1 `breakfast` serving; times absent. Formula: 1/3 cup canned peaches, 1/3 cup
  rice milk, 1/2 banana, 3 drops vanilla extract, 4 ice cubes. Blend/pulse all
  ingredients until smooth. Final texture: smooth cold drink.
- Rice/almond/soy substitution is a source suggestion, not the fixed formula.
  Required `drop` is absent from current unit enum; mapping to tsp/ml/piece
  would invent a conversion. Unique banana-peach-rice-milk formula.
- Decision: **`hold`**. Blocker: schema-supported exact `drop` representation.

### B21-05 — Oven Baked Salmon

- Prep/cook/total 5/15/20 min; 4 servings, published serving 116 g; `main`.
  Formula: 1 tbsp vegetable oil; **12–16 oz** fresh-or-thawed salmon cut into
  **3 or 4** similar pieces; 1/4 tsp salt; 1/4 tsp pepper.
- Bake skin-side down at 450°F for 10–15 min until opaque/flaky and preferably
  145°F. Frozen-fish instructions are a separate note. Final texture: flaky
  fillet.
- Unique URL/formula, but mass, state and piece-count ranges prevent one
  computational recipe and exact per-piece quantity.
- Decision: **`hold`**. Blockers: 12–16 oz, fresh-or-thawed, 3-or-4 pieces.

### B21-06 — Lemon Dill Fish

- 4 × 3/4 cup/93 g; `main`; time absent. Formula: 12 oz fish fillet “like
  salmon, halibut or mackerel”; 3 tbsp chopped fresh dill; 1 tbsp lemon juice;
  1 tbsp melted non-hydrogenated margarine.
- Mix coating, brush fish, pour remaining sauce over and bake at 325°F until
  opaque and flakes easily. Soft flaky fillet.
- Distinct from B19-01 (no salt/dill-only microwave/skillet formula), but fish
  species is not fixed and the species materially changes product identity.
- Decision: **`hold`**. Blocker: salmon/halibut/mackerel branch.

### B21-07 — Chicken with a Light Marinade

- 6 × 4-oz servings; `main`; marinate about 2 h; cook time absent.
- Formula: 1/3 cup low-sodium soy sauce; 2 minced garlic cloves; 1 tbsp honey;
  exact 1/3 cup lemon juice (1 1/2–2 lemons is only an approximate purchase
  cross-check); optional 1/2 tsp grated ginger; 1.5 lb boneless skinless chicken
  breast. Omit optional ginger source-faithfully.
- Whisk, refrigerated marination, then **grill or roast** to 165°F. Final
  texture varies with the unresolved dry-heat branch.
- Unique soy/lemon/honey identity. Exact lemon volume must not be replaced by
  the approximate count.
- Decision: **`hold`**. Blocker: mandatory grill-or-roast process branch.

### B21-08 — Chicken and Rice Soup

- 8 × 1 1/2 cups/385 g; `soup`; time absent. Formula: 2 chicken breasts **or
  legs**; 4 tbsp vegetable oil; 1 small onion; **8–10 cups** water; 1 tbsp
  chicken soup base; 1/2 tsp thyme; 1 tsp parsley; 1 tsp pepper; 4 cups/1 kg
  mixed frozen vegetables; 1 cup long-grain rice.
- Skin, brown chicken, soften onion; add liquids/seasoning/vegetables; boil;
  cook rice until soft; debone and return meat; add more water if thick and
  adjust seasoning. Chunky soft soup.
- Unique relative to B20 chicken-rice soups, but poultry part, water range,
  undefined vegetable mix, open extra water and final seasoning block import.
- Decision: **`hold`**. Multiple unresolved formula/process quantities.

### B21-09 — Low-Sodium Chicken Soup

- 8 × 1 1/2 cups/481 g; `soup`; about 1 h 50 min + 15 min final stage.
- Formula: 3 lb chicken pieces; 9 cups water; 1 bay leaf; 1 small whole onion;
  3 celery stalks; 1/2 cup chopped onion; 1/2 cup carrots; **1/2 cup fresh
  parsley or 8 tsp dried**; 1/2 cup uncooked barley; 1 turnip; 2 tsp lemon
  juice; 1/2 tsp pepper; 1/4 tsp celery seed; 1 cup green beans; 1/4 tsp basil.
- Simmer chicken/whole onion/bay 1 1/2 h until tender; remove/defat/debone;
  discard whole onion/bay; add chicken and remaining components; simmer 20 min;
  add beans 15 min, basil for final 5 min. Chunky broth soup.
- Unique whole-chicken/barley/turnip identity. Decision: **`hold`** because the
  required fresh/dried parsley branch changes product and quantity.

### B21-10 — Mashed Potatoes

- Prep/cook/total 5/20/25 min; 7 × 1/2 cup/125 g; `side`.
- Formula: 1 1/2 lb potatoes, peeled **if desired** (about 6 cups); 1/2 cup
  low-sodium broth **or milk**; 2 tbsp low-fat plain yogurt **or sour cream**;
  1/2 tsp each garlic powder, salt and pepper; optional 1 tbsp margarine **or
  butter**.
- Cover with cold water, boil/simmer about 15 min until soft, drain/mash and
  stir in selected branches. Smooth mash.
- Canonical MedlinePlus identity is new, but required state/liquid/dairy
  branches prevent one formula; optional fat branch remains optional and may be
  omitted but does not repair mandatory branches.
- Decision: **`hold`**.

### B21-11 — Maple Mashed Potatoes with Turnips and Parsnips

- 6 × 3/4 cup/150 g; `side`; 20 min boil plus prep.
- Fixed listed formula: 2 medium peeled/diced potatoes; 2 medium peeled/diced
  turnips; 2 large peeled/diced parsnips; 2 tbsp 1% milk; 1 tbsp soft
  non-hydrogenated margarine; 1 tbsp pure maple syrup; 1/4 tsp each ground
  ginger, nutmeg and white pepper.
- Cover with cool water; simmer 20 min until each vegetable pierces easily;
  drain/mash or food-mill; stir in measured ingredients; **adjust seasonings as
  needed** and serve. Smooth vegetable mash.
- Unique versus B13-11 and production mashes. Decision: **`hold`**: final
  imperative leaves an unquantified consumed seasoning amount; no exact vector
  is inferred from the pre-adjustment mixture.

### B21-12 — Overnight Oats

- 1 `breakfast` serving; soak overnight; other times absent.
- Formula: 1/3 cup rolled oats; 1/2 cup low-fat milk; 1/3 cup nonfat plain
  yogurt (**Greek or regular**); 1/2 cup unsweetened applesauce; 1 tsp cinnamon;
  1 tsp brown sugar. Combine, refrigerate overnight, stir before serving.
  Soft soaked but unheated oat mixture. Peanut butter/almonds are serving
  suggestions, not ingredients.
- Different source, yield and applesauce/dairy formula from B10-02 NHS and
  B05-01 Mayo overnight oats. Decision: **`hold`** because Greek-or-regular
  yogurt remains a mandatory product branch.

## Import boundary

Final fidelity result: **3 accept / 9 hold / 0 reject**. Only B21-01, B21-02
and B21-03 are eligible for a separately authorized Production Batch 20. Their
future product/unit notes are planning only; no ProductDefinition, source,
recipe, compatibility cell or schema changed here. Holds cannot be repaired by
choosing a branch or conversion editorially.
