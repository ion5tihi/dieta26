# Recipe Candidate Batch 25 — targeted catalog-gap research

Дата доступу до всіх web-джерел: **2026-07-30**. Це research-only пакет:
production recipes, products, sources, compatibility, marker, schema, storage,
UI і tests не змінено.

## Стартовий checkpoint і ціль

- branch `master`, clean tree;
- `b97977b76296957830b249eb91763eefeb7cb238` —
  `feat: add twenty-third production recipe batch`;
- 69 recipes, 193 products, 64 culinary sources, 621/621 compatibility;
- marker `production-catalog-2026-07-30-batch-23`;
- persistence schema v1, key `dieta26.shopping.v1`.

Live categories у canonical order main/breakfast/soup/side/dessert/snack/
drink/bakery = **19/12/10/10/6/2/7/3**. Principal types = **51 vegetarian /
9 chicken / 9 fish**. Із 19 mains лише 3 vegetarian; functional composition
legume/tofu/egg/grain-led = **2/0/1/0**. Тому batch містить рівно 4
tofu/soy-led vegetarian mains, 3 grain-led vegetarian mains, 4 required snacks
і 1 flexible snack; жоден candidate не зараховано двічі.

## Candidate summary

Canonical vector order: №4 / №5 / №5п / №8 / №9 / №10 / №12 /
НЯК-загострення / НЯК-ремісія.

