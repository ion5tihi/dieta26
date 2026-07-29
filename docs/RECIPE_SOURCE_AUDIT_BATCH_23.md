# DIETA26 — source audit Recipe Candidate Batch 23

Дата: 2026-07-29. Усі URLs відкрито напряму; snippets використовувалися лише
для discovery. Required і optional ingredients розділено; count не
перетворено на mass, dry — на cooked, serving volume — на ingredient.

## B23-01 — Steamed Cod

- **Source:** National Marine Fisheries Service, U.S. Fish and Wildlife
  Service, `Fishery Leaflet 269`; government PDF;
  <https://spo.nmfs.noaa.gov/Fishery%20Leaflets/leaflet269.pdf>.
- **Category / yield:** `main`; makes 6. Preparation time absent; pressure
  steaming 8 min.
- **Required formula:** 2 lb cod fillets; 1 tsp salt; 1 cup boiling water.
  No optional ingredient. Sauce is a serving suggestion, not formula.
- **Method / endpoint:** season cod; put boiling water in pressure cooker;
  place fish on rack; close; steam at 15 lb pressure for 8 min; let pressure
  return to zero before opening. Final texture is intact steamed fillet.
- **Future mapping:** cod remains `lb`, water `cup`, salt `tsp`; 6 servings.
  No conversion is needed.
- **Duplicate:** `unique`; the same leaflet's boiled-cod variant was excluded
  before numbering as a material same-protein/plain-water identity.
- **Decision:** `hold`. One blocker: source supplies no exact prep duration,
  while production requires an exact `prepMinutes`. Formula composition is
  stable, so compatibility audit is meaningful.

## B23-02 — Poached Fish

- **Source:** USDA, *Family Fare: Food Management and Recipes*; government
  publication preserved by Wyoming State Library;
  <https://library.wyo.gov/wp-content/uploads/2022/10/Family-Fare-Food-Management.pdf>.
- **Category / yield:** `main`; 4 servings; approximately 10 min cooking;
  prep time absent.
- **Required formula:** 1 lb fish fillets; boiling salted water made at 3 tbsp
  salt per 2 qt water. The quantity of poaching liquid actually used is
  governed by covering the fillets.
- **Method / endpoint:** place fillets in boiling salted water and cook slowly
  about 10 min until done; drain and serve. No garnish is part of formula.
- **Mapping:** count/mass conversion is unnecessary, but generic `fish
  fillets` cannot map to one ProductDefinition without selecting a species.
- **Duplicate:** `unique` against production and B01–22; not a scaled copy of
  B23-01 because product identity and saline poaching method differ.
- **Decision:** `hold`. One controlling blocker: unresolved fish species /
  product identity. Because it can change fat composition, no compatibility
  vector is claimed.

## B23-03 — Seasoned Baked Cod

- **Source:** Mayo Clinic; institutional recipe;
  <https://www.mayoclinic.org/healthy-lifestyle/recipes/seasoned-baked-cod/rcp-20049818>.
- **Category / yield / time:** `main`; 4; published 10 min cooking at 350°F;
  no exact prep split.
- **Formula:** four 4–5 oz cod fillets, lemon, 1 tsp Old Bay **or** seasoning
  blend, and cooking spray without a measurable amount.
- **Method:** spray dish, arrange and season fish, add lemon, bake about 10 min
  to opaque/flaky endpoint.
- **Duplicate:** `unique`.
- **Decision:** `reject` near miss. Complete audit exposed multiple controlling
  failures: mass range, seasoning branch, unmeasured spray and mandatory acid;
  it cannot be imported original or receive critical C.

## B23-04 — Microwave Steamed Fish

- **Source:** Oregon State University Extension; university recipe;
  <https://extension.oregonstate.edu/imported-publication/microwave-steamed-fish>.
- **Category / yield / time:** `main`; 3 servings; prep 5 min, cook 5 min.
- **Formula:** 1 lb fish fillets chosen from cod/rockfish/snapper/tilapia/other;
  1/4 tsp salt; 1/4 tsp pepper; seasonings as desired; 2 tbsp liquid chosen
  from water, broth or citrus juice.
- **Method / endpoint:** arrange in microwave-safe dish, add liquid and
  seasoning, cover/vent, microwave until opaque/flaky and 145°F.
