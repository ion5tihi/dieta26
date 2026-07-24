# DIETA26 — source audit рецептів Batch 09

Дата доступу: 2026-07-24. Усі 12 canonical cards відкрито напряму. Search
snippets, агрегатори, дзеркала й AI-перекази не використовувалися як evidence.

## Реєстр canonical sources

| ID | Original source title | Publisher / author / type | Verification і card completeness | Yield / method / safety | Transfer verdict |
| --- | --- | --- | --- | --- | --- |
| B09-01 | [Blueberry and banana smoothie recipe](https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-smoothie/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 4 ordered ingredients; quantities and 2-step method complete | serves 4; prep 5 min; blend; endpoint not applicable | full pass; `accept_for_9r` |
| B09-02 | [Pizza crumpets recipe](https://www.nhs.uk/healthier-families/recipes/pizza-crumpets/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 6 ordered ingredients; grill stages complete | serves 4; prep/cook 5/5 min; grill ≈2+2+1 min; endpoint not applicable | full pass; base recipe excludes optional suggestion; `accept_for_9r` |
| B09-03 | [Blueberry and banana muffins recipe](https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-muffins/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 11 ordered ingredients; full mix/bake/cool method | makes 8; prep 10, cook 25; 180°C / fan 160°C, 25–30 min, firm/golden; no numeric egg endpoint | source pass; sugar branch blocks exact current-model mapping |
| B09-04 | [Warm bananas and yoghurt recipe](https://www.nhs.uk/healthier-families/recipes/warm-bananas-and-yoghurt/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 4 ordered ingredients; complete short method | serves 4; prep 5, cook 3 min; fry 2 min + 30–40 sec; endpoint not applicable | full pass; `accept_for_9r` |
| B09-05 | [Creamy hummus dip with pitta bread and vegetable sticks recipe](https://www.nhs.uk/healthier-families/recipes/creamy-hummus-dip-with-pitta-bread-and-vegetable-sticks/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 9 base ingredients; lunchbox extras visibly separate | serves 1; prep 10 min; blend; previous-evening refrigeration note; endpoint not applicable | metric hold: heaped spoon and spice `to taste` branches |
| B09-06 | [Veggie spag bol recipe](https://www.nhs.uk/healthier-families/recipes/veggie-spag-bol-recipe/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 14 ordered ingredients; full sauce and pasta method | serves 4; prep 20, cook 35 min; simmer 25–30 and pasta 10–12 min | metric hold: tomato can mass absent; extra process water unmeasured |
| B09-07 | [Vegetable jalfrezi recipe](https://www.nhs.uk/healthier-families/recipes/vegetable-jalfrezi/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 16 ordered ingredients including optional coriander; complete method and leftover note | serves 4; prep 20, cook 40 min; simmer 25–30, rice ≈30, peas 2–3; cool/refrigerate/reheat instruction present | metric hold: handfuls, drained mass and branches |
| B09-08 | [Pasta ratatouille bake recipe](https://www.nhs.uk/healthier-families/recipes/pasta-ratatouille-bake/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 12 ordered ingredients; complete boil/simmer/bake method | serves 4; prep 20, cook 45 min; 180°C / fan 160°C; bake 30–35; endpoint N/A | metric/branch hold |
| B09-09 | [Quinoa salad](https://www.mayoclinic.org/healthy-lifestyle/recipes/quinoa-salad/rcp-20125126) | Mayo Clinic; Mayo Clinic Staff; institutional medical source; updated 2024-10-03 | canonical pass; 11 ordered ingredients; complete cook/cool/mix method | serves 4; serving ≈2 cups; simmer ≈10, stand 5; endpoint N/A | metric hold: solid dry volumes/pint lack masses |
| B09-10 | [Green smoothie](https://www.mayoclinic.org/healthy-lifestyle/recipes/green-smoothie/rcp-20049958) | Mayo Clinic; Mayo Clinic Staff + Dan Abraham Healthy Living Center chefs; institutional medical source; 2018-09-15 | canonical pass; 7 ordered ingredients; one-step method | serves 4; serving 6 fl oz; endpoint N/A | metric hold: berry cups, `to taste`, water/ice branch |
| B09-11 | [Orange dream smoothie](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-dream/rcp-20049615) | Mayo Clinic; Mayo Clinic Staff; New Mayo Clinic Cookbook; institutional medical source; 2018-09-15 | canonical pass; 8 ordered ingredients; complete blend/garnish method | serves 4; serving 1 cup / 8 fl oz; blend ≈30 sec; endpoint N/A | metric hold: tofu solid cup and product branch |
| B09-12 | [Carrot and courgette muffins recipe](https://www.nhs.uk/healthier-families/recipes/carrot-and-courgette-muffins/) | NHS Healthier Families; author not stated; institutional government health service | canonical pass; 9 ordered ingredients; complete mix/bake/cool method | makes/serves 8; prep 15, cook 30; 180°C / fan 160°C, 25–30 min, firm/golden; no numeric egg endpoint | full pass; `accept_for_9r` |

## Ingredient fidelity, branches and process materials

Повний ordered ingredient list, authored quantities/units, optional,
mutually-exclusive branches, `to taste`, process water, garnish й невиміряні
компоненти наведено в `RECIPE_CANDIDATES_BATCH_09.md`. Жодної маси штуки,
густини, solid-volume conversion, невказаного yield, часу, температури або
safety endpoint не додано.

Ризикові окремі poultry/meat/fish recipes у Batch 09 відсутні. B09-03 і
B09-12 містять яйця у випічці: джерела дають температуру, час і візуальний
endpoint `firm and golden`, але не numeric core endpoint. Для цієї baked
matrix research-аудит не підмінює endpoint загальним знанням; картки
позначено як source-authored visual endpoint, достатній для відтворення
оригіналу. Решта endpoint — обґрунтовано N/A; B09-07 окремо містить source
leftover cooling/refrigeration/reheating instruction.

## Duplicate and registry audit

12 canonical URL унікальні всередині Batch 09 і не трапляються у production
source registry або research Batch 01–08. Усі 12 identities порівняно за
назвою, основним складом, функцією та методом. Smoothies B09-01, B09-10 і
B09-11 не є функціональними дублікатами: відповідно dairy blueberry-banana,
water-based spinach-citrus і soy-tofu-orange formulations. Muffins B09-03 і
B09-12 мають різні солодку фруктову та savory vegetable identities. Решта
закриває відсутні типи або суттєво відрізняється від production складом і
методом. `reject_duplicate` не застосовано.

## Decision register

| Decision | IDs | Evidence |
| --- | --- | --- |
| `accept_for_9r` | B09-01, B09-02, B09-04, B09-12 | canonical pass, exact yield, representable mandatory shopping quantities, reproducible method, endpoint adequate or N/A |
| `hold_for_metric_data` | B09-03, B09-05, B09-06, B09-07, B09-08, B09-09, B09-10, B09-11 | unresolved product branch, nonstandard measure, package/drained mass, solid dry volume, `to taste` or mutually exclusive ingredient branch |
| `reject_duplicate` | — | no duplicate survived the gate |
| `reject` | — | all publishers/cards meet research source requirements |

Shortlist для майбутнього 9R точно збігається з `accept_for_9r`. Production
registry та catalog не змінювалися.

## Discovered discrepancies

Неблокувальних старих невідповідностей не знайдено.
