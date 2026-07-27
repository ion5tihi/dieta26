# DIETA26 — кандидати Recipe Batch 17

Дата дослідження і доступу до джерел: 2026-07-27. Scope: 12 нових
source-original recipe cards на 8 distinct canonical URL. Production data,
ProductDefinition, RecipeSource, compatibility, marker, schema, code, tests і
UI не змінювалися.

## Початкова контрольна точка

- Гілка `master`; HEAD `d8b00b119ea60008eb63cfe37a5b460d1ed09dca`,
  `feat: add sixteenth production recipe batch`; робоче дерево чисте.
- Production: 49 recipes і 441/441 compatibility records; останні п’ять
  append-only objects, кожен рівно один раз: `recipe-mango-banana-smoothie-uclh`,
  `recipe-avocado-pineapple-smoothie-uclh`,
  `recipe-beetroot-apple-ginger-smoothie-uclh`,
  `recipe-spiced-peach-yoghurt-smoothie-uclh`,
  `recipe-basic-polenta-food-network`.
- Marker `production-catalog-2026-07-27-batch-16`; app/shopping persistence
  schema v1; storage key `dieta26.shopping.v1`.
- Targeted catalog integrity: 70/70 tests успішні; assertions фіксують 49
  recipes, 441 compatibility cells, append order, marker і schema.

## Gap analysis 49 production recipes

Фактичний перерахунок `productionRecipes` після Batch 16:

| Категорія | Кількість | Частка |
| --- | ---: | ---: |
| main | 14 | 28,6% |
| breakfast | 8 | 16,3% |
| soup | 6 | 12,2% |
| dessert | 6 | 12,2% |
| side | 7 | 14,3% |
| snack | 2 | 4,1% |
| drink | 5 | 10,2% |
| bakery | 1 | 2,0% |

Відтворюване dietary-direction правило: `fish` — recipe з seafood/fish як
основним білком; `chicken` — recipe з chicken або Cornish hen; решта без
beef/pork — `vegetarian`. Результат: vegetarian/chicken/fish = **37/5/7**.
Серед `main`: fish — 7, chicken — 5, vegetarian — **2** (potato traybake і
shakshuka). `Strict-legume-led main` вимагає цілу бобову як єдиний або
домінантний білковий центр: **0**; mixed chickpea + egg shakshuka не рахується.

Операційне правило `tofu/soy-led main`: category має бути `main`, а tofu/soy
— виразним центральним білковим компонентом. За цим правилом count = **0**.
Водночас catalog-wide tofu/soy-led count = **2**: tofu-banana pudding
(`dessert`) і egg tofu з edamame `recipe-uguisu-tofu-gbc` (`side`). Отже B16
не мав арифметичної помилки; формулювання не показало category denominator.
Batch 17 завжди звітує обидва числа: **0 main / 2 catalog-wide**.

| Профіль | compatible | individual_tolerance | not_compatible |
| --- | ---: | ---: | ---: |
| №4 | 7 | 13 | 29 |
| №5 | 13 | 27 | 9 |
| №5п | 1 | 20 | 28 |
| №8 | 18 | 26 | 5 |
| №9 | 12 | 27 | 10 |
| №10 | 26 | 10 | 13 |
| №12 | 10 | 19 | 20 |
| НЯК — загострення | 1 | 15 | 33 |
| НЯК — ремісія | 4 | 45 | 0 |

Coverage — 49 × 9 = **441/441**. `compatible_with_adaptation` = 0 у всіх
профілях. №5п і НЯК-загострення тепер мають по одному C, але обидва походять
від тієї самої side formula Basic Polenta. Тому ціль — exact main, breakfast
або soup, а не ще один drink чи near-duplicate side.

## Стратегія пошуку і межі

Institutional-first пошук охопив low-fibre recipe section Memorial Sloan
Kettering, hospital recipe cards CHOC/Rady Children’s, UW Medicine Radiation
Oncology cookbook і renal soup booklet Leeds Teaching Hospitals NHS Trust.
Кожну formula відкрито у canonical HTML/PDF; search snippets не були recipe
evidence. Professional fallback не знадобився.