- **Duplicate:** `unique`.
- **Decision:** `reject` near miss. Species, liquid and seasoning are material
  branches; pepper is required. Selecting lean fish and water would be an
  adaptation, not source-original import.

## B23-05 — Arrowroot Gruel

- **Source:** Mary A. Boland, instructor at the Johns Hopkins Hospital Training
  School for Nurses, *A Handbook of Invalid Cooking*; identifiable
  professional therapeutic-cookery text;
  <https://www.gutenberg.org/cache/epub/54568/pg54568-images.html#Page_84>.
- **Category / yield / time:** `soup`; the book states its recipes are small
  quantities for one person; boil 20 min, then heat milk to boiling point;
  prep time absent.
- **Required formula:** 1 tbsp arrowroot; 1 saltspoon salt; 1 scant tsp sugar;
  1 cup hot water; 1 cup milk; additionally 2 tbsp cold water are explicitly
  used to wet the starch. Later cinnamon/nutmeg/lemon/sherry variations are
  alternatives, not part of this fixed formula.
- **Method / endpoint:** wet arrowroot, salt and sugar with cold water; add hot
  water while stirring; boil 20 min; add milk, bring just to boiling; strain
  and serve immediately. Final texture is smooth and strained.
- **Mapping:** `tbsp`, `tsp`, `cup` map directly; historical `saltspoon` would
  require a schema unit rather than an invented conversion.
- **Duplicate:** `unique`.
- **Decision:** `hold`. One production blocker is the absent exact prep-time
  value (including unit-registration work is mechanical, not a formula
  decision). Composition is fixed; compatibility vector is meaningful.

## B23-06 — Oyster-Tea No. 1

- **Source:** Mary A. Boland, instructor at the Johns Hopkins Hospital Training
  School for Nurses, *A Handbook of Invalid Cooking*, section “Oyster-Tea. No.
  1”; same canonical professional text as B23-05.
- **Category / yield / time:** `soup`; one-person book context; simmer 5 min;
  prep time absent.
- **Required formula:** 8 fresh oysters, chopped fine; 1 cup cold water; 1/2
  saltspoon salt. A small piece of dry toast or toasted cream-cracker is
  explicitly optional and excluded.
- **Method / endpoint:** chop oysters; add with water; bring slowly to boiling;
  simmer 5 min; strain; add measured salt; serve hot. Final texture is a fully
  strained clear liquid.
- **Mapping / duplicate:** oysters remain 8 `piece`; water `cup`;
  historical saltspoon remains source-native; `unique` versus fish mains and
  all prior soups.
- **Decision:** `hold`. The only blocker is absent exact prep-time metadata.
  Formula composition is stable, so compatibility audit is meaningful.

## B23-07 — Farina Gruel

- **Source:** Boland, same canonical text, section “Farina Gruel”;
  <https://www.gutenberg.org/cache/epub/54568/pg54568-images.html#Page_87>.
- **Category / yield / time:** `soup`; one-person book context; 10 min plus 1
  min after milk; prep time absent.
- **Required formula:** 1 tbsp Hecker's farina; 1 saltspoon salt; 1 tsp sugar;
  1 cup boiling water; 1 cup milk. No required garnish.
- **Method / endpoint:** mix grain/salt/sugar; add boiling water; cook 10 min;
  add milk and boil 1 min; serve as a thin gruel.
- **Mapping / duplicate:** spoon/cup units map without conversion; `unique`
  versus thicker production Rice Porridge and Basic Polenta.
- **Decision:** `hold`. One blocker is the historical branded farina product
  identity; substituting generic modern farina would change the published
  identity. No vector is claimed while composition is unresolved.

## B23-08 — Quick Grits, four-serving water formula

- **Source:** Quaker Oats, official product directions;
  <https://www.quakeroats.com/products/hot-cereals/grits/quick-grits>.
- **Category / yield / time:** `breakfast`; 4 servings; 5–7 min cook; prep time
  not separated.
- **Required formula:** 1 cup Quick Grits; 4 cups water. Published 1/4 tsp salt
  is explicitly optional and excluded. Milk, butter, cheese, gravy, milk/sugar
  are serving suggestions, not formula.
- **Method / endpoint:** stir grits into briskly boiling water; reduce to
  medium-low, cover, cook 5–7 min until thickened, stirring occasionally;
  remove from heat. Smooth creamy hominy texture.