| ID | Canonical title and institution | Category / target group | Yield | Decision | Vector |
| --- | --- | --- | --- | --- | --- |
| B25-01 | [Pecan-crusted tofu](https://www.mayoclinic.org/healthy-lifestyle/recipes/pecan-crusted-tofu/rcp-20197733), Mayo Clinic | main / tofu-soy | 5 × 3-oz plank | reject | N/I/N/I/I/I/I/N/I |
| B25-02 | [Sesame-crusted tofu](https://www.mayoclinic.org/healthy-lifestyle/recipes/sesamecrusted-tofu/rcp-20049620), Mayo Clinic | main / tofu-soy | 4 × 3 slices | reject | N/I/N/I/I/C/I/N/I |
| B25-03 | [Tofu triangles with peanut sauce](https://www.mayoclinic.org/healthy-lifestyle/recipes/tofu-triangles-with-peanut-sauce/rcp-20049995), Mayo Clinic | main / tofu-soy | 4 × 2 triangles | reject | N/I/N/C/I/C/I/N/I |
| B25-04 | [Tofu with bok choy](https://www.mayoclinic.org/healthy-lifestyle/recipes/tofu-hoisin-with-baby-bok-choy/rcp-20049904), Mayo Clinic | main / tofu-soy | 4 × 2 tofu triangles + 2 bok-choy halves | accept | N/I/N/C/I/I/I/N/I |
| B25-05 | [Barley and roasted tomato risotto](https://www.mayoclinic.org/healthy-lifestyle/recipes/barley-and-roasted-tomato-risotto/rcp-20049878), Mayo Clinic | main / grain-led | 8 × about 1¼ cups | reject | N/I/N/C/I/I/I/N/I |
| B25-06 | [Quinoa risotto with arugula and Parmesan](https://www.mayoclinic.org/healthy-lifestyle/recipes/quinoa-risotto-with-arugula-and-parmesan/rcp-20049874), Mayo Clinic | main / grain-led | 6 × about 1 cup | accept | N/I/N/C/I/C/I/N/I |
| B25-07 | [Quinoa stuffed peppers](https://www.mayoclinic.org/healthy-lifestyle/recipes/stuffed-quinoa-peppers/rcp-20197761), Mayo Clinic | main / grain-led | 4 × 1 pepper half | reject | N/I/N/I/I/I/I/N/I |
| B25-08 | [Baked Apple Chips](https://medlineplus.gov/recipes/baked-apple-chips/), MedlinePlus/NLM; Food Hero | snack / required snack | 2 × 1 apple | accept | N/C/N/C/I/C/I/N/I |
| B25-09 | [Baked Tortilla Chips](https://medlineplus.gov/recipes/baked-tortilla-chips/), MedlinePlus/NLM; Food Hero | snack / required snack | 2 × 8 chips (33 g) | accept | I/C/I/C/I/C/I/I/I |
| B25-10 | [Dried Bananas](https://medlineplus.gov/recipes/dried-bananas/), MedlinePlus/NLM; Food Hero | snack / required snack | 2 × ½ banana (35 g) | hold | N/C/N/C/I/C/I/N/I |
| B25-11 | [Banana Boats](https://medlineplus.gov/recipes/banana-boats/), MedlinePlus/NLM; Food Hero | snack / required snack | 1 banana (136 g) | accept | N/I/N/C/I/C/I/N/I |
| B25-12 | [Baked Cinnamon Tortilla Chips](https://medlineplus.gov/recipes/baked-cinnamon-tortilla-chips/), MedlinePlus/NLM; Food Hero | snack / flexible priority candidate | 4 × 1 tortilla (45 g) | reject | N/I/N/C/I/I/I/N/I |

Result: **5 accept / 1 hold / 6 reject**. Potential Production Batch 24
eligibility is limited to **B25-04, B25-06, B25-08, B25-09 and B25-11**.

## Full published formulas and decisions

### B25-01 — Pecan-crusted tofu

Serves 5; one 3-oz plank. Tofu: ½ cup pecans; ¼ cup all-purpose flour; 2 tbsp
brown sugar; ½ tsp kosher salt; ½ cup egg whites; 15 oz drained extra-firm tofu
cut into 5 planks. Sauce: 2 tbsp honey; 1 tbsp Dijon mustard; 1 tbsp maple
syrup. Heat oven to 400°F; **lightly coat a baking sheet with cooking spray**.
Process pecans/flour/sugar/salt to even texture; whisk whites; dip and coat each
plank; bake 15–20 min until golden and crisp. Mix sauce smooth and drizzle just
before serving. **Reject:** cooking spray is a consumed fat/process input with
neither identity nor quantity. The complete card was verified; no invented
spray amount is permissible.

### B25-02 — Sesame-crusted tofu

Serves 4; three tofu slices. Ingredients: 1 lb drained firm tofu; ¼ cup fat-free
milk; 2 lightly beaten egg whites; ¼ tsp black pepper; 3 tbsp plain dried
breadcrumbs; 2 tbsp white sesame seeds; 1 tbsp black sesame seeds; ½ tsp
**sesame oil or canola oil**; 12 trimmed green onions, cut crosswise and then
lengthwise; ½ tbsp Sriracha. Cut tofu into 12 slices; press; dry-pan 5 min per
side, then cool. Whisk milk/whites/pepper; combine crumbs/seeds; dip and dredge.
Heat selected oil; cook once-turned about 3 min per side until lightly browned.
Sauté onions 3–4 min until beginning to brown; plate three slices with onions
and Sriracha. **Reject:** the mandatory cooking-fat identity branches between
sesame and canola oil and cannot become one source-original formula.

### B25-03 — Tofu triangles with peanut sauce

Serves 4; two triangles. Ingredients: 14 oz drained firm tofu; 1 tsp peanut or
sesame oil; 1 tbsp low-sodium soy sauce; 2 tbsp natural peanut butter; 1 tbsp
rice-wine vinegar; 2 tbsp brown sugar; ¼ tsp red-pepper flakes; ⅓ cup water; 4
finely chopped green onions, divided; 2 tsp toasted sesame seeds. Cut four
1-inch slabs into eight triangles and blot. **Spray** a large skillet with
cooking spray; heat, add measured oil and fry tofu until golden on both sides.
Blend sauce with half the onions; add to pan and cook until bubbling; remove
from heat and add seeds/remaining onions. **Reject:** the skillet spray is
required but unmeasured and unidentified; the measured oil does not authorize
inventing it.

### B25-04 — Tofu with bok choy

Serves 4; two tofu triangles and two baby-bok-choy halves. Ingredients: 1 lb
drained firm tofu; 2 tbsp hoisin; 2 tbsp rice vinegar; 1 tbsp firmly packed
brown sugar; 1 tbsp low-sodium soy sauce; 1 tsp Dijon; ½ tsp chilli-garlic
sauce; 1 minced garlic clove; 4 halved heads baby bok choy; 1 tsp sesame oil.
Heat oven to 450°F. Cut tofu into eight triangles, press between plates under a
weight 10 min. Whisk sauce; spread one-third in an oblong baking dish, add tofu
and remaining sauce; bake 10–15 min until heated through. Meanwhile steam bok
choy over 1 inch boiling water, covered, 6–8 min until tender; add sesame oil
and plate exact portions. **Accept:** complete fixed formula, measured process
inputs, bounded times and physical endpoints; no adaptation or missing yield.

### B25-05 — Barley and roasted tomato risotto

Serves 8; about 1¼ cups. Ingredients: 10 large peeled Roma tomatoes (about 2
lb), quartered; 2 tbsp extra-virgin olive oil; ½ tsp salt and ½ tsp pepper,
each divided; 4 cups low-sodium vegetable stock/broth; 3 cups water; 2 chopped
shallots; optional ¼ cup dry white wine; 2 cups pearl barley; 3 tbsp chopped
basil **plus whole leaves for garnish**; 3 tbsp chopped flat-leaf parsley; 1½
tbsp chopped thyme; ½ cup grated Parmesan **plus extra ungrated Parmesan for
curls**. Roast seasoned tomatoes at 450°F for 25–30 min until soft/browning;
reserve 16 wedges. Keep stock/water simmering. Sauté shallots 2–3 min; if used,
reduce wine 2–3 min; toast barley 1 min; add liquid by ½-cup increments until
absorbed and barley tender, 45–50 min. Fold in tomato, herbs, grated cheese and
remaining seasoning. Divide; garnish each bowl with two tomato wedges, basil
leaves and one or two Parmesan curls. **Reject:** mandatory plating consumes
unquantified basil and extra Parmesan; exact purchase/serving formula cannot be
implemented without invention.

### B25-06 — Quinoa risotto with arugula and Parmesan

Serves 6; about 1 cup. Ingredients: 1 tbsp olive oil; ½ chopped yellow onion
(about ½ cup); 1 minced garlic clove; 1 cup well-rinsed quinoa; 2¼ cups
low-sodium vegetable stock/broth; 2 cups chopped stemmed arugula; 1 small
peeled, finely shredded carrot; ½ cup sliced fresh shiitake; ¼ cup grated
Parmesan; ¼ tsp salt; ¼ tsp black pepper. Heat oil; sauté onion about 4 min
until soft/translucent; add garlic/quinoa about 1 min without browning. Add
stock, boil, then low-simmer about 12 min until almost tender but slightly hard
in centre. Add vegetables and simmer about 2 min until quinoa turns
translucent. Stir in cheese/seasoning and serve immediately. **Accept:** all
ingredients, liquid, yield, sequence, ranges and endpoints are complete.

### B25-07 — Quinoa stuffed peppers

Serves 4; one pepper half. Ingredients: 1 cup uncooked quinoa; 1 tbsp olive
oil; 1 cup chopped zucchini; 2 cups chopped tomato; ½ cup chopped onion; 1
chopped celery stalk; 2 tbsp chopped walnuts; 3 chopped garlic cloves; 2 tsp
fresh thyme; 1 tsp salt; ½ tsp black pepper; 2 tsp Parmesan; 2 large halved
bell peppers. Heat oven to 350°F; **cook quinoa according to package
directions**. Sauté all measured vegetables, walnuts, garlic and thyme on
medium-high, lower after 2 min; when tender add cooked quinoa, seasoning and
cheese. Fill each half with ½ cup; cover with foil and bake 15–20 min; uncover
and bake 5 min to desired doneness. **Reject:** water quantity and quinoa cook
time/process are delegated to an unspecified package. They cannot be derived
from another quinoa recipe.

### B25-08 — Baked Apple Chips

Serves 2; one apple (49 g shown by source). Ingredients: 2 large apples;
optional cinnamon. Cut rinsed apples crosswise into thin slices; removing the
core is optional. Arrange single-layer; optionally add cinnamon. Bake at 200°F
about 1 h; turn; continue 1 h or longer depending on thickness until dry with
no centre moisture. Cool and store airtight up to one year. **Accept:** the
required formula is exactly two apples; optional cinnamon/core handling stay
optional, and the open-ended time has an objective dryness endpoint.

### B25-09 — Baked Tortilla Chips

Serves 2; eight chips (33 g). Required: 2 whole-grain corn tortillas, 6–8 inch.
Optional: ⅛ tsp salt; ¼ tsp oil **or** cooking spray; ⅛ tsp seasoning (garlic
powder, onion powder, cumin, chilli powder or mixture). Heat oven anywhere
375–450°F. Choose the plain, spray or measured-oil optional version; optional
seasoning remains optional. Cut each tortilla into eight wedges, arrange one
layer, bake 5–10 min depending on temperature and watch to avoid burning.
**Accept:** the plain published baseline is complete and fixed; optional
branches do not alter required formula. The authored temperature/time ranges
are preserved, not normalized.

### B25-10 — Dried Bananas

Serves 2; ½ banana (35 g). Required ingredient: one banana. Optional acidic
lemon/lime/orange/pineapple juice to reduce browning; optional cinnamon or
other flavouring. Slice ⅛–¼ inch; apply options only if desired. Dry until
pieces bend like thick leather and are no longer sticky. Oven path: lowest
temperature, 175–200°F, convection if available, single layer on rack or
sheet, turn sheet pieces partway, about 1–3 h. Dehydrator path: 135°F, 6–12 h.
Cool; store airtight. **Hold:** actual formula and both canonical processes are
verified, but repository representation of mutually exclusive equipment paths
with conflicting total-time metadata is unresolved. Selecting one path would
be an adaptation; rejecting the identity would be premature.

### B25-11 — Banana Boats

Serves 1; one banana (136 g). Ingredients: 1 banana with peel; 1 tbsp crushed
pineapple; 1 tbsp coconut flakes. Cut a deep lengthwise pocket without cutting
through; fill with pineapple and coconut; wrap in foil. Grill or place near
campfire coals at medium-high heat about 5 min until warm; cool slightly,
remove foil and refrigerate leftovers within 2 h. The source separately offers
an oven option, 350°F about 15 min, and other optional fillings; neither is
part of the fixed primary formula. **Accept:** primary grill formula, yield,
packaging separation, time and warm endpoint are complete.

### B25-12 — Baked Cinnamon Tortilla Chips

Serves 4; one tortilla (45 g). Ingredients: four 8-inch whole-wheat tortillas;
2 tsp **butter or margarine, melted, or cooking spray**; 2 tsp cinnamon; 2 tsp
sugar. Heat oven to 350°F; brush or spray selected fat, add cinnamon sugar;
cut wedges/strips; arrange single-layer; bake 8–12 min until edges dry/crisp;
cool (chips crisp further), store closed. **Reject:** required fat has three
identity/measurement paths, including unmeasured spray. One source-original
formula cannot be selected without adaptation.

## Duplicate and identity audit

Canonical URL, source title, ingredient/process fingerprint, production ID/
slug and all accepted/held/rejected B01–B24 identities were searched. The 12
numbered identities have no match. The tofu recipes differ by crust/sauce and
thermal process; the quinoa recipes differ by creamy stovetop risotto versus
stuffed baked pepper; plain corn tortilla chips and cinnamon whole-wheat chips
are materially distinct formulas.

Two discoveries were excluded **before numbering**: Apple Sandwiches is
already production `recipe-apple-sandwiches-medlineplus` after B12-06, and Dry
Roasted Garbanzo Beans is prior B11-09 hold with the same unmeasured spray and
garlic branch. No deliberate re-audit reason existed. No numbered candidate is
a seasoning-only rename, copied URL or earlier hold/reject recycle.

## Prospective result — accepted candidates only

Accepts add 2 `main` (B25-04 tofu-led, B25-06 grain-led) and 3 `snack`
(B25-08/09/11):

- recipes **69 + 5 = 74**; compatibility **621 + 5×9 = 666**;
- categories main/breakfast/soup/side/dessert/snack/drink/bakery become
  **21/12/10/10/6/5/7/3**;
- vegetarian/chicken/fish become **56/9/9**;
- main vegetarian/chicken/fish become **5/8/8**;
- vegetarian-main legume/tofu/egg/grain-led become **2/1/1/1**.

B25-04 closes the zero tofu/soy-led-main gap; B25-06 closes the zero
grain-led-main gap. Three accepted snacks raise the category from 2 to 5.
No accepted candidate is C for №5п or flare, so neither profile receives a
compatible-recipe gap closure. These are projections only; production remains
69/193/64/621.
