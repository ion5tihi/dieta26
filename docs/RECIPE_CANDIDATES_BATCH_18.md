# DIETA26 — кандидати Recipe Batch 18

Дата дослідження і доступу: 2026-07-27. Scope: 12 нових source-original
recipe identities; production data, ProductDefinition, RecipeSource,
compatibility, marker, schema, code, tests і UI не змінювалися.

## Початкова контрольна точка

- Гілка `master`; HEAD `e82a36ad550ed48fcd4e67bed3dc4bf4e169d459`,
  `feat: add seventeenth production recipe batch`; робоче дерево чисте.
- Production: 50 recipes, 450/450 compatibility records, рівно 9 records на
  recipe; останній object — `recipe-banana-bread-muffins-msk`, `original`,
  `adaptations: []`.
- Marker `production-catalog-2026-07-27-batch-17`; app/shopping schema v1;
  storage key `dieta26.shopping.v1`.
- Targeted integrity suite: 1 file / 75 tests passed. Він фактично
  перерахував categories, dietary directions і дев’ять profile totals, а не
  прийняв числа із завдання.

## Gap analysis 50 production recipes

| Категорія | Кількість | Частка від 50 |
| --- | ---: | ---: |
| main | 14 | 28% |
| breakfast | 8 | 16% |
| soup | 6 | 12% |
| dessert | 6 | 12% |
| side | 7 | 14% |
| snack | 2 | 4% |
| drink | 5 | 10% |
| bakery | 2 | 4% |

Vegetarian/chicken/fish = **38/5/7** (76% / 10% / 14%). Серед 14 main:
vegetarian — **2/14**, chicken — 5/14, fish — 7/14. Strict-legume-led main —
**0/14**; tofu/soy-led main — **0/14**. Tofu/soy-led catalog-wide — **2/50**:
tofu-banana pudding у `dessert` і egg-tofu/edamame у `side`. Знаменники не
змішуються.

| Профіль | C | I | N |
| --- | ---: | ---: | ---: |
| №4 | 7 | 14 | 29 |
| №5 | 13 | 28 | 9 |
| №5п | 1 | 20 | 29 |
| №8 | 18 | 27 | 5 |
| №9 | 12 | 27 | 11 |
| №10 | 27 | 10 | 13 |
| №12 | 10 | 20 | 20 |
| НЯК — загострення | 1 | 16 | 33 |
| НЯК — ремісія | 4 | 46 | 0 |

Coverage — 50 × 9 = **450/450**. Єдина category серед current
№5п-compatible recipes — `side` (Basic Polenta, 1/50). Єдина category серед
current НЯК-flare-compatible recipes також `side` (та сама polenta, 1/50).
Отже потрібні насамперед exact `main`, `breakfast` і `soup`, а не ще один
drink/dessert/side.

## Стратегія і duplicate boundary

Пошук почато з NHS, university extension, cancer-center і hospital recipe
resources. Лише після цього перевірено Mayo як established institutional
culinary source. Картки оцінено за source body, не за snippets.

Старі North Tees `Rice Pudding` / `Semolina or Ground Rice` не отримали нових
B18 IDs: це B02 hold без нового yield evidence. Mayo Garlic Mashed Potatoes і
NHS Easy Carrot Soup уже production. TAMU Rice Porridge не є повтором plain
Japanese okayu: нова card має 8-serving formula, reduced-fat milk і salt;
source identity, ratio та endpoint відмінні. Інші B18 cards перевірено за URL,
title, ingredient structure і method проти production та Batch 01–17.

## Кандидати і рішення

