# DIETA26 — кандидати Recipe Batch 15

Дата дослідження і доступу до джерел: 2026-07-27. Scope: 12 нових
source-original recipe cards. Production data, ProductDefinition, RecipeSource,
compatibility, marker, schema, код і UI не змінювалися.

## Початкова контрольна точка

- Гілка `master`; HEAD `699f9ea427f74cc332b1768eb0f00768c51f4815`,
  `feat: add fourteenth production recipe batch`; робоче дерево чисте.
- Production: 43 recipes і 387/387 compatibility records; останній object —
  `recipe-egg-shakshuka-nhs`.
- Marker `production-catalog-2026-07-27-batch-14`; app/shopping persistence
  schema v1.
- Catalog integrity suite: 60/60. Research Batch 15 до цього етапу не
  розпочинався; push і deploy після Batch 14 не виконувалися.

## Gap analysis 43 production recipes

Фактичний перерахунок `productionRecipes` після Batch 14:

| Категорія | Кількість | Частка |
| --- | ---: | ---: |
| main | 14 | 32,6% |
| breakfast | 8 | 18,6% |
| soup | 6 | 14,0% |
| dessert | 6 | 14,0% |
| side | 5 | 11,6% |
| snack | 2 | 4,7% |
| drink | 1 | 2,3% |
| bakery | 1 | 2,3% |

Vegetarian/chicken/fish = **31/5/7**. Серед 14 main: 7 fish, 5 chicken і
лише 2 vegetarian. Білкові центри main: fish — 7, chicken — 5, egg + chickpea
у шакшуці — 1; середземноморський potato traybake не має виразного білкового
центру. Шакшука є єдиним mixed legume/egg-led main, але суто legume-led main
з іншою технологією — 0; tofu/soy-led main — **0**. Один tofu-led production
recipe є десертом, а не main.

| Профіль | compatible | individual_tolerance | not_compatible |
| --- | ---: | ---: | ---: |
| №4 | 6 | 9 | 28 |
| №5 | 11 | 23 | 9 |
| №5п | 0 | 17 | 26 |
| №8 | 15 | 23 | 5 |
| №9 | 11 | 22 | 10 |
| №10 | 22 | 10 | 11 |
| №12 | 9 | 15 | 19 |
| НЯК — загострення | 0 | 12 | 31 |
| НЯК — ремісія | 3 | 40 | 0 |

Coverage — 43 × 9 = **387/387**. №5п і НЯК-загострення мають 0 production
`compatible`. Повторюються baked chicken/fish mains, oats/porridge, blended
soups, potato sides і fruit/dairy desserts. Практичні source-original gaps:
tofu main, legume braise/stew, patty/cake, stuffed vegetable і baked
casserole. Batch 14 додав лише одну spicy tomato/chickpea/egg skillet formula
з N/N/N/I/I/N/N/N/I, тому не закрив ні tofu main, ні різноманіття legume-led
технологій.

## Стратегія пошуку

Спочатку перевірено MedlinePlus/NLM/Food Hero. Baked Tofu, Tofu Scramble і
Veggie Stew не отримали нових B15 IDs, бо це `hold` B11-04/B11-05/B11-08.
Інші institutional cards не дали достатньої кількості нових точних tofu/
legume formulas. Тому пошук розширено до професійних першоджерел Great British
Chefs і редакційно перевіреного Good Food: canonical recipe body, названий
author/editorial team, exact yield, повна formula і process були обов’язковими.

Фінальні 12 cards: 9 main, 1 side і 2 main/side або patty candidates; 5
tofu/soy-led, 5 legume-led; технології — steaming, simmering, stir-frying,
braising, layered casserole, stuffed vegetable, patty і curry. Усі canonical
pages відкрито безпосередньо, snippets не були evidence.

## Кандидати і рішення

