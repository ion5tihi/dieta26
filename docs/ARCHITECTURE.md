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
- `exactAmount`
- `exactUnit`
- `displayAmount`
- `displayUnit`
- `suggestedPurchaseAmount`
- `suggestedPurchaseUnit`
- `purchaseSuggestionKind`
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

### Розрахункове ядро Етапу 6

Чисте ядро лежить у `src/domain/shopping/` і не імпортує React, browser API або
local storage. Основний entry point — `calculateShoppingList`, а допоміжні
модулі відповідають за масштабування, нормалізацію одиниць, aggregation key,
форматування кількостей, контрольовану точність, видалення selection і
структуровані помилки.

Вхідні recipes, products і selectedRecipes проходять runtime-валідацію до
розрахунку. Невідомі ID, дублікати selection/product ID, невалідні порції й
кількості, недозволені одиниці та несумісні категорії дають
`ShoppingCalculationError`, а не частковий мовчазний результат.

Масштабування використовує пряму формулу
`ingredient.amount × selectedServings / baseServings`. Кінцева кількість
нормалізується до 12 десяткових знаків; множення не використовує попередньо
округлений `scaleFactor`, щоб не накопичувати похибку.

Контрольовані сімейства одиниць:

- mass: `g`, `kg` → канонічна `g`;
- volume: `ml`, `l` → канонічна `ml`;
- piece: лише `piece`;
- spoon: `tsp`, `tbsp` → канонічна `tsp`, де `1 tbsp = 3 tsp`.

Ложкове співвідношення є лише кулінарною нормалізацією всередині сімейства, а
не перерахунком густини. Ядро не перетворює `ml` на `g`, ложки на масу або
`piece` на масу.

Aggregation key складається з `productId`, нормалізованого `state` і unit
family. `displayNameUk` не є ідентифікатором. Два входження одного продукту в
одному рецепті агрегуються в ShoppingItem, але лишаються двома окремими
простежуваними contributions.

`RecipeContribution` зберігає recipe ID/title, вибрані порції, original,
scaled і normalized amounts/units та ознаку optional. Runtime-схема
`ShoppingItem` перевіряє канонічну одиницю і рівність суми contributions
агрегованій кількості.

За замовчуванням optional-інгредієнти не входять до items, а повертаються в
`omittedOptionalIngredients` із warning. Опція `includeOptionalIngredients`
додає їх як звичайні contributions, не вирішуючи за користувача необхідність
покупки.

`exactAmount/exactUnit` завжди зберігають точну потребу в канонічній одиниці.
`displayAmount/displayUnit` можуть показати 1500 g як 1,5 kg. Для mass/volume
suggested purchase поки дорівнює точній потребі без округлення до фасування.
Дробовий `piece` зберігається точно, suggested purchase округлюється вгору і
створює warning. Spoon має `exact_only`.

Видалення рецепта виконується чистим `removeSelectedRecipe`, після чого список
повністю перераховується. ShoppingItem не мутується вручну. UI закупівель і
local storage на Етапі 6 не створювалися.

## Інтерфейс закупівель Етапу 7

`ShoppingProvider` володіє лише оперативним React-станом поточної вкладки:
вибраними рецептами й порціями, останнім результатом розрахунку, stale-ознакою,
UI-позначками pantry/purchased та статусом копіювання. На цьому етапі стан не
серіалізується, не пишеться в local storage і зникає після перезавантаження.

Результат змінюється тільки явним викликом `calculateShoppingList`. Зміна
рецепта, порцій або optional-політики не приховує попередній список, а позначає
його неактуальним до явного перерахунку. Pantry/purchased не змінюють вхідні
дані розрахунку й зберігаються окремо за тим самим aggregation key
`productId + state + unit family`; позначки взаємовиключні.

`buildShoppingCopyText` є чистим форматером. Він отримує результат ядра та
UI-позначки, групує лише те, що ще треба придбати, і не включає технічні ID,
demo-джерела чи приховані метадані. Clipboard API викликає лише React-компонент,
який показує окремий успішний або помилковий live-status.

## Локальне збереження Етапу 8

Незалежний від React persistence-шар лежить у `src/domain/persistence/`:

