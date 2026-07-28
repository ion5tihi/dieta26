# DIETA26 — кандидати Recipe Batch 19

Дата дослідження і доступу: 2026-07-28. Scope: 11 нових source-original
recipe identities на 11 distinct canonical URL. Production data, products,
sources, compatibility, marker, schema, persistence, code, tests і UI не
змінювалися.

## Початкова контрольна точка

- Гілка `master`; чисте робоче дерево; HEAD
  `9e93bfb3b3234a2fd3b42ca47b71e5ae5da5c6d4`,
  `feat: add eighteenth production recipe batch`.
- Production: рівно 53 recipes і 477/477 compatibility records; кожен recipe
  має 9 records. Останній — `recipe-lime-coconut-chicken-msk`; усі три Batch
  18 recipes мають `originStatus: original` і `adaptations: []`.
- Marker `production-catalog-2026-07-27-batch-18`; app/shopping schema v1;
  storage key `dieta26.shopping.v1`.
- Targeted integrity suite: 1 file / 79 tests passed. Він фактично перерахував
  recipes, compatibility, category/dietary totals, marker і schema.

## Gap analysis: 53 production recipes

| Категорія | Кількість | Частка від 53 |
| --- | ---: | ---: |
| main | 15 | 28,3% |
| breakfast | 10 | 18,9% |
| soup | 6 | 11,3% |
| dessert | 6 | 11,3% |
| side | 7 | 13,2% |
| snack | 2 | 3,8% |
| drink | 5 | 9,4% |
| bakery | 2 | 3,8% |

Dietary direction за чинним structural rule: vegetarian **40/53 (75,5%)**,
chicken **6/53 (11,3%)**, fish **7/53 (13,2%)**. Серед 15 main:
vegetarian **2/15 (13,3%)**, chicken 6/15, fish 7/15. Strict-legume-led main —
**0/15**; tofu/soy-led main — **0/15**. Tofu/soy-led catalog-wide — **2/53
(3,8%)**: `recipe-tofu-banana-pudding-medlineplus` (`dessert`) і
`recipe-uguisu-tofu-gbc` (`side`).

| Профіль | C | I | N |
| --- | ---: | ---: | ---: |
| №4 | 7 | 16 | 30 |
| №5 | 14 | 30 | 9 |
| №5п | 2 | 21 | 30 |
| №8 | 20 | 28 | 5 |
| №9 | 13 | 29 | 11 |
| №10 | 28 | 11 | 14 |
| №12 | 11 | 21 | 21 |
| НЯК — загострення | 1 | 18 | 34 |
| НЯК — ремісія | 5 | 48 | 0 |

Coverage — 53 × 9 = **477/477**; `compatible_with_adaptation` = 0. Поточні
№5п-compatible recipes: `recipe-basic-polenta-food-network` (`side`) і
`recipe-rice-porridge-tamu` (`breakfast`). Єдиний НЯК-flare-compatible recipe:
`recipe-basic-polenta-food-network` (`side`). Отже flare досі не має C у
`soup`, `breakfast` або `main`; №5п не має compatible `soup` чи `main`.

## Стратегія, duplication boundary і рішення

Пошук ішов від adult institutional/public-health main, soup і breakfast:
USDA MyPlate, NIH/NLM MedlinePlus, NHLBI та NHS. Snippets слугували лише для
discovery; canonical cards перевірено безпосередньо. Mayo Pumpkin Soup,
Seasoned Baked Cod, Carrot Soup, vichyssoise, creamy butternut squash soup і
MedlinePlus Perfect Hard-Cooked Eggs відсіяно як production або prior-batch
identities, без нових B19 IDs. Усі 11 IDs нижче перевірено за URL, title,
formula identity і method проти production та Batch 01–18; duplicate result —
`unique` для кожного.