| ID | Source title / українська назва | Publisher / canonical URL | Form; yield; time; endpoint | Рішення |
| --- | --- | --- | --- | --- |
| B15-01 | Refried Beans / Розім’ята квасоля на пательні | MedlinePlus/NLM; Food Hero / <https://medlineplus.gov/recipes/refried-beans/> | legume side/main component; 5 × 1/4 cup (95 g); 5/10 min; heated through 3–5 min | `hold` — bean, garlic and spice branches, 15–16 oz range and open “1 tbsp or more” liquid |
| B15-02 | Garden Vegetable Cakes / Овочеві оладки | MedlinePlus/NLM; Food Hero / <https://medlineplus.gov/recipes/garden-vegetable-cakes/> | patty/main; 4 × 2 cakes (116 g); 20/15 min; both sides golden | `hold` — egg branch, open vegetable mixture, solid cups and unmeasured spray/oil |
| B15-03 | Uguisu tofu / Паровий яєчний tofu з edamame | Great British Chefs; Hideki Hiwatashi / <https://www.greatbritishchefs.com/recipes/egg-tofu-recipe> | vegetarian soy/egg side; serves 4; 1 h 45 min; 65°C dashi, 85°C steam, cooked through | `accept` — exact metric formula, servings, retained 160 ml dashi/50 g paste, time, temperatures and endpoint fit schema without adaptation |
| B15-04 | Warm tofu in garlic and sesame sauce / Теплий tofu з часниково-кунжутним соусом | Great British Chefs; Monica Shaw / <https://www.greatbritishchefs.com/recipes/warm-tofu-garlic-sesame-sauce-recipe> | tofu main; 4; 25 min; tofu simmered and served immediately | `hold` — handful spring onions, soy/tamari branch, “more to taste”, extra salt pinch |
| B15-05 | Vegan tofu-fried rice / Смажений рис із silken tofu | Great British Chefs; Joey O’Hare / <https://www.greatbritishchefs.com/recipes/tofu-fried-rice-recipe> | tofu main; 2; 45 min; vegetables hot, rice/tofu stir-fried 6+ min | `hold` — packet-directed rice process, thumb-sized ginger, tamari/soy branch and authored dry/crisp preference |
| B15-06 | Veggie tahini lentils / Сочевиця з овочами й tahini | Good Food; Sophie Godwin / <https://www.bbcgoodfood.com/recipes/veggie-tahini-lentils> | legume main; 4; 10/10 min; vegetables softened, kale wilted | `hold` — mandatory “season to taste” has no amount |
| B15-07 | Vegetable stew / Овочеве рагу з puy lentils | Good Food; Caroline Hire / <https://www.bbcgoodfood.com/recipes/vegetarian-casserole> | legume stew main; 4; 10/40 min; vegetables cooked, lentils resimmered 5 min | `hold` — oil and tomato branches create multiple source formulas |
| B15-08 | Lentil lasagne / Сочевична lasagne з cauliflower-soy topping | Good Food editorial team / <https://www.bbcgoodfood.com/recipes/lentil-lasagne> | legume baked casserole; 4; 15/75 min; 180°C, layered bake 35–45 min | `hold` — fresh/dried oregano branch, “canful” water and unmeasured seasoning |
| B15-09 | Vegan stuffed peppers / Фаршировані перці з томатним рисом | Good Food editorial team / <https://www.bbcgoodfood.com/recipes/vegan-stuffed-peppers> | stuffed vegetable main; 4; 15/30 min; peppers softened, filling heated through | `hold` — red/yellow branch, basil handful, 1–2 tbsp oil, unmeasured salad and seasoning |
| B15-10 | Easy falafel burgers / Бургери з chickpea patties | Good Food; Chelsie Collins / <https://www.bbcgoodfood.com/recipes/falafel-burgers> | legume patty main; 4; 10/10 min; four 10 cm patties golden 2–3 min/side | `hold` — “small pack” parsley, unmeasured seasoning and watercress handful |
| B15-11 | Creamy tofu curry with homemade roti / Вершкове tofu curry з roti | Good Food; Fliss Freeborn / <https://www.bbcgoodfood.com/recipes/creamy-tofu-curry-with-homemade-roti> | tofu curry + flatbread main; 4; 20/45 min; tofu baked 25 min, sauce simmered, roti charred | `hold` — curry/flour branches, extra dusting flour, approximate water and open water/salt additions |
| B15-12 | Tofu curry / Легке tofu curry зі шпинатом | Good Food; Nadine Brown / <https://www.bbcgoodfood.com/recipes/tofu-curry> | tofu curry main; 4; 10/20 min; tofu golden, curry simmered, spinach wilted | `reject` — canonical ingredient list names tofu but supplies no quantity; source-original scalable formula is fundamentally incomplete |

## Decision packet і production shortlist

Результат: **1 `accept`, 10 `hold`, 1 `reject`**. Shortlist точно дорівнює
множині accepts:

| ID | Назва | Yield / endpoint | Майбутні ProductDefinition | RecipeSource | Compatibility |
| --- | --- | --- | --- | --- | --- |
| B15-03 | Паровий яєчний tofu з edamame | serves 4; dashi 65°C/1 h; steam oven 85°C/25 min; cooked through, cut evenly | new: light soy sauce, mirin, kombu, dried shiitake, edamame; reuse: egg, water, salt | +1 `professional_verified` Great British Chefs/Hideki Hiwatashi record | I/C/I/C/C/N/I/I/I |

Дві source-authored prep batches зберігаються буквально: із dashi
використовують 160 ml, із edamame paste — 50 g; надлишок не нормалізується і
не приховується. Mineral water планується через чинний generic `water`, бо
quantity/state/unit тотожні; production import має повторно перевірити це
рішення. ProductDefinition і RecipeSource на research-етапі не створювалися.

## Hold і reject packet

- B15-01 — product/spice branches, container range, open finishing liquid.
- B15-02 — egg/vegetable branches, solid volumes, unmeasured pan coating.
- B15-04 — handful, sauce branch, to-taste chilli and salt pinch.
- B15-05 — packet process, thumb unit, sauce branch, open endpoint.
- B15-06 — unmeasured mandatory seasoning.
- B15-07 — two oil and two tomato identities.
- B15-08 — herb branch, canful water, unmeasured seasoning.
- B15-09 — pepper branch, handful, oil range, unmeasured service/seasoning.
- B15-10 — package/handful quantities and unmeasured seasoning.
- B15-11 — ingredient branches plus approximate/open flour, water and salt.
- B15-12 — reject: tofu quantity absent from canonical recipe body.

## Duplicate audit і canonical URL index

12 B15 IDs, canonical URLs and normalized identities перевірено проти 43
production recipes, production source registry, Batch 01–14 і 11 `hold` Batch
14. Exact URL, redirect/mirror, prior-card, renamed-card і functional
duplicates — 0. B11-04/B11-05/B11-08 були explicitly excluded before B15
numbering. B15-03 differs from steamed water-egg custard by authored dashi,
soy, mirin and edamame layers; B15-10 differs from B14-09 by fried burger
assembly versus baked falafel-in-pitta formula; B15-08 is a layered lentil/
cauliflower-soy casserole, not prior enchilada/cobbler cards.

Canonical URL index is the 12 URLs in the candidate table; each page was
opened on 2026-07-27. Production remains 43 recipes, 387/387 compatibility,
Batch 14 marker and schema v1. Production import Batch 15, push, deploy and
Research Batch 16 were not performed.
