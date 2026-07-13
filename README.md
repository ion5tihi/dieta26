# DIETA26

Україномовний mobile-first застосунок-довідник лікувальних режимів харчування.

Поточний стан: завершено Етап 4. PWA-каркас, доменна runtime-модель і дев’ять
дієтичних профілів із реєстром перевірених джерел уже додані. Рецепти, закупи
та локальні користувацькі дані додаються на наступних етапах згідно з
[`docs/ROADMAP.md`](docs/ROADMAP.md).

## Вимоги

- Node.js 24 або новіший;
- npm 11 або новіший.

У PowerShell із забороненим виконанням `npm.ps1` використовуйте `npm.cmd` замість
`npm`.

## Локальна розробка

```bash
npm ci
npm run dev
```

Dev server працює з base `/` і не реєструє production service worker.

## Production build

```bash
npm run build
```

Типова production-збірка використовує base `/dieta26/` для GitHub Pages.
Інший шлях можна передати через `VITE_BASE_PATH`; значення має бути URL-шляхом,
наприклад `/` або `/preview/dieta26/`.

Приклад для PowerShell:

```powershell
$env:VITE_BASE_PATH = '/'
npm.cmd run build
```

## Локальний production preview

```bash
npm run build
npm run preview
```

За замовчуванням застосунок доступний на
`http://127.0.0.1:4173/dieta26/`. Preview використовує той самий base, що й
типова production-збірка.

## Перевірка PWA

1. Виконайте `npm run build` і `npm run preview`.
2. Відкрийте `http://127.0.0.1:4173/dieta26/` у Chromium-браузері.
3. У DevTools відкрийте Application і перевірте Manifest, Service Workers та
   Cache Storage.
4. Дочекайтеся повідомлення «Застосунок готовий до роботи офлайн».
5. Увімкніть Offline у DevTools, перезавантажте сторінку й відкрийте кілька
   hash-маршрутів.
6. Для перевірки оновлення зберіть нову версію, перезапустіть preview і
   перевірте повідомлення з кнопкою «Оновити».

Service worker кешує лише локальний app shell. Зовнішні медичні та кулінарні
сайти не мають runtime-cache правил.

## Майбутнє встановлення на телефон

Після майбутнього HTTPS-деплою відкрийте URL застосунку в браузері телефона.

- Android/Chrome: меню браузера, потім «Встановити застосунок» або «Додати на
  головний екран».
- iPhone/Safari: «Поширити», потім «На початковий екран».

Публічного HTTPS-деплою на цьому етапі немає; GitHub Actions і Pages ще не
налаштовані.

## Перевірки коду

```bash
npm run format:check
npm run lint
npm run test
npm run build
```

Автоматичне форматування технічних файлів: `npm run format`.