- `shoppingStorageSchema.ts` — strict Zod-схеми v1 та tolerant candidate для
  контрольованого відкидання невалідних selection/marks;
- `shoppingSignature.ts` — детермінована signature розрахунку;
- `migrations.ts` — чиста тестова міграція v0→v1;
- `shoppingStorage.ts` — read/write/reset adapter над вузьким `StorageLike`;
- `storageKeys.ts` — єдині константи key, schemaVersion і catalogVersion;
- `storageErrors.ts` — контрольовані коди помилок без stack trace в UI.

Стабільний ключ — `dieta26.shopping.v1`, schemaVersion — `1`, catalogVersion —
`demo-catalog-2026-07-13-v1`. Envelope містить `schemaVersion`, `savedAt` і
payload. Payload зберігає лише selectedRecipes, optional policy, hasCalculated,
signature останнього розрахунку, pantry/purchased за aggregation key та
catalogVersion. Recipe, ProductDefinition, ShoppingItem, clipboard/error status
і derived quantities не серіалізуються.

`ShoppingProvider` синхронно гідратується з adapter до першого UI-стану. Adapter
кешує результат першого читання, тому React StrictMode не дублює фізичне
читання. Autosave запускається ефектом лише коли JSON-fingerprint стійкого стану
змінився; transient state не викликає запису. Corrupt, unreadable або future
дані блокують autosave до явного reset.

Signature будується з відсортованих `recipeId + servings`, optional policy та
catalogVersion; `selectedAt` і порядок масиву її не змінюють. Якщо persisted
signature актуальна, ShoppingItem повторно створюються через
`calculateShoppingList`. Якщо selection/catalog змінився, вибір відновлюється,
але розрахунок позначається stale без показу старих quantities. Marks
відновлюються лише для aggregation keys нового результату; зниклі keys
прибираються.

Маршрут `/settings` пояснює межі приватності, показує `savedAt` і виконує
двоетапне namespaced-очищення. Серверної синхронізації немає.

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

## Production-рецепти Етапів 9B–9H

`src/data/production/recipeCatalog.ts` є єдиною production-колекцією рецептів.
Вона експортує валідовані `productionProducts`, `productionRecipeSources`,
`productionRecipes` і повний `productionRecipeDataContainer`. Модуль не
імпортує `src/data/demo/`; demo-fixtures лишаються ізольованими.

Integrity guard вимагає рівно 16 рецептів, унікальні ID/slug та нормалізовані
recipe identity, source ID/URL/identity і canonical product names, 9 клітинок
сумісності, чинні medical source IDs, HTTPS, attribution і verification,
узгоджені ProductDefinition та відсутність `draft`, demo й непідкріплених
`compatible_with_adaptation`. У Batch 01 імпортовано п'ять оригіналів; у Batch
02 — original B02-03/B02-04 та adapted B02-08; у Batch 03 — original
B03-03/B03-04/B03-11/B03-12; у Batch 04 — original
B04-01/B04-10/B04-11/B04-12. Єдина production-адаптація
замінює незбиране молоко на нежирне для пашотування тріски, має severity
`minor` і видиме редакційне disclosure DIETA26.

Shopping UI, hydration і calculation використовують production recipes та
products. Catalog marker змінено на
`production-catalog-2026-07-21-batch-04`, тому похідний старий розрахунок не
вважається актуальним після переходу з demo-каталогу; валідні selection
відновлюються лише для наявних production ID.

RecipeSource підтримує `verificationStatus` і `attribution`; Recipe — видимі
`yieldDescriptionUk`, `timeNotesUk`, `servingSuggestionsUk`, `technologyNotesUk`
і `warningsUk`. `servingSuggestionsUk` відділяє невиміряні рекомендації подачі
від базових інгредієнтів і shopping calculation; у Batch 03 це застосовано до
B03-03 і B03-04.
Невиміряні process materials зберігаються лише в технологічних примітках, а не
як shopping ingredients.

Source-native optional quantities `pinch` і `bunch` підтримуються окремими
контрольованими unit families без конверсії в tsp/g. Вони потрібні для optional
pepper/coriander B02-04 і за замовчуванням не входять до shopping result. Щіпка
солі B02-08 лишається невимірюваною process note й не є Ingredient.
