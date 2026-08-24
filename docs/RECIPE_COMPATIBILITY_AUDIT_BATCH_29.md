# Compatibility Audit — Research Recipe Batch 29

Дата: **2026-08-24**. Research-only; live compatibility не змінено. C =
compatible as published, I = individual tolerance, N = not compatible. Target
entry rule: `№5п C OR UC flare C`.

## Medically screened subset

**Denominator: 0 leads.** Formula gate мав порожню множину, тому жоден lead не
дійшов до duplicate gate і медичного screening. Всі `R29-L01`–`R29-L20`
записані як `medical screen: not performed — failed earlier gate`; їм не
вигадано C/I/N або Indeterminate.

IDs by primary earlier failure gate:

- source policy: `R29-L01`, `R29-L03`, `R29-L12`, `R29-L20`;
- canonical identity: `R29-L02`, `R29-L04`–`R29-L07`, `R29-L09`,
  `R29-L11`, `R29-L17`;
- adult applicability: `R29-L16`, `R29-L19`;
- formula completeness: `R29-L08`, `R29-L10`, `R29-L13`–`R29-L15`, `R29-L18`.

## №5п × UC-flare cross-tab

Cross-tab охоплює тільки medically screened subset, denominator **0**.

| №5п \ UC flare | C | I | N | Total |
| --- | ---: | ---: | ---: | ---: |
| C | 0 | 0 | 0 | 0 |
| I | 0 | 0 | 0 | 0 |
| N | 0 | 0 | 0 | 0 |
| **Total** | **0** | **0** | **0** | **0** |

Medical OR-pass IDs: **∅**.

## Full final-candidate N × 9 matrix

Order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / UC flare / UC remission.

| ID | №4 | №5 | №5п | №8 | №9 | №10 | №12 | UC flare | UC remission |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | — | — | — | — |

`N = 0`; `0 × 9 = 0` compatibility cells. Final C/I/N totals = `0/0/0`.
Нульовий рядок не є candidate і не додає compatibility record.

## Compatibility reasoning

Медичне reasoning не виконувалося для incomplete leads: правильна структура
потенційно сприятливого блюда не компенсує відсутню mandatory formula,
recipe-specific yield, deterministic process або adult applicability. Це
запобігає перенесенню medical analogies на невідомий продукт чи recipe branch.

## Projection A — Batch 29 only (non-live)

Accepted B29 candidates = 0; отже projection тотожна live baseline.

- recipes **74**; products **209**; recipe sources **69**; compatibility
  **666 = 74 × 9**;
- categories main/breakfast/soup/side/dessert/snack/drink/bakery =
  **21/12/10/10/6/5/7/3** (sum 74);
- vegetarian/chicken/fish = **56/9/9** (sum 74).

| Profile | C | I | N | Sum |
| --- | ---: | ---: | ---: | ---: |
| №4 | 10 | 29 | 35 | 74 |
| №5 | 25 | 39 | 10 | 74 |
| №5п | 7 | 31 | 36 | 74 |
| №8 | 39 | 29 | 6 | 74 |
| №9 | 19 | 44 | 11 | 74 |
| №10 | 39 | 18 | 17 | 74 |
| №12 | 16 | 37 | 21 | 74 |
| UC flare | 9 | 26 | 39 | 74 |
| UC remission | 14 | 60 | 0 | 74 |

## Projection B — combined deferred queue (non-live)

Queue = лише B26-11 plus zero accepted B29. Former B28-01, raw leads, holds
і rejects виключені.

- recipes **75**; compatibility **675 = 75 × 9**;
- categories **21/12/10/10/7/5/7/3** (sum 75);
- vegetarian/chicken/fish **57/9/9** (sum 75).

| Profile | Baseline | B26-11 | Queue C/I/N | Sum |
| --- | --- | --- | --- | ---: |
| №4 | 10/29/35 | I | 10/30/35 | 75 |
| №5 | 25/39/10 | C | 26/39/10 | 75 |
| №5п | 7/31/36 | I | 7/32/36 | 75 |
| №8 | 39/29/6 | C | 40/29/6 | 75 |
| №9 | 19/44/11 | I | 19/45/11 | 75 |
| №10 | 39/18/17 | C | 40/18/17 | 75 |
| №12 | 16/37/21 | I | 16/38/21 | 75 |
| UC flare | 9/26/39 | I | 9/27/39 | 75 |
| UC remission | 14/60/0 | I | 14/61/0 | 75 |

## Arithmetic reconciliation

- Raw exclusions: `4 + 8 + 2 + 6 = 20`.
- Funnel: `20 → 16 → 8 → 6 → 0 → 0 → 0 → 0 → 0 → 0 → 0`.
- Final matrix: `0 × 9 = 0`; Batch 29 records: `666 + 0 = 666`.
- Deferred queue: `74 + 1 + 0 = 75`; `666 + 9 + 0 = 675`.
- Every category, type and profile row equals its projected recipe count.

Live production remains 74/209/69/666 with marker
`production-catalog-2026-07-30-batch-24`, schema v1 and
`dieta26.shopping.v1`. Production Batch 25 was not started.
