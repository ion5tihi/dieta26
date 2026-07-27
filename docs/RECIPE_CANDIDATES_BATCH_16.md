# DIETA26 — кандидати Recipe Batch 16

Дата дослідження і доступу до джерел: 2026-07-27. Scope: 12 нових
source-original recipe cards. Production data, ProductDefinition, RecipeSource,
compatibility, marker, schema, code, tests і UI не змінювалися.

## Початкова контрольна точка

- Гілка `master`; HEAD `afc0e7ed567205e7155bbeec4e998a870e74ba72`,
  `feat: add fifteenth production recipe batch`; робоче дерево чисте.
- Production: 44 recipes і 396/396 compatibility records; останній object —
  `recipe-uguisu-tofu-gbc`, `original`, `adaptations: []`.
- Marker `production-catalog-2026-07-27-batch-15`; app/shopping persistence
  schema v1; storage key `dieta26.shopping.v1`.
- Integrity assertions фіксують 44 recipes, 396 compatibility cells, marker і
  schema. Research Batch 16 до цього етапу не розпочинався.

## Gap analysis 44 production recipes

Фактичний перерахунок `productionRecipes` після Batch 15:

| Категорія | Кількість | Частка |
| --- | ---: | ---: |
| main | 14 | 31,8% |
| breakfast | 8 | 18,2% |
| soup | 6 | 13,6% |
| dessert | 6 | 13,6% |
| side | 6 | 13,6% |
| snack | 2 | 4,5% |
| drink | 1 | 2,3% |
| bakery | 1 | 2,3% |

Vegetarian/chicken/fish = **32/5/7** (72,7% / 11,4% / 15,9%). Серед 14
main: 7 fish, 5 chicken і 2 vegetarian. Білкові центри main: fish — 7,
chicken — 5, chickpea + egg — 1; potato traybake не має виразного білкового
центру. Отже vegetarian main — 2, mixed legume/egg-led main — 1, суто
legume-led main — 0, tofu/soy-led main — **0**. Batch 15 додав soy/egg side,
а не main.

| Профіль | compatible | compatible_with_adaptation | individual_tolerance | not_compatible |
| --- | ---: | ---: | ---: | ---: |
| №4 | 6 | 0 | 10 | 28 |
| №5 | 12 | 0 | 23 | 9 |
| №5п | 0 | 0 | 18 | 26 |
| №8 | 16 | 0 | 23 | 5 |
| №9 | 12 | 0 | 22 | 10 |
| №10 | 22 | 0 | 10 | 12 |
| №12 | 9 | 0 | 16 | 19 |
| НЯК — загострення | 0 | 0 | 13 | 31 |
| НЯК — ремісія | 3 | 0 | 41 | 0 |

Coverage — 44 × 9 = **396/396**. №5п і НЯК-загострення справді лишилися з
0 production `compatible`: B15 `recipe-uguisu-tofu-gbc` додав
I/C/I/C/C/N/I/I/I, тобто лише по одному `individual_tolerance` для обох
критичних профілів.

Технологічні теги перетинаються: 16 recipes мають oven/bake/roast/broil
етап, 20 — boiling/simmering/porridge/soup етап, лише 3 — виразну
steam/poach основу, 6 — no-cook/chilled/frozen assembly; skillet/pan формули
лишаються меншістю. Повторюються 7 baked/broiled fish mains, 5 baked/roasted
chicken mains, 6 каш/overnight-oats breakfast formulas, 5 blended soups,
potato/root sides і fruit/dairy desserts. Практична прогалина — проста гладка
низькоклітковинна круп’яна основа без ароматичних овочів, acid, legumes або
смаження; далі — точні lean-protein main і vegetarian/legume/tofu main.

## Стратегія пошуку і межі

Institutional-first пошук почато з UCLH low-fibre recipes і клінічної
texture-modified збірки Ohio State University Wexner Medical Center. Кожну
остаточну formula відкрито в canonical HTML/PDF. UCLH прямо пов’язує low-fibre
підхід з IBD/diarrhoea, м’яким приготуванням, видаленням skins/pips і
пюруванням; це було evidence для пошуку, але не автоматичним compatibility
рішенням.

Institutional cards дали точні smoothies, але не дали exact plain grain dish:
hospital polenta cards мали broth/product branches, optional/open liquids або
oil ranges. Тому для однієї простої формули пошук розширено до
professional first-party Food Network Kitchen: named author, exact yield,
повна formula, process і endpoint. Mayo `Sweet carrots` не отримав B16 ID:
це старий `hold` B06-03, а blocker `sugar substitute to taste` не усунуто.
Старі tofu scramble/refried bean/poached-chicken cards також не
перенумеровувалися.

