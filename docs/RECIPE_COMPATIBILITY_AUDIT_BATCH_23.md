# DIETA26 — compatibility audit Recipe Candidate Batch 23

Дата: 2026-07-29. Canonical order:
№4 / №5 / №5п / №8 / №9 / №10 / №12 / НЯК-загострення /
НЯК-ремісія. Enum values: `compatible` (C), `individual_tolerance` (I),
`not_compatible` (N).

Жодного accept немає, тому жоден prospective C не закриває production gap.
Згідно з task rule нижче аудитуються лише holds із fixed composition і
blocker, що не впливає на неї. B23-02/07 не отримують vector через
невирішену product identity; rejects B23-03/04/10 також не аудитуються.

## Зведення

| ID | Vector | №5п | Flare | Prospective gap if source fixed | Production 22 |
| --- | --- | --- | --- | --- | --- |
| B23-01 | I/C/C/C/C/I/C/C/C | C | C | `main` for both | not eligible: prep time blocker |
| B23-05 | I/C/C/C/I/I/C/I/C | C | I | `soup` for №5п only | not eligible: prep time blocker |
| B23-06 | I/I/I/C/C/I/I/C/C | I | C | `soup` for flare only | not eligible: prep time blocker |
| B23-08 | C/C/C/C/I/C/C/C/C | C | C | `breakfast` for flare; №5п already has breakfast C | not eligible: cook time blocker |
| B23-09 | C/C/C/C/I/C/C/C/C | C | C | `breakfast` for flare; №5п already has breakfast C | not eligible: cook time blocker |
| B23-11 | C/C/C/C/I/C/C/C/C | C | C | no missing category (`side`) | not eligible: time metadata blocker |
| B23-12 | C/C/C/C/I/C/C/C/C | C | C | no missing category (`side`) | not eligible: cooking specification blocker |

## B23-01 — Steamed Cod

Published portion is 2 lb cod divided into 6 (about 151 g before cooking),
with 1/6 tsp salt per serving; pressure-steamed in water, no fat, coating,
acid, spice or garnish. Vector: **I/C/C/C/C/I/C/C/C**.

| Profile | Result | Controlling rationale |
| --- | --- | --- |
| №4 | I | Lean fish and steam are gentle, but ~151 g fish is a substantial protein portion requiring individual renal-plan fit. |
| №5 | C | Lean cod, moist steam, no frying/fat/spice; intact tender fillet. |
| №5п | C | Lean white fish, water steam and no added fat/fibre/acid meet the strict preparation path. |
| №8 | C | No frying or added fat; lean protein portion is defined. |
| №9 | C | No carbohydrate or added sugar; fixed portion. |
| №10 | I | Salt is measured but fish plus added sodium requires individual sodium target review. |
| №12 | C | Moist lean fish without extractive sauce, spice or frying. |
| НЯК — загострення | C | Zero plant fibre, soft moist lean protein, no dairy/fat/spice; no remission assumption. |
| НЯК — ремісія | C | Same gentle formula has no identified remission blocker. |

Prospectively it would close `main` for both critical profiles, but **closes
nothing now** because the source lacks required prep metadata.

## B23-05 — Arrowroot Gruel

One-person formula: 1 tbsp arrowroot, 1 saltspoon salt, scant 1 tsp sugar, 1
cup hot + 2 tbsp cold water, 1 cup milk; boiled, milk-heated, then strained.
Vector: **I/C/C/C/I/I/C/I/C**.

| Profile | Result | Controlling rationale |
| --- | --- | --- |
| №4 | I | Large milk volume plus undefined historical saltspoon needs individual protein/mineral/sodium fit. |
| №5 | C | Strained smooth starch, boiled method, modest sugar and no fat/spice. |
| №5п | C | Fine nearly pure starch, complete straining and no added fat/coarse fibre; milk amount is fixed. |
| №8 | C | No frying or added fat; milk is the only intrinsic fat source. |
| №9 | I | Scant teaspoon sugar and milk carbohydrate require individual glucose-plan fit. |
| №10 | I | Exact historical saltspoon is source-faithful but not numerically comparable to current sodium threshold without invention. |
| №12 | C | Warm strained soft food without strong seasoning or crust. |
| НЯК — загострення | I | Fibre/texture are favourable, but a full cup of milk can be symptom-dependent in acute flare. |
| НЯК — ремісія | C | Strained low-residue texture and fixed mild ingredients have no general remission exclusion. |

It could close №5п `soup`, but does not close the flare soup gap and closes no
production gap while on hold.

## B23-06 — Oyster-Tea No. 1

One-person formula: 8 fresh oysters, 1 cup water and 1/2 saltspoon salt;
simmered 5 min and fully strained. Optional toast/cracker is excluded by the
source. Vector: **I/I/I/C/C/I/I/C/C**.

