# DIETA26 — source audit рецептів Batch 12

Дата доступу: 2026-07-25. Усі 12 HTTPS canonical pages відкрито
безпосередньо; усі містять recipe body. Snippets, mirrors, collection pages
і перекази не використано як evidence.

## Класифікація і provenance

B12-01…B12-08 та B12-10…B12-12 опубліковані MedlinePlus, U.S. National
Library of Medicine/NIH. Cards прямо атрибутовані Food Hero/Oregon State
University Extension, крім B12-08, атрибутованого National Heart, Lung, and
Blood Institute. Вони мають classification `institutional_verified`, type
`culinary`. B12-09 — редакційно перевірена професійна test-kitchen formula
King Arthur Baking, author PJ Hamel, classification
`professional_editorial`, type `culinary`. Redirects/URL anomalies не
виявлено; canonical B12-09 перевірено без query string.

## Fidelity audit 12 canonical cards

### B12-01 — Indian Lentils and Pasta

- Updated 2021-06-09; 6 servings; serving 1 cup (252 g); prep 10, cook 45,
  total 55 min.
- Formula: 1 tbsp vegetable oil; 1 large onion; 2 garlic cloves **or** 1/2
  tsp powder; 3 cups water; 15 oz diced tomatoes with juice; 1/2 cup dry
  lentils; 1 tsp each cumin/turmeric; optional 1/4 tsp pepper flakes; 1/2
  cup orzo **or** tiny pasta; 1/4 cup cilantro.
- Process: sauté onion/garlic 3–4 min at medium/300°F; boil water, tomato,
  lentils and spices; covered low/250°F 25 min; add pasta ≈10 min until
  tender; cilantro at service. Refrigerate within 2 h.
- Missing: serving storage duration and numeric safety temperature. Blocker:
  solid cups plus garlic/pasta branches. Decision `hold`.

### B12-02 — Lentil Taco Filling

- Updated 2021-06-09; 8 servings; 1/4 cup (71 g); prep 10, cook 30, total 40
  min.
- Formula: 1/2 cup each onion/bell pepper; 1/4 tsp garlic powder **or** 1
  clove; 1 tsp oil; 1/2 cup dry lentils; 4.5 tsp chili powder; 1 tsp cumin;
  optional 1/2 tsp cilantro **or** oregano; 1.25 cups broth, any flavour.
- Process: sauté 3 min; bloom spices 1 min; boil/cover/simmer brown lentils
  20–30 min, adding unmeasured water if needed; uncover 5–10 min until
  thick. Refrigerate within 2 h.
- Blocker: unbounded process water and multiple ingredient branches.
  Reevaluation requires one source-authored liquid amount and fixed branch.
  `hold`.

### B12-03 — Vegetarian Tofu Enchiladas

- Updated 2023-01-20; 8 servings; 1 piece (233 g); prep/cook 30/30, total 60
  min.
- Formula: 2 tbsp oil; 12 tortillas; 2.5 cups tomato **or** red/green
  enchilada sauce; 2 packages tofu, each 14–16 oz; measured seasonings;
  optional 1 tsp chilli; 1/2 cup each nutritional yeast, olives and
  mushrooms.
- Process: oil/bake tortillas at 250°F 10 min; press/crumble tofu; layer;
  bake 350°F ≈30 min; rest 5 min. No authored storage or safety temperature.
- Blocker: package range, sauce branch and three solid-volume products need
  editorial choices not supported as one original formula. `hold`.

### B12-04 — Black Bean Soup

- Updated 2021-12-28; 12 servings; 1 cup (255 g); prep 15, cook 45, total 60
  min.
- Formula: 1 tbsp oil; 1 small onion; 4 garlic cloves **or** 1 tsp powder;
  15 oz tomatoes; 4 cups beans/about two 15 oz cans with liquid; 2 potatoes;
  4 cups water; 1/2 cup cilantro; 1 tbsp cumin; 1/3 cup lime juice **or** 1
  lime; hot sauce to taste.
- Process: sauté onion 2 min, garlic/tomato 2 min; boil beans/potato/water,
  cover 20 min; season and cook 10 min; refrigerate within 2 h.
- Blocker: solid-volume and piece ambiguity, branches and unquantified hot
  sauce. Fixed source formula would permit reevaluation. `hold`.

### B12-05 — Southwestern Stuffed Potatoes

- Updated 2021-06-10; 4 servings; 1 potato half (250 g); prep 5, cook 10,
  total 15 min.
- Formula: 2 medium potatoes with authored dimensions; 1 cup each black
  beans and corn; 3/4 cup salsa; 1/2 cup shredded cheddar, pepper jack
  **or** Mexican blend.
- Process: microwave potatoes 5 min, turn, 3–5 min until easily pierced;
  heat filling 2–3 min; split, flatten, fill, cheese; refrigerate within 2 h.
