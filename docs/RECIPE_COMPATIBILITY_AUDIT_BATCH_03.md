# DIETA26 — compatibility audit рецептів Batch 03

Дата: 2026-07-13. Це кандидатський аудит, не медична рекомендація і не імпорт.
Кулінарні сторінки підтверджують технологію, але не медичну сумісність.

Позначення: `C` — `compatible`; `A` — `compatible_with_adaptation`; `I` —
`individual_tolerance`; `N` — `not_compatible`. У матриці немає `A`: жодна
запропонована зміна ще не існує як окрема перевірена версія рецепта.

## Повна матриця дев'яти профілів

| ID | №4 | №5 | №5п | №8 | №9 | №10 | №12 | НЯК flare | НЯК remission |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B03-01 | C | C | I | C | C | C | C | I | C |
| B03-02 | N | I | N | I | C | N | I | I | I |
| B03-03 | I | I | I | N | N | I | I | I | I |
| B03-04 | C | C | I | C | C | I | C | I | I |
| B03-05 | N | N | N | I | I | N | N | N | I |
| B03-06 | N | I | N | N | N | I | N | N | I |
| B03-07 | N | I | N | C | C | N | N | I | I |
| B03-08 | N | I | N | N | N | I | N | N | I |
| B03-09 | N | N | N | N | N | N | N | N | I |
| B03-10 | N | I | N | N | N | I | I | N | I |
| B03-11 | N | I | N | C | C | C | N | N | I |
| B03-12 | N | I | N | I | I | C | I | N | I |
| B03-13 | N | N | N | I | N | N | N | N | I |
| B03-14 | N | I | N | I | I | I | I | N | I |

Food-safety hold має вищий пріоритет за `C`: B03-01/B03-02 не можуть перейти до
production, доки safety audit не буде закрито. Так само metric/yield hold не
зникає через перспективну профільну клітинку.

## Medical evidence IDs

Кожна клітинка оцінена лише за source IDs чинних профілів:

- №4, №8, №9, №10, №12: `mnau-dietology-2023`,
  `nuph-therapeutical-nutrition`;
- №5: `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931`;
- №5п: `espen-pancreatitis-2024`, `moz-instruction-931`,
  `mnau-dietology-2023`;
- НЯК flare: `ecco-ibd-diet-consensus-2025`,
  `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet`;
- НЯК remission: `ecco-ibd-diet-consensus-2025`,
  `ccf-what-should-i-eat-ibd`.

Marketing labels на кшталт “healthy”, “low-fat”, “high-protein”, weight
management або diabetes-friendly не використовувалися як evidence.

## Ключові rationale

- B03-01: plain skinless breast і water-poaching структурно перспективні, але
  compatibility не скасовує residual-heat safety blocker.
- B03-02: skin-on bone-in breast і 15 g salt не є універсально щадною або
  low-sodium базою.
- B03-03/B03-06: milk/semolina можуть мати м'яку текстуру, але sugar, butter,
  berries, honey/cardamom і переносимість молока обмежують статуси.
- B03-04: fully set steamed egg-water custard — найпростіша яєчна структура;
  №5п та НЯК лишаються tolerance через етап введення і персональну переносимість.
- B03-05: ginger, garlic, scallion, soy sauce, sesame oil і pepper роблять
  поточний original непридатним для строгих щадних профілів.
- B03-07: підтверджена птиця, але soy/salt/garlic і sugar — базові компоненти,
  тому №10 і строгі щадні профілі не позначені compatible.
- B03-08: whole stuffed apples із cherries, almonds, sugar, honey/oil і peel не є
  еквівалентом plain peeled baked apple.
- B03-09/B03-10: chocolate/syrup/chips або brown sugar/berries/fat не можна
  ігнорувати під час profile review.
- B03-11: original sautéed chunky soup із garlic/cumin/pepper; позитивні клітинки
  стосуються лише менш строгих профілів.
- B03-12: reduced-sodium broth і fat-free milk підтримують №10, але onion,
  fennel, sauté і milk не дають суворої універсальної сумісності.
- B03-13: thigh meatballs із breadcrumbs, parmesan, garlic, tomato sauce та
  spaghetti — не gentle breast recipe.
