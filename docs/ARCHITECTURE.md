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
- `historicalStatus`
- `summary`
- `principles`
- `cookingMethods`
- `medicalSourceIds`
- `warnings`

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

- `title`
- `publisher`
- `author`
- `url`
- `sourceType`: `medical | culinary | historical`
- `accessedAt`
- `originalOrAdapted`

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