- Blocker: four mandatory solid-volume inputs and cheese branch. `hold`.

### B12-06 — Apple Sandwiches

- Updated 2023-01-13; 2 servings; 1/2 apple (110 g); prep/total 10 min.
- Formula: 1 medium apple, 2 tbsp peanut butter, 1 tbsp raisins; no optional
  ingredients, branch, process water, temperature or cooking.
- Process: cut apple into 12 half-round slices, remove core, spread measured
  peanut butter, place raisins and pair slices; refrigerate within 2 h.
- Exact `piece`/`tbsp`, yield and assembly are representable without mass
  inference or adaptation. Decision `accept`.

### B12-07 — Baked Cauliflower Tots

- Updated 2021-06-08; 3 servings; 5 tots (110 g); prep 10, cook 20, total 30
  min.
- Formula: 2 cups grated cauliflower (about half medium head); 1 egg; 3
  tbsp flour; 1/4 cup cheddar; 1/4 tsp salt.
- Process: sprayed **or** lined tray; make about 15 pieces; 400°F 20 min
  until cooked through; optional 2 min broil; refrigerate within 2 h.
- Blocker: cauliflower/cheese solid volumes and unmeasured spray branch.
  Source masses or one fixed lined-tray formula required. `hold`.

### B12-08 — Summer Breeze Smoothie

- NHLBI card; updated 2021-06-10; 3 servings; serving 1 cup; prep/total 5
  min.
- Formula: 1 cup nonfat plain yogurt; 6 strawberries; 1 cup crushed canned
  pineapple in juice; 1 banana; 1 tsp vanilla; 4 ice cubes.
- Process: blend all until smooth; serve in frosted glasses. No storage,
  cooling or safety endpoint.
- Blocker: semi-solid yogurt and solid crushed pineapple lack source masses;
  no universal cup→g conversion is allowed. `hold`.

### B12-09 — Classic Sandwich Bread

- King Arthur Baking; author PJ Hamel; no publication/update date displayed;
  1 loaf; prep 12 min, bake 30–40 min, total 2 h 42 min.
- Formula includes 360 g flour, 113 g chosen-fat milk, 113–152 g water, 57 g
  butter **or** 50 g oil, 25 g sugar, 8 g salt and 2 tsp yeast.
- Process: knead to smooth dough; first rise 1–2 h; shape 8-inch log; proof
  to 1 inch above pan; 350°F 30–35 min; light golden/hollow **or** 190°F
  centre; rack-cool. Store bagged several days or freeze.
- Blocker: authored water range and fat/milk branches are functional dough
  logic that current ingredient model cannot preserve as one scalable
  source-original formula. `hold`.

### B12-10 — Stovetop Quinoa

- Updated 2022-10-20; 4 servings; 3/4 cup (161 g); prep 5, cook 25, total 30
  min.
- Formula: 1 cup quinoa, 2 cups water, optional 1/4 tsp salt. Notes about
  broth/milk/toppings are variations, not base ingredients.
- Process: boil water; add quinoa; covered low simmer 12 min; off heat 5–10
  min until water absorbed and desired texture; refrigerate within 2 h.
- Blocker: dry quinoa is solid-volume without source mass. `hold`.

### B12-11 — Baked Tomatoes with Cheese

- 4 servings; 2 slices (99 g); prep 5, cook 10, total 15 min.
- Formula: 2 large tomatoes; 1/3 cup Parmesan, Swiss **or** cheddar; 1 tsp
  oregano; 1/4 tsp each salt/pepper; 1/4 tsp garlic powder **or** 1 clove.
- Process: single layer; 400°F 5–10 min until cheese bubbles and turns
  golden; serve warm; refrigerate within 2 h.
- Blocker: cheese solid-volume/type and garlic branch. `hold`.

### B12-12 — Veggie Skillet Eggs

- Updated 2021-06-10; 6 servings; 1 wedge (139 g); prep 5, cook 5, total 10
  min.
- Formula: 6 medium **or** large eggs; pepper; oregano **or** basil; 1.5 oz
  cheese; oil; onion; garlic **or** powder; 2 cups fresh/canned/frozen mixed
  vegetables from an open list; 1 tomato.
- Process: beat egg mix; cook vegetables at medium/300°F until soft; add
  eggs and lift edges; cook ≈6 min until set; top tomato; six wedges;
  refrigerate within 2 h.
- Blocker: egg size, herb, garlic and mixed-vegetable branches plus
  solid-volume mixture prevent one source-original identity. `hold`.

## Audit result

Coverage: 12/12 accessible canonical pages, 12/12 recipe bodies, 12 unique
HTTPS URLs, 12 unique identities. Decisions: 1 `accept`, 11 `hold`, 0
`reject`. No quantity, mass, water, salt, oil, endpoint or branch was
invented; no adaptation was created.
