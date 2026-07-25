# DIETA26 — source audit рецептів Batch 10

Дата доступу: 2026-07-25. Усі 12 canonical cards відкрито напряму до
фіналізації. Search snippets, collection pages, mirrors, aggregators і
AI-перекази не використовувалися як evidence.

## Метод і класифікація

NHS Healthier Families — державний health-service publisher, тому всі cards
мають чинний статус `institutional_verified`. Для кожної картки перевірено
title, canonical URL, publisher, yield, ingredient order, authored
quantity/unit, optional/alternative branch, process water, method,
temperature/time, endpoint, cooling/storage/reheating note та importability у
чинну schema. Нічого не конвертовано з dry volume у mass.

## Canonical card і повні source-authored data

| ID | Canonical card / yield | Повний source-authored ingredient list | Process, endpoint, storage | Importability verdict |
| --- | --- | --- | --- | --- |
| B10-01 | [Three bears breakfast](https://www.nhs.uk/healthier-families/recipes/three-bears-breakfast/); serves 4; prep 5, cook 8 min | 200 g high-fibre porridge oats; 1 L 1%-fat milk; 80 ml cold water; 4 tbsp low-fat natural yoghurt; 1 apple; 40 g frozen raspberries, thawed (fresh also fine) | heat/stir until thick; simmer 3–4 min; top and serve immediately; no safety endpoint/storage | exact required amounts; fresh/frozen note retains the same measured berry amount; `accept_for_9t` |
| B10-02 | [Easy overnight oats](https://www.nhs.uk/healthier-families/recipes/easy-overnight-oats/); serves 4; prep 10 min | 150 g high-fibre porridge oats; 25 g dried cranberries; 50 g ready-to-eat apricots; 25 g sultanas; 300 ml unsweetened apple juice; 8 tbsp low-fat natural yoghurt; 100 g fresh or frozen blueberries; 100 g fresh or frozen raspberries | mix and refrigerate overnight; divide, top and serve; no reheating/safety endpoint | every base amount and yield exact; measured fresh/frozen state notes retained; `accept_for_9t` |
| B10-03 | [Easy banana ice cream](https://www.nhs.uk/healthier-families/recipes/easy-frozen-banana-ice-cream/); serves 4; prep 5 min | 4 very ripe bananas | peel/slice; freeze at least 2 h or overnight; process until smooth/creamy; no safety endpoint | piece is supported and one banana/serving is explicit; optional cinnamon/fruit suggestion excluded; `accept_for_9t` |
| B10-04 | [Super scrambled eggs](https://www.nhs.uk/healthier-families/recipes/super-scrambled-eggs/); serves 4; prep 5, cook 10 min | 4 tomatoes; 2 handfuls cup/button mushrooms; 4 slices wholemeal bread; 8 eggs; 4 tbsp 1%-fat milk; 2 tsp lower-fat spread; 1 pinch ground black pepper | grill tomato/mushroom 8–10 min; toast; stir eggs over medium heat until set ≈1 min; source notes residual cooking and later pepper to taste; no numeric egg endpoint | mushroom handful and `to taste` cannot be normalized; `hold_for_metric_data` |
| B10-05 | [Meat-free cottage pie](https://www.nhs.uk/healthier-families/recipes/meat-free-cottage-pie/); serves 4; prep 20, cook 35 min | 600 g potatoes; 500 g butternut squash; 1 tsp oil; 1 onion; 2 garlic cloves; 2 carrots; 300 g vegetarian mince; 400 g chopped tomatoes; 150 ml reduced-salt vegetable **or** chicken stock; 2 tsp curry powder; 100 g mushrooms; 1 courgette; 1 pinch pepper; 2 tbsp cornflour; 1 tbsp cold process water | boil potato/squash ≈20 min until tender; fry aromatics 2–3 min; simmer filling 15–20 min; thicken; grill 8–10 min until browned; no storage/safety endpoint | stock product branch and later unmeasured pepper prevent one exact original formula; `hold_for_metric_data` |
| B10-06 | [Veg mix with cheese sauce](https://www.nhs.uk/healthier-families/recipes/veg-mix-with-cheese-sauce/); serves 4; prep 15, cook 20 min | 1 cauliflower; 200 g broccoli; 4 carrots; 200 g sugar snap peas **or** green beans; 2 courgettes; 20 g lower-fat spread; 6 spring onions; 40 g plain flour; 300 ml 1%-fat **or** semi-skimmed milk; 50 g reduced-fat mature cheddar; 1 pinch pepper | steam first veg 5–6 min, add rest ≈5 min until cooked/slightly crunchy; cook sauce until thick, melt cheese; serve at once | two product branches prevent one exact original shopping formula; `hold_for_metric_data` |
| B10-07 | [Mediterranean potato tray bake](https://www.nhs.uk/healthier-families/recipes/mediterranean-potato-bake/); serves 4; prep 10, cook 25 min | mandatory: 800 g salad potatoes; 50 g pine nuts; 1 tsp olive oil; swappable/optional and measured: 1 courgette; 1 aubergine; 1 red pepper; 1 yellow pepper; 1 tbsp red pesto optional | 200°C/fan 180°C; bake mandatory base and selected measured veg 20 min until tender; optional pesto +5 min; serve immediately | schema can retain each measured optional item without selecting a substitute; mandatory formula is exact; `accept_for_9t` |
| B10-08 | [Roasted root veg with beetroot and cucumber dips](https://www.nhs.uk/healthier-families/recipes/roasted-root-veg-with-beetroot-and-cucumber-dips/); serves 4; prep 20, cook 35 min | 250 g carrots; 250 g parsnips; 250 g sweet potatoes; 1 tbsp olive oil; 1 tsp cumin seeds **or** 0.5 tsp ground cumin optional; beet dip: 100 g cooked beetroot, 100 g canned cannellini beans rinsed/drained, 2 tbsp low-fat yoghurt, black pepper unmeasured; cucumber dip: 50 g cucumber, 100 g low-fat yoghurt | 200°C/fan 180°C; roast 20 min, turn/add cumin, roast 15 min until tender; blend beet dip 15–20 sec; keep dips covered/chilled; vegetables may be served cold | pepper quantity absent and cumin product/quantity branch unresolved; `hold_for_metric_data` |
| B10-09 | [Herby pasta with veg](https://www.nhs.uk/healthier-families/recipes/herby-pasta-with-veg/); serves 4; prep 15, cook 15 min | 250 g pasta; 1 tsp oil; 5 spring onions; 100 g sugar-snap peas **or** green beans; 200 g broccoli; 1 pepper; 75 g peas; 3 handfuls cherry tomatoes; 200 g lower-fat garlic/herb soft cheese; 50 ml semi-skimmed milk; zest 1 lemon | pasta 10–12 min until just tender; stir-fry veg 3–4 min; retain exactly 2 tbsp cooking water; heat sauce until hot/smooth, combine ≈1 min | tomatoes have unsupported handful quantity and vegetable branch remains; `hold_for_metric_data` |
| B10-10 | [Super savoury rice](https://www.nhs.uk/healthier-families/recipes/super-mixed-veg-rice/); serves 4; prep 10, cook 30 min | 1 tsp oil; 1 onion; 100 g mushrooms; 150 g easy-cook long-grain white rice; 300 ml reduced-salt vegetable **or** chicken stock; 75 g peas; 100 g baby sweetcorn; 1 tsp curry powder; 1 tomato | onion 2–3 min, mushrooms +2 min; simmer rice 15–20 min until tender, adding more water if necessary; tomato garnish | stock branch and unmeasured process water block exact scaling; `hold_for_metric_data` |
| B10-11 | [Sweet potato chips with simple salsa](https://www.nhs.uk/healthier-families/recipes/sweet-potato-chips-with-salsa/); serves 4; prep 15, cook 35 min | 4 medium sweet potatoes (about 1 kg total); 2 tsp oil; 2 tomatoes; 1 small red onion **or** 4 spring onions; 1/4 cucumber; 4 tbsp tomato purée; 1 pinch pepper | 200°C/fan 180°C; roast 35–40 min until tender, turn after 20; mix raw salsa; no storage/safety endpoint | onion branch changes product and quantity; `hold_for_metric_data` |
| B10-12 | [No-pastry mini mushroom quiches](https://www.nhs.uk/healthier-families/recipes/no-pastry-mini-mushroom-quiches/); serves 4; prep 20, cook 15 min | quiches: 1 tsp spread; 1 tbsp oil; 100 g mushrooms; 1 small onion; 2 eggs; 50 ml milk; large pinch pepper; large pinch nutmeg; 10 g cheddar; serve: 1/4 iceberg lettuce; 1/2 green pepper; 1 celery stick; 1/4 cucumber; a few chive stems | sauté onion/mushrooms; 180°C/fan 160°C, bake 15 min until risen/brown; cool in tin 10 min; no numeric egg endpoint/storage note | large pinches and `few stems` lack supported quantities; `hold_for_metric_data` |

## Branches, process materials і safety

- Measured process water is retained for B10-01 and B10-09; B10-10 extra water
  is explicitly unmeasured and blocks import.
- B10-01/B10-02 fresh/frozen notes preserve the same measured fruit quantity;
  they do not require a hidden quantity. B10-07 optional items have exact
  quantities and can remain optional.
- Product/quantity branches block B10-05, B10-06, B10-08, B10-09, B10-10 and
  B10-11. Unsupported handful/pinch/stems block B10-04, B10-08, B10-09 and
  B10-12.
- No source provides a numeric poultry/fish/egg safety temperature. Visual
  endpoints are reported exactly; no generic safety temperature was invented.
- Only explicit cooling/chilling statements are retained: overnight
  refrigeration B10-02, chilled dips B10-08 and 10-minute cooling B10-12.

## Duplicate audit

All 12 normalized canonical URLs are unique. Exact URL matches against Batch
01–09 and production sources: **0**. Functional duplicates: **0**. Nearest
items differ materially: B10-01/B10-02 from existing hot oatmeal by authored
formula/no-cook process; B10-04/B10-12 from steamed egg custard by texture and
method; B10-05 is the first vegetarian cottage-pie main; B10-07/B10-08 differ
from potato/cauliflower/beet sides by full formula and roasting/dips. No
same-publisher mirror or intra-batch duplicate was used.

## Decision register

| Decision | IDs | Evidence |
| --- | --- | --- |
| `accept_for_9t` | B10-01, B10-02, B10-03, B10-07 | canonical pass, exact yield, representable mandatory quantities, reproducible process |
| `hold_for_metric_data` | B10-04, B10-05, B10-06, B10-08, B10-09, B10-10, B10-11, B10-12 | unsupported handful/pinch/stems, unresolved product branch or unmeasured process water |
| `reject_duplicate` | — | no duplicate survived the gate |
| `reject` | — | all cards and publisher meet research requirements |

Shortlist 9T is exactly B10-01, B10-02, B10-03 and B10-07. Production catalog,
ProductDefinition and source registry were not changed.
