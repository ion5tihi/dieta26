# DIETA26 — source audit рецептів Batch 03

Дата перевірки: 2026-07-13. Перевірено 14 recipe pages: 6 обов'язкових і 8
додаткових. Усі URL відкрито фактично; Food52 повертав 403 у текстовому fetch,
тому сторінку окремо відкрито у браузері й перевірено за видимою recipe card.

## Джерела

| ID | URL | Автор / відповідальність | Доступність і currency | Точні дані та масштабування | Source verdict |
| --- | --- | --- | --- | --- | --- |
| B03-01 | <https://www.recipetineats.com/poached-chicken/> | Nagi Maehashi; RecipeTin Eats | HTTPS; published 2020, updated 2025 | 2 breasts, 250 g each; 20 min residual heat; size-specific notes | Professional adult source; recipe facts strong, safety endpoint insufficient. |
| B03-02 | <https://www.seriouseats.com/how-to-poach-chicken-recipe-8641609> | Daniel Gritzer; Serious Eats editorial process | HTTPS; current page | 680 g bone-in skin-on breasts, 2 l water, 15 g salt, 2 servings; thermometer method | Professional adult source; core endpoint conflicts with FSA hold requirement. |
| B03-03 | <https://northwildkitchen.com/semolina-porridge/> | Nevada Berg, cookbook author | HTTPS; 2023 | 1 l milk, 120 g semolina, exact sugar/butter/salt; serves 4; 10 min | Named professional author; metric-first and reproducible. |
| B03-04 | <https://food52.com/recipes/85413-steamed-egg-custard-recipe> | Hetty Lui McKinnon; Food52 Test Kitchen-Approved; excerpt licensed from *To Asia, With Love* | HTTPS; browser-opened; indexed recipe card current | 2 eggs, 125 ml water, 1/2 tsp salt; serves 1–4; 10 min + set-centre check | Strong named-author adult source; variable serving range needs manual decision. |
| B03-05 | <https://www.thekitchn.com/how-to-make-congee-226778> | Lawrence Wang, food editor/stylist/photographer; The Kitchn editorial page | HTTPS; updated 2026-01-16 | 1 cup rice : 8 cups water; serves 4 / ≈6 cups; 35–40 min | Adult professional source, but not metric-first and not plain after full ingredient review. |
| B03-06 | <https://www.arlafoods.co.uk/recipes/semolina-porridge/> | Arla UK recipe team / responsible publisher | HTTPS; current page | 60 g semolina, 400 ml milk, exact toppings; 15 min; no servings/yield | Responsible professional publisher; blocked by absent yield. |
| B03-07 | <https://www.washingtonpost.com/recipes/poached-chicken-breasts/> | Olga Massov; tested by Olga Massov; liquid adapted from America's Test Kitchen | HTTPS; published 2024, republished 2026 | 2 breasts / 1 lb, serves 4, 175–180°F bath, 165°F core | Strong professional/tested adult source; strict FSA combination is not documented, and the base is seasoned. |
| B03-08 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-apples-with-cherries-and-almonds/rcp-20049603> | Mayo Clinic Staff; *New Mayo Clinic Cookbook* | HTTPS; dated 2016; page active | 6 apples / 1¾ lb, serves 6, 350°F, 50–60 min / knife-tender | Institutional adult source; ingredient-specific cup gap and age require review, not rejection. |
| B03-09 | <https://www.kingarthurbaking.com/recipes/chocolate-baked-oatmeal-recipe> | David Turner; King Arthur Baking | HTTPS; current page | Metric ingredient masses; 8-inch pan; 325°F, 35–40 min / set; servings absent | Excellent professional metric source for its actual chocolate recipe, not a plain replacement. |
| B03-10 | <https://medlineplus.gov/recipes/baked-berry-oatmeal/> | MedlinePlus / U.S. NLM; Food Hero recipe criteria | HTTPS; recipe page active | 6 servings, 375°F, 20–30 min; principal ingredients in cups | Institutional adult/general source; hold until product-specific metric values exist. |
| B03-11 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/summer-vegetable-soup/rcp-20049896> | Mayo Clinic Staff; *New Mayo Clinic Cookbook* | HTTPS; updated 2026-04-08 | serves 8; exact pieces, stock volume, spoon measures and timed stages | Current institutional adult source; reproducible as original chunky sautéed soup. |
| B03-12 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/potatofennel-soup/rcp-20049814> | Mayo Clinic Staff | HTTPS; dated 2017; page active | serves 8; fennel ≈2 lb, 2 potatoes, exact liquids; 15 min tender endpoint | Institutional adult source; source currency acceptable for audit, manual decision needed. |
| B03-13 | <https://www.bbcgoodfood.com/recipes/chicken-meatballs-0> | Good Food team; Immediate Media editorial responsibility | HTTPS; current page | 500 g chicken thighs; 20 meatballs / serves 4; 200°C, 20 min | Professional adult/general source; safety and adaptation blockers prevent acceptance. |
| B03-14 | <https://www.mayoclinic.org/spinach-and-mushroom-souffle-video/vid-20197946> | Mayo Clinic Healthy Living Program executive chef and registered dietitians | HTTPS; 2024-07-10 | serves 4; 4 ramekins; 375°F, 30 min; several cup measures | Current institutional adult source; metric shopping gaps remain. |

## Breakdown

- Institutional: 5 — Mayo Clinic B03-08/B03-11/B03-12/B03-14 and MedlinePlus
  B03-10.
- Professional named-author/test-kitchen: 7 — RecipeTin, Serious Eats, North Wild
  Kitchen, Food52, The Kitchn, Washington Post, King Arthur Baking.
- Professional responsible-publisher/editorial-team: 2 — Arla B03-06 and Good
  Food B03-13.
- Adult/general-population pages: 14/14.
- Child/weaning pages: 0.
- HTTPS pages: 14/14.

## Metric gaps

- B03-05: rice is 1 cup with no author metric mass; water volume itself is safe to
  normalize, rice is not.
- B03-06: metric ingredients exist, але servings/yield absent.
- B03-08: dried cherries are 1/3 cup; product-specific mass is absent.
- B03-09: ingredients are metric-first, але yield is only one 8-inch pan without
  servings.
- B03-10: oats, sugar, milk and berries are cup-based.
- B03-14: spinach, mushrooms and panko are cup-based; universal conversions are
  not allowed.

No new unit is proposed. Cups are not converted by a universal factor; only
plain liquid volume may later use the already documented NIST volume conversion.

## Рішення підетапу 9F

B03-03, B03-04, B03-11 і B03-12 мають `approve_for_9f` та імпортовані як
`original` із прямими HTTPS attribution і датою перевірки 2026-07-13. Для
B03-11/B03-12 US cup volumes нормалізовані лише як об'єм за чинним NIST-підходом;
універсальне cup→g перетворення не застосовувалося. Інші джерела Batch 03 не
додані до production container.
