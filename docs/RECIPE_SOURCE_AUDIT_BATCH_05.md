# DIETA26 — source audit рецептів Batch 05

Дата доступу: 2026-07-21. Перевірено рівно 12 нових target URL. Кожну сторінку
відкрито як повну recipe card; search snippets використовувалися тільки для
discovery і не були доказом recipe data.

## Реєстр джерел

| ID | Direct HTTPS URL | Автор / організація | Тип і статус | Перевірені дані | Source verdict |
| --- | --- | --- | --- | --- | --- |
| B05-01 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/overnight-refrigerator-oatmeal/rcp-20197730> | executive wellness chef і registered dietitians, Mayo Clinic Healthy Living Program | institutional; `institutional_verified` | serves 1; 7 measured ingredients; shake + refrigerate overnight | повна й відтворювана card; product-specific metric gap |
| B05-02 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/6-grain-hot-cereal/rcp-20197750> | executive wellness chef і registered dietitians, Mayo Clinic Healthy Living Program | institutional; `institutional_verified` | serves 14; 8 measured ingredients; simmer 45 min | повна card; dry-grain cup→mass gap |
| B05-03 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-asparagus-soup/rcp-20049771> | Mayo Clinic, responsible institutional publisher | institutional; `institutional_verified` | serves 6; tender ≈15 min; thicken ≈5 min | повна card; several solid-volume gaps |
| B05-04 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-butternut-squash-soup/rcp-20197685> | executive wellness chef і registered dietitians, Mayo Clinic Healthy Living Program | institutional; `institutional_verified` | serves 6; sauté 5–10, simmer 15, blend, slurry | повна card; solid-volume/slurry uncertainty |
| B05-05 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/cauliflower-mashed-potatoes/rcp-20049924> | Mayo Clinic; recipe credited to *Fix-It and Enjoy-It! Healthy Cookbook*, Good Books | institutional republisher; `institutional_verified` | serves 4; exact pieces/tsp; steam 20–30 min to completely tender; purée | source and shopping data pass |
| B05-06 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-cauliflower-potato-mash/rcp-20197719> | executive wellness chef і registered dietitians, Mayo Clinic Healthy Living Program | institutional; `institutional_verified` | serves 12; exact pieces/spoons; timed boil/process/mix | full card; yogurt metric gap |
| B05-07 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/stuffed-chicken-breasts/rcp-20049834> | Mayo Clinic, responsible institutional publisher | institutional; `institutional_verified` | serves 4; 4 × ≈5 oz breasts; 425°F; 165°F; complete multi-stage method | safety pass; solid-volume metric gaps |
| B05-08 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-rosemary-roasted-chicken/rcp-20049687> | Mayo Clinic, responsible institutional publisher | institutional; `institutional_verified` | serves 6; 6 × 8 oz; 450°F; 30 + 10–15 min; 165°F | source, yield, metric and safety pass |
| B05-09 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-veracruz/rcp-20125128> | Mayo Clinic, responsible institutional publisher | institutional; `institutional_verified` | serves 8; 2 lb fish; 425°F ≈20 min; flakes easily | numeric safety endpoint absent; secondary metric gaps |
| B05-10 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-tacos-with-tomatillo-sauce/rcp-20049956> | chefs, Mayo Clinic Dan Abraham Healthy Living Center | institutional; `institutional_verified` | serves 4; 12 oz fish; baked 375°F ≈20 min to 145°F | source, yield, metric and safety pass for baked branch |
| B05-11 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-fruit-dessert/rcp-20049657> | Mayo Clinic, responsible institutional publisher | institutional; `institutional_verified` | serves 4; exact can net weights; beat/fold/chill | full card; yogurt/coconut metric gap and drained-weight caveat |
| B05-12 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/summer-fruit-gratin/rcp-20049623> | Mayo Clinic, responsible institutional publisher | institutional; `institutional_verified` | serves 6; 350°F, 45–55 min, bubbling/browned endpoint | full card; fruit/oat/almond mass gap |

## Access evidence and completeness

- 12/12 direct HTTPS URLs normalized to distinct Mayo Clinic recipe identifiers.
- 12/12 full cards exposed title, servings, ingredients and directions.
- B05-05 and B05-11 initially timed out through the text reader, then succeeded
  on a fresh full-page request; neither was reconstructed from a snippet.
