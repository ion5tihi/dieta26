# DIETA26 — кандидати рецептів Batch 21

Дата дослідження: 2026-07-28. Це лише research batch: production-каталог,
products, sources, compatibility records, marker, schema, storage key, code і
tests не змінювалися.

## Перевірений baseline і прогалини

Підрахунок виконано з `rawRecipes` у чинному production-каталозі після re-audit
NHS Easy Carrot Soup; історичні totals не копіювалися.

| Категорія | Кількість |
| --- | ---: |
| main | 15 |
| breakfast | 10 |
| soup | 7 |
| dessert | 6 |
| side | 7 |
| snack | 2 |
| drink | 5 |
| bakery | 2 |

| Профіль | `compatible` | `individual_tolerance` | `not_compatible` |
| --- | ---: | ---: | ---: |
| №4 | 7 | 18 | 29 |
| №5 | 15 | 30 | 9 |
| №5п | 2 | 23 | 29 |
| №8 | 21 | 28 | 5 |
| №9 | 14 | 29 | 11 |
| №10 | 27 | 11 | 16 |
| №12 | 11 | 22 | 21 |
| НЯК — загострення | 1 | 20 | 33 |
| НЯК — ремісія | 5 | 49 | 0 |

Coverage — **54 × 9 = 486/486**; `compatible_with_adaptation` = 0. №5п має
лише `recipe-basic-polenta-food-network` (`side`) і
`recipe-rice-porridge-tamu` (`breakfast`). НЯК-загострення має лише Basic
Polenta (`side`). Отже №5п не має C у `soup` або `main`; flare не має C у
`soup`, `breakfast` або `main`. Жоден критичний профіль не має C-супу.

Для щоденного меню це означає відсутність безумовно сумісної білкової основної
страви та супу для обох критичних профілів; flare додатково не має C-сніданку.
Current Easy Carrot Soup vector **I/I/I/C/I/N/I/I/I** правильно не зараховано
до critical C.

## Стратегія і duplicate gate

Пошук ішов від гладких супів, м’яких сніданків, точно порціонованих chicken/fish
main і пюреподібних sides у BWH, AHS, MSK та NIH/NLM MedlinePlus. Snippets
використано лише для discovery; кожну формулу відкрито на canonical HTTPS page
або canonical PDF. До нумерації відсіяно MSK Breakfast Egg Cups і Potato
Frittata (B17-06/B17-07), MedlinePlus Mashed Parsnips and Potatoes (B13-11), а
також інші production/prior identities.

Кожен B21 ID порівняно з 54 production recipes, усіма Batch 01–20 candidates і
рештою Batch 21 за URL, owner/title, translated title, formula, yield, method та
endpoint. Усі 12 нижче мають новий canonical URL і distinct formula/method
identity; однакові загальні слова `chicken`, `soup`, `mashed potatoes` або
`overnight oats` не вважалися доказом унікальності.

## Рішення B21-01…B21-12

