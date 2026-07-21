# DIETA26 — кандидати рецептів Batch 04

Дата аудиту: 2026-07-13. Це дослідження, не імпорт і не медична рекомендація.
Етап 9H завершив decision cycle: production-каталог містить 16 рецептів.

## Зведена таблиця

| ID | Рецепт / категорія | Джерело й авторство | Adult | Metric / servings | Original / adaptation | Food safety | Перспективні профілі | Рішення | Головний ризик |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B04-01 | Japanese Rice Porridge (Okayu) / plain rice porridge | Just One Cookbook; Namiko Hirasawa Chen | так | 50 g rice + 250 ml water; 1 | original; toppings поза base | n/a | №4, №5, №8, №9, №10, №12 | `accept_for_decision` | індивідуальна переносимість у №5п/НЯК flare |
| B04-02 | How to Poach Chicken Breasts / chicken breast | The Kitchn; Emma Christensen | так | 1–4 breasts; 2–8 servings; маси немає | original; wine/aromatics optional | pass: 165°F thermometer | №4, №5, №8, №9, №12 | `hold_for_metric_data` | немає mass і exact baseServings |
| B04-03 | Japanese Rice Porridge / rice porridge | Cook for Your Life; responsible institutional publisher | так за publisher | сторінка повертає 403; не підтверджено | не визначено | n/a | не оцінювати позитивно до доступу | `hold_for_source_access` | неможливо перевірити recipe card і відмінність від congee |
| B04-04 | Foolproof Juicy Poached Chicken / chicken breast | Serious Eats; Daniel Gritzer | так | 680 g chicken, 2 l water; 2 servings | original | hold: 150°F без core hold | №5, №9, НЯК remission | `hold_for_food_safety` | 65°C endpoint без підтверджених 10 min |
| B04-05 | Baked Apples and Pears with Almonds / fruit dessert | American Heart Association | так | 4 small apples; 4 servings | original; plain peeled version = major | n/a | №5, №8, №10, НЯК remission | `hold_for_adaptation_review` | peel, nuts, dried fruit і honey є структурною начинкою |
| B04-06 | Quibebe Soup / vegetable purée soup | Mayo Clinic Healthy Living Program | так | exact cups/pieces; 8 × 1 cup | original; gentle version = major | n/a | №5, №10, НЯК remission | `reject` як neutral-purée replacement | sauté, chili, garlic, tomato і pepper не можна тихо вилучити |
| B04-07 | Apple Cinnamon Baked Oatmeal / baked oatmeal | King Arthur Baking; Charlotte Rutledge | так | metric ingredients; yield 9–12 | original; simplification = major | reheat endpoint не задано | №5, №10, НЯК remission | `hold_for_servings` | range yield, wet-centre wording, nuts/sugar/spices |
| B04-08 | Veggie Egg Bake / fully cooked egg dish | Mayo Clinic Staff | так | exact quantities; 6 servings | original | pass: eggs set + further bake | №5, №8, №9, №10, НЯК remission | `hold_duplicate_and_metric` | recipe identity дублює раніше проаудитований C07; окремий повторний candidate ID заборонено |
| B04-09 | Spinach and Mushroom Soufflé / cheese-egg soufflé | Mayo Clinic Healthy Living Program | так | exact source quantities; 4 ramekins | original | pass: centres firm | №5, №8, №9, №10, №12, remission | `hold_for_metric_data` | cup-based сир/молоко/panko не нормалізувати в масу без окремого погодженого metric packet |
| B04-10 | Chicken Sausage Meatballs / minced poultry | Mayo Clinic Healthy Living Program | так | 454 g chicken; 5 servings | original | pass: 165°F core | №5, №8, №9, №10, №12, remission | `accept_for_decision` | onion, garlic, Parmesan, fennel and salt remain in original |
| B04-11 | Baked Cod with Lemon and Capers / fish | Mayo Clinic Staff | так | 4 × 6 oz fillets; 4 servings | original | pass: 145°F/opaque | №5, №8, №9, НЯК remission | `accept_for_decision` | salty bouillon/capers and butter-flour sauce |
| B04-12 | Carrot Soup / no-sauté purée soup | Mayo Clinic Staff | так | 10 carrots, exact liquid; 6 servings | original | n/a | №4, №5, №12, НЯК remission | `accept_for_decision` | milk, sugar, flour and variable reserved liquid |

## Обов'язкові порівняння

- **A проти B03-05:** B04-01 є кращою plain-заміною: автор прямо задає
  `50 g : 250 ml`, воду, 1 порцію, 30 хв soaking, 30 хв simmer і 10 хв steam.
  Umeboshi, salmon, sesame, nori, green onion та mitsuba — лише suggestions.
- **B проти B03-01:** B04-02 усуває food-safety blocker, бо вимагає
  instant-read thermometer і 165°F у найтовстішій частині. Але не усуває
  production-data blocker: немає маси, а servings/yield задані діапазоном.
- **C:** сторінка Cook for Your Life фактично повернула 403. Без recipe card не
  можна встановити, чи це самостійний plain okayu, чи substantially changed
  congee; рішення — не домислювати й лишити source-access hold.
- **D проти B03-02:** рецепт Serious Eats досі завершує cook при 150°F/65.6°C.
  Він контролює температуру, але не вимагає 10-хвилинної core hold, тому суворий
  FSA blocker лишається.

## Підсумок рішень після 9H

- Імпортовано як `original`: B04-01, B04-10, B04-11, B04-12.
- `hold`: 7 — B04-02, B04-03, B04-04, B04-05, B04-07, B04-08, B04-09.
- `reject`: 1 — B04-06 як заміна нейтрального супу-пюре.
- B04-08 дублює recipe identity C07 (`Veggie Egg Bake`) і має фінальне рішення
  `hold_duplicate_and_metric`; B04-09 — `hold_for_metric_data`. Обидва відсутні
  у production-каталозі.
