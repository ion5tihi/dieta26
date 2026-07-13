# DIETA26 — архітектура і модель даних

## Рекомендована архітектура

Перша версія — статичний клієнтський застосунок:

- React;
- TypeScript;
- Vite;
- `vite-plugin-pwa`;
- React Router або еквівалент із підтримкою GitHub Pages;
- локальне сховище з версіонованою схемою; для складніших даних допустимий IndexedDB;
- Vitest для модульних тестів;
- Testing Library для компонентів;
- Playwright для критичних користувацьких сценаріїв;
- GitHub Actions для GitHub Pages.

Не додавати бекенд, API, авторизацію, сторонню аналітику або AI-функції без окремого рішення в `docs/DECISIONS.md` і підтвердження користувача.

## Основна модель даних

### DietProfile

- `id`
- `slug`
- `titleUk`
- `kind`: `classic_table | clinical_mode`
- `historicalStatus`: `historical | contemporary | mixed_reference`
- `statusLabelUk`
- `summaryUk`
- `whatIsUk`
- `whenUsedUk`
- `principlesUk`
- `cookingMethodsUk`
- `sourceIds`
- `warningsUk`
- `verifiedAt`
- `reviewStatus`

### Recipe

- `id`
- `slug`
- `titleUk`
- `summaryUk`
- `category`
- `baseServings`
- `yieldAmount`
- `yieldUnit`
- `prepMinutes`
- `cookMinutes`
- `temperatureC` за наявності
- `ingredients`
- `stepsUk`
- `dietCompatibility`
- `allergens`
- `lactoseStatus`
- `source`
- `adaptations`
- `reviewStatus`: `draft | source_checked | medically_checked | approved`

### Ingredient

- `productId`
- `displayNameUk`
- `amount`
- `unit`: `g | kg | ml | l | piece | tsp | tbsp`
- `state`: наприклад `dry`, `cooked`, `peeled`, `fillet`, `whole`
- `shoppingCategory`
- `optional`
- `noteUk`

### RecipeSource

- `id`
- `title`
- `publisher`
- `author` за наявності
- `url`
- `sourceType`: `medical | culinary | historical`
- `accessedAt`
- `notesUk` за наявності

### SelectedRecipe

- `recipeId`
- `servings`
- `selectedAt`

### ShoppingItem

- `productId`
- `displayNameUk`
- `normalizedAmount`
- `normalizedUnit`
- `state`
- `shoppingCategory`
- `recipeContributions`
- `pantryExcluded`
- `purchased`

Усі дані мають проходити runtime-валідацію. Рецепт без джерела, порцій, коректних інгредієнтів або статусу перевірки не може потрапити в production-каталог.

### Реалізована модель Етапів 3–4

Доменні схеми лежать у `src/domain/schemas/` і не залежать від React:

- `primitives.ts` — контрольовані одиниці, стани продуктів, категорії закупівель, базові числові, текстові, URL і date/time-схеми;
- `product.ts` — канонічний `ProductDefinition`, окремий від конкретного інгредієнта рецепта;
- `source.ts` — `RecipeSource` і колекція джерел з обов’язковим HTTPS URL;
- `recipe.ts` — `Ingredient`, `RecipeAdaptation`, `DietCompatibility`, `Recipe` і колекція рецептів;
- `dietProfile.ts` — модель `DietProfile`, історичні статуси, видима українська позначка статусу і колекція профілів;
- `shopping.ts` — схеми `SelectedRecipe`, `RecipeContribution` і `ShoppingItem`;
- `dataContainer.ts` — версійований контейнер даних із `schemaVersion`, `exportedAt` і `payload`.

TypeScript-типи виводяться зі схем через `z.infer` у `src/domain/types/`.
Це робить Zod-схеми єдиним джерелом правди й не створює паралельної ручної
моделі, яка може розійтися з runtime-валідатором.

Валідаційні функції лежать у `src/domain/validation/`. Основні entry points:

- `parseRecipe` і `safeParseRecipe`;
- `parseDietProfile`;
- `parseProductDefinition`;
- `parseRecipeSource`;
- `parseRecipeSourceCollection`;
- `parseRecipeCollection`;
- `parseDietProfileCollection`;
- `parseSelectedRecipe`;
- `parseShoppingItem`;
- `parseAppDataContainer` і `safeParseAppDataContainer`.

Помилки Zod нормалізуються в `DomainValidationError`: кожна issue містить шлях
до поля, зрозуміле повідомлення і, коли можливо, ідентифікатор проблемного
елемента. Майбутній імпорт рецептів має проходити через ці parse/safeParse
функції до потрапляння даних у локальний каталог або сховище.

Модель підтримує майбутній закупівельний калькулятор без реалізації алгоритму
Етапу 6: `Ingredient` зберігає точну кількість у рецепті, `ProductDefinition`
описує канонічний продукт, дозволені одиниці й закупівельну категорію, а
`ShoppingItem` містить нормалізовану кількість і походження з рецептів.