| ID | Canonical / робоча українська назва | Context; category; yield/endpoint | Рішення і точний reason/blocker |
| --- | --- | --- | --- |
| B18-01 | Rice Porridge / Рисова каша на воді з невеликою кількістю молока | Texas A&M AgriLife Extension; family/adult; breakfast; 8; boil + 10 min, add liquid, 10 min | `accept` — fixed mandatory formula, integer yield, exact two-stage time; optional per-serving sweetener/toppings explicitly excluded, not adapted |
| B18-02 | Scrambled Egg / М’яка яєчня-бовтанка | NHS Best Start in Life; pediatric 6+ months; breakfast; 1–2; cooked but not rubbery | `hold` — source gives a 1-to-2 portion range, not one exact scalable yield |
| B18-03 | Scrambly Eggs on Muffins / Яєчня з м’якими овочами та білим мафіном | NHS Best Start in Life; pediatric 7–9 months; breakfast; 1; vegetables soft, egg cooked through 1–2 min | `accept` — exact one-portion formula, measured spread split, ordered method and operational endpoints |
| B18-04 | Fortified Scrambled Egg / Збагачена яєчня із сухим молоком і сиром | SW London IMOC/NHS; adult poor-appetite context; breakfast; 1 | `hold` — cheese is cheddar-or-parmesan branch and method ends at open “desired texture”, without cooked-through endpoint |
| B18-05 | Creamy Carrot-Sweet Potato Soup / Крем-суп із моркви й батату | UCLA Health Simms/Mann; adult oncology; soup; 4; vegetables very soft, blend smooth 2–5 min | `hold` — butter/oil, onion/leek, whole-milk/half-and-half branches; garlic volume range also prevents one fixed formula |
| B18-06 | Creamy Chicken & Rice Soup / Вершковий суп із куркою та рисом | UCLA Health Simms/Mann; adult oncology; soup; 6; rice 15 min, vegetables 10 min very soft | `hold` — mandatory salt and pepper are `to taste`; optional carrot does not repair the open seasoning formula |
| B18-07 | Lime and Coconut Chicken / Куряче філе з лаймом і кокосовим молоком | MSK; adult low-fibre/oncology; main; 4; 1–2 h marinade, 165°F/74°C core, sauce boils + simmers 2 min | `accept` — all ingredient totals, yield, sequence and safety endpoint fixed; the one lime supplies its zest and authored wedges |
| B18-08 | Salmon Filet with Yogurt Avocado Sauce / Лосось із йогуртово-авокадним соусом | MSK; adult low-fibre/oncology; main; 4; 204°C, 8–10 min, just cooked through | `hold` — water is “plus more as needed”; salt/pepper quantities conflict with `to taste` method and are applied again to fish without allocation |
| B18-09 | Southwestern Frittata / Southwestern frittata | Mayo Clinic Staff; adult/general; breakfast/main; 2; vegetables tender, eggs set, cheese melted | `hold` — unmeasured cooking spray and green-or-red pepper identity branch block exact source-original import |
| B18-10 | Cooked Shrimp, Clam, and Carrot Rice Porridge / Рисова каша з shrimp, clams і carrot | USC WorkWell; adult employee wellness; main; 1; 45–50 min, seafood/vegetables cooked through | `hold` — 1/4 tsp combines salt and pepper without a resolvable split; clam purchase/state identity is unspecified |
| B18-11 | Macaroni & Alfredo Sauce with Greek Yogurt / Макарони з Greek-yogurt Alfredo | UCLA Health Simms/Mann; adult oncology; main; 4; package-cooked pasta, sauce combined | `hold` — extra Parmesan, salt/pepper and pasta water are open quantities; source itself marks the card adapted, not source-original |
| B18-12 | High Protein Pancakes / Високобілкові pancakes | UCLA Health Simms/Mann; adult oncology; breakfast; 2; bubbles ≈1 min, second side ≈30 sec | `hold` — yogurt and whey flavors branch, whey “scoop” content and pan oil are unresolved; open topping list is part of serving direction and source marks adaptation |

Результат: **3 `accept`, 9 `hold`, 0 `reject`**. Перевірено **11 distinct
canonical URL**: дві accepted/held MSK cards живуть на одній canonical page;
решта мають окремі URL.

## Shortlist і future import plan (non-binding)

| Rank / ID | Proposed identity | Category; yield/endpoint | Products / units | Source | Vector; critical effect |
| --- | --- | --- | --- | --- | --- |
| 1 / B18-01 | `recipe-rice-porridge-tamu` / `rysova-kasha-tamu` / «Рисова каша на воді з молоком» | breakfast; 8; 10 + 10 min after boil | reuse `water`, `salt`, `milk-low-fat`; new exact `white-rice-unspecified`; add source-native `cup` only to water/milk and the new rice identity | new `institutional_verified` Texas A&M AgriLife Extension source | I/C/C/I/I/C/C/I/C; adds C for №5п, not flare |
| 2 / B18-03 | `recipe-scrambly-eggs-muffin-nhs` / `yaiechnia-z-bilym-mafinom` / «Яєчня з м’якими овочами та білим мафіном» | breakfast; 1; vegetables soft, egg cooked through | reuse `egg`, `milk-whole`, `water`; new vegetable-oil spread, cherry tomatoes, mushrooms unspecified variety, plain full-fat yoghurt, white English muffin; add `tbsp` to exact reused water/milk identities | new NHS Best Start institutional source | I/I/I/C/C/I/I/I/I; no new critical C |
| 3 / B18-07 | `recipe-lime-coconut-chicken-msk` / `kuriache-file-laim-kokos` / «Куряче філе з лаймом і кокосовим молоком» | main; 4; 74°C core and boiled marinade sauce | reuse `vegetable-oil`, `lime`, `cumin-ground`, `kosher-salt`, `coriander-fresh`; new boneless skinless chicken breast, ground coriander, low-sodium soy sauce, generic sugar, curry powder, coconut milk unspecified fat; only exact source units | reuse existing `msk-low-fiber-diet` | N/I/N/C/I/N/N/N/I; no new critical C |

Planned net source change for all accepts: **2 new RecipeSource + 1 exact
reuse**. Planned product work is identity-preserving; no solid cup↔mass
conversion and no narrowing generic source products. Production import is out
of scope here.

## Remaining gap and ranking rationale

B18-01 is first because it is the only accepted formula that would raise the
№5п-compatible count, from 1 to 2, while adding the first compatible
`breakfast` for that profile. Mandatory reduced-fat milk remains a lactose
determinant, so flare is deliberately I, not promoted from the label “rice
porridge”. B18-03 is a complete soft breakfast but pediatric and mixed-texture;
B18-07 fills the highest-priority `main` role yet acid, oil, soy sauce, spices
and coconut milk make its compatibility narrow.

Even after a hypothetical import, НЯК-flare would remain at exactly one C and
only category `side`. The next research priority therefore remains a closed,
adult, dairy-free smooth breakfast or soup, or a plainly poached/steamed lean
protein main with fixed seasoning and yield. Production Batch 18 and Research
Batch 19 were not started.