- B03-14: mushrooms, spinach, panko, cheese, milk і egg whites роблять texture та
  переносимість профільно залежними.

## Adaptation audit

| ID | Original → proposed adaptation | Severity | Technology / texture impact | Потрібні профілі | Автор пропонує? | Вердикт |
| --- | --- | --- | --- | --- | --- | --- |
| B03-01 | Не брати optional lemon/bay/garlic | minor | Poaching незмінний | №4/№5/№10/№12 | так, flavourings optional | Допустимо, але safety hold лишається. |
| B03-02 | Skin-on bone-in → skinless boneless | major | Інша маса, heat transfer і timing | строгі профілі | ні | Новий неперевірений рецепт; не робити. |
| B03-03 | Вилучити 3 tbsp sugar і 2 tbsp butter | moderate | Менше solids/fat, інший flavour і finish | №8/№9/№10 | ні | Окреме ручне рішення; original не маскувати. |
| B03-04 | Вилучити optional toppings | minor | Custard незмінний | строгі профілі | так | Можливо; rice все одно не входить без quantity. |
| B03-04 | Вилучити 1/2 tsp base salt | moderate | Texture майже незмінна, flavour змінений | №10 | ні | Потребує окремої версії, не тихого редагування. |
| B03-05 | Вилучити ginger, garlic, scallion, soy, sesame oil, pepper | major | Змінює весь flavour system і recipe identity | №4/№5/№5п/№10/№12/flare | ні | Major rewrite заборонений; шукати plain source. |
| B03-06 | Вилучити blueberries, honey, cardamom і serving milk | moderate | Змінює sweet topping system; base ratio лишається | №8/№9/№12 | ні | Hold; спершу потрібен yield і авторська plain версія. |
| B03-07 | Water/soy/sugar/salt/garlic → plain water | moderate | Heat transfer близький, flavour/brine effect змінені | №4/№5/№10/№12 | частково дозволені substitutions, але не plain set | Не імпортувати як адаптацію без окремого review. |
| B03-08 | Stuffed apple → peeled plain apple | major | Вилучено filling, fat, sweetener і pan liquid | №4/№5п/№8/№9/flare | ні | Це новий рецепт; потрібне інше джерело. |
| B03-09 | Chocolate baked oatmeal → plain baked oatmeal | major | Вилучено structural banana/syrup/oil/cocoa/chips | більшість | ні | Reject як replacement. |
| B03-10 | Вилучити sugar, berries, butter й cinnamon | major | Інша hydration, binding і identity | строгі профілі | ні | Новий рецепт; не адаптувати. |
| B03-11 | Не sauté, подрібнити в purée, вилучити aromatics/spices | major | Інша технологія й texture | №4/№5п/№12/flare | ні | Не допускається; original оцінюється як є. |
| B03-12 | Вилучити sauté/onion/fennel/lemon | major | Plain potato soup із іншою flavour/solid ratio | №4/№5п/flare | ні | Потрібне інше джерело. |
| B03-13 | Thighs → breast; забрати sauce/pasta/cheese/aromatics | major | Інша bind, fat, moisture, cook endpoint і страва | строгі профілі | ні | Не адаптувати. |
| B03-14 | Перетворити spinach-mushroom Gruyère soufflé на plain curd bake | major | Інша protein matrix, rise і texture | строгі профілі | ні | Новий рецепт; шукати окреме джерело. |

Moderate adaptations: B03-03 sugar/butter, B03-04 salt, B03-06 sweet topping
system, B03-07 seasoned liquid. Major adaptations: B03-02, B03-05, B03-08,
B03-09, B03-10, B03-11, B03-12, B03-13, B03-14.

## Рішення підетапу 9F

Імпортовано оригінальні B03-03, B03-04, B03-11 і B03-12 з матрицями, наведеними
вище. Жодна клітинка не отримала `compatible_with_adaptation`: фактичні
sugar/butter, salt, sauté/aromatics і fennel збережені, тому статуси з аудиту не
розширювалися. Матриці попередніх восьми production-рецептів не змінювалися.
