# DIETA26 — кандидати Recipe Batch 14

Дата дослідження і доступу до джерел: 2026-07-26. Scope: рівно 12 нових
source-original recipes; production-імпорт, adaptations, production IDs і slugs
не створювалися.

## Початкова контрольна точка

- Гілка `master`; HEAD `51761df2e5c203087e67297cbc1fc99ba120855c`,
  `feat: add thirteenth production recipe batch`; дерево було чистим.
- Production: 42 recipes і 378/378 compatibility records; marker
  `production-catalog-2026-07-26-batch-13`; app/shopping persistence schema v1.
- Integrity suite `src/data/production/recipeCatalog.test.ts`: 56/56.
- Research Batch 14 і production-імпорт Batch 14 до цього етапу не починалися.

## Gap analysis 42 production recipes

Фактичний розбір `productionRecipes`, а не перенесення старого підсумку:

| Категорія | Кількість | Частка |
| --- | ---: | ---: |
| main | 13 | 31.0% |
| breakfast | 8 | 19.0% |
| soup | 6 | 14.3% |
| dessert | 6 | 14.3% |
| side | 5 | 11.9% |
| snack | 2 | 4.8% |
| drink | 1 | 2.4% |
| bakery | 1 | 2.4% |

За основою страви vegetarian/chicken/fish = **30/5/7**. Серед 13 main досі
лише 1 vegetarian проти 5 chicken і 7 fish. Після Batch 13 є один tofu-led
dessert, але legume-led main і tofu-led main — **0**. Основні білкові центри
каталогу: fish 7, chicken 5, egg-led 2, tofu-led 1; dairy часто допоміжний, а
цілі бобові не є основою жодного production recipe.

| Профіль | compatible | individual_tolerance | not_compatible |
| --- | ---: | ---: | ---: |
| №4 | 6 | 9 | 27 |
| №5 | 11 | 24 | 7 |
| №5п | 0 | 17 | 25 |
| №8 | 15 | 22 | 5 |
| №9 | 11 | 21 | 10 |
| №10 | 22 | 10 | 10 |
| №12 | 9 | 15 | 18 |
| НЯК — загострення | 0 | 12 | 30 |
| НЯК — ремісія | 3 | 39 | 0 |

Усі 42 × 9 = 378 клітинок заповнені. №5п і НЯК-загострення не мають жодного
production `compatible`. Повторюються chicken/fish baked mains, каші,
пюре-супи, картопляні sides і фруктово-молочні desserts. Структурні прогалини:
повноцінні vegetarian mains, bean/tofu mains, legume stews/curries, baked
legume patties та інші технології поза кашами, пюре й запеченою рибою.

Чинна schema підтримує `g`, `kg`, `ml`, `l`, `piece`, `pinch`, `bunch`, `tsp`
і `tbsp`, але не `handful`, невиміряний spray/taste, tin без маси, приблизну
воду або взаємовиключні product branches. Вибір Batch 14 прямо спрямовано на
прогалину vegetarian/legume/tofu mains; усі 12 cards — доросло застосовні
сімейні страви NHS, а не дитяче прикормлювання.

## Стратегія і результат пошуку

Безпосередньо відкрито NHS Healthier Families canonical pages. До нумерації
відсіяно production recipes і всі cards Batch 01–13. Фінальні 12 — vegetarian;
10 є main або повноцінними soup-main, 8 legume-led, 2 tofu/soy-led; технології
включають poaching eggs in sauce, bean stew, curry, pilau, baked falafel,
cobbler і risotto. Search snippets не використовувалися як recipe body.

## Кандидати і рішення

