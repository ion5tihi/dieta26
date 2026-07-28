# DIETA26 — compatibility audit Recipe Batch 21

Дата аудиту: 2026-07-28. Scope: three accepted source-original formulas only.
No hold has one medically meaningful fixed formula whose blocker can be ignored:
unit, ingredient, mass/state, process or final-seasoning branches can change the
audited result. Therefore no hold receives a pseudo-exact vector.

## Метод

Canonical order: №4, №5, №5п, №8, №9, №10, №12, НЯК-загострення,
НЯК-ремісія. Exact enum values: `compatible`, `individual_tolerance`,
`not_compatible`. `compatible_with_adaptation` is not used. Governing evidence
is the current project methodology: `mnau-dietology-2023` and
`nuph-therapeutical-nutrition` for historical profiles; `moz-order-931` where
applicable; `espen-pancreatitis-2024` + `moz-instruction-931` for №5п; and
`ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`,
`stanford-low-fiber-diet` for IBD.

Smoothness or a source “low-fiber/bland” label does not itself create C;
blending does not remove fibre, and no ingredient, garnish, stock, dairy,
seasoning, cooking method or portion was substituted.

## B21-01 — Baked Stuffed Chicken with Spinach and Goat Cheese

Per serving: one 6-oz boneless skinless breast, 1/2 oz goat cheese, 1 1/2 oz
spinach, 1/16 cup onion, 1/2 tsp Mrs. Dash and 1 tsp olive oil. Chicken is
browned, then baked to 165°F.

| Profile | Status | Rationale |
| --- | --- | --- |
| №4 | `not_compatible` | Intact browned chicken stuffed with spinach, onion, cheese and seasoning is not a mechanically gentle steamed/puréed formula. |
| №5 | `individual_tolerance` | Lean poultry and measured oil help, but browning, goat cheese, onion and seasoning prevent unconditional C. |
| №5п | `not_compatible` | A 6-oz browned intact breast with cheese, spinach and onion is materially less neutral than current soft low-fat C formulas. |
| №8 | `compatible` | Fixed lean-protein portion, only 1 tsp oil and 1/2 oz cheese form a reproducible moderate-fat main without a weight-loss target. |
| №9 | `compatible` | Formula has no added sugar or starch and a fixed protein portion. |
| №10 | `individual_tolerance` | No salt is added, but sodium of goat cheese and proprietary Mrs. Dash variant is not quantified by the source. |
| №12 | `individual_tolerance` | Onion, proprietary seasoning, browned surface and goat cheese can be stimulating despite the tender interior. |
| НЯК — загострення | `not_compatible` | Intact browned meat, spinach, onion, cheese and seasoning do not support an unconditional active-flare result. |
| НЯК — ремісія | `individual_tolerance` | Lean chicken may fit, while spinach, onion, cheese and seasoning remain individual determinants. |

Vector: **N/I/N/C/C/I/I/N/I**; C/I/N = **2/4/3**. №5п C: no. Flare C:
no. Category-specific critical gap closed: none. Eligible for future Production
Batch 20: **yes**, for catalog variety only.

## B21-02 — Creamy Mashed Potatoes

Per serving: one medium potato cooked in about 1/3 cup half-and-half with skim
milk powder, plus 1/6 tsp salt, about 1/24 tsp pepper and about 1/12 cup cheddar.
Published per serving: 300 kcal, 12 g fat (7 g saturated), 40 g carbohydrate,
2 g fibre, 10 g protein and 450 mg sodium.

| Profile | Status | Rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Smooth mash helps mechanically, but concentrated dairy, 2 g fibre and pepper require tolerance. |
| №5 | `not_compatible` | Half-and-half, milk powder, cheddar and 7 g saturated fat per serving make the original formula too rich for unconditional C. |
| №5п | `not_compatible` | High-fat dairy and cheese are incompatible with the conservative low-fat critical baseline despite smooth texture. |
| №8 | `not_compatible` | A 300-kcal side with cream, cheese and 12 g fat is not an unconditional light-energy result. |
| №9 | `individual_tolerance` | Fixed 40 g carbohydrate is known, but the concentrated potato portion needs meal/glucose context. |
| №10 | `not_compatible` | 450 mg sodium plus 7 g saturated fat per side serving blocks unconditional cardiovascular C. |
| №12 | `individual_tolerance` | Soft warm texture helps, but pepper and rich cheese/cream remain individual stimulants. |
| НЯК — загострення | `individual_tolerance` | Peeled smooth potato is low-residue in texture, but substantial dairy/fat and 2 g fibre prevent unconditional flare C. |
| НЯК — ремісія | `individual_tolerance` | Potato may fit while lactose, high-fat dairy and cheese tolerance remain individual. |

Vector: **I/N/N/N/I/N/I/I/I**; C/I/N = **0/5/4**. №5п C: no. Flare C:
no. Category-specific critical gap closed: none. Eligible for future Production
Batch 20: **yes**, but not as a critical-profile recipe.

## B21-03 — Sweet Potato and Leek Soup

Per one of six servings: about 1 tsp olive oil; 1 tsp chopped garlic; about
2 2/3 tsp onion; 1/2 tbsp leek; 5/6 cup water; 1/12 cup vegetable stock; and
1/6 medium steamed sweet potato. Published per serving: 80 kcal, 4 g fat,
9 g carbohydrate, 1 g fibre and 65 mg sodium. Soup is puréed smooth, but fibre
and alliums remain.

| Profile | Status | Rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Smooth low-fibre texture helps, but garlic, onion, leek and stock prevent unconditional bowel-sparing C. |
| №5 | `individual_tolerance` | Low fat and no heavy dairy help, but sautéed alliums and commercial stock remain tolerance factors. |
| №5п | `individual_tolerance` | Only 4 g fat and a smooth texture help, but three alliums, sweet-potato fibre and stock are less neutral than current №5п C formulas. |
| №8 | `compatible` | Fixed 80-kcal portion with 4 g fat is a reproducible light soup without cream or added sugar. |
| №9 | `compatible` | Fixed 9 g carbohydrate and 3 g sugars with no added sweetener provide a small auditable carbohydrate load. |
| №10 | `compatible` | Published 65 mg sodium and measured unsaturated oil support a low-sodium fixed portion. |
| №12 | `individual_tolerance` | Garlic, onion, leek and stock remain stimulating despite the smooth warm texture. |
| НЯК — загострення | `individual_tolerance` | Blending does not remove the 1 g fibre; three alliums and stock remain individual flare determinants. |
| НЯК — ремісія | `individual_tolerance` | Smooth cooked sweet potato may fit, while allium and stock tolerance remains individual. |

Vector: **I/I/I/C/C/C/I/I/I**; C/I/N = **3/6/0**. №5п C: no. Flare C:
no. Category-specific critical gap closed: none. Eligible for future Production
Batch 20: **yes**, but it is not a critical-profile compatible soup.

## Matrix total and remaining gaps

Prospective accepted matrix: **27/27**; C/I/N = **5/15/7**. Eligible future
Production Batch 20 candidates are exactly B21-01, B21-02 and B21-03. None is C
for №5п or flare, so research closes zero critical gaps. №5п remains without a
C-soup or C-main; flare remains without a C-soup, C-breakfast or C-main.

Production remains 54 recipes and 486/486 compatibility records. No vector was
transferred to production; Production Batch 20 was not created.