| ID | Canonical / робоча українська назва | Context; category; yield/endpoint | Рішення і точний blocker |
| --- | --- | --- | --- |
| B19-01 | Dilled Fish Fillets / Рибне філе з кропом | MyPlate / University of Illinois Extension; adult/general; main; 4; flakes with fork | `hold` — haddock-or-cod ingredient branch і microwave-or-skillet process branch не визначають одну formula |
| B19-02 | Easy Chicken and Dumplings / Простий курячий суп із кльоцками | MyPlate / University of Illinois Extension; adult/general; soup; 2 × 257 g; 4 dumplings total / 2 per serving, covered simmer 15 min | `accept` — fixed baseline after explicit omission of optional 1/4 tsp salt; every mandatory amount is exact, including source-defined dash = 1/16 tsp |
| B19-03 | Orange and Sultana Milk Pudding / Молочна каша з апельсином і сухофруктами | NHS Healthier Families; family/adult; breakfast; 4; thickened + 1–2 min | `hold` — mandatory sultanas-or-raisins branch; source does not choose one identity |
| B19-04 | Gazpacho / Гаспачо | MyPlate; adult/general; soup; 6; blend 1 min, strain, chill ≥1 h | `hold` — minced-garlic-or-cloves branch prevents one fixed formula |
| B19-05 | 2-Step Chicken / Курка у вершковому соусі | MyPlate / Oklahoma ONIE; adult/general; main; 4; 74°C core | `reject` — cooking-oil branch plus source expressly labels the card adapted; it cannot satisfy this batch’s source-original boundary |
| B19-06 | Rice with Chicken and Vegetables / Рис із куркою та овочами | MedlinePlus / Food Hero; adult/general; main; 7 × 1 cup; vegetables cooked | `hold` — garlic, tomato, vegetable and rice-serving branches plus no objective poultry safety endpoint |
| B19-07 | Green Pea Soup / Суп із зеленого горошку | MedlinePlus / Food Hero; adult/general; soup; 4 × 1 cup; simmer 15 min | `hold` — nonfat-or-1% milk, chicken-or-vegetable bouillon and mashed-or-blended texture branches |
| B19-08 | Spicy Baked Fish / Пряна запечена риба | MyPlate / UMass Extension; adult/general; main; 4 × 4 oz; flakes, 20–25 min | `hold` — salmon-or-unspecified-white-fish branch; source does not fix one product identity |
| B19-09 | Zesty Tomato Soup / Томатно-перцевий суп-пюре | MedlinePlus / NHLBI; adult heart-health; soup/light main; 4 × 1 cup; boil + simmer 5 min | `hold` — jarred-or-fresh roasted pepper and fresh-or-dried basil branches |
| B19-10 | Chicken, Broccoli, and Cheese Skillet / Курка з броколі, pasta та сиром | MedlinePlus / Food Hero; adult/general; main; 7 × 1 cup; pasta tender 15–20 min | `hold` — garlic and fresh/frozen broccoli branches, 2–3 breast-half purchase range and open extra water `if needed` |
| B19-11 | Haddock Florentine / Haddock зі spinach і poached egg | NHS Healthier Families; family/adult; breakfast/main; 4; fish flakes, eggs 4–5 min | `hold` — poaching and wilting water quantities are absent; egg endpoint also branches to a firmer user-selected result |

Result: **1 `accept`, 9 `hold`, 1 `reject`**. Distinct recipe identities =
**11**; distinct canonical URL = **11**.

## Shortlist і future production plan

Production shortlist дорівнює множині accepts: лише **B19-02**.

| Rank | Proposed identity | Yield / products / source | Vector; critical effect |
| --- | --- | --- | --- |
| 1 / B19-02 | `recipe-easy-chicken-dumplings-myplate` / `prostyi-kuriachyi-sup-z-kliotskamy` / «Простий курячий суп із кльоцками»; `soup`, chicken | 2 servings (257 g each), 4 dumplings total / 2 per serving, covered simmer 15 min; reuse 7 exact products; add `cooked-chicken-diced-unspecified`; add source-native `cup` to flour and reduced-sodium chicken broth; one new MyPlate source | I/C/I/C/C/N/I/I/I; no new C for №5п or flare |

Exact reuse: `all-purpose-flour`, `water`,
`chicken-broth-reduced-sodium`, `black-pepper-ground`, `baking-powder`, `salt`,
`milk-fat-free`. New identity: cooked diced chicken, cut unspecified by source,
source-native `cup`, state `cooked`; it must not be narrowed to breast meat.
Existing `all-purpose-flour` and `chicken-broth-reduced-sodium` need exact
`cup` allowed-unit additions. No mass↔volume conversion is planned.

RecipeSource plan: add `myplate-easy-chicken-dumplings`, title `Easy Chicken
and Dumplings`, publisher `USDA MyPlate`, attribution to `Wellness Ways
Resource Book, University of Illinois Extension Service`, type `culinary`,
`institutional_verified`, accessed 2026-07-28. Planning only.

## Ranking and remaining gap

Source-completeness ranking: **B19-02** (accept), then closest unresolved
B19-01, B19-03, B19-09, B19-11; remaining holds have multiple formula/process
branches, and B19-05 is reject. Clinical-gap-value ranking: B19-01 (lean fish
main concept), B19-02 (first research-ready chicken soup), B19-11
(breakfast/main), B19-09 (smooth soup), then B19-03 (breakfast). Only B19-02
is recommended for a separately authorized import; every hold/reject is
`do not import` until canonical evidence closes all named blockers.

Even after hypothetical B19-02 import, production would have 54 recipes and
486/486 cells, but №5п-compatible would remain **2** and НЯК-flare-compatible
would remain **1**. Flare would still have no compatible soup, breakfast or
main; №5п would still have no compatible soup or main. Source completeness and
defensible compatibility therefore outrank catalog growth.

Production Batch 19, Research Batch 20, push і deploy не виконувалися.

Post-production source correction (2026-07-28): USDA MyPlate makes 4
dumplings total for 2 servings, hence 2 dumplings per serving. No dumpling mass
is inferred. This factual correction is not an adaptation and changes neither
the B19-02 accept decision nor its I/C/I/C/C/N/I/I/I vector.
