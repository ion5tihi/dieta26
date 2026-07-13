# DIETA26

Україномовний mobile-first застосунок-довідник лікувальних режимів харчування.

Поточний стан: завершено технічний каркас. Предметний контент, PWA-функції та
локальне збереження додаються на наступних етапах згідно з
[`docs/ROADMAP.md`](docs/ROADMAP.md).

## Вимоги

- Node.js 24 або новіший;
- npm 11 або новіший.

## Локальний запуск

```bash
npm ci
npm run dev
```

У PowerShell із забороненим виконанням `npm.ps1` використовуйте `npm.cmd` замість
`npm`.

## Перевірки

```bash
npm run format:check
npm run lint
npm run test
npm run build
```

Автоматичне форматування технічних файлів: `npm run format`.

