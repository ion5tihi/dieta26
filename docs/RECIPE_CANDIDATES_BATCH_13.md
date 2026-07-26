# DIETA26 — кандидати Recipe Batch 13

Дата дослідження і доступу до джерел: 2026-07-26. Scope: рівно 12 нових
source-original recipes; production-імпорт, adaptations, production IDs і slugs
не створювалися.

## Gap analysis чинного production-каталогу

У каталозі 41 рецепт і 369/369 compatibility records. Категорії: 13 main
(31,7%), 8 breakfast (19,5%), 6 soup (14,6%), по 5 side і dessert (по 12,2%),
2 snack (4,9%) і по 1 drink та bakery (по 2,4%). За основою:
vegetarian/chicken/fish = 29/5/7; серед 13 main лише 1 vegetarian, 5 chicken і
7 fish. Legume-led і tofu-led production recipes — 0.

Кількість production `compatible` за профілями: №4 — 5, №5 — 10, №5п — 0,
№8 — 14, №9 — 11, №10 — 21, №12 — 8, НЯК-загострення — 0,
НЯК-ремісія — 3. Отже, вихідні припущення підтверджено частково: каталог
зміщений не стільки до side, скільки до chicken/fish main, каш, супів і
десертів; vegetarian main, legume-led і tofu-led напрями справді майже або
повністю відсутні, а №5п і flare не мають жодного `compatible`.

Повторюються запечена/смажена риба, запечена курка, каші, пюре-супи, печені
овочеві side і фруктові десерти. Слабко представлені бобові й tofu як основа,
салати/намазки, vegetarian casseroles і skillet meals; drink та bakery мають
по одній позиції. Schema дозволяє лише `g`, `kg`, `ml`, `l`, `piece`, `tsp`,
`tbsp`; у ній немає `cup`, `can`, `package`, діапазонів чи взаємовиключних
ingredient branches. Тому solid/semi-solid cups, cans без єдиної маси,
невиміряні liquids і branches не можна чесно нормалізувати без adaptation.

## Стратегія і результат пошуку

Перевірено institutional recipe collections MedlinePlus/NLM і Food Hero,
Oregon State University Extension. До нумерації відсіяно всі cards, уже
наявні у production або Batch 01–12. Фінальні 12 дають 7 main, 6 vegetarian
main, 6 legume-led і 2 tofu-led кандидати; dessert — 1, drink/bakery — 0.

## Кандидати і рішення

| ID | Source title / робоча назва | Publisher / canonical URL | Category; form | Yield; time; endpoint | Decision | Точна причина |
| --- | --- | --- | --- | --- | --- | --- |
| B13-01 | Tofu “Egg” Salad / Салат-намазка з tofu | Food Hero, Oregon State University Extension; <https://foodhero.org/recipes/tofu-egg-salad> | main; vegetarian, cold mashed spread | 1 cup; prep/total 20 min; gently combined | `hold` | Source не задає servings, а yogurt має nonfat/lowfat branch; `baseServings` і один product не можна вибрати без редакційного рішення. |
| B13-02 | Tofu Banana Pudding / Банановий пудинг із tofu | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/tofu-banana-pudding/> | dessert; vegetarian, blended chilled pudding | 7 servings, 1/2 cup (120 g); 15 min; smooth and chilled | `accept` | Exact 16 oz/pieces/tbsp/tsp, integer servings, process і endpoint відтворюються без branch, conversion чи adaptation. |
| B13-03 | Vegetarian Chili / Вегетаріанський чилі з квасолею та булгуром | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/vegetarian-chili/> | main; vegetarian, legume skillet stew | 8 × 1 cup (236 g); 15/30/45 min; bulgur soft | `hold` | Mandatory solid cups і garlic branch; corn state та optional thinner-water note не дають однієї schema formula. |
| B13-04 | Tortilla Casserole / Тортилья-запіканка з чорною квасолею | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/tortilla-casserole/> | main; vegetarian, legume layered casserole | 12 wedges, 138 g; 15/15/30 min; cheese melted, filling hot | `hold` | Salsa cup, unmeasured oil/spray і cheese/corn product branches блокують source-original mapping. |
| B13-05 | Pumpkin Ricotta Stuffed Shells / Паста-черепашки з гарбузом і ricotta | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/pumpkin-ricotta-stuffed-shells/> | main; vegetarian, filled baked pasta | 6 × 2 shells (163 g); 20/45/65 min; covered 30 + uncovered 15 min | `hold` | Ricotta, pumpkin, Parmesan і sauce задані solid/semi-solid cups; garlic branch. |
| B13-06 | Spinach and Black Bean Enchiladas / Енчилади зі шпинатом і чорною квасолею | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/spinach-and-black-bean-enchiladas/> | main; vegetarian, legume rolled casserole | 16 × 1/2 enchilada (139 g); 15/20/35 min; hot, cheese bubbly | `hold` | Corn, cilantro і cheese мають solid-volume quantities; pan spray unmeasured. |
| B13-07 | Smashed Garbanzo Bean Salad / Розім’ятий салат із нуту | Food Hero, Oregon State University Extension; <https://foodhero.org/recipes/smashed-garbanzo-bean-salad> | main; vegetarian, legume sandwich filling | 3 cups; prep 20 min; mashed to preferred texture, chilled | `hold` | Немає servings; parsley/dill і relish/pickle branches змінюють mandatory identity. |
| B13-08 | Vegetable and Rice Skillet Meal / Овочево-рисова страва з квасолею | Food Hero, Oregon State University Extension; <https://foodhero.org/recipes/vegetable-and-rice-skillet-meal> | main; vegetarian, legume rice skillet | 8 cups; 10/30 min; simmer 20–25 min | `hold` | Open mixed-vegetable formula, fresh/ground ginger branch і solid cups; servings не задані. |
| B13-09 | Kale and White Bean Soup / Суп із kale та білою квасолею | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/kale-and-white-bean-soup/> | soup; vegetarian, legume chunky soup | 5 × 1 cup (241 g); 15/15/30 min; kale softened | `hold` | Garlic, butter/margarine, broth, cooked/canned bean, tomato і fresh/frozen kale branches плюс solid cups. |
| B13-10 | Autumn Squash Bisque with Ginger / Осінній крем-суп із гарбуза та імбиру | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/autumn-squash-bisque-with-ginger/> | soup; vegetarian, puréed soup (лише authored vegetable-broth branch) | 10 × 1 cup (286 g); 15/45/60 min; squash tender, puréed, reheated | `hold` | Pear, ginger і chicken/vegetable-broth branches та yogurt solid volume не утворюють одну source-original formula. |
| B13-11 | Mashed Parsnips and Potatoes / Пюре з пастернаку й картоплі | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/mashed-parsnips-and-potatoes/> | side; vegetarian, boiled mash | 6 × 1/2 cup (131 g); 15/25/40 min; vegetables soft, mashed | `hold` | Yogurt/milk, margarine/butter і “peel if needed” branches; dairy cup не має source mass. |
| B13-12 | Baked Zucchini with Tomato Sauce / Кабачок, запечений із томатами | MedlinePlus/NLM; Food Hero attribution; <https://medlineplus.gov/recipes/baked-zucchini-with-tomato-sauce/> | side; vegetarian, baked vegetable | 8 × 1/2 cup (102 g); 5/45/50 min; 375°F, uncovered 35–40 min | `hold` | Garlic branch і 1 tbsp solid Parmesan без source mass блокують exact schema mapping. |