- All 12 are adult/general institutional pages. There are no child/weaning
  sources, personal blogs, aggregators, social posts, AI pages or Klopotenko.
- No recipe contains beef, pork, lamb, sausage or offal. B05-07 includes shallow
  browning and B05-09 vegetable sauté; none uses deep frying.
- B05-08 includes chicken legs/thigh pieces but remains in scope because the
  permitted animal protein is chicken. B05-09/B05-10 use lean whitefish choices.

## Reproducibility, metric and yield audit

| ID | Reproducible without invention? | Shopping calculation now? | Imperial→metric | Rounding / double-count / yield risk |
| --- | --- | --- | --- | --- |
| B05-01 | yes in source units | no | product-specific cup values needed | chilled `overnight` is nonnumeric; exact 1 serving |
| B05-02 | yes in source units | no | water quart→ml exact; grain masses unavailable | six grain lines must remain distinct; exact 14 |
| B05-03 | yes, excluding optional seasoning amounts | no | asparagus lb→g and liquids exact; solid cups unresolved | `to taste` never shopping; exact 6 |
| B05-04 | yes in source units | no | liquids can normalize; solids cannot | 2 cups base water and 1/4 cup slurry water are separate; unused slurry risk |
| B05-05 | yes | yes | none required | head/leek piece variability; process water excluded; exact 4 |
| B05-06 | yes in source units | no | yogurt mass needed | separate boil water excluded; exact 12 |
| B05-07 | yes in source units and safety endpoint | no | chicken oz→g and milk cup→ml exact; solid cups unresolved | spray/soak water excluded; exact 4 |
| B05-08 | yes | yes | oz→g and liquid cup→ml exact | fresh/dried rosemary alternatives cannot be added; exact 6 mixed cuts |
| B05-09 | culinary method yes; safety import no | no | fish lb→g/liquids exact; several solids unresolved | choose one fish/cilantro branch; exact 8 |
| B05-10 | yes for baked branch | yes | fish oz→g exact | cabbage 1/4 head and 1 1/2 cups are the same item; exact 4 |
| B05-11 | yes in source units | no | can oz→g exact; yogurt/coconut unresolved | net can weight is not invented drained weight; exact 4 |
| B05-12 | yes in source units | no | cherries lb→g exact; cups unresolved | choose one oil/sugar; mixed-fruit composition variable; exact 6 |

No universal cup→g factor is authorized. Exact mathematical conversions proposed
for a future implementation are limited to mass (`1 oz = 28.349523125 g`, `1 lb
= 453.59237 g`), temperature and plain liquid volume under the project's existing
conversion policy. Source-native piece/tsp/tbsp quantities remain source-native.

## Food-safety audit

| ID | Animal protein | Published endpoint | Verdict |
| --- | --- | --- | --- |
| B05-07 | chicken breast | thermometer in thickest part 165°F; bake ≈15 min, then sauce + 10 min | safety-ready, although metric hold remains |
| B05-08 | bone-in chicken breast and leg/thigh | cooked through or 165°F after 30 + 10–15 min at 450°F | safety-ready |
| B05-09 | whitefish | ≈20 min at 425°F until flakes easily with fork | `hold_for_safety_endpoint`: no numeric core endpoint |
| B05-10 | cod or tilapia | ≈20 min at 375°F until internal temperature 145°F | safety-ready for baked branch |

No external safety value was inserted into a candidate whose recipe card omitted
it. Approximate Celsius display conversions may be added only during an approved
implementation while preserving the source Fahrenheit endpoint.

## Decision register

- `accept_for_9j`: B05-05, B05-08, B05-10.
- `hold_for_metric_data`: B05-01, B05-02, B05-03, B05-04, B05-06, B05-07,
  B05-11, B05-12.
- `hold_for_safety_endpoint`: B05-09.
- `hold_for_yield`, `hold_for_source_access`, `hold_duplicate`, rejects: none.

На завершення 9I це були research decisions, які не змінювали 16-recipe
production container; окремий результат ручного рішення зафіксовано нижче.

## Production result 9J

2026-07-22 B05-05, B05-08 і B05-10 імпортовано як `original` без adaptations.
Їхні direct URL, yields, source-native quantities та endpoints перенесено до
production container. Решта дев’ять рішень hold не змінені. Каталог розширено з
16 до 19 рецептів; catalog marker —
`production-catalog-2026-07-22-batch-05`.
