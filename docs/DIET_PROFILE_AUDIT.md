# DIETA26 — аудит дієтичних профілів Етапу 4

Дата аудиту: 2026-07-13.

## Межі аудиту

Перевірено дев’ять production-профілів і вісім джерел у
`src/data/production/dietProfiles.ts`. Рецепти, продукти, закупівельний
калькулятор, local storage, GitHub Actions і деплой не входили в Етап 4.

## Профілі

| Профіль | Тип | Статус |
| --- | --- | --- |
| Класичний стіл №4 | `classic_table` | історичний |
| Класичний стіл №5 | `classic_table` | історичний |
| Стіл №5п / після гострого панкреатиту | `clinical_mode` | історична назва + сучасні рекомендації |
| Класичний стіл №8 | `classic_table` | історичний |
| Класичний стіл №9 | `classic_table` | історичний |
| Класичний стіл №10 | `classic_table` | історичний |
| Класичний стіл №12 | `classic_table` | історичний |
| НЯК — загострення | `clinical_mode` | сучасний |
| НЯК — ремісія | `clinical_mode` | сучасний |

Ключові розмежування:

- №5 і №5п є різними профілями.
- №4 не ототожнюється з НЯК-загостренням.
- №8 не містить персонального калькулятора схуднення або жорстких цілей.
- №12 позначений як застаріла історична концепція.
- НЯК-профілі не подають дієту як самостійний спосіб індукції ремісії або
  заміну лікувальних призначень.

## Джерела

| ID | Тип | Перевірка |
| --- | --- | --- |
| `espen-pancreatitis-2024` | `medical` | ScienceDirect сторінка з PII `S0261561423004594`, DOI `10.1016/j.clnu.2023.12.019`, Clinical Nutrition 43(2), 2024. |
| `ecco-ibd-diet-consensus-2025` | `medical` | Oxford Academic сторінка consensus ECCO з датою публікації 2025-07-12. |
| `ccf-what-should-i-eat-ibd` | `medical` | Crohn’s & Colitis Foundation IBD diet guide. |
| `stanford-low-fiber-diet` | `medical` | Stanford Digestive Health Center PDF `Low Fiber Diet`. |
| `moz-order-931` | `medical` | Офіційна сторінка zakon.rada.gov.ua наказу МОЗ №931. |
| `moz-instruction-931` | `medical` | Офіційна сторінка zakon.rada.gov.ua інструкції до наказу МОЗ №931. |
| `nuph-therapeutical-nutrition` | `historical` | PDF Національного фармацевтичного університету, технічно перевірено HTTP HEAD 200. |
| `mnau-dietology-2023` | `historical` | PDF МНАУ `Дієтологія: конспект лекцій`, автор О. М. Савінок. |

## Runtime-запобіжники

- `DietProfile` вимагає `sourceIds`, `verifiedAt`, `reviewStatus`,
  `statusLabelUk`, `whatIsUk`, `whenUsedUk`, `principlesUk`,
  `cookingMethodsUk` і `warningsUk`.
- `parseRecipeSourceCollection` перевіряє реєстр джерел і унікальність ID.
- `assertDietProfileProductionIntegrity` перевіряє існування кожного `sourceId`.
- Contemporary і mixed профілі мають принаймні одне `medical` джерело.
- Заборонені формулювання на кшталт гарантованого лікування або самостійного
  скасування ліків блокуються тестами.

## Виконані перевірки

- `npm.cmd run format:check`
- `npm.cmd run lint`
- `npm.cmd run test`
- `npm.cmd run build`
- Production preview: `/profiles` показує 9 профілів, сторінка №5п показує
  джерела, `/methodology` показує 8 джерел, console errors відсутні.
- Mobile preview 390×844: горизонтального overflow не виявлено.

Стан після аудиту: профілі готові для Етапу 4, але не є медичним призначенням і
не замінюють консультацію фахівця.
