# DIETA26 — compatibility audit Recipe Batch 20

Дата аудиту: 2026-07-28; виправлено 2026-07-28 після duplicate re-audit.
Corrected scope has no accepted candidate. B20-01 is an exact production
duplicate, and B20-13 is a branched hold that is not medically promising for
the two critical profiles. Жодному hold/reject candidate не присвоюється
удавано точний prospective vector.

## Метод і governing evidence

Канонічний порядок: №4, №5, №5п, №8, №9, №10, №12, НЯК-загострення,
НЯК-ремісія. Exact enum values: `compatible`, `individual_tolerance`,
`not_compatible`; `compatible_with_adaptation` не застосовується, бо batch не
створює adaptations.

The table below preserves the invalid Batch 20 prospective assessment solely as
audit evidence; it is not an accepted-candidate matrix and cannot be transferred
to production. Optional pepper і coriander were omitted exactly as allowed by
source; 100 g lower-fat soft cheese, large onion, canonical 8 carrots (about
500 g) and 1.2 L reduced-salt vegetable stock remain.
Governing project evidence: `mnau-dietology-2023` і
`nuph-therapeutical-nutrition` для historical profiles;
`espen-pancreatitis-2024` + `moz-instruction-931` для №5п;
`ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` і
`stanford-low-fiber-diet` для IBD.

## B20-01 — Easy Carrot Soup (invalid prospective audit retained)

На одну з чотирьох порцій припадає близько 125 g cooked carrot, 1/4 large
onion, 300 ml reduced-salt vegetable stock і 25 g lower-fat soft cheese.
Published nutrition per serving: 100 kcal, 2.1 g fat, 13.2 g carbohydrate,
11.4 g sugars, 4.9 g fibre, 4.6 g protein і 1 g salt. Vegetables are simmered
tender and the soup is puréed smooth; no frying, seeds, whole grains or spice
remain in the fixed branch.

| Profile | Status | Profile-specific rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Smooth purée and tender vegetables help mechanically, але onion, 4.9 g fibre and soft cheese prevent unconditional historical bowel-sparing C. |
| №5 | `individual_tolerance` | Boiling, low fat and no browning fit the cooking direction, але onion, dairy and the concentrated carrot portion remain tolerance determinants. |
| №5п | `individual_tolerance` | The low-fat smooth method helps after oral feeding is allowed, але 4.9 g fibre, onion, dairy and commercial vegetable stock are less neutral than the current plain polenta/rice C formulas. |
| №8 | `compatible` | Fixed 100-kcal portion, 2.1 g fat, lower-fat cheese and no frying provide a reproducible light soup without imposing a personal weight-loss target. |
| №9 | `individual_tolerance` | No added sugar is required, але 11.4 g total sugars and 13.2 g carbohydrate still require meal and glucose context. |
| №10 | `not_compatible` | Published 1 g salt per serving is a material sodium load for an unconditional historical cardiovascular C. |
| №12 | `individual_tolerance` | Warm smooth texture and absence of pepper help, але onion and concentrated vegetable flavour are not universally neutral. |
| НЯК — загострення | `individual_tolerance` | Peeling is not specified, and blending does not remove 4.9 g fibre; onion, dairy and stock remain individual flare determinants despite the smooth texture. |
| НЯК — ремісія | `individual_tolerance` | Cooked carrots and smooth texture may fit a varied diet, while onion, dairy and fibre tolerance remain individual. |

Vector: **I/I/I/C/I/N/I/I/I**. Coverage: **9/9**; C/I/N = **1/7/1**.

Decision correction: **`reject`** — exact duplicate of an existing production
recipe already imported through Batch 02. This vector is not a corrected view
of the existing production recipe and creates no accepted prospective matrix.

## Existing production discrepancy — deferred, not resolved

Production `recipe-easy-carrot-soup-nhs` stores carrots as exact 500 g and has
vector **N/I/N/C/I/C/I/N/I**. The source says 8 carrots, about 500 g, and the
invalid Batch 20 vector above is **I/I/I/C/I/N/I/I/I**. Neither vector may be
silently substituted for the other. This task does not determine which vector
is correct, authorize a recipe repair or authorize compatibility changes. A
future dedicated re-audit must inspect original Batch 02 evidence, current
profile methodology, the canonical source and production data.

## B20-13 audit boundary

Creamy Potato Leek Soup remains `hold` because mandatory fat and garlic
identities branch. Its leeks, garlic, milk and only fairly smooth texture also
do not make the unchanged formula a promising unconditional candidate for №5п
or НЯК-загострення. It therefore receives no 9-profile vector and closes
neither compatible-soup gap; `individual_tolerance` is not counted as gap
closure.

## Critical-gap result and transfer rule

Corrected Batch 20 has **0 accepted candidates** and therefore no transferable
prospective matrix. It finds no fixed original-source soup compatible for both
critical profiles, or compatible for either while the other is only
`individual_tolerance`. Production Batch 20 remains blocked. Research-only
production state remains 54 recipes and 486/486 compatibility cells.
