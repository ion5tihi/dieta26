# Compatibility Audit — Research Recipe Batch 27 correction

Дата корекції: **2026-08-13**. Research-only; production compatibility не змінено. Meanings: `C` compatible as published, `I` individual tolerance, `N` not recommended. The target gate is OR: `№5п = C OR UC flare = C`.

## Raw-lead target cross-tab

Rows are №5п; columns are UC flare. This table is derived from the complete 40-row ledger in `RECIPE_SOURCE_AUDIT_BATCH_27.md`.

| №5п \ UC flare | C | I | N | indeterminate | Row sum |
| --- | ---: | ---: | ---: | ---: | ---: |
| C | 0 | 0 | 0 | 0 | 0 |
| I | 0 | 11 | 1 | 0 | 12 |
| N | 0 | 2 | 20 | 0 | 22 |
| indeterminate | 0 | 0 | 0 | 6 | 6 |
| **Column sum** | **0** | **13** | **21** | **6** | **40** |

OR reconciliation: **0 pass / 34 fail / 6 unresolved**. OR passes excluded by evidence/formula failure: **0**. OR passes excluded as duplicates: **0**. Raw leads entering final B27: **0**.

## Complete final candidate matrix

Order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / UC flare / UC remission.

| ID | №4 | №5 | №5п | №8 | №9 | №10 | №12 | Flare | Remission |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — |

Machine-verifiable size: **0 candidate rows × 9 = 0 decisions**. Totals: **0 C / 0 I / 0 N**; `0+0+0=0`. Final decisions: **0 accept / 0 hold / 0 reject**.

## A. B27 accepted-only projection

| Profile | C | I | N | Sum | Delta C |
| --- | ---: | ---: | ---: | ---: | ---: |
| №4 | 10 | 29 | 35 | 74 | 0 |
| №5 | 25 | 39 | 10 | 74 | 0 |
| №5п | 7 | 31 | 36 | 74 | 0 |
| №8 | 39 | 29 | 6 | 74 | 0 |
| №9 | 19 | 44 | 11 | 74 | 0 |
| №10 | 39 | 18 | 17 | 74 | 0 |
| №12 | 16 | 37 | 21 | 74 | 0 |
| UC flare | 9 | 26 | 39 | 74 | 0 |
| UC remission | 14 | 60 | 0 | 74 | 0 |

Reconciliation: `74+0=74`; `666+(0×9)=666=74×9`. Categories **21/12/10/10/6/5/7/3** sum 74; types **56/9/9** sum 74; mains **5/8/8** sum 21; vegetarian-main subtypes **2/1/1/1** sum 5.

## B. Combined deferred-queue projection

Queue = B26-11 plus zero accepted B27. B26-11 is vegetarian dessert, vector `I/C/I/C/I/C/I/I/I`.

| Profile | Baseline C/I/N | B26-11 | Queue C/I/N | Sum | Delta C |
| --- | --- | --- | --- | ---: | ---: |
| №4 | 10/29/35 | I | 10/30/35 | 75 | 0 |
| №5 | 25/39/10 | C | 26/39/10 | 75 | +1 |
| №5п | 7/31/36 | I | 7/32/36 | 75 | 0 |
| №8 | 39/29/6 | C | 40/29/6 | 75 | +1 |
| №9 | 19/44/11 | I | 19/45/11 | 75 | 0 |
| №10 | 39/18/17 | C | 40/18/17 | 75 | +1 |
| №12 | 16/37/21 | I | 16/38/21 | 75 | 0 |
| UC flare | 9/26/39 | I | 9/27/39 | 75 | 0 |
| UC remission | 14/60/0 | I | 14/61/0 | 75 | 0 |

Reconciliation: `74+1+0=75`; `666+9+0=675=75×9`. Categories **21/12/10/10/7/5/7/3** sum 75; types **57/9/9** sum 75; mains **5/8/8**; subtypes **2/1/1/1**. B26-11 contributes **3 C / 6 I / 0 N**. This projection is not live production.

## Conclusion

The corrected evidence supports zero final candidates: no known lead has `C` for either target, while six medically indeterminate leads fail the independent evidence gate. Production remains 74 recipes / 209 products / 69 sources / 666 records.