Початкова версія формату зафіксована константою `CURRENT_SCHEMA_VERSION`.
Контейнер даних приймає лише цю версію, щоб Етап 8 міг додати безпечні міграції
без припущення, що структура локальних даних ніколи не зміниться.

### Production-дані Етапу 4

Production-реєстр дієтичних профілів лежить у `src/data/production/dietProfiles.ts`.
Він містить дев’ять профілів із `source_checked` статусом:

- шість класичних історичних столів: №4, №5, №8, №9, №10, №12;
- один змішаний профіль: стіл №5п / після гострого панкреатиту;
- два сучасні клінічні режими НЯК: загострення і ремісія.

Профілі посилаються на окремий реєстр із восьми джерел типів `medical` і
`historical`. Production-модуль під час імпорту виконує runtime-валідацію
профілів і джерел, перевіряє існування кожного `sourceId`, вимагає медичне
джерело для contemporary та mixed профілів і блокує заборонені формулювання на
кшталт обіцянок лікування або заміни медикаментозної терапії.

Інтерфейс Етапу 4 використовує ці дані напряму:

- `/profiles` показує список усіх профілів;
- `/profiles/:slug` показує деталі профілю, попередження і джерела;
- `/methodology` показує повний реєстр джерел.

На Етапі 4 не додавалися рецепти, продукти, закупівельна логіка, local storage,
GitHub Actions або деплой.

### Демонстраційний каталог Етапу 5

Десять UI-fixtures ізольовані в `src/data/demo/recipeFixtures.ts`. Модуль
експортує окремі валідовані реєстри demo-рецептів, demo-продуктів і
demo-джерел. Усі рецепти мають статус `draft`, явну позначку «тестовий» у
назві, а джерела ведуть лише на `https://example.com/...`.

`assertDemoRecipeIntegrity` додатково перевіряє ID і slug через чинні collection
schemas, існування кожного diet/source/product ID, дозволені одиниці продуктів,
наявність адаптацій для adapted-рецептів і неможливість використати demo-рецепт
зі статусом, відмінним від `draft`.

Чиста функція `src/domain/recipes/filterRecipes.ts` виконує пошук, фільтрацію та
сортування поза React. Для кількох профілів діє AND: кожен вибраний profile ID
повинен мати позитивний запис сумісності. `compatible` і
`compatible_with_adaptation` проходять; `individual_tolerance` проходить лише
після явного перемикача; `not_compatible` і відсутній запис не проходять ніколи.

Інтерфейс використовує маршрути `/recipes` і `/recipes/:slug` та розділені
компоненти каталогу, фільтрів, картки, детальної сторінки, badge, demo-notice і
not-found state. Масштабування порцій, закупівельні дії, local storage і
production recipe collection навмисно не реалізовані на Етапі 5.

## PWA та GitHub Pages

### Реалізований PWA-каркас

- `vite-plugin-pwa` працює у стратегії `generateSW`.
- Production build і preview за замовчуванням використовують Vite base
  `/dieta26/`; для іншого розміщення шлях перевизначається через
  `VITE_BASE_PATH`.
- Локальний dev server використовує base `/` і не вмикає production service
  worker.
- Клієнтська навігація використовує `HashRouter`, тому маршрути після `#` не
  потребують server-side SPA fallback і не дають 404 на GitHub Pages.
- Manifest має scope і start URL `/dieta26/`, українську мову, standalone mode,
  portrait orientation і локальні PNG-іконки.
- Workbox precache містить app shell, manifest, favicon та PWA-іконки.
- `navigateFallback` повертає кешований `index.html` для навігаційних запитів у
  межах service worker scope.
- `cleanupOutdatedCaches` видаляє застарілі precache-набори.
- Runtime caching не налаштований. Зовнішні медичні, кулінарні та інші сайти не
  кешуються service worker застосунку.
- Реєстрація виконується через `virtual:pwa-register` у режимі `prompt`.
- Інтерфейс показує окремі українські повідомлення про готовність до офлайну та
  доступну версію; оновлення запускається лише кнопкою користувача.

### Локальні PWA-ресурси

- `public/favicon.png` — favicon 48×48.
- `public/icons/pwa-192x192.png` — стандартна іконка 192×192.
- `public/icons/pwa-512x512.png` — стандартна іконка 512×512.
- `public/icons/pwa-maskable-512x512.png` — maskable-іконка 512×512 із мотивом у
  безпечній зоні.
- `scripts/generate-pwa-icons.ps1` відтворює службові іконки через системний
  .NET без runtime-залежності застосунку.

### Подальше розгортання

- GitHub Actions і Pages не налаштовані на Етапі 2.
- Deployment workflow має запускатися лише після всіх перевірок і production
  build.
- Не публікувати до окремої команди користувача.
