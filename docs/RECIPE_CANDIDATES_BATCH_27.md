# Research Recipe Batch 27 — hard pre-screen result

Дата доступу: **2026-08-13**. Research-only: production data не змінено.
Vector order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / НЯК-загострення /
НЯК-ремісія.

## Checkpoint and objective

Старт: clean `master`, `df438071ae072c140ba494f7063c9e502c6a7129`,
`docs: research twenty-sixth recipe batch`. Незалежно підтверджено baseline
74 recipes / 209 products / 69 sources / 666 compatibility, marker
`production-catalog-2026-07-30-batch-24`, schema v1 і key
`dieta26.shopping.v1`.

Перевірено **40 raw leads** з hospital low-fibre/low-residue, GI-soft,
pancreatic, IBD і post-operative collections. Жоден не пройшов усі hard
gates, тому B27 ID не присвоювалися. Це результат правила «не заповнювати
batch слабкими кандидатами», а не неповний аудит.

## Final Batch 27 candidate table

| ID | Title | Canonical source | Category | Yield | Decision | Vector |
| --- | --- | --- | --- | --- | --- | --- |
| — | Жоден lead не пережив hard pre-screen | — | — | — | — | — |

Final count: **0**. Decisions: **0 accept / 0 hold / 0 reject**. Усі 40 raw
leads виключені до нумерації; source paths і причини є у
`RECIPE_SOURCE_AUDIT_BATCH_27.md`.

## Closest leads

### Alberta Health Services — Oven Cooked Eggs

Canonical two-page PDF fixes 12 large eggs, 6 servings по 2 eggs/100 g,
325°F/165°C і 25 minutes. Optional storage path fixes covering ice water, 12
ice cubes, 10 minutes and refrigeration. Nutrition per serving: 140 kcal,
10 g fat, 3 g saturated fat, 1 g carbohydrate, 0 g fibre, 120 mg sodium.

**Excluded before numbering for two reasons.** It is a near-duplicate of live
`recipe-perfect-hard-cooked-egg-medlineplus`: the same one-component
hard-cooked egg identity and serving use, with oven rather than hot-water
heating. The production comparator already has №5п `I` and flare `I`; the AHS
2-egg serving doubles whole-egg fat to 10 g and cannot create target `C`.
Prospective vector: `N/I/I/I/C/C/C/I/C`.

### Toshima Hospital — steamed white fish with vegetable sauce

One serving fixes cod 70 g, sake 3 g, onion 15 g, carrot 15 g, green pepper
5 g, shiitake 5 g, soy sauce 4 g, sugar 1 g, salt 0.4 g, water 35 ml and
starch 2 g; fish steams at 600 W for 4 minutes. **Excluded:** mandatory onion,
pepper, shiitake, soy sauce and sugar leave no credible as-published `C` for
№5п or flare. Removing or straining the sauce would be an adaptation.

### Gifu Red Cross Hospital — chicken and vegetable stir-fry

Two servings quantify chicken tenderloin 120 g, cabbage leaves 140 g, carrot
40 g, oil 6 g, oyster sauce 2/3 tsp, soy sauce 2 tsp, sake 1⅓ tbsp and starch
2 tsp; the note gives starch water 1:2. **Excluded:** the method mandates salt
without a quantity. Pan-frying and sauce also require target caution.

### UCLH low-fibre soups

Roasted Red Pepper and Tomato Soup, Chicken and Vegetable Soup and Fish
Chowder contain unmeasured salt/pepper; the chicken formula also leaves whole-
chicken mass and vegetable identity open, and chowder leaves potato size and
cooking-path choices open. Roasting/chilli/butter, frying/spices or tomato
acidity further block an automatic target `C`.

## Duplicate and earlier-batch audit

All 74 production recipes and B01–B26 decisions were searched by URL, title,
source identity and formula fingerprint. No B26 reject was reopened. B26-03
still has package process and unidentified cooking spray. UMass Apple Pie
Oatmeal, Foil-Baked Fish, Roast Chicken and Golden Applesauce were recognized
as prior-audited or live identities and are not in the 40-lead count.

## Objective and deferred queue

Objective **not achieved**: new №5п `C` = **0**; new flare `C` = **0**; new
`C` for both = **0**. Common blockers: unmeasured seasoning/fat, stock or
ingredient branches, and mandatory fat, fibre, acidity or irritants.

B26-11 Frozen Strawberry Yogurt remains accepted and deferred under its B26
identity and vector `I/C/I/C/I/C/I/I/I`; it was not renumbered or imported.
With no accepted B27 candidates, the deferred queue contains only B26-11.

## Projections

### A. B27 accepted-only

- recipes **74**, compatibility **666**;
- categories main/breakfast/soup/side/dessert/snack/drink/bakery =
  **21/12/10/10/6/5/7/3**;
- vegetarian/chicken/fish = **56/9/9**;
- mains vegetarian/chicken/fish = **5/8/8**;
- vegetarian-main legume/tofu/egg/grain = **2/1/1/1**;
- №5п `C` change **+0**; flare `C` change **+0**.

### B. Combined deferred queue

Possible future Production Batch 25 with B26-11 plus accepted B27 currently
means **B26-11 only**. This is not live production:

- recipes **75**, compatibility **675**;
- categories **21/12/10/10/7/5/7/3**;
- vegetarian/chicken/fish **57/9/9**;
- mains **5/8/8**; vegetarian-main subtypes **2/1/1/1**;
- №5п `C` change **+0**; flare `C` change **+0**.

Product/source totals must be reconciled during an authorized import.

## Recommendation

Do not start Production Batch 25 merely for one ordinary deferred dessert
that closes neither target gap. Continue research only after obtaining a new
quantitative primary source, ideally an adult hospital low-fat pancreatic or
acute low-residue manual that fixes every seasoning, stock concentration,
incorporated liquid and yield. Direct institutional dietetics requests are
more promising than another broad public-web sweep.

Production remains 74/209/69/666. No production file, schema, marker, key,
application code or test was changed.
