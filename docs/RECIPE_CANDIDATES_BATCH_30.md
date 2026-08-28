# DIETA26 — кандидати рецептів, Batch 30

Дата аудиту: 2026-08-28. Це один bounded research-only і documentation-only
пошук institutional recipes, що можуть увійти лише за medical gate
`№5п = C OR UC flare = C`. Production Batch 25 не розпочато; production data,
compatibility, code і tests не змінено.

## Baseline і scope

Live baseline: 74 recipes / 209 products / 69 recipe sources / 666
compatibility; categories у порядку `main / breakfast / soup / side / dessert /
snack / drink / bakery` = `21/12/10/10/6/5/7/3`; types vegetarian/chicken/fish
= `56/9/9`. Live marker — `production-catalog-2026-07-30-batch-24`, schema
`v1`, key `dieta26.shopping.v1`.

Пошук обмежено трьома families: A plain lean chicken, B refined cereal cooked
in water, C smooth peeled vegetable preparation. Query totals A/B/C = 3/3/5;
raw-lead totals A/B/C = 0/0/1. Не переносилися unused slots і не послаблювалися
source, identity, adult, formula, yield, process/safety, duplicate або medical
gates.

`B26-11 Frozen Strawberry Yogurt` із vector `I/C/I/C/I/C/I/I/I` збережено як
єдиний pre-Batch-30 deferred recipe і не переоцінювалося. `B28-01 Farina`
permanently retired, його ID не перевикористано; він не входить до candidates,
queue, totals або projections.

## Raw-lead register

| Raw lead | Family | Canonical identity and source | Access/query | Ordered gate result | Final disposition |
| --- | --- | --- | --- | --- | --- |
| R30-L01 | C | `Sweet Potato and Carrot Puree`; Spectrum Health Culinary Medicine / Health Meets Food; [canonical PDF](https://assets.contentstack.io/v3/assets/blt7b132cfc09cf5e18/bltf6444cc5e24ef654/Sweet_Potato_and_Carrot_Puree.pdf) | 2026-08-28 / Q30-08 | source, identity, adult, formula, yield, process/safety, duplicate pass; №5п C / flare C | `B30-01`; accept |

Family totals: A = 0, B = 0, C = 1; total = 1. Raw ID sequence is complete:
`{R30-L01}`.

## Funnel and exact pass sets

Numeric funnel in mandatory order:

`raw 1 → source 1 → identity 1 → adult 1 → formula 1 → yield 1 → process/safety 1 → duplicate 1 = medical denominator 1 → medical OR pass 1 = final 1`.

- raw/source/identity/adult/formula/yield/process/duplicate/medical denominator
  and medical OR pass: `{R30-L01}` at every stage;
- №5п C set: `{R30-L01}`;
- UC flare C set: `{R30-L01}`;
- final mapping: `{R30-L01 → B30-01}`;
- final candidate set: `{B30-01}`.

Excluded raw set and every primary-blocker set are empty. Partition arithmetic:
`source 0 + identity 0 + adult 0 + formula 0 + yield 0 + process/safety 0 +
duplicate 0 + medical OR failure 0 = 0 excluded`; `0 excluded + 1 final = 1
raw`.

## Final candidate register

### B30-01 — Sweet Potato and Carrot Puree

- decision: **accept**;
- primary decision reason: complete source-original institutional formula,
  exact 8 × 1/2-cup yield, deterministic water-cook/blend process, no
  duplicate, and the published peeled, fat-free, dairy-free smooth formula
  passes both target medical screens;
- publisher/source identity: Spectrum Health Culinary Medicine; recipe card
  credits Health Meets Food and carries `© Spectrum Health 09.2018`;
- category/type: `side` / vegetarian;
- exact formula: 1 1/2 pounds sweet potatoes, peeled and cut into small cubes;
  1 cup carrots, washed, peeled and sliced into coins; 1/4 cup water. The 3
  quarts boiling water used to cook and then strain the vegetables are process
  water, not a consumed formula ingredient;
- exact yield: 8 servings, 1/2 cup each;
- exact process in concise paraphrase: boil the process water; cook carrots for
  about 10 minutes or to fork-tender, remove; cook sweet potatoes in boiling
  water for 10 minutes, strain and combine; blend with the measured 1/4 cup
  water until smooth; serve warm;
- preservation rule: no seasoning, fat, dairy, stock, garnish, alternative
  vegetable or unmeasured liquid is added or implied.

Decision totals: **1 accept / 0 hold / 0 reject**. Only this accept enters the
deferred-import projections. No production recipe or compatibility record is
created here.

## Compatibility summary

Standard order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / UC flare / UC
remission.

`B30-01 = C/C/C/C/I/C/C/C/C`.

The complete rationale and `1 × 9 = 9` matrix are in
`docs/RECIPE_COMPATIBILITY_AUDIT_BATCH_30.md`.

## Batch 30-only projection

Let `A = 1` accepted Batch 30 candidate. This projection starts from live
production and adds only B30-01; it is not live production.

- recipes: `74 + A = 75`;
- compatibility: `666 + 9A = 675`;
- categories: `21/12/10/11/6/5/7/3` (side +1; sum 75);
- types: vegetarian/chicken/fish = `57/9/9` (sum 75);
- C/I/N:

| Profile | C | I | N | Sum |
| --- | ---: | ---: | ---: | ---: |
| №4 | 11 | 29 | 35 | 75 |
| №5 | 26 | 39 | 10 | 75 |
| №5п | 8 | 31 | 36 | 75 |
| №8 | 40 | 29 | 6 | 75 |
| №9 | 19 | 45 | 11 | 75 |
| №10 | 40 | 18 | 17 | 75 |
| №12 | 17 | 37 | 21 | 75 |
| UC flare | 10 | 26 | 39 | 75 |
| UC remission | 15 | 60 | 0 | 75 |

Column totals: C = 186, I = 314, N = 175; `186+314+175 = 675 = 75×9`.
Products and recipe-source totals are intentionally not projected: exact
deduplicated production mappings are outside this docs-only audit and were not
proved.

## Combined deferred projection

This projection includes exactly existing deferred `B26-11` and accepted
`B30-01`. It excludes retired `B28-01`, all holds/rejects (none in Batch 30),
and all earlier-gate/medical failures (none registered in Batch 30).

- recipes: `75 + A = 76`;
- compatibility: `675 + 9A = 684`;
- categories: `21/12/10/11/7/5/7/3` (sum 76);
- types: vegetarian/chicken/fish = `58/9/9` (sum 76);
- C/I/N, starting exactly from the documented B26-11-only projection:

| Profile | C | I | N | Sum |
| --- | ---: | ---: | ---: | ---: |
| №4 | 11 | 30 | 35 | 76 |
| №5 | 27 | 39 | 10 | 76 |
| №5п | 8 | 32 | 36 | 76 |
| №8 | 41 | 29 | 6 | 76 |
| №9 | 19 | 46 | 11 | 76 |
| №10 | 41 | 18 | 17 | 76 |
| №12 | 17 | 38 | 21 | 76 |
| UC flare | 10 | 27 | 39 | 76 |
| UC remission | 15 | 61 | 0 | 76 |

Column totals: C = 189, I = 320, N = 175; `189+320+175 = 684 = 76×9`.
Products and recipe-source totals again are intentionally not projected.

Live production remains exactly 74 recipes / 209 products / 69 recipe sources
/ 666 compatibility records. Neither projection authorizes import.
