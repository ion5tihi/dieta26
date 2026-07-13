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

- Коректний web app manifest.
- Іконки потрібних розмірів.
- Service worker із безпечним оновленням кешу.
- App shell і рецептурна база доступні офлайн після першого завантаження.
- Зовнішні URL джерел не кешувати як частину застосунку.
- Показувати зрозуміле повідомлення про доступне оновлення.
- Врахувати базовий шлях репозиторію GitHub Pages.
- Пряме відкриття маршрутів не повинно давати 404; обрати HashRouter або коректний SPA fallback і зафіксувати рішення.
- Deployment workflow запускається після перевірок і production build.
- Не публікувати до окремої команди користувача.
