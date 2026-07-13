# DIETA26 — food-safety audit рецептів Batch 04

Дата: 2026-07-13. Офіційний baseline — Food Standards Agency / GOV.UK:
<https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food>.

FSA вимагає повного приготування й допускає validated pairs: 60°C/45 min,
65°C/10 min, 70°C/2 min, 75°C/30 sec або 80°C/6 sec. Recipe endpoint не можна
редакційно підміняти іншою температурою.

## Ризикові кандидати

| ID | Product / secondary cook | Recipe endpoint | Official comparison | Рішення |
| --- | --- | --- | --- | --- |
| B04-02 | 1–4 chicken breasts | instant-read thermometer, 165°F у thickest part; check from 8 min, typically 10–14 min | вище 70°C; recipe прямо вимагає core measurement | food-safety pass; metric/servings hold окремий |
| B04-04 | 680 g bone-in skin-on chicken breast halves | bath 150–160°F; remove when core reaches 150°F | ≈65.6°C, але recipe не тримає core 10 min | `hold_for_food_safety` |
| B04-07 | refrigerated baked oatmeal, reheated later | source радить reheat із water/milk, без steaming/core endpoint | reheated food повинно бути steaming hot throughout | reheat gap; secondary hold до чіткого endpoint |
| B04-08 | 4 eggs + 4 whites | bake covered 30 min until eggs set, then uncovered 15 min | set criterion + additional bake; no liquid centre | food-safety pass |
| B04-09 | 3 egg whites | 375°F, ≈30 min, centres firm and slightly golden | explicit firm-centre endpoint | food-safety pass; це закриває endpoint gap старого video-only review |
| B04-10 | 454 g ground chicken meatballs | 350°F, about 15 min, core 165°F | explicit core thermometer endpoint | food-safety pass |
| B04-11 | cod fillets | opaque and separates; page also states 145°F | professional fish endpoint | food-safety pass |

## Інші кандидати

B04-01, B04-03, B04-05, B04-06 і B04-12 не містять raw poultry, minced meat
або egg risk. B04-03 усе одно не проходить source audit через 403. B04-05 має
structural adaptation blocker, а B04-06 — major-rewrite reject; safety status
не змінює цих рішень.

## Висновки

- Найкращий verified chicken-breast safety method — B04-02 The Kitchn, але він
  не production-ready через відсутність mass і exact base servings.
- B04-04 Serious Eats лишається тим самим принциповим hold: thermometer є,
  підтвердженої core hold для 150°F немає.
- B04-10 є повним pass для minced poultry: exact ground mass, oven temperature,
  approximate time й 165°F internal endpoint.
- B04-08 і B04-09 мають fully-set/firm-centre критерії; жодної додаткової
  температури DIETA26 не вигадувала.
