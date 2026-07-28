# DIETA26 — кандидати Recipe Batch 20

Дата дослідження: 2026-07-28; виправлено 2026-07-28 після duplicate re-audit.
Scope: research-only пошук source-original супу,
який без адаптації можна обґрунтовано позначити `compatible` і для №5п, і для
НЯК-загострення. Production-імпорт не входить до цього етапу.

## Початкова контрольна точка

- `master`, commit `6c8bb435db29e8b39f2bd99328ab45042d51cecc`
  (`feat: add nineteenth production recipe batch`), clean working tree.
- Production: 54 recipes і 486/486 compatibility records.
- Categories, перераховані з production data: main 15, breakfast 10, soup 7,
  dessert 6, side 7, snack 2, drink 5, bakery 2.
- C/I/N, перераховані з production data: №4 7/17/30, №5 15/30/9, №5п
  2/22/30, №8 21/28/5, №9 14/29/11, №10 28/11/15, №12 11/22/21,
  НЯК-загострення 1/19/34, НЯК-ремісія 5/49/0.
- №5п-compatible recipes: Basic Polenta (`side`) і Rice Porridge
  (`breakfast`). Єдиний НЯК-flare-compatible recipe: Basic Polenta (`side`).
  Жоден із двох критичних профілів не має compatible `soup`.
- Marker `production-catalog-2026-07-28-batch-19`; schema v1; storage key
  `dieta26.shopping.v1`.

## Стратегія і duplicate boundary

Перевірено institutional/professional soups для low-fibre, bland,
easy-to-swallow, oncology recovery та general clinical nutrition. Первинний
Batch 20 містив помилку duplicate detection: B20-01 помилково вважався новою
identity, хоча той самий NHS recipe уже був B02-04 і production recipe
`recipe-easy-carrot-soup-nhs`. Помилку збережено в audit trail, а не приховано
перенумерацією. Replacement B20-13 звірено з production, усіма кандидатами
Batch 01–19 і B20-02…B20-12 за canonical URL, source identity, title, formula
та method.

## Кандидати і рішення

### B20-01 — Easy Carrot Soup / Простий морквяний суп-пюре

- Джерело: NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/>.
- Category/yield/adult suitability: `soup`; 4 portions; family/general recipe,
  придатний дорослим.
- Exact published formula: 1 large chopped onion; 8 carrots (about 500 g),
  washed and chopped; 1.2 L reduced-salt vegetable stock; 100 g lower-fat
  soft cheese; optional 1 pinch ground black pepper; optional small bunch
  chopped fresh coriander.
- Method/endpoint/texture: boil onion, carrots and stock; partially covered
  simmer 20–25 min or until tender; purée smooth, blend in most cheese, gently
  reheat and use the fixed remainder as garnish. Final texture is smooth purée.
- Source/formula status: canonical page accessible; institution identifiable;
  exact mandatory totals and explicit yield. Optional pepper/coriander omitted
  without changing the carrot-soup process or identity.
- Mapping risk: `large` onion remains a source-native piece/size state;
  cheese is one 100 g shopping total despite its method split. The root-veg
  substitution note and wholemeal bread are not base ingredients.
- Duplication: **exact duplicate** of production recipe
  `recipe-easy-carrot-soup-nhs` / `morkvyanyi-krem-sup` / «Морквяний
  крем-суп», already documented as B02-04 and imported through Production
  Batch 02. Canonical URL, source identity, mandatory formula and method are
  the same.
- Decision: **`reject`** — exact duplicate of an existing production recipe
  already imported through Batch 02.
- Production eligibility: B20-01 is ineligible for Production Batch 20.
- Blocker: permanent identity duplicate; this is not repairable by renaming.

#### Відкладений re-audit debt для existing production recipe

Canonical NHS quantity is **8 carrots, about 500 g**, while production stores
an exact `500 g` quantity with «Приблизно 8 морквин» only in the note. Existing
production compatibility vector is **N/I/N/C/I/C/I/N/I**; the invalid Batch 20
prospective vector was **I/I/I/C/I/N/I/I/I**. Neither quantity representation
nor either vector may be silently substituted for the other. This correction
does not determine which vector is correct and does not authorize recipe repair
or compatibility changes. A future dedicated re-audit must inspect the original
Batch 02 evidence, current profile methodology, canonical source and production
data before proposing any change. This debt does not block correction of the
Batch 20 research status.

