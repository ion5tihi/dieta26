# Source Audit — Research Recipe Batch 29

Дата доступу: **2026-08-24**. Search results використовувалися лише для
discovery. Рішення спираються на прямі institutional HTML/PDF; для PDF
перевірено rendered page, а не лише extracted text. Stable ledger створено в
порядку discovery; IDs не перенумеровувалися.

## Institutional collections і bounded-search log

| Family | Collections / query paths | Recorded 20-lead result |
| --- | --- | --- |
| A — plain lean chicken | Smithsonian Asian Pacific American Center; archived USDA/Let's Move; Imperial College Healthcare NHS; United Lincolnshire Hospitals NHS; South Tees Hospitals NHS; Dorset County Hospital | Smithsonian cultural publisher був ineligible; Imperial PDF повернув live 404; решта були salad quick-tip або advice-only meal choices без exact chicken formula. |
| B — refined cereal in water | Utah State Extension; Iowa State Extension; Mississippi State Extension; Queensland Health NEMO; Metro South Health Queensland; St. Norbert College dining; Alberta Health Services | Exact-yield pages залежали від package directions, open cereal/fat/sweetener branches або dairy; college dining не є eligible university medical/extension publisher. Нові результати далі повторювали manufacturer/package paths або prior-audited AHS identity. |
| C — smooth peeled vegetable | Atrium Health Wake Forest Baptist; NDSU Extension; Maine Department of Education; Alberta Health Services; UF/IFAS Extension; Illinois Extension; Institute of Culinary Education | Hospital formula мала unmeasured pepper; extension recipes мали unmeasured grease or non-target fat/egg/sugar; school/infant sources не мали adult applicability; menu/advice entries не були recipes; culinary-school path не відповідав eligible source classes. |

Representative bounded queries: `site:edu extension poached chicken recipe
servings`, `site:gov poached chicken servings breast`, `site:edu extension
farina recipe water servings`, `site:health.qld.gov.au semolina recipe`,
`site:albertahealthservices.ca pureed carrots recipe`, `site:gov vegetable
puree recipe serves peeled`. Це bounded 20-lead screen у наведених collections
і query families; серед recorded leads кандидатів немає. Збережений record не
містить повного query-by-query ledger, execution dates, result counts,
reviewed-result ranges, remaining eligible results або доказу, що viable path
не лишився. Тому повне source-space exhaustion і reproducible exhaustion stop
не доведені. Ретроспективні search details не вигадувалися, allowance не
збільшено до 40, нових leads не додано й додаткового research не виконано.
Будь-яке продовження потребує окремо авторизованого research stage.

## Stable raw-lead ledger

`Not reached` означає, що gate не оцінювався як pass/fail після першої
контрольної невдачі. Кожний excluded lead має рівно один primary blocker.