## Кандидати і рішення

| ID | Source title / українська назва | Publisher / canonical URL | Form; yield; process endpoint | Рішення |
| --- | --- | --- | --- | --- |
| B16-01 | Mango and Banana Smoothie / Смузі з mango та бананом | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | low-fibre drink; 1 portion; blend 1 min until smooth | `accept` — exact ml/g, one portion and endpoint; no branch or adaptation |
| B16-02 | Avocado and Pineapple Smoothie / Смузі з avocado та pineapple | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | low-fibre drink; 1 portion; blend 1 min until smooth | `accept` — source supplies piece cross-check plus exact masses, liquid and endpoint |
| B16-03 | Beetroot, Apple and Ginger Smoothie / Смузі з beetroot, яблуком та імбиром | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | low-fibre drink; 1 portion; peeled produce, blend 1 min smooth | `accept` — all consumed ingredients and states are exact; compatibility remains restrictive |
| B16-04 | Spiced Peach and Yoghurt Smoothie / Персиково-йогуртовий смузі з корицею | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | low-fibre drink; 1 portion; blend 1 min smooth | `accept` — 120 g canned peach, 125 g plain yoghurt and 1/2 tsp cinnamon are unambiguous |
| B16-05 | Roasted Red Pepper and Tomato Soup / Суп-пюре із запеченого перцю та tomato | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | soup; 5 portions; 200°C/30 min, blend smooth, gentle reheat | `hold` — mandatory salt and pepper are unmeasured; no source-original scalable quantities |
| B16-06 | Chicken and Vegetable Soup / Курячо-овочевий суп-пюре | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | chicken soup-main; 8 portions; simmer ≈120 min, blend vegetables smooth, return chicken | `hold` — whole chicken has no mass and 400 g vegetables are an open example/seasonal branch |
| B16-07 | Fish Chowder / Рибний chowder | UCLH Dietetics / <https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet> | fish soup-main; 5 portions; simmer 30 min, add milk and reheat | `reject` — source requires pork bacon, outside initial-catalog scope; potato size and salt/pepper are also unresolved |
| B16-08 | Basic Polenta / Базова м’яка polenta | Food Network; Giada De Laurentiis / <https://www.foodnetwork.com/recipes/giada-de-laurentiis/basic-polenta-recipe-1915185> | soft grain side/full meal base; 6; 5/25/30 min; thick and cornmeal tender | `accept` — four exact ingredients, integer yield and reproducible smooth endpoint; no branch |
| B16-09 | Pureed Mushroom Chicken / Пюре з курячої грудки та mushroom soup | OSU Wexner Medical Center / <https://medicine.osu.edu/-/media/files/wexnermedical/patient-care/healthcare-services/weight-management/bariatric-surgery/bariatriccookbook.pdf?hash=FD48C7CD36340370B552F70C703BC2DFE9B892D4&la=en> | pureed protein main; about 4 × 1/4 cup; 425°F, 165°F core, blend smooth | `hold` — soup is “plus more” to consistency; salt/pepper and paprika are open quantities |
| B16-10 | Pureed Egg Salad / Пюре-салат із варених яєць | OSU Wexner Medical Center / <https://medicine.osu.edu/-/media/files/wexnermedical/patient-care/healthcare-services/weight-management/bariatric-surgery/bariatriccookbook.pdf?hash=FD48C7CD36340370B552F70C703BC2DFE9B892D4&la=en> | pureed egg meal; 4 × 1/4 cup; blend until no pieces/smooth | `hold` — mandatory salt and pepper are `to taste`; omitting or quantifying them would alter source formula |
| B16-11 | Breakfast Egg Muffin / Запечені egg muffins зі spinach і turkey bacon | OSU Wexner Medical Center / <https://medicine.osu.edu/-/media/files/wexnermedical/patient-care/healthcare-services/weight-management/bariatric-surgery/bariatriccookbook.pdf?hash=FD48C7CD36340370B552F70C703BC2DFE9B892D4&la=en> | breakfast; 6 muffins; 375°F/15–18 min; eggs firm | `hold` — cooking spray has no quantity; paper-liner branch does not supply a single consumed/prep formula |
| B16-12 | White Bean Chicken Chili / Курячий chili з білою квасолею | OSU Wexner Medical Center / <https://medicine.osu.edu/-/media/files/wexnermedical/patient-care/healthcare-services/weight-management/bariatric-surgery/bariatriccookbook.pdf?hash=FD48C7CD36340370B552F70C703BC2DFE9B892D4&la=en> | chicken/legume main; 12 × 1 cup; slow cook high 3 h or low 6 h; chicken shredded | `hold` — final “season as needed” is mandatory and unmeasured; optional topping quantities are also absent |