### B20-02 — Fast Chicken Noodle Soup / Швидкий курячий суп із локшиною

- Джерело: NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/fast-chicken-noodle-soup/>.
- Category/yield/adult suitability: `soup`; serves 4; family/general.
- Published formula: 125 g dried medium-or-fine egg noodles; 1.2 L
  reduced-salt vegetable-or-chicken stock; 300 g fresh-or-frozen stir-fry
  vegetables; 250 g sliced boneless skinless roast chicken breast; 1 pinch
  black pepper; 1 tsp reduced-salt soy sauce.
- Method/endpoint/texture: soak noodles in boiling water 6 min; vegetables
  simmer 5 min; drain, add noodles/chicken, heat 1–2 min; chunky soup.
- Status/risks/duplication: canonical institutional recipe and explicit yield,
  but stock, vegetable identity/state and noodle size branch; soaking-water
  volume absent. Unique versus production/prior batches.
- Decision: **`hold`** — no single formula or mappable vegetable set.
- Blocker: new canonical evidence fixing all branches and process water.

### B20-03 — Lentil Soup / Суп із сочевиці та батату

- Джерело: Memorial Sloan Kettering Cancer Center; <https://www.mskcc.org/nutrition-cancer/recipes/lentil-soup>.
- Category/yield/adult suitability: `soup`; 4; adult oncology/easy-to-swallow.
- Published formula: 2 tbsp olive oil; 2 shallots; 4 large peeled carrots;
  2 garlic cloves; 1/2 tsp each salt and pepper; 2 peeled sweet potatoes;
  4 cups low-sodium vegetable-or-chicken broth; 2–3 rosemary sprigs; 1 cup
  green-or-brown dry lentils; 2 cups chopped kale.
- Method/endpoint/texture: staged sauté; uncovered simmer 15–20 min until
  lentils/potatoes tender; kale covered 3–4 min; serve at ≥145°F; soft chunky.
- Status/risks/duplication: authoritative accessible page and explicit yield;
  broth, rosemary and lentil branches plus open final seasoning. Unique.
- Decision: **`hold`** — incomplete fixed formula; legumes/kale also conflict
  with the critical low-residue target.
- Blocker: a source-authored single branch with closed seasoning.

### B20-04 — Asian Ginger-Rice Soup / Азійський рисовий суп з імбиром

- Джерело: U.S. Department of Veterans Affairs Nutrition and Food Services;
  <https://www.nutrition.va.gov/docs/Recipes/MainDishes/AsianGingerRiceSoupOCT2022.pdf>.
- Category/yield/adult suitability: `soup`; 4 × about 1 cup; adult/general.
- Published formula: 1/2 cup uncooked long-grain white rice; 4 cups low-sodium
  chicken-or-vegetable broth; 1/2-inch fresh ginger, peeled if desired;
  4 scallions (about 1/2 cup); 2 tbsp reduced-sodium soy sauce; 2 tsp toasted
  sesame oil.
- Method/endpoint/texture: boil then uncovered simmer 40–45 min until thick;
  portion the scallion, soy and oil finishes exactly; thick soft rice soup.
- Status/risks/duplication: stable government PDF and explicit endpoint, but
  broth identity and ginger state branch. Optional add-in notes are excluded.
  Unique versus earlier UW/CHOC congee and soup identities.
- Decision: **`hold`** — cannot preserve one source-native product/state set.
- Blocker: canonical source must fix broth species and ginger state.

### B20-05 — Creamy Potato Soup / Вершковий картопляний суп

- Джерело: VA Oncology Cookbook (May 2025), page 34;
  <https://www.nutrition.va.gov/docs/Cookbooks/OncologyCookbookNutritionTipsandRecipesDuringCancerMay2025.pdf>.
- Category/yield/adult suitability: `soup`; 4 × 1.5 cups; adult oncology.
- Published formula: 3 medium russets (about 3 cups/1 lb); 1 small onion;
  2 large carrots; 2 celery stalks; 2 cups chicken-or-vegetable broth; 2 tbsp
  butter; 2 tbsp all-purpose-or-whole-wheat flour; 1.5 cups dairy-or-nondairy
  milk; 1/4 cup sour cream; salt and pepper to taste.
