# DIETA26 — аудит сумісності рецептів, Batch 30

Дата: 2026-08-28. Це prospective docs-only classification, не production
records і не автоматично згенерована медична рекомендація. Оцінено лише
source-original formula/process/yield; жодної adaptation не припущено.

## Medical denominator and OR gate

Gates 1–7 пройшов рівно `M = {R30-L01}`. Жоден earlier-gate failure не
отримував медичної класифікації.

- exact №5п C set: `{R30-L01}`;
- exact UC flare C set: `{R30-L01}`;
- exact medical OR-pass set: `{R30-L01}`;
- final mapping/set: `R30-L01 → B30-01`; `{B30-01}`.

№5п/UC-flare cross-tab:

| | UC flare C | UC flare non-C | Row total |
| --- | ---: | ---: | ---: |
| №5п C | 1 | 0 | 1 |
| №5п non-C | 0 | 0 | 0 |
| Column total | 1 | 0 | 1 |

Denominator = 1; cross-tab sum = 1; OR pass = `1+0+0 = 1`; OR fail = 0.

## Complete final-candidate matrix

Standard order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / UC flare / UC
remission.

| Candidate | №4 | №5 | №5п | №8 | №9 | №10 | №12 | UC flare | UC remission |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B30-01 Sweet Potato and Carrot Puree | C | C | C | C | I | C | C | C | C |

Vector: `B30-01 = C/C/C/C/I/C/C/C/C`.

Matrix dimensions: `1 × 9 = 9` cells. Row check: B30-01 has `8 C + 1 I + 0
N = 9`. Column checks: eight profile columns have `1 C`; №9 has `1 I`; each
column sum is 1. Matrix totals: **8 C / 1 I / 0 N**, and `8+1+0 = 9`.

## Classification rationales

The source formula is 1 1/2 lb peeled sweet potato + 1 cup peeled carrot + 1/4
cup incorporated water, cooked in discarded process water, blended smooth and
served warm as 8 × 1/2-cup portions. Source nutrition per portion is 70 kcal,
0 g fat, 55 mg sodium, 17 g carbohydrate, 3 g fibre and 5 g sugars.

- **№4 — C:** both vegetables are peeled, boiled and blended to a smooth,
  mechanically gentle texture; no dairy, fat, spice, skin or seed remains.
- **№5 — C:** moist boiling and smooth purée avoid frying/browning; the closed
  formula has no added fat, hot seasoning or heavy sauce.
- **№5п — C:** the exact neutral water-cooked formula matches the audited
  peeled-root blueprint: soft smooth endpoint, measured portion, no added fat,
  dairy, acid, allium, stock or seasoning. This is a prospective compatibility
  label, not an instruction for acute symptoms or oral-feeding timing.
- **№8 — C:** the fixed 1/2-cup serving has no added fat or sugar and uses a
  simple moist process; no personal weight target is inferred.
- **№9 — I:** 17 g carbohydrate and 5 g intrinsic sugars per serving require
  individual meal/medical context; the project does not assign carbohydrate,
  glucose or medication targets.
- **№10 — C:** source reports 55 mg sodium and 0 g fat per portion, with no
  added salt or concentrated stock; no personal sodium/fluid target is
  inferred.
- **№12 — C:** warm smooth boiled vegetables without spice or stimulant
  ingredient fit the simple historical preparation determinant; this remains
  a historical label only.
- **UC flare — C:** both roots are peeled, fully cooked and blended smooth; the
  exact portion has no skin, seed, dairy, fat, acid, allium or garnish. The
  classification follows the project’s audited peeled-root blueprint while
  preserving that fibre amount and symptom tolerance are contextual.
- **UC remission — C:** the simple fully cooked vegetables have no structural
  blocker for the broader remission profile; individual response and gradual
  variety remain outside the recipe label.

## Per-profile Batch 30 addition

| Profile | Added C | Added I | Added N | Sum |
| --- | ---: | ---: | ---: | ---: |
| №4 | 1 | 0 | 0 | 1 |
| №5 | 1 | 0 | 0 | 1 |
| №5п | 1 | 0 | 0 | 1 |
| №8 | 1 | 0 | 0 | 1 |
| №9 | 0 | 1 | 0 | 1 |
| №10 | 1 | 0 | 0 | 1 |
| №12 | 1 | 0 | 0 | 1 |
| UC flare | 1 | 0 | 0 | 1 |
| UC remission | 1 | 0 | 0 | 1 |

Column totals across the addition: C = 8, I = 1, N = 0;
`8+1+0 = 9 = 1 candidate × 9 profiles`.

## Batch 30-only projected C/I/N

Only accepted B30-01 is added to the unchanged live baseline.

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

Totals: C/I/N = `186/314/175`; `186+314+175 = 675 = 75×9`.

## Combined deferred projected C/I/N

This includes exactly B26-11 (`I/C/I/C/I/C/I/I/I`) and accepted B30-01.
Retired B28-01, holds, rejects and gate failures are excluded.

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

Totals: C/I/N = `189/320/175`; `189+320+175 = 684 = 76×9`.

Both tables are projections only. Live production remains 74 recipes and 666
compatibility records; no compatibility record was created or changed.