## Decision packet і production shortlist

Результат: **5 `accept`, 6 `hold`, 1 `reject`**. Shortlist точно дорівнює
множині accepts:

| ID | Назва | Yield / endpoint | Майбутні ProductDefinition | RecipeSource | Compatibility |
| --- | --- | --- | --- | --- | --- |
| B16-01 | Смузі з mango та бананом | 1 portion; 1 min, smooth | new: mango; reuse/extend exact identities: orange juice, small ripe banana, water | new UCLH institutional record, reused by B16-01…B16-07 | I/I/I/C/I/C/I/I/I |
| B16-02 | Смузі з avocado та pineapple | 1 portion; 1 min, smooth | new: avocado, fresh pineapple, coconut water | reuse future UCLH record | I/I/N/I/I/C/I/N/I |
| B16-03 | Смузі з beetroot, яблуком та імбиром | 1 portion; peeled produce, 1 min, smooth | new: small raw beetroot; reuse/extend: apple, fresh ginger, water | reuse future UCLH record | N/I/N/C/I/C/N/N/I |
| B16-04 | Персиково-йогуртовий смузі з корицею | 1 portion; 1 min, smooth | new: canned peach in juice, plain yoghurt unspecified fat; reuse: cinnamon | reuse future UCLH record | I/I/I/I/I/C/I/I/I |
| B16-08 | Базова м’яка polenta | 6; 5/25/30 min; thick, tender | new: yellow cornmeal; reuse: water, salt, butter | new professional-verified Food Network/Giada record | C/C/C/I/I/N/C/C/C |

Орієнтовно shortlist потребує 8 нових ProductDefinition (mango, avocado,
pineapple, coconut water, raw beetroot, canned peach in juice, plain yoghurt
unspecified fat, yellow cornmeal) і повторно використовує 8 existing
identities; allowed `g` може потребувати точкового розширення для exact
existing fruit/spice identities. Це planning only: жодного production object
на research-етапі не створено.

Майбутніх RecipeSource — 2 нових для shortlist: одна UCLH canonical page,
спільна для B16-01…B16-04, і одна Food Network/Giada card. OSU source
потрібний лише якщо publisher усуне blockers hold.

## Hold і reject packet

- B16-05 — unmeasured mandatory salt/pepper.
- B16-06 — missing chicken mass and open 400 g vegetable identity/state branch.
- B16-09 — open extra soup plus unmeasured salt/pepper/paprika.
- B16-10 — mandatory salt/pepper to taste.
- B16-11 — unmeasured cooking spray/prep branch.
- B16-12 — mandatory final seasoning and topping quantities absent.
- B16-07 — reject: pork bacon violates project scope; unsized potatoes and
  unmeasured salt/pepper independently prevent exact import.

## Duplicate audit і canonical URL index

12 B16 IDs represent 12 distinct recipe identities on 3 canonical URLs.
Checked against all 44 production recipes, production source registry, Batch
01–15, 10 hold + 1 reject Batch 15 and 11 hold Batch 14. Exact URL/card,
redirect/mirror and prior-card duplicates — 0. Functional checks:

- B16-01 differs from production blueberry-banana smoothie by exact mango,
  orange juice and water formula; B16-02/B16-03/B16-04 have distinct fruit/
  dairy bases.
- B16-05 is pepper-tomato soup, not any carrot/pumpkin/potato production soup.
- B16-06 is whole-chicken plus blended-vegetable soup, not prior noodle,
  stew or chicken-rice cards.
- B16-08 is a standalone four-ingredient soft polenta, not B06-05 corn
  pudding or B07-04 vegetable-topped polenta; their old blockers remain.
- B16-09/B16-10/B16-11/B16-12 are separate institutional identities and not
  old tofu scramble/refried-bean holds.

Canonical sources are the three distinct URLs in the candidate table; recipe sections/pages
were opened directly on 2026-07-27. Production remains 44 recipes, 396/396
compatibility, Batch 15 marker and schema v1. Production import Batch 16,
push, deploy and Research Batch 17 were not performed.