- Method/endpoint/texture: vegetables covered 15 min; roux thickened 2–3 min;
  combine 3–5 min; chunky by default, smooth blending optional.
- Status/risks/duplication: accessible institutional recipe, explicit yield;
  several ingredient and texture branches plus open seasoning. Unique.
- Decision: **`hold`** — formula and required final texture are not singular.
- Blocker: a closed source formula and mandatory texture endpoint.

### B20-06 — Stovetop Chicken Broth / Курячий бульйон на плиті

- Джерело: VA Oncology Cookbook (May 2025), page 40; same canonical PDF.
- Category/yield/adult suitability: `soup`; 8 × 1 cup; adult oncology.
- Published formula: 3 lb raw bone-in chicken thighs/drumsticks/backs/wings;
  1 tbsp canola-or-avocado oil; 1 medium-or-large onion; 8 cups water; 2 bay
  leaves.
- Method/endpoint/texture: optional 2-inch hacking; brown two batches 5 min
  per side, onion 3–5 min, covered low 20 min, gentle simmer 20–30 min until
  rich; fine-strain, settle 5–10 min and remove surface fat. Clear liquid.
- Status/risks/duplication: exact yield and strong texture control, but poultry
  parts/oil/onion and optional hacking branch. Card says adapted from America’s
  Test Kitchen. Unique versus production stocks and prior recipe cards.
- Decision: **`reject`** — source attribution prevents truthful
  `originStatus: original`; formula also branches.
- Blocker: none actionable within this batch; do not convert adaptation to an
  original recipe.

### B20-07 — Chicken, Squash and Rice Soup / Курячий суп із гарбузом та рисом

- Джерело: USDA FNS WIC Works; <https://wicworks.fns.usda.gov/recipe/chicken-squash-and-rice-soup>.
- Category/yield/adult suitability: `soup`; 6; family/WIC, придатний дорослим.
- Published formula: 2 tbsp vegetable oil; 2 celery stalks; 1 medium onion;
  1 cup peeled butternut squash; 2 garlic cloves; salt and pepper to taste;
  2 tsp dried thyme; 6 cups chicken stock; 2 cooked shredded chicken breasts;
  1.5 cups cooked brown rice.
- Method/endpoint/texture: aromatics/squash 5 min until beginning to soften;
  garlic/seasoning 2 min; stock/chicken about 15 min until squash tender; rice
  added at service. Soft chunky soup.
- Status/risks/duplication: accessible government recipe and explicit yield;
  open seasoning and chicken pieces without mass. Substitution notes excluded.
  Unique.
- Decision: **`hold`** — mandatory seasoning is unmeasured; formula not
  production-exact.
- Blocker: fixed source seasoning and scalable chicken amount.

### B20-08 — Honeynut Squash Soup / Суп-пюре з гарбуза honeynut

- Джерело: Stony Brook Southampton Hospital, Paula Montagna, MS, RD, CDN,
  CNSC; <https://southampton.stonybrookmedicine.edu/sites/default/files/SBSH%20PD%20Recipe%20Card%20Honey%20Nut%20Squash%20Soup_11_2024.pdf>.
- Category/yield/adult suitability: `soup`; 6–8; adult clinical nutrition.
- Published formula: 1/4 cup olive oil; 4 honeynut-or-1 butternut squash;
  4 carrots; 1 medium onion; 3 garlic cloves; 1 tbsp ginger; 2 tsp turmeric;
  1 tsp cumin; 6 cups low-sodium vegetable-or-chicken broth; salt/pepper to
  taste; 1 cup plain Greek yogurt; unmeasured pepitas.
- Method/endpoint/texture: roast squash 30–35 min (alternative 50–55),
  carrots/onion 20–25 min; simmer all soft, purée smooth, yogurt and reheat a
  few minutes.
- Status/risks/duplication: identifiable hospital author and complete concept;
  yield, squash, broth, seasoning, garnish and timing branch. Unique.
