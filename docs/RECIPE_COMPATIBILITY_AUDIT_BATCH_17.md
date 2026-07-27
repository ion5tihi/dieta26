# DIETA26 — compatibility audit Recipe Batch 17

Дата аудиту: 2026-07-27. Scope: лише accepted source-original B17-08. Hold
cards не мають importable formula і не отримують prospective matrix.

## Метод

Порядок профілів незмінний: №4, №5, №5п, №8, №9, №10, №12,
НЯК-загострення, НЯК-ремісія. Оцінюється exact MSK formula без omission,
substitution, fat reduction, dilution або іншої adaptation. `compatible`
використано лише коли всі material ingredients і method відповідають
детермінантам; `individual_tolerance` не є універсальним fallback.

Material facts B17-08: на один із 12 muffins припадає 1/24 cup butter, 1/16
cup brown sugar, 1/24 cup plain Greek yogurt, 1/6 egg, 1/24 cup overripe
banana, refined/generic flour, vanilla, baking powder, cinnamon, salt, baking
soda і ginger. Oven-baked 20–25 min; source reports 210 kcal, 29 g
carbohydrate, 9 g fat, 1 g fibre per serving.

## Prospective matrix 9/9

| Profile | Status | Profile-specific rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Soft low-fibre crumb helps mechanically, але baked crust, butter, Greek yogurt, sugar, cinnamon і ginger require individual response. |
| №5 | `individual_tolerance` | Oven method is nonfried and one muffin is defined, але 9 g fat, butter/dairy and warm spices do not support unconditional C. |
| №5п | `not_compatible` | 9 g fat plus solid butter, added sugar, spice and baked crust make this materially less neutral than the existing water-cooked polenta. |
| №8 | `individual_tolerance` | Defined 210-kcal piece supports portioning, але energy-dense butter/sugar muffin must be contextual rather than universally compatible. |
| №9 | `not_compatible` | 29 g carbohydrate with 3/4 cup brown sugar across the batch and refined flour is a concentrated sweet starch formula. |
| №10 | `compatible` | Only 0.5 tsp salt across 12 portions, no salted sauce/stock/cheese and a fixed one-piece serving support low-sodium use. |
| №12 | `individual_tolerance` | Soft crumb and small portion help, але cinnamon, ginger, vanilla, fat and sweetness can stimulate individually. |
| НЯК — загострення | `individual_tolerance` | MSK marks the card low-fibre and reports 1 g/serving, але dairy, 9 g fat, sugar, spices and crust prevent automatic flare C. |
| НЯК — ремісія | `individual_tolerance` | Low fibre and controlled portion may fit remission, while wheat, egg, dairy, banana and spices remain personal tolerance determinants. |

Vector: **I/I/N/I/N/C/I/I/I**. Coverage: **9/9**; C/I/N = **1/6/2**.

## Gap effect and transfer rule

B17-08 is a research-ready breakfast/bakery candidate but creates no second
prospective C for №5п or НЯК-загострення. This is reported honestly rather
than promoting `soft` or `low-fibre` to C. Its secondary catalog value is a
closed institutional low-fibre sweet breakfast muffin distinct from the
production savoury wholemeal/oat muffin and six porridge-style breakfasts.

A future import must copy all nine statuses/rationales without
reclassification and keep `originStatus: original`, `adaptations: []`. This
research task changes no production counts: 49 recipes and 441/441 cells.
