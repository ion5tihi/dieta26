# DIETA26 — Research Recipe Batch 29

Дата дослідження: **2026-08-24**. Етап є лише дослідницьким і документаційним.
Production Batch 25 не розпочато; production-рецепти, продукти, джерела,
compatibility, marker, schema і storage key не змінено.

## Мета і checkpoint

Мета — знайти відтворювані institutional recipes у трьох дозволених сімействах,
які могли б отримати `№5п C OR UC flare C`. Початковий checkpoint підтверджено:
clean `master`, `f8ca7a3b10de79acd6a1cc8d1267248b8aa8aa5b`,
`docs: correct twenty-eighth recipe audit`; parent
`3208ad1cd6996862b948398d57de019b1dd8c93e`,
`docs: research twenty-eighth recipe batch`; staging був порожній.

## Перевірений live baseline

Focused structural test підтвердив **74 recipes / 209 products / 69 recipe
sources / 666 compatibility records**. Категорії
main/breakfast/soup/side/dessert/snack/drink/bakery =
**21/12/10/10/6/5/7/3**; vegetarian/chicken/fish = **56/9/9**. Marker =
`production-catalog-2026-07-30-batch-24`; persistence schema = `v1`; storage
key = `dieta26.shopping.v1`.

| Profile | C | I | N |
| --- | ---: | ---: | ---: |
| №4 | 10 | 29 | 35 |
| №5 | 25 | 39 | 10 |
| №5п | 7 | 31 | 36 |
| №8 | 39 | 29 | 6 |
| №9 | 19 | 44 | 11 |
| №10 | 39 | 18 | 17 |
| №12 | 16 | 37 | 21 |
| UC flare | 9 | 26 | 39 |
| UC remission | 14 | 60 | 0 |

## Yield-first gate order

Для кожного lead послідовно застосовано: primary institutional source → exact
canonical identity → adult/general applicability → complete quantified
mandatory formula → exact recipe-specific yield → reproducible process/safety
→ duplicate check → target medical screen → B29-ID. Lead, який не пройшов
будь-який із перших семи gates, не отримував медичної класифікації.

Batch 29 є bounded screen **20 distinct raw leads** (`R29-L01`–`R29-L20`) у
задокументованих source collections і трьох query families. Серед записаних
leads знайдено нуль кандидатів. Збережений audit record не містить повного
query-by-query ledger, execution dates, result counts, reviewed-result ranges
або remaining eligible results, тому не доводить відтворюване вичерпання
повного eligible source space. Ретроспективні дані не вигадувалися, додаткове
дослідження цим виправленням не виконувалося; продовження потребує окремо
авторизованого research stage. Жоден lead не пройшов formula gate; тому exact
yield, process/safety, duplicate і medical gates мають нульовий downstream
набір.

## Final candidate table

| B29 ID | Canonical identity | Ukrainian working title | Category/type | Yield | Decision | Vector |
| --- | --- | --- | --- | --- | --- | --- |
| — | No lead passed all pre-numbering gates | — | — | — | — | — |

**N = 0**. Final candidate decisions: **0 accept / 0 hold / 0 reject**. Немає
формули, yield або process evidence для final candidates, бо B29-ID не
присвоєно. Повна raw-lead evidence trail міститься у source audit.

## Deferred і retired records

- `B26-11 Frozen Strawberry Yogurt` (`I/C/I/C/I/C/I/I/I`) лишається єдиним
  accepted/deferred recipe і не є live production.
- Former `B28-01 Farina` / `R28-L11` лишається withdrawn and retired через
  відсутній recipe-specific exact yield; ID не перевикористано і lead не
  включено до проєкцій.

## Висновок

Batch 29 не дав production-ready candidate у recorded corpus: **20 raw leads →
16 source passes → 9 identity passes → 7 adult passes → 0 formula passes → 0
final candidates**. Нуль кандидатів є валідним результатом hard gates для цих
20 leads, але не доказом відсутності candidate у всьому source space.
Production baseline лишився 74/209/69/666. Production Batch 25, production
import і Research Batch 30 не розпочато й не авторизовано цим виправленням.