Результат: **1 `accept`, 11 `hold`, 0 `reject`**. Медична сумісність не була
source-fidelity gate; рішення стосуються лише відтворюваності canonical formula.

## Production shortlist

| ID | Назва | Category | Source / yield | ProductDefinition estimate | Source registry | Обмеження і технічна готовність |
| --- | --- | --- | --- | --- | --- | --- |
| B13-02 | Банановий пудинг із tofu | dessert | MedlinePlus; 7 × 1/2 cup (120 g) | орієнтовно 2 new (`silken-tofu`, `vanilla`), banana/sugar reusable | +1 canonical culinary record | Soy; 17 g carbohydrate/11 g sugars; exact oz/piece/tbsp/tsp, yield, blending, chilling і storage готові без adaptation. |

Estimate не створює ProductDefinition. Production-імпорт потребує окремого
завдання.

## Duplicate audit

Перевірено 12 Batch IDs, canonical URLs, normalized source titles, українські
назви й identities проти 41 production recipes, production IDs/slugs/source
registry та Batch 01–12. IDs/URLs/identities унікальні; exact URL, redirect,
mirror, renamed card і functional duplicates — 0.

- B13-01 — cold tofu-mayonnaise spread, не baked tofu, tofu scramble чи layered
  tofu enchiladas із Batch 11/12.
- B13-02 — silken-tofu/banana chilled pudding, не banana ice cream, warm banana
  dessert або smoothie.
- B13-03 — bean-bulgur skillet chili, не black-bean soup, lentil pasta чи taco
  filling.
- B13-04 — layered tortilla/bean/corn casserole, не tofu enchiladas або potato
  filling.
- B13-05 — pumpkin-ricotta filled pasta shells, не pumpkin soup або prior pasta
  bakes.
- B13-06 — rolled spinach/black-bean enchiladas, не B12 tofu enchiladas: protein,
  filling and assembly identity differ.
- B13-07 — cold mashed garbanzo sandwich filling, не hummus, dry-roasted beans
  або lentil filling.
- B13-08 — one-pan rice/potato/kidney-bean meal, не Mediterranean potato tray
  bake, quinoa side або savoury rice candidate.
- B13-09 — chunky kale/white-bean soup, не minestrone, black-bean soup або
  vegetable soups.
- B13-10 — pear/ginger winter-squash purée, не production pumpkin soup або
  roasted squash soup candidate.
- B13-11 — mixed parsnip-potato boiled mash, не potato-garlic or cauliflower
  mash.
- B13-12 — zucchini rounds baked under canned tomato, не baked tomato slices,
  ratatouille або tomato crumpet.

Production count лишився 41; compatibility — 369/369; marker —
`production-catalog-2026-07-25-batch-12`; persistence schema — v1. Batch 13
production і Batch 14 research не розпочато.
