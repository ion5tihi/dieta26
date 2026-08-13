# Research Recipe Batch 27 — corrected hard pre-screen

Дата корекції: **2026-08-13**. Research-only; production data не змінено. This correction reaudits exactly the original 40 leads. The gate is OR, not AND: `№5п = C OR НЯК-загострення = C`.

## Checkpoint and baseline

Correction starts from clean `master`, `6c07be8be2cd403d8ce144c7e13ea9f8ea53102b`, `docs: research twenty-seventh recipe batch`. Independently confirmed live baseline: 74 recipes / 209 products / 69 recipe sources / 666 compatibility, marker `production-catalog-2026-07-30-batch-24`, schema v1, key `dieta26.shopping.v1`.

## Corrected hard pre-screen

The complete `R27-L01`–`R27-L40` ledger is in `RECIPE_SOURCE_AUDIT_BATCH_27.md`. Results:

- confirmed target OR passes: **0**;
- confirmed target OR failures: **34**;
- unresolved medical gates: **6**, each independently excluded for missing exact identity/formula/yield/process evidence;
- OR passes excluded for evidence/formula failures: **0**;
- OR passes excluded as duplicates: **0**;
- leads entering final B27 audit: **0**.

All four formula-complete UCLH smoothies are exact duplicates of live UCLH recipes, including the required Mango and Banana comparison. AHS Oven Cooked Eggs is a near-duplicate of `recipe-perfect-hard-cooked-egg-medlineplus`; it independently has №5п `I`, flare `I`, OR `fail`. Toshima Steamed Fish with Vegetable Sauce is formula-complete and unique, but its mandatory vegetable/soy sauce makes both target decisions `I`, so OR `fail`.

## Final B27 candidate table

| ID | Title | Source | Category | Yield | Decision | Nine-profile vector |
| --- | --- | --- | --- | --- | --- | --- |
| — | No raw lead passed all hard gates | — | — | — | — | — |

Final count: **0**. Decisions: **0 accept / 0 hold / 0 reject**. No excluded raw lead receives a B27 candidate ID. Therefore the full final matrix is `0 × 9 = 0` decisions and C/I/N totals are `0/0/0`.

## Projections

### A. B27 accepted-only

No accepted B27 candidate exists, so this remains identical to live production:

- recipes **74**; compatibility **666**;
- categories main/breakfast/soup/side/dessert/snack/drink/bakery = **21/12/10/10/6/5/7/3**;
- vegetarian/chicken/fish = **56/9/9**;
- mains vegetarian/chicken/fish = **5/8/8**;
- vegetarian-main legume/tofu/egg/grain = **2/1/1/1**;
- profile totals are reproduced in `RECIPE_COMPATIBILITY_AUDIT_BATCH_27.md`.

### B. Combined deferred queue

This separately projects B26-11 plus zero accepted B27 candidates and is **not live production**. B26-11 is a vegetarian dessert with vector `I/C/I/C/I/C/I/I/I`:

- recipes **75**; compatibility **675**;
- categories **21/12/10/10/7/5/7/3**;
- vegetarian/chicken/fish **57/9/9**;
- mains **5/8/8**; vegetarian-main subtypes **2/1/1/1**.

Products/sources are not projected without import-time identity reconciliation.

## Corrected conclusion and recommendation

The evidence now supports **0 final candidates**, but by a reproducible OR audit: 34 known failures plus 6 unresolved leads independently barred by evidence failure. Do not start Production Batch 25 only for B26-11. The next useful step is to obtain a quantitative primary hospital recipe manual or direct adult low-fat pancreatic/acute low-residue formulas from a dietetics program; do not begin Batch 28 until such evidence exists.

Production remains 74/209/69/666. No production file, code, schema, marker or storage key changed.