| ID | Original / робоча українська назва | Owner; category; yield | Duplicate result | Рішення і blocker |
| --- | --- | --- | --- | --- |
| B21-01 | Baked Stuffed Chicken with Spinach and Goat Cheese / Запечена куряча грудка зі шпинатом і козячим сиром | Brigham and Women’s Hospital; `main`; 2 × 6 oz | unique: інша формула й stuffed/browned/baked method, ніж усі production/prior chicken | `accept`: fixed formula, 165°F endpoint, no branch; exact oz masses use the established 28.34952 g/oz mapping |
| B21-02 | Creamy Mashed Potatoes / Вершкове картопляне пюре | Alberta Health Services; `side`; 3 × 1 cup/268 g | unique: one-pot cream/skim-powder/cheddar formula, не Mayo garlic mash | `accept`: exact quantities, yield and tender/mash endpoint |
| B21-03 | Sweet Potato and Leek Soup / Суп-пюре з батату й порею | Memorial Sloan Kettering; `soup`; 6 | unique: sweet potato + three alliums + water-led formula, не B17-09/B20-13 | `accept`: complete fixed smooth formula and timed endpoint |
| B21-04 | Creamy Banana Smoothie / Вершковий бананово-персиковий смузі | Memorial Sloan Kettering; `breakfast`; 1 | unique: canned peach/rice-milk/banana identity | `hold`: mandatory 3 `drops` vanilla cannot map to the current unit enum without schema redesign or invented conversion |
| B21-05 | Oven Baked Salmon / Запечений лосось | MedlinePlus/NLM; `main`; 4 × 116 g | unique URL/formula; not prior cod/salmon preparations | `hold`: required fish is 12–16 oz and 3-or-4 pieces, so formula has unresolved ranges |
| B21-06 | Lemon Dill Fish / Риба з лимоном і кропом | Alberta Health Services; `main`; 4 × 93 g | unique: lemon-dill-margarine coating differs from B19-01 dilled fish | `hold`: salmon-or-halibut-or-mackerel species branch |
| B21-07 | Chicken with a Light Marinade / Курка в легкому лимонно-соєвому маринаді | Brigham and Women’s Hospital; `main`; 6 × 4 oz | unique: soy/lemon/honey formula differs from production lime-coconut/orange chicken | `hold`: source requires unresolved grill-or-roast process branch |
| B21-08 | Chicken and Rice Soup / Курячий суп із рисом та овочами | Alberta Health Services; `soup`; 8 × 1½ cups/385 g | unique: frozen-vegetable/soup-base/white-rice formula differs from B20 soup identities | `hold`: breast-or-legs, 8–10 cups water, extra water and final seasoning remain open |
| B21-09 | Low-Sodium Chicken Soup / Курячий суп зі зниженим натрієм | Alberta Health Services; `soup`; 8 × 1½ cups/481 g | unique: whole-chicken/barley/turnip formula | `hold`: fresh parsley-or-dried parsley is a required identity/quantity branch |
| B21-10 | Mashed Potatoes / Картопляне пюре | MedlinePlus/NLM; `side`; 7 × ½ cup/125 g | unique URL and Food Hero formula; not production garlic mash | `hold`: peel state, broth-or-milk, yogurt-or-sour-cream and optional fat branches |
| B21-11 | Maple Mashed Potatoes with Turnips and Parsnips / Кленове пюре з картоплі, ріпи й пастернаку | Alberta Health Services; `side`; 6 × ¾ cup/150 g | unique: fixed turnip/parsnip/maple/spice composition | `hold`: imperative “adjust seasonings as needed” leaves a consumed amount open |
| B21-12 | Overnight Oats / Нічна вівсянка з яблучним пюре | Memorial Sloan Kettering; `breakfast`; 1 | unique: differs from B10-02 NHS and B05-01 Mayo by owner, formula and yield | `hold`: mandatory nonfat plain yogurt is Greek-or-regular, two materially different products |

Result: **3 `accept` / 9 `hold` / 0 `reject`**. Canonical identities/URLs:
**12/12**. No hold is importable by silently selecting a branch, changing a
unit, omitting a mandatory step or inventing a quantity.

## Shortlist і gap result

Future Production Batch 20 eligibility is exactly **B21-01, B21-02, B21-03**.
Prospective vectors are respectively **N/I/N/C/C/I/I/N/I**,
**I/N/N/N/I/N/I/I/I** and **I/I/I/C/C/C/I/I/I**. None has №5п C or flare C;
therefore none closes a critical category gap. Accepts add a main, side and
soup as catalog variety only, not an unconditional therapeutic match.

After research the gaps remain unchanged: №5п C only in `side` and `breakfast`,
flare C only in `side`; no critical C-soup or C-main, and no flare C-breakfast.
Production remains 54 recipes / 486 compatibility records; marker
`production-catalog-2026-07-28-batch-19`, schema v1 and storage key
`dieta26.shopping.v1` remain unchanged. Production Batch 20, Research Batch 22,
push and deploy were not performed.
