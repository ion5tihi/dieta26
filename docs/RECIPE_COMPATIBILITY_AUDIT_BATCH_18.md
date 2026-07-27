# DIETA26 — compatibility audit Recipe Batch 18

Дата аудиту: 2026-07-27. Scope: лише accepted source-original B18-01,
B18-03 і B18-07. Hold cards не мають importable formula і не отримують
prospective matrix.

## Метод і governing evidence

Порядок профілів: №4, №5, №5п, №8, №9, №10, №12, НЯК-загострення,
НЯК-ремісія. Оцінено точні authored formulas без substitution, omission
mandatory ingredients або fat/texture adaptation. Optional sweetener/toppings
B18-01 не належать до selected source branch і це оголошено, а не приховано.

Governing project evidence: `mnau-dietology-2023` і
`nuph-therapeutical-nutrition` для історичних profiles;
`espen-pancreatitis-2024` + `moz-instruction-931` для №5п;
`ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` і
`stanford-low-fiber-diet` для IBD. Recipe-page labels на кшталт low-fibre не
замінюють profile evidence.

## B18-01 — Rice Porridge

Material formula per 1/8: 1/4 cup white rice, 1 cup water, 1 tbsp reduced-fat
milk, 1/16 tsp salt; no sweetener/toppings. Water-boiled, stirred and softened
over two timed 10-minute stages.

| Profile | Status | Rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Розварений refined rice mechanically gentle, але mandatory dairy remains an individual determinant. |
| №5 | `compatible` | Boiled, nonfried, low-fat formula with tiny measured salt and no optional sugar. |
| №5п | `compatible` | Soft water-led cereal with only 1 tbsp reduced-fat milk per serving, no aggressive browning, spice or added fat. |
| №8 | `individual_tolerance` | Exact eight-way portion helps, але rice starch still depends on meal context. |
| №9 | `individual_tolerance` | No added sugar in fixed branch, yet 1/4 cup dry white rice per serving is concentrated starch. |
| №10 | `compatible` | Only 1/16 tsp salt per portion and no salted stock/sauce. |
| №12 | `compatible` | Warm, plain boiled cereal without caffeine, acid or spice. |
| НЯК — загострення | `individual_tolerance` | Refined soft rice helps, але mandatory cow’s milk/lactose prevents unconditional flare C. |
| НЯК — ремісія | `compatible` | Defined soft low-residue portion without optional sugar/toppings is a neutral remission formula. |

Vector: **I/C/C/I/I/C/C/I/C**; C/I/N = **5/4/0**. It would add a new
production C for **№5п only**, and the first №5п-compatible `breakfast`.

## B18-03 — Scrambly Eggs on Muffins

One pediatric portion contains egg, full-fat milk/yoghurt, vegetable-oil
spread, soft-cooked tomato/mushroom and 1/3 toasted white English muffin.

| Profile | Status | Rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Egg is soft, but mushroom, tomato, dairy and toast add mixed texture/stimulation. |
| №5 | `individual_tolerance` | Not deep-fried, yet whole egg, full-fat dairy and spread prevent unconditional C. |
| №5п | `individual_tolerance` | Small portion and soft egg help, але multiple fats/dairy and toasted bread require tolerance. |
| №8 | `compatible` | One fixed small portion with egg/vegetables and only 1/3 muffin supports contextual energy control. |
| №9 | `compatible` | Controlled bread fraction, protein and no added sugar form a defined mixed meal. |
| №10 | `individual_tolerance` | No added salt, but branded-type muffin sodium is not specified by the source. |
| №12 | `individual_tolerance` | Tomato, mushroom and toasted component may stimulate individually. |
| НЯК — загострення | `individual_tolerance` | Soft egg helps, але mushroom, tomato, dairy and toast are not a uniformly gentle flare formula. |
| НЯК — ремісія | `individual_tolerance` | Mixed dairy/egg/wheat/vegetable composition remains personal despite small yield. |

Vector: **I/I/I/C/C/I/I/I/I**; C/I/N = **2/7/0**. No new critical C.

## B18-07 — Lime and Coconut Chicken

Per serving: 8 oz raw chicken before cooking plus measured oil, coconut milk,
soy sauce, sugar, lime, cumin, coriander, curry, kosher salt and cilantro.
Chicken reaches 74°C; marinade is separately boiled.

| Profile | Status | Rationale |
| --- | --- | --- |
| №4 | `not_compatible` | Lime, curry/cumin/coriander, soy sauce and browned surface conflict with a mechanically/chemically gentle historical pattern. |
| №5 | `individual_tolerance` | Lean chicken and safe endpoint help, але oil, coconut milk, acid and spices limit universal fit. |
| №5п | `not_compatible` | Oil/coconut fat, acid, sugar, soy sauce, spices and browning are materially less neutral than a post-acute soft formula. |
| №8 | `compatible` | Defined lean-protein serving and measured sauce without frying batter support contextual use. |
| №9 | `individual_tolerance` | Added sugar is measured and divided, but sweetened coconut/soy sauce must be counted in the meal. |
| №10 | `not_compatible` | Kosher salt plus low-sodium soy sauce still creates a concentrated sodium determinant. |
| №12 | `not_compatible` | Curry, cumin, coriander, lime and soy sauce are strongly stimulating. |
| НЯК — загострення | `not_compatible` | Browned chicken with acid, spice, soy and coconut fat is not a flare-neutral formula. |
| НЯК — ремісія | `individual_tolerance` | Lean protein may fit, while lime, spices, soy and coconut remain personal triggers. |

Vector: **N/I/N/C/I/N/N/N/I**; C/I/N = **1/3/5**. No new critical C.

## Matrix result and transfer rule

Coverage: **27/27**. Aggregate C/I/N = **8/14/5**. Shortlist order:
B18-01, B18-03, B18-07. Only B18-01 changes a critical compatible count:
№5п 1→2 if later imported; flare stays 1. A future import must copy these
statuses/rationales without reclassification and keep all recipes `original`
with `adaptations: []`.