- Decision: **`hold`** — not one scalable formula or yield.
- Blocker: canonical fixed branch, garnish amount and exact reheat endpoint.

### B20-09 — Tomato Soup / Томатний суп-пюре

- Джерело: University of Maine Cooperative Extension;
  <https://extension.umaine.edu/food-health/recipes/tomato-soup/>.
- Category/yield/adult suitability: `soup`; 4 × 1.5 cups; adult/general.
- Published formula: 4 cups fresh chopped tomatoes (about 5 medium); 1 tbsp
  vegetable-or-olive oil; 1 medium onion; 1 tbsp garlic; 2 cups low-sodium
  chicken-or-vegetable broth; 1 tbsp unsalted butter; 2 tbsp flour; 1–2 tsp
  sugar; optional 1/2 cup 2%-or-whole milk.
- Method/endpoint/texture: staged sauté; simmer 15–20 min; purée smooth; brown
  roux; sugar to taste; optional creamy branch 3–4 min.
- Status/risks/duplication: accessible university page, exact yield; multiple
  ingredient/range/substitution branches. Unique versus prior tomato soups.
- Decision: **`hold`** — source does not define one formula.
- Blocker: a single canonical ingredient branch and fixed sugar amount.

### B20-10 — Chicken & Vegetable Soup / Курячо-овочевий суп

- Джерело: University Hospitals Clinical Nutrition;
  <https://www.uhhospitals.org/services/clinical-nutrition-services/patient-resources/recipes/chicken-and-vegetable-soup>.
- Category/yield/adult suitability: `soup`; 8 × about 2 cups; adult clinical.
- Published formula: 3 carrots; 2 celery stalks; 1 medium onion; 2 leeks;
  2 tbsp olive oil; 10 cups chicken-or-vegetable broth; 1/4 cup parsley;
  3/4 tsp salt or none if broth salted; 1/4 tsp pepper; 1 lb skinless roasted
  chicken; 2 cups kale/bok-choy/etc. greens.
- Method/endpoint/texture: stew vegetables 5 min; covered simmer 35 min or
  tender; chicken 10 min; greens 5 min. Chunky soup.
- Status/risks/duplication: canonical institutional recipe and yield; broth,
  greens and salt branch, optional Parmesan unmeasured. Unique.
- Decision: **`hold`** — undefined consumed greens and conditional salt.
- Blocker: source-authored fixed identities and quantities.

### B20-11 — Chicken & Rice Soup / Курячий суп із бурим рисом

- Джерело: Cancer Nutrition Consortium; Chef John Rico Griffone;
  <https://www.cancernutrition.org/recipes/chicken-and-rice-soup/>.
- Category/yield/adult suitability: `soup`; serves 3; adult oncology/general.
- Published formula: 1 tbsp olive oil; 1/2 diced defatted chicken breast;
  1 onion; 1 carrot; 1 celery stalk; 1 garlic clove; 1 tsp dried thyme; 1 bay
  leaf; 1 qt chicken stock; 1/2 cup brown rice; salt/pepper to taste.
- Method/endpoint/texture: chicken until no longer pink; vegetables about 5 min
  until starting to soften; covered rice about 45 min until tender. Chunky.
- Status/risks/duplication: canonical professional page, author and exact
  yield; half-breast mass, seasoning and objective poultry endpoint unresolved.
  Unique.
- Decision: **`hold`** — not production-exact or objectively reproducible for
  poultry safety.
- Blocker: fixed chicken amount, seasoning and source safety endpoint.

### B20-12 — Cream of Celery Soup / Крем-суп із селери

- Джерело: U.S. Department of Veterans Affairs Nutrition and Food Services;
  <https://www.nutrition.va.gov/NUTRITION/docs/Recipes/MainDishes/Cream-of-Celery-SoupOCT2021.pdf>.
- Category/yield/adult suitability: `soup`; 4 × 1.5 cups; adult/general.
- Published formula: 1 tbsp olive oil; 1 tbsp unsalted butter; 9 celery stalks
  (about 3 cups); 1 large russet (about 8–10 oz); 1 medium onion; 1 tsp sage;
  1/4 tsp each salt/pepper; 2 garlic cloves; 1 tsp lemon zest; 3 cups
  low-sodium vegetable broth; 1 tbsp lemon juice; 4 tbsp parsley-or-celery
  leaves.