Пріоритет мали м’які egg/rice breakfast, chicken/rice або fish/rice main і
soup. Однак `soft`, `low-fibre`, `gentle` чи hospital ownership не скасовують
exact-import blockers. Не обирали сторону `or`, не вгадували seasoning/oil,
не виправляли source contradictions і не створювали adaptation. Раніше
досліджені hold cards не перенумеровувалися.

## Кандидати і рішення

| ID | Source title / українська назва | Publisher / canonical URL | Form; yield; endpoint | Рішення |
| --- | --- | --- | --- | --- |
| B17-01 | Scrambled Egg “Rice Bowl” / Яєчно-рисова миска | CHOC Children’s Hospital / <https://health.choc.org/recipes/scrambled-egg-rice-bowl/> | breakfast; stated 2; 5/10 min; serve soft | `hold` — oil-or-butter branch, optional vegetable branch і formula/yield inconsistency: one egg plus 1/4 cup rice cannot reproduce two stated 3/4-cup servings |
| B17-02 | Chicken Ginger & Rice Soup / Курячий суп з ginger і rice | CHOC / <https://health.choc.org/recipes/chicken-ginger-rice-soup/> | soup; 4 × 1 cup; 15/20 min; serve warm | `hold` — multiple ingredient branches/open seasonings; ingredient says uncooked rice, method says add cooked rice |
| B17-03 | Herb-Steamed White Fish with Rice / Біла риба з травами й рисом | CHOC / <https://health.choc.org/recipes/herb-steamed-white-fish-with-rice/> | fish main; 4; 375°F, 15–20 min; opaque/flaky | `hold` — cod-or-tilapia and chicken-or-vegetable broth branches; remaining salt is conditional `if needed` |
| B17-04 | Creamy Chicken and Rice Bowls with Zucchini / Вершкова chicken-rice bowl із zucchini | CHOC / <https://health.choc.org/recipes/creamy-chicken-and-rice-bowls-with-zucchini/> | chicken main; 4 × 1 cup; 10/15 min; heat until very soft | `hold` — mandatory salt `to taste`; source substitution notes are internally unrelated and do not define one formula |
| B17-05 | Golden Turmeric Rice Porridge / Рисова каша з turmeric | CHOC / <https://health.choc.org/recipes/golden-turmeric-rice-porridge/> | breakfast; 2 × 3/4 cup; 10/10 min; creamy | `hold` — oat-milk-or-broth, cinnamon-or-cumin, oil-or-ghee branches plus unmeasured syrup/chicken finish |
| B17-06 | Breakfast Egg Cups / Запечені egg cups | MSK / <https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet> | low-fibre breakfast; 6; 350°F, 15–18 min; golden | `hold` — unmeasured cooking spray and 2%-or-fat-free cottage-cheese branch |
| B17-07 | Potato Frittata / Картопляна frittata | MSK / <https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet> | low-fibre breakfast; 2; potato ≈10 min, egg 5–8 min | `hold` — unmeasured spray, Yukon-Gold-or-russet identity and optional open seasoning set |
| B17-08 | Banana Bread Muffins / Бананові мафіни | MSK / <https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet> | low-fibre breakfast/bakery; 12; 350°F, 20–25 min; golden + clean toothpick | `accept` — one closed formula, explicit yield, exact quantities, process and dual endpoint; no adaptation |
| B17-09 | Easy Potato Soup / Простий картопляний суп-пюре | MSK / <https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet> | low-fibre soup; 2; 400°F ≈30 min; potato gives, purée smooth | `hold` — baking potato has no size/mass, variety branch remains open, bone-broth species/identity unspecified |
| B17-10 | Egg Drop Soup / Egg-drop soup з noodles | UW Medicine / <https://healthonline.washington.edu/sites/default/files/record_pdfs/Radiation-Oncology-Recipes-ENTIRE.pdf> | soup; 3; noodles ≈4 min, egg ≈1 min cooked | `hold` — stock-or-water, scallion range, sesame-oil range/to-taste and unmeasured final salt |
| B17-11 | Chinese Chicken and Rice Porridge (Congee) / Chicken congee | UW Medicine / <https://healthonline.washington.edu/sites/default/files/record_pdfs/Radiation-Oncology-Recipes-ENTIRE.pdf> | chicken soup/main; 6; chicken 20 min, rice ≈1 h 45 min; oatmeal consistency | `hold` — whole chicken has no mass, stock ingredient becomes water in method, wine branch, open thinning water/final salt/garnishes |
| B17-12 | Chicken, Pea and Noodle Soup / Курячий суп із peas та vermicelli | Leeds Teaching Hospitals NHS Trust / <https://www.leedsth.nhs.uk/patients/resources/soup-recipes-dietetics-nutrition-adult-therapies/> | soup; 5 × ≈200 ml; cook until pasta just tender | `hold` — mandatory black pepper has no quantity and parsley is an unmeasured small bunch |

