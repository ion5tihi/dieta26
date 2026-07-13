# DIETA26 — поточний стан

Останнє оновлення: 2026-07-13.

## Поточний етап

Етап 2. PWA-каркас.

Статус: завершено.

## Межа попереднього етапу

- Перевірено `git status`, `git diff`, staged-склад і фактичні файли Етапу 1.
- Повторно пройдено format, lint, unit test і production build Етапу 1.
- Сторонніх змін не виявлено.
- Git identity була налаштована; глобальна Git-конфігурація не змінювалася.
- Створено початковий коміт `5e6b7d5 chore: scaffold dieta26 application`.
- Через різних власників sandbox і робочої теки для коміту застосовано лише
  одноразовий параметр `-c safe.directory=C:/Users/khvor/dieta26`.

## Що зроблено

- Додано `vite-plugin-pwa` 1.3.0 зі стратегією `generateSW`.
- Створено український web app manifest із standalone display, portrait
  orientation, кольорами поточного інтерфейсу, scope і start URL `/dieta26/`.
- Production build і preview мають base `/dieta26/`; доступне перевизначення
  через `VITE_BASE_PATH`.
- `BrowserRouter` замінено на `HashRouter` для сумісності з GitHub Pages.
- Service worker precache містить локальний app shell і PWA-assets; увімкнено
  очищення застарілих кешів і navigation fallback.
- Зовнішній runtime caching не додано.
- Реалізовано ручну реєстрацію service worker через `virtual:pwa-register`.
- Додано українські повідомлення про готовність до офлайну та доступне
  оновлення, кнопку «Оновити» і закриття повідомлення.
- Додано тести обох станів PWA-повідомлення та дії оновлення.
- Створено favicon 48×48, іконки 192×192, 512×512 і maskable 512×512.
- Додано відтворюваний скрипт генерації іконок без runtime-залежності.
- GitHub Actions, деплой, предметні моделі, профілі, дизайн і рецепти не
  створювалися.

## Виконані перевірки

- `npm.cmd run format:check` — успішно.
- `npm.cmd run lint` — успішно без попереджень.
- `npm.cmd run test` — 2 test files passed, 3 tests passed.
- `npm.cmd run build` — успішно; PWA precache містить 10 записів, створено
  `dist/manifest.webmanifest`, `dist/sw.js` і Workbox runtime.
- Manifest розібрано як JSON; перевірено name, short_name, lang, display,
  orientation, description, кольори, start URL, scope та три icon-записи.
- Фактичні PNG-розміри перевірено через `System.Drawing`: 48×48, 192×192,
  512×512 і maskable 512×512.
- Перевірено production HTML: manifest, favicon, іконки та assets мають base
  `/dieta26/`.
- Перевірено service worker: відносний precache працює в scope `/dieta26/`,
  зовнішніх HTTP URL і runtime-cache правил немає.
- Запущено `npm.cmd run preview`; головна сторінка, manifest, service worker,
  favicon і три іконки відповіли HTTP 200 з правильними MIME-типами.
- У Chromium-браузері отримано реальне повідомлення про готовність до офлайну й
  перевірено hash-маршрут `#/recipes`.
- Для офлайн-перевірки preview-сервер повністю зупинено, HTTP-недоступність
  підтверджено окремим запитом, після чого браузер успішно перезавантажив
  `#/recipes` із service worker cache.
- `git diff --check` запускається перед фінальним комітом Етапу 2.

## Відомі обмеження

- Браузерний інтерфейс середовища не експонував системний install prompt або
  окремий installability-аудит; фактичне встановлення на ОС не перевірено.
- Реальний цикл появи нової production-версії не моделювався; callback, кнопка
  оновлення і закриття повідомлення покриті unit-тестами.
- HTTPS і GitHub Pages не розгорнуті, тому інсталяцію на фізичному телефоні не
  перевірено.
- Етап 12 надалі має виконати повну матрицю онлайн/офлайн та оновлення кешу.

## Наступний рекомендований етап

Етап 3. Модель даних і валідація.

Переходити до нього лише після наступного запуску або прямої команди
користувача.