| ID | Source title / робоча назва | Publisher / canonical URL | Category; form | Yield; time; endpoint | Decision | Точна причина |
| --- | --- | --- | --- | --- | --- | --- |
| B14-01 | Caribbean tofu and sweet potato curry with rice and peas / Карибське карі з tofu, бататом, рисом і квасолею | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/caribbean-tofu-and-sweet-potato-curry-with-rice-and-peas/> | main; tofu- and legume-led curry with rice | 4; 20/90 min; beans soft, rice tender, tofu golden, sweet potato soft/curry thick | `hold` | Rice stage requires unmeasured water to a 2.5 cm level and curry says “about 500 ml”; exact scalable process water is unresolved. |
| B14-02 | Brainy beans on toast / Квасоля з овочами на цільнозерновому тості | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/healthy-beans-on-toast/> | main; legume toast skillet | 4; 10/10 min; process water evaporated, beans piping hot | `hold` | Mandatory freshly ground black pepper has no quantity; silently omitting or assigning a pinch would be adaptation. |
| B14-03 | Egg shakshuka / Шакшука з нутом, шпинатом і яйцями | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/shakshuka/> | main; vegetarian chickpea-and-egg skillet | 4; 15/30 min; sauce thick, chickpeas softened, egg whites set | `accept` | All mandatory amounts, optional items, four servings and staged endpoints are exact and schema-compatible; variations are clearly separate information. |
| B14-04 | Hearty vegetable and lentil soup / Овочевий суп-пюре з червоною сочевицею | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/vegetable-and-lentil-soup/> | soup-main; blended lentil soup | 4; 15/30 min; vegetables/lentils tender, soup blended | `hold` | Ingredient list has one pepper pinch, but method additionally requires seasoning to taste and “extra” pepper without quantity. |
| B14-05 | Veg and lentil cobbler / Овочево-сочевичний коблер зі scone topping | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/vegetable-and-lentil-cobbler/> | main; baked lentil casserole | 4; 25/40 min; filling thick, topping risen/golden | `hold` | Cauliflower and mushrooms are measured as handfuls; process water is a 3–4 tbsp range, so one exact formula cannot be encoded. |
| B14-06 | Pea poppin’ risotto / Різото з горошком і шпинатом | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/pea-and-spinach-risotto/> | main; pea-led risotto | 6; 10/35 min; rice cooked, stock absorbed, green sauce reheated | `hold` | Spinach fresh/frozen state and mint/basil/parsley plus fresh/dried herb branches change product/state/amount identity. |
| B14-07 | Veggie spag bol / Вегетаріанські spaghetti bolognese | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/veggie-spag-bol-recipe/> | main; soy/plant-mince pasta | 4; 20/35 min; sauce simmered, pasta slightly firm | `hold` | Chopped tomatoes are one tin without mass, chilli has red/green branch, and sauce permits unmeasured extra water. |
| B14-08 | Tasty vegetarian chilli / Вегетаріанський чилі з квасолею та рисом | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/tasty-vegetarian-chilli/> | main; legume/plant-mince chilli | 4; 10/30 min; chilli simmered 25–30 min, rice cooked | `hold` | Vegetarian/vegan mince branch, preferred rice identity and mandatory final pepper without amount prevent one source-original shopping formula. |
| B14-09 | Falafel / Запечений фалафель у піті з овочами | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/falafels/> | main; baked chickpea patties | 4; 15/25 min + 30 min chill; 16 balls, baked/turned | `hold` | “A few” lettuce leaves and unmeasured tray grease are mandatory; schema cannot encode either exactly. |
| B14-10 | Ewa oloyin with plantain / Нігерійська медова квасоля з плантаном | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/ewa-oloyin-with-plantain/> | main; legume stew with steamed plantain | 4; 10/50 min; beans mash easily, plantain fork-soft | `hold` | Honey-bean/black-eyed-bean branch changes product identity; conditional water is added in open 200 ml increments until tender. |
| B14-11 | Vegetarian Jamaican rundown / Ямайське овочеве рагу з квасолею | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/vegetarian-jamaican-rundown/> | main; legume-coconut stew | 4; 20/25 min; vegetables softened/cooked through | `hold` | Kidney beans are two tins without size, spray is only quantified in the method, and 130 g optional rice conflicts with 4 × 75 g serving text. |
| B14-12 | Pigeon peas pilau with carrot pickle / Плов із голубиним горохом і морквяним pickle | NHS Healthier Families; <https://www.nhs.uk/healthier-families/recipes/pigeon-peas-pilau-with-carrot-pickle/> | main; legume whole-grain pilau | 4; 10/40 min; water absorbed, rice fluffy | `hold` | Oil is rapeseed/vegetable branch; ginger is thumb-sized; chilli, lime and drizzle are “to taste”/unmeasured. |

Результат: **1 `accept`, 11 `hold`, 0 `reject`**. Жоден blocker не виправлявся
адаптацією; hold candidates можуть бути переглянуті лише після точних даних або
виправлення canonical card publisher-ом.

## Decision packet і production shortlist

Shortlist точно дорівнює множині accepts:

| ID | Назва | Source / yield | Endpoint | ProductDefinition estimate | Source registry | Compatibility summary |
| --- | --- | --- | --- | --- | --- | --- |
| B14-03 | Шакшука з нутом, шпинатом і яйцями | NHS Healthier Families; 4 servings (1/4 recipe) | sauce thick; chickpeas softened; 6 egg whites set after 6–8 min, firmer-yolk authored extension retained | орієнтовно 3 new: tinned chopped tomatoes, drained tinned chickpeas, spinach; решта reusable | +1 institutional-verified culinary record | N/N/N/I/I/N/N/N/I; spicy tomato, whole legumes, sodium and fibre are main limitations |

Optional 0.5 tsp salt and 15 g coriander are representable as optional. The
separate vegetable-swap and bread-serving suggestions do not alter the base
formula. ProductDefinition estimate is planning only; production data were not
created. Production import Batch 14 requires a separate task.

## Hold packet

- B14-01 — approximate/conditional process water.
- B14-02 — mandatory pepper lacks amount.
- B14-04 — extra pepper “to taste” exceeds the listed pinch.
- B14-05 — two handful quantities and a water range.
- B14-06 — ingredient/state/amount branches for spinach and herbs.
- B14-07 — tin without mass, chilli branch, unmeasured extra water.
- B14-08 — mince/rice branches and unmeasured final pepper.
- B14-09 — “few” lettuce leaves and unmeasured tray grease.
- B14-10 — bean identity branch and open conditional water.
- B14-11 — tins without size, spray representation and rice-yield conflict.
- B14-12 — oil branch, thumb-sized ginger and unmeasured chilli/lime.

Rejects: none. All hold blockers are explicit; no candidate is silently promoted.

## Duplicate audit і canonical URL index

Compared 12 Batch IDs, URLs, normalized titles and identities with 42 production
recipes, production source registry and Batch 01–13. Result: 12 unique URLs,
12 unique identities, 0 exact/redirect/mirror/prior-card duplicates and 0
functional duplicates. B14-01 differs from prior baked tofu/enchiladas; B14-03
is an egg-poached chickpea skillet; B14-05 is the first lentil cobbler; B14-09
is a baked shaped chickpea main; B14-10/11/12 introduce distinct Nigerian,
Jamaican and pilau processes. The twelve canonical URLs are the URLs in the
candidate table and were all opened on 2026-07-26.

Production count remains 42; compatibility 378/378; marker Batch 13;
persistence schema v1. Production data/code, ProductDefinition, RecipeSource,
UI, shopping and persistence were not changed. Research Batch 15, production
import, push and deploy were not started.