- **Mapping / duplicate:** dry `cup` and water `cup`; `unique` versus Basic
  Polenta because quick hominy grits are a distinct processed product with a
  distinct fixed method and endpoint.
- **Decision:** `hold`; the only blocker is the cook-time range/exact time
  metadata required by schema. Formula composition is stable.

## B23-09 — Old Fashioned Standard Grits, four-serving water formula

- **Source:** Quaker Oats, official product directions;
  <https://www.quakeroats.com/products/hot-cereals/grits/grits-old-fashioned>.
- **Category / yield / time:** `breakfast`; 4; 15–20 min cook; prep absent.
- **Required formula:** 1 cup Old Fashioned Standard Grits; 4 cups water;
  optional 1/4 tsp salt excluded.
- **Method / endpoint:** stir into briskly boiling water; reduce low, cover,
  cook 15–20 min until thickened, stirring occasionally; remove from heat.
- **Mapping / duplicate:** direct cups; `unique` versus B23-08 because source
  defines a different product processing class and 15–20 rather than 5–7 min.
- **Decision:** `hold`; one blocker is exact cook-time metadata. Stable formula
  permits compatibility audit.

## B23-10 — Stove Top Cream of Rice

- **Source:** B&G Foods, official Cream of Rice product page;
  <https://creamofwheat.com/product/stove-top-cream-of-rice/>.
- **Category / serving:** `breakfast`; nutrition serving 1/4 cup (45 g) dry;
  water-prepared serving is reported fat-, sodium- and fibre-free.
- **Available formula/method:** the canonical page identifies rice cereal and
  stove-top preparation but does not publish the exact water quantity or a
  complete timed method. A distributor sheet adds product facts, not the
  missing recipe. Secondary package-direction aggregators were not used.
- **Duplicate:** `unique` as a product identity.
- **Decision:** `reject` near miss. It fails explicit formula and reproducible
  method/yield requirements; reconstructing label directions is forbidden.

## B23-11 — Boiled Potatoes

- **Source:** ACT Government, *The Mixing Bowl — Healthy Recipes for One or
  Two*, page 5; government PDF;
  <https://www.act.gov.au/__data/assets/pdf_file/0004/2163388/The-Mixing-Bowl_-Healthy-Recipes-for-One-or-Two.pdf>.
- **Category / yield / time:** `side`; serves 2; approximate total 15–20 min;
  simmer “around 15 minutes”.
- **Required formula:** 3 medium potatoes, peeled and quartered; 1 litre water.
  No salt, fat or garnish.
- **Method / endpoint:** put potatoes and cold water in large pot; boil; reduce
  heat; simmer until soft through; drain through strainer. Final texture is
  peeled and fork-soft.
- **Mapping / duplicate:** potatoes remain 3 `piece` with medium/peeled/
  quartered state; water remains 1 `l`; `unique` versus creamy mashed potatoes
  and potato soups.
- **Decision:** `hold`. One blocker: approximate/ranged total time cannot be
  split into exact required prep/cook integers. Composition is fixed.

## B23-12 — Pasta

- **Source:** ACT Government, same PDF, page 5;
  <https://www.act.gov.au/__data/assets/pdf_file/0004/2163388/The-Mixing-Bowl_-Healthy-Recipes-for-One-or-Two.pdf>.
- **Category / yield / time:** `side`; serves 2; approximate total 15–20 min;
  boil 12–15 min but defer to individual brand packet.
- **Required formula:** 1 cup uncooked pasta; 3 cups water. Pasta sauce is a
  serving suggestion and not formula.
- **Method / endpoint:** boil water; add pasta and stir lightly; boil uncovered
  until tender; drain. Final texture is tender refined pasta.
- **Mapping / duplicate:** dry pasta `cup`, water `cup`; no cooked-volume or
  mass conversion. `unique` versus composed pasta dishes in production/prior
  research.
- **Decision:** `hold`. One blocker: source explicitly makes exact cooking
  specification brand-dependent. Formula composition remains fixed, so the
  vector is meaningful.

## Source-level outcome

No candidate passes every acceptance condition. B23-01/05/06/08/09/11/12 have a
fixed composition and only time metadata unresolved; B23-02/07 have one
product-identity blocker and are not compatibility-audited. B23-03/04/10 are
the three post-numbering near-miss rejects. No conversion, branch selection,
ingredient omission or adaptation was invented.
