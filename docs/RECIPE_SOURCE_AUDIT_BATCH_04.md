# DIETA26 — source audit рецептів Batch 04

Дата доступу: 2026-07-13. Перевірено 12 напрямів і фактично відкрито 12
цільових URL; 11 сторінок віддали вміст, Cook for Your Life повернула HTTP 403.

## Реєстр

| ID | URL | Publisher / author | Перевірені recipe data | Metric / shopping verdict |
| --- | --- | --- | --- | --- |
| B04-01 | <https://www.justonecookbook.com/rice-porridge-okayu/> | Just One Cookbook; Namiko Hirasawa Chen | 1 serving; 50 g short-grain rice; 250 ml water; soak 30 min; simmer 30 min; steam 10 min; soft and thick | повний pass; toppings окремі |
| B04-02 | <https://www.thekitchn.com/how-to-poach-chicken-breasts-cooking-lessons-from-the-kitchn-28367> | The Kitchn; Emma Christensen | 1–4 breasts; 1/2–1 tsp salt; water to cover by 1 inch; wine and aromatics optional; 10–15 min; 165°F | process water; no mass; servings 2–8 — hold |
| B04-03 | <https://www.cookforyourlife.org/recipes/japanese-rice-porridge/> | Cook for Your Life | target returned 403 | ingredients/yield/method not independently verified |
| B04-04 | <https://www.seriouseats.com/how-to-poach-chicken-recipe-8641609> | Serious Eats; Daniel Gritzer | 2 l water, 15 g salt, 680 g bone-in skin-on breasts; 2 servings; 45 min; 150°F core | metric pass; safety hold |
| B04-05 | <https://www.heart.org/-/media/aha/h4gm/pdf-files/hheatingguidefinalnohablogo.pdf?la=en> | American Heart Association | 4 small apples; almonds, dried fruit, cinnamon, honey; 400°F; 30 + 15 min; tender and golden | exact yield; not plain/peeled |
| B04-06 | <https://mcpress.mayoclinic.org/nutrition-fitness/quibebe-soup/> | Mayo Clinic executive wellness chef and dietitians | 8 servings; exact cups/spoons/pieces; sauté 15 min; simmer 15 min; purée | scalable, but unsuitable as neutral replacement |
| B04-07 | <https://www.kingarthurbaking.com/recipes/apple-cinnamon-baked-oatmeal-recipe> | King Arthur Baking; Charlotte Rutledge | metric weights; 9-inch pan; yield 9–12; 350°F; 55–65 min; centre still appears wet | yield range blocks exact base; no cup→g needed because weights supplied |
| B04-08 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/veggie-egg-bake/rcp-20125130> | Mayo Clinic Staff | 6 servings; exact ingredients; 375°F; covered 30 min until eggs set; cheese + 15 min | full data pass |
| B04-09 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/spinach-mushroom-souffle/rcp-20197757> | Mayo Clinic executive wellness chef and dietitians | 4 ramekins; exact quantities; 375°F; about 30 min; centres firm and lightly golden | full data pass; `pinch` already controlled |
| B04-10 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/chicken-sausage-meatballs/rcp-20197692> | Mayo Clinic executive wellness chef and dietitians | 1 lb ground chicken; serves 5; 350°F; about 15 min to 165°F | scalable; poultry endpoint explicit |
| B04-11 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/cod-with-lemon-and-capers/rcp-20049653> | Mayo Clinic Staff | 4 × 6 oz cod; 350°F; about 20 min; opaque/145°F guidance; exact sauce | scalable; oz→g needs only approved mass conversion, not cup→g |
| B04-12 | <https://www.mayoclinic.org/healthy-lifestyle/recipes/carrot-soup/rcp-20049649> | Mayo Clinic Staff | 10 carrots; 2 cups water; 4 cups milk; serves 6; simmer 20 min; purée smooth | scalable except reserved liquid is process adjustment |

## Coverage і provenance

- 12 перевірених напрямів / 12 відкритих URL / 11 readable recipe cards.
- Professional test-kitchen or named professional: 4 — Just One Cookbook,
  The Kitchn, Serious Eats і King Arthur Baking.
- Institutional: 8 — Cook for Your Life, American Heart Association і шість
  Mayo Clinic pages.
- Усі URL HTTPS. Жодного дитячого/weaning джерела, aggregator, social post,
  Klopotenko, beef або pork recipe не включено.
- Culinary/institutional labels на кшталт “healthy”, “low-fat” або “easy to
  digest” не використані як medical evidence.

## Metric gaps

- B04-02: breast mass відсутня; 1–4 pieces і 2–8 servings не дають exact base.
- B04-03: через 403 не підтверджені quantities, units, yield і method.
- B04-05: metric mass яблук відсутня, але exact 4 pieces/4 servings є; blocker —
  не metric, а major rewrite до plain peeled fruit.
- B04-07: ingredients мають source weights, але yield 9–12 не є exact.
- B04-12: `reserved liquid to desired consistency` — process liquid, не
  shopping quantity; решта бази точна.

## Рішення імпорту 9H

- Імпортовано лише B04-01, B04-10, B04-11 і B04-12 як `original`.
- B04-08 має ту саму recipe identity і URL, що раніше проаудитований, але не
  імпортований Batch 01 C07 `Veggie Egg Bake`; створювати другий candidate ID
  було б дублюванням, а metric hold C07 не знято. Рішення:
  `hold_duplicate_and_metric`.
- B04-09 не імпортовано; рішення: `hold_for_metric_data`.