## Decision packet і production shortlist

Результат: **1 `accept`, 11 `hold`, 0 `reject`**. Shortlist точно дорівнює
множині accepts:

| ID | Майбутня recipe identity / slug | Yield / endpoint | Product plan | Source / compatibility |
| --- | --- | --- | --- | --- |
| B17-08 | `recipe-banana-bread-muffins-msk` / `bananovi-mafiny-msk` | 12 pieces; 350°F/177°C, 20–25 min, golden and clean toothpick | reuse 7 identities; add 5 exact unspecified/state identities; preserve cups/tsp/piece | one new MSK institutional source; I/I/N/I/N/C/I/I/I |

Secondary value попри відсутність нового C для №5п/flare: це перша exact
institutional low-fibre sweet breakfast muffin, відмінна від production
wholemeal/oat savoury carrot-courgette bakery formula і від porridges/drinks.
Низька fibre number не була перетворена на автоматичний C.

Future ProductDefinition reuse (7): `butter`, `brown-sugar`, `egg`,
`vanilla-extract`, `baking-powder`, `cinnamon-ground`, `salt`. Planned
additions (5): plain Greek yoghurt unspecified fat, flour unspecified type,
baking soda, ground ginger і mashed overripe banana з allowed `cup`. Не
підміняти plain Greek yoghurt на existing low-fat/fat-free variants або
generic flour на all-purpose. Allowed source units already belong to
`cup`/`tsp`/`piece`; жодної volume-to-mass conversion.

RecipeSource plan: один новий `institutional_verified`, `culinary` record для
MSK canonical Low-Fiber Diet page, institutional owner Memorial Sloan
Kettering Cancer Center, accessed 2026-07-27. Slug/IDs — planning only.

## Hold packet

- B17-01 — потрібна source correction yield/formula або кількості на дві
  servings і одна визначена fat/vegetable formula.
- B17-02 — потрібна узгоджена cooked/uncooked rice state і одна кількісно
  закрита formula без broth/oil/vegetable/seasoning branches.
- B17-03 — потрібні одна fish species, один broth type і unconditional exact
  salt allocation.
- B17-04 — потрібна exact salt quantity та виправлена/видалена unrelated
  substitution block у canonical card.
- B17-05 — потрібна одна liquid, spice і fat branch та exact finish quantity.
- B17-06 — потрібні exact spray/oil quantity і одна cottage-cheese fat level.
- B17-07 — потрібні exact pan fat, potato identity і exact seasoning formula.
- B17-09 — потрібні potato mass/size + one variety і bone-broth species.
- B17-10 — потрібні one liquid base, exact scallion/sesame-oil/salt amounts.
- B17-11 — потрібні chicken mass, stock/water correction, one wine identity і
  exact thinning/seasoning/garnish policy.
- B17-12 — потрібні exact black-pepper and parsley quantities.

## Duplicate audit і canonical URL index

12 B17 IDs — 12 distinct recipe identities на **8 distinct canonical URL**:
5 CHOC cards, 1 MSK page with four distinct cards, 1 UW Medicine PDF with two
cards, 1 Leeds NHS page. Перевірено production recipe/source registry і
RECIPE_CANDIDATES_BATCH_01…16 за canonical URL, title, ingredient structure,
method і functional identity. Exact/mirror/redirect/prior-card duplicates —
0. B17-08 не дублює savoury wholemeal carrot-courgette muffin; B17-11 не є
повтором старого Serious Eats congee hold, бо це інша institutional chicken
formula, але її власні blockers не дають імпорту.

Production залишається 49 recipes, 441/441 compatibility, Batch 16 marker і
schema v1. Production Batch 17, push, deploy і Research Batch 18 не виконано.