| Profile | Result | Controlling rationale |
| --- | --- | --- |
| №4 | I | Eight oysters create a concentrated shellfish/mineral portion requiring individual renal-plan fit. |
| №5 | I | Complete straining is gentle, but oyster extractives make unconditional compatibility unsupported. |
| №5п | I | No fat/fibre is favourable, yet a concentrated shellfish decoction is an extractive liquid rather than plain lean protein. |
| №8 | C | No frying or added fat. |
| №9 | C | No carbohydrate or sugar addition. |
| №10 | I | Oysters have intrinsic sodium and the source adds salt, so sodium fit is individual. |
| №12 | I | Concentrated seafood extractives prevent unconditional C despite the smooth liquid texture. |
| НЯК — загострення | C | Fully strained, fibre-free liquid with no dairy, fat, allium or garnish. |
| НЯК — ремісія | C | No identified remission blocker. |

It would close flare `soup` only, but closes nothing while the exact prep-time
field is unsupported.

## B23-08 — Quick Grits

Four servings: 1 cup Quick Grits + 4 cups water; optional salt and all serving
suggestions excluded exactly as optional. Covered 5–7 min to thickened.
Vector: **C/C/C/C/I/C/C/C/C**.

| Profile | Result | Controlling rationale |
| --- | --- | --- |
| №4 | C | Water-only refined hominy, no added sodium/fat, defined 1/4-cup dry cereal portion. |
| №5 | C | Smooth boiled cereal without fat, acid or seasoning. |
| №5п | C | Fine water-cooked starch and thick smooth endpoint mirror the established safe plain-polenta logic. |
| №8 | C | No added fat or frying. |
| №9 | I | Unsweetened formula is favourable, but the refined-corn starch portion still requires individual carbohydrate-plan fit. |
| №10 | C | Optional salt excluded by source; water-only formula has no sodium addition. |
| №12 | C | Soft warm cereal without irritant seasoning. |
| НЯК — загострення | C | Smooth refined cereal, no dairy, fat, coarse fibre, seeds or garnish. |
| НЯК — ремісія | C | No remission blocker. |

It would add flare C-`breakfast`, but not until the owner supplies one exact
cook duration. It is not a production duplicate of Basic Polenta: hominy quick
grits are a separately specified processed product and method.

## B23-09 — Old Fashioned Standard Grits

Four servings: 1 cup Old Fashioned Standard Grits + 4 cups water; optional
salt excluded. Covered 15–20 min to thickened. Vector:
**C/C/C/C/I/C/C/C/C**.

The nine rationales are the same ingredient-level controls as B23-08:
water-only refined hominy, no sodium/fat/sugar/dairy/acid/spice, smooth
thickened endpoint and fixed 1/4-cup dry portion. Therefore №4, №5, №5п, №8, №10, №12, flare and remission are C; №9 is I because the refined-corn starch portion requires individual carbohydrate-plan fit. The different product class and
15–20-minute process preserve a unique identity; the unresolved exact minute
keeps it out of production. Prospectively it would add flare C-`breakfast`.

## B23-11 — Boiled Potatoes

Per serving: 1.5 medium potatoes from a formula of 3 peeled, quartered potatoes
and 1 litre water; boiled then simmered until soft, drained; no salt or fat.
Vector: **C/C/C/C/I/C/C/C/C**.

| Profile | Result | Controlling rationale |
| --- | --- | --- |
| №4 | C | Plain peeled starch with no salt, dairy or protein addition. |
| №5 | C | Soft boiled quarters, no frying/fat/spice. |
| №5п | C | Peeled, water-cooked and soft; no coarse skin, added fat or seasoning. |
| №8 | C | Fat-free method. |
| №9 | I | The plain formula avoids sugar, but 1.5 medium potatoes per serving require individual carbohydrate-plan fit. |
| №10 | C | No added sodium. |
| №12 | C | Soft moist side without crust or spice. |
| НЯК — загострення | C | Skin explicitly removed; soft low-residue texture and no dairy/fat. |
| НЯК — ремісія | C | No identified blocker. |

It adds no missing category because both critical profiles already have C
`side`; approximate/ranged time keeps it on hold.

## B23-12 — Pasta

Per two servings: 1 cup dry pasta + 3 cups water, boiled uncovered to tender
and drained. Sauce is not formula. Vector: **C/C/C/C/I/C/C/C/C**.

| Profile | Result | Controlling rationale |
| --- | --- | --- |
| №4 | C | Plain refined pasta and water, no sodium/protein-rich sauce. |
| №5 | C | Tender boiled starch without fat, acid or seasoning. |
| №5п | C | Defined refined pasta, boiled to tender, with no fibre-rich or fatty addition. |
| №8 | C | No added fat. |
| №9 | I | The formula is unsweetened, but the refined-pasta carbohydrate portion requires individual plan fit. |
| №10 | C | No salt or sodium-containing sauce in formula. |
| №12 | C | Tender mild preparation without roasting or spice. |
| НЯК — загострення | C | Refined, tender, sauce-free pasta has no coarse fibre/dairy/fat/seasoning. |
| НЯК — ремісія | C | No remission exclusion. |

It adds no missing category and remains on hold because source defers exact
cook time to brand packaging.

## Critical result

Prospective fixed-composition holds contain six №5п C results and six flare
C results, but **accepted unconditional C added = 0** for each critical
profile. Therefore gaps closed = none; gaps remaining are №5п `soup`/`main`
and flare `soup`/`breakfast`/`main`. Future Production Batch 22 eligibility =
**none**. Turning a hold into an accept requires new canonical source evidence,
not a Codex-selected time, product substitution or methodology change.