- Method/endpoint/texture: covered 13–15 min until softened; uncovered simmer
  15–20 min until potato tender; blend smooth 2–3 min; exact 1 tbsp garnish per
  serving. Smooth purée.
- Status/risks/duplication: stable government PDF and strong endpoint; mandatory
  finishing-herb identity branches. Unique.
- Decision: **`hold`** — one consumed ingredient identity remains unresolved.
- Blocker: canonical source must select parsley or celery leaves.

### B20-13 — Creamy Potato Leek Soup / Вершковий суп із картоплі та порею

- Джерело: MedlinePlus, U.S. National Library of Medicine; recipe provenance
  points to Food Hero; <https://medlineplus.gov/recipes/creamy-potato-leek-soup/>.
- Category/yield/adult suitability: `soup`; 8 servings, nutrition panel fixes
  one serving as 1 cup (237 g); institutional general-audience recipe.
- Published formula: 3 leeks (about 3 cups diced); 3 potatoes (about 3 cups
  diced); 2 tbsp margarine **or** butter; 4½ cups low-sodium chicken broth;
  ¼ cup 1% milk; 2 minced garlic cloves **or** ½ tsp garlic powder; ½ tsp
  pepper.
- Method/endpoint/texture: trim, split, wash and slice leeks; scrub and cube
  potatoes; melt the selected fat; cook garlic and leeks until softened; cover
  potatoes with part of the broth and simmer until soft; mash until fairly
  smooth; add remaining broth, milk and pepper and simmer about 5 min. Final
  texture is a fairly smooth, not fully puréed soup.
- Unit/product-mapping risks: source-native cups, tbsp, tsp and pieces are
  representable without conversion, але mandatory fat and garlic each branch
  between different products; no branch may be selected editorially.
- Duplicate check: no canonical URL or source-identity match in production,
  Batch 01–19 or B20-02…B20-12; no title match. Formula/method are distinct
  from B17-09 Easy Potato Soup (one potato + bone broth, fully puréed) and
  B20-05 Creamy Potato Soup (russets, carrot/celery, roux, sour cream).
- Decision: **`hold`** — mandatory margarine-or-butter and fresh-garlic-or-
  garlic-powder alternatives prevent one unambiguous source-original formula.
- Unresolved blockers: canonical source must publish one fat identity and one
  garlic identity. DIETA26 must not choose branches, combine evidence or invent
  conversions. Alliums and milk also make the unchanged formula non-promising
  for unconditional №5п/НЯК-flare compatibility, so no prospective vector is
  assigned and neither compatible-soup gap is closed.

## Decision result and ranking

Corrected result: **0 `accept`, 11 `hold`, 2 `reject`** across 13 evaluated IDs
and 12 canonical URLs. B20-01 was never a new identity; the original Batch 20
therefore contained a duplicate-detection failure. There is no production
shortlist and no candidate eligible for Production Batch 20.
Clinical-gap ranking remains separate from formula readiness: B20-04 has the
lowest published fibre (0.5 g/serving), але ginger, scallions, soy sauce and
sesame oil prevent critical C even if its broth branch were fixed; B20-06 has
0 g fibre after straining/defatting, але is adapted and materially branched;
B20-01's invalid prospective audit was conditional for both critical profiles;
it cannot be used as Batch 20 evidence because the identity is already in
production. B20-13 is a genuine new identity but remains branched and retains
alliums and milk.

Therefore Batch 20 closes neither the №5п-compatible-soup gap nor the
НЯК-flare-compatible-soup gap. Zero candidates are claimed compatible for both.
No hold/reject candidate is recommended for import. Production Batch 20 remains
blocked and must not be created.

## Batch 19 post-production source correction

USDA MyPlate states that Easy Chicken and Dumplings makes **4 dumplings total**
and yields **2 servings**, therefore the source-faithful result is **2 dumplings
per serving**. No dumpling mass is inferred. This is a factual source correction,
not an adaptation; B19-02 decision and I/C/I/C/C/N/I/I/I vector are unchanged.

Production Batch 20, push and deploy were not performed.
