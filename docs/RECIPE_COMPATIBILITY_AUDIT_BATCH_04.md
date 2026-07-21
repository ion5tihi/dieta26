# DIETA26 — compatibility audit рецептів Batch 04

Дата аудиту: 2026-07-13. У 9H матриці B04-01/B04-10/B04-11/B04-12 перенесено
до production без зміни статусів. Це не персональна медична рекомендація.

Позначення: `C` — `compatible`; `A` — `compatible_with_adaptation`; `I` —
`individual_tolerance`; `N` — `not_compatible`. Позитивний статус не скасовує
source, metric або food-safety hold.

## Повна матриця дев'яти профілів

| ID | №4 | №5 | №5п | №8 | №9 | №10 | №12 | НЯК flare | НЯК remission |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B04-01 | C | C | I | C | C | C | C | I | C |
| B04-02 | C | C | I | C | C | I | C | I | C |
| B04-03 | I | I | I | I | I | I | I | I | I |
| B04-04 | N | I | N | I | C | N | I | I | I |
| B04-05 | N | I | N | I | N | I | I | N | I |
| B04-06 | N | I | N | N | N | I | N | N | I |
| B04-07 | N | I | N | N | N | I | N | N | I |
| B04-08 | N | I | N | I | I | I | N | N | I |
| B04-09 | N | I | N | I | I | I | I | N | I |
| B04-10 | N | I | N | I | I | I | I | N | I |
| B04-11 | N | I | N | I | I | N | I | N | I |
| B04-12 | C | C | I | I | I | I | C | I | I |

## Medical evidence IDs

- №4, №8, №9, №10, №12: `mnau-dietology-2023`,
  `nuph-therapeutical-nutrition`.
- №5: попередні IDs плюс `moz-order-931`.
- №5п: `espen-pancreatitis-2024`, `moz-instruction-931`,
  `mnau-dietology-2023`.
- НЯК flare: `ecco-ibd-diet-consensus-2025`,
  `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet`.
- НЯК remission: `ecco-ibd-diet-consensus-2025`,
  `ccf-what-should-i-eat-ibd`.

## Rationale

- B04-01 оцінено як plain rice + water; усі toppings виключені лише тому, що
  source сам подає їх окремими suggestions.
- B04-02 оцінено з фактичною salt; wine/aromatics optional. Safety pass не
  перетворює range servings на production-ready base.
- B04-03 має лише `I`, бо склад сторінки не перевірено; це не позитивний
  висновок, а заборона домислювати compatibility.
- B04-04 оцінено зі skin-on bone-in chicken і 15 g salt; safety hold первинний.
- B04-05 оцінено з peel, almonds, dried fruit і honey, а не як plain apple.
- B04-06/B04-07 оцінено з усіма sauté/chili або sugar/nuts/spices.
- B04-08/B04-09 оцінено з bread/vegetables/cheese/mushrooms, не як plain egg.
- B04-10 оцінено з onion, garlic, Parmesan, fennel, salt і pepper.
- B04-11 оцінено разом із bouillon-butter-flour-caper sauce.
- B04-12 оцінено з sugar, milk, flour, pepper і nutmeg.

## Adaptation audit

| ID | Proposed change | Severity | Technology impact | Автор підтримує? | Вердикт |
| --- | --- | --- | --- | --- | --- |
| B04-01 | Не включати suggested toppings | minor | plain porridge не змінюється | так | допустимо як source-defined serving separation |
| B04-02 | Не брати optional wine/aromatics | minor | poaching незмінний | так | допустимо; mass/yield hold лишається |
| B04-02 | Вилучити base salt | moderate | flavour змінено | ні | лише окрема adapted version |
| B04-03 | Будь-яка зміна | unknown | source card недоступна | невідомо | не пропонувати до повторного доступу |
| B04-04 | Skin-on bone-in → skinless breast; 150°F → інший endpoint | major | mass, heat transfer, timing і safety змінені | ні | шукати інший рецепт |
| B04-05 | Peel fruit і вилучити filling/honey/nuts | major | stuffed fruit стає іншим plain dessert | ні | hold; не маскувати як adaptation |
| B04-06 | Вилучити sauté, chili, tomato, garlic, pepper | major | інший flavour system і method | ні | reject як neutral replacement |
| B04-07 | Вилучити cider, sugar, spices, nuts і topping | major | hydration, solids і identity змінені | ні | hold; потрібен plain source |
| B04-08 | Вилучити bread, vegetables і cheese | major | інша egg matrix/yield | ні | original only |
| B04-09 | Soufflé → plain curd casserole | major | інша protein matrix і rise | ні | original only |
| B04-10 | Вилучити aromatics, Parmesan і fennel | moderate | bind/flavour та moisture змінюються | ні | окрема adaptation review |
| B04-11 | Вилучити caper-bouillon sauce | moderate | fish bake лишається, але finished dish інша | ні | не приховувати в original |
| B04-12 | Вилучити sugar/milk/flour/spices | major | consistency і white-sauce structure змінені | ні | потрібен інший source |

Moderate adaptations: B04-02 salt, B04-10 aromatics/cheese/fennel, B04-11
sauce. Major adaptations: B04-04, B04-05, B04-06, B04-07, B04-08, B04-09,
B04-12. Жодну з них не реалізовано.

У production імпортовані чотири рецепти мають рівно ці статуси; жодного
`compatible_with_adaptation` не використано, adaptations не створено.