| Lead | Fam. | Exact title; institution; primary evidence | Source | Adult | Canonical identity | Formula | Exact yield | Yield gate | Process / safety | Duplicate | Primary blocker | Medical screen | №5п | Flare | Disposition |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R29-L01 | A | [42-Minute Poached Chicken](https://apa.si.edu/picklesandtea/how-to-poach-whole-chicken/); Smithsonian Asian Pacific American Center | fail: cultural publisher outside allowed health/medical/dietetic source classes | not reached | not reached | not reached | 2–4 servings | not reached | not reached | not reached | source policy | not performed — failed earlier gate | — | — | exclude |
| R29-L02 | A | [Chicken Waldorf Salad](https://letsmove.obamawhitehouse.archives.gov/blog/2012/05/14/chicken-waldorf-salad); archived Let's Move / USDA ChooseMyPlate | pass | pass | fail: canonical recipe is a dressed salad; poached breast appears only in a quick tip | not reached | 4 × about 1½ cups for salad, not plain chicken | not reached | not reached | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L03 | A | [Kosher Menu — Poached Chicken Leg](https://www.imperial.nhs.uk/-/media/website/patients-and-visitors/patient-dining/kosher-menu.pdf); Imperial College Healthcare NHS, cached discovery hit only | fail: direct institutional URL returned 404, so no live primary recipe/PDF evidence | not reached | not reached | not reached | none | not reached | not reached | not reached | source policy | not performed — failed earlier gate | — | — | exclude |
| R29-L04 | A | [How to take your bowel preparation prior to endoscopic procedure](https://www.ulh.nhs.uk/patients/patient-information-library/how-to-take-your-bowel-preparation-prior-to-endoscopic-procedure/); United Lincolnshire Hospitals NHS | pass | pass | fail: `baked/poached chicken or tofu/paneer` is an open meal choice, not a recipe | not reached | none | not reached | not reached | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L05 | A | [CT Colonography with Omnipaque](https://www.southtees.nhs.uk/resources/ct-colonography-with-omnipaque/); South Tees Hospitals NHS | pass | pass | fail: grilled-or-poached fish-or-chicken advice entry | not reached | none | not reached | not reached | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L06 | A | [Plenvu and Oral Antibiotic Bowel Preparation](https://dchft.nhs.uk/leaflets/plenvu-and-oral-antibiotic-bowel-preparation-for-patients-before-surgery/); Dorset County Hospital | pass | pass | fail: small portion of grilled-or-poached white fish-or-chicken is advice, not exact identity | not reached | none | not reached | not reached | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L07 | B | [Cooking Dried Corn Products — Grits/Cornmeal/Polenta](https://extension.usu.edu/fscreate/files/handout_cornmeal.pdf); Utah State University Extension, PDF p. 1 rendered | pass | pass | fail: choose grits, cornmeal or polenta | not reached | 4 servings | not reached | not reached | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L08 | B | [Single Serve Breakfast Bowls](https://www.extension.iastate.edu/allamakee/files/documents/October%202021%20NEWS%20Extension.pdf); Iowa State University Extension, PDF p. 2 rendered | pass | pass | pass | fail: one unspecified packet and package-controlled cereal process; mandatory egg/sausage | 1 bowl | not reached | package directions | not reached | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L09 | B | [Easy Cheese Grits](https://happyhealthy.extension.msstate.edu/recipes/easy-cheese-grits); Mississippi State University Extension | pass | pass | pass: named self-contained recipe | fail: unresolved stone-ground, quick-cooking or regular grits branch | 6 × ½ cup | not reached | package directions are a secondary process problem | not reached | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L10 | B | [Creamy Semolina](https://www.health.qld.gov.au/__data/assets/pdf_file/0031/1065865/txt-mod-hehp.pdf); Queensland Health NEMO, PDF p. 2 rendered | pass | pass | pass | fail: butter-or-margarine and honey-or-sugar-or-maple branches; sweeten to taste | 1 serving | not reached | two process branches | not reached | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L11 | B | [Ugali/Fufu](https://www.metrosouth.health.qld.gov.au/__data/assets/pdf_file/0020/470243/cookbook-chapter-2-skills.pdf); Metro South Health Queensland, PDF p. 6 rendered | pass | pass | fail: semolina-or-maize/cornmeal/polenta branch | not reached | 6 | not reached | added flour/water and oil are variable | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L12 | B | [Cream of Wheat](https://m.snc.edu/dining/menu/item/creamofwheat/); St. Norbert College dining | fail: general college dining page, not university medical/extension or eligible professional publisher | not reached | not reached | not reached | 1 × 188.25 g | not reached | not reached | not reached | source policy | not performed — failed earlier gate | — | — | exclude |
| R29-L13 | B | [Creamy Hot Wheat Cereal](https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-hcp-creamy-hot-wheat-cereal.pdf); Alberta Health Services, PDF p. 1 rechecked | pass | pass | pass | fail: mandatory margarine-or-butter branch | 1 × 175 ml / 218 g | not reached | fixed smooth endpoint, but downstream not reached | exact prior `R27-L23` / `R28-L24` recorded | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L14 | C | [Butternut Squash and Carrot Puree with Ginger](https://www.wakehealth.edu/stories/recipes/butternut-squash-and-carrot-puree); Atrium Health Wake Forest Baptist | pass | pass | pass | fail: mandatory freshly ground black pepper unquantified | none | not reached | steam-or-boil branch; no fixed time | near B26-12 but materially different ginger/maple/oil formula; no exact duplicate | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L15 | C | [Carrot Souffle](https://www.ndsu.edu/agriculture/sites/default/files/2023-12/fn2043.pdf); NDSU Extension, PDF p. 97 rendered | pass | pass | pass | fail: mandatory pan grease is unquantified; drained boiling water is process water, not part of the finished formula | 8 | not reached | 45 min / clean-knife endpoint | unique title/formula | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L16 | C | [Curried Carrot Soup](https://www.maine.gov/doe/sites/maine.gov.doe/files/inline-files/Child%20Nutrition%20-%20Harvest%20of%20the%20Month%20Root%20Vegetable%20Recipes%20for%20Schools%20-%2012.17.2024.pdf); Maine Department of Education, PDF p. 1 rendered | pass | fail: school foodservice formula, not adult/general | pass | not reached | 50 × ½ cup | not reached | not reached | not reached | adult applicability | not performed — failed earlier gate | — | — | exclude |
| R29-L17 | C | [Sample Pureed Menu Plan — Pureed carrots](https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-5g-pureed-menu.pdf); Alberta Health Services, PDF p. 2 rendered | pass | pass | fail: menu item with portion, not a recipe identity | not reached | ½ cup menu portion | not reached | not reached | not reached | canonical identity | not performed — failed earlier gate | — | — | exclude |
| R29-L18 | C | [Puréed Foods for Swallowing Problems — Honey-Dijon Carrot Purée](https://ask.ifas.ufl.edu/publication/FS168); UF/IFAS Extension | pass | pass | pass as named sample dish | fail: page publishes no recipe formula | none | not reached | none | not reached | formula completeness | not performed — failed earlier gate | — | — | exclude |
| R29-L19 | C | [Carrot Apple Puree](https://feedingmybaby.extension.illinois.edu/homemade-baby-food/baby-food-recipes/); University of Illinois Extension | pass | fail: explicitly infant/baby-food recipe | pass | not reached | infant portion only, no exact batch yield | not reached | not reached | not reached | adult applicability | not performed — failed earlier gate | — | — | exclude |
| R29-L20 | C | [Potato Purée](https://www.ice.edu/blog/recipe-potato-puree); Institute of Culinary Education | fail: culinary school is outside allowed primary institutional classes | not reached | not reached | not reached | 4 | not reached | not reached | not reached | source policy | not performed — failed earlier gate | — | — | exclude |

## Exact-ID gate funnel

| Gate | Count | Exact lead-ID set |
| --- | ---: | --- |
| Raw leads | 20 | R29-L01–R29-L20 |
| Source passes | 16 | R29-L02, L04–L11, L13–L19 |
| Identity passes | 9 | R29-L08–L10, L13–L16, L18, L19 |
| Adult-applicability passes | 7 | R29-L08–L10, L13–L15, L18 |
| Formula passes | 0 | ∅ |
| Exact-yield passes | 0 | ∅ |
| Process/safety passes | 0 | ∅ |
| Duplicate passes | 0 | ∅ |
| Medically screened | 0 | ∅ |
| Medical OR passes | 0 | ∅ |
| Final candidates | 0 | ∅ |

Кожна множина є subset попередньої. Скорочення `Lxx` у таблиці означає той
самий prefix `R29-`.

## Primary blockers і duplicate reconciliation

| Primary failure gate | Count | IDs |
| --- | ---: | --- |
| Source policy | 4 | R29-L01, L03, L12, L20 |
| Canonical identity | 7 | R29-L02, L04–L07, L11, L17 |
| Adult applicability | 2 | R29-L16, L19 |
| Formula completeness | 7 | R29-L08–L10, L13–L15, L18 |
| Yield / process / duplicate / medical | 0 | ∅ |
| **Total** | **20** | **R29-L01–R29-L20** |

Duplicate search used title, canonical URL, mandatory ingredients, method,
yield and endpoint against 74 live recipes, earlier audits, B26-11, retired
B28-01 and Batch 29 leads. `R29-L13` is the exact prior-audited AHS identity;
its earlier formula failure controls before duplicate gate. `R29-L14` is only
a near family match to B26-12 and differs materially in mandatory ginger,
maple syrup, fat formula and missing yield. No evidence-complete lead reached
the duplicate gate, and no B29-ID was assigned.
