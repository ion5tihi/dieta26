# Повторний аудит NHS Easy Carrot Soup

Дата повторної перевірки: 2026-07-28.

## Причина й межі

Аудит закриває борг, зафіксований після виправлення Research Batch 20 для вже
імпортованого B02-04 / `recipe-easy-carrot-soup-nhs`. Канонічна кількість
моркви — 8 штук із приблизною довідкою about 500 g — не збігалася з production
`500 g`, а production-вектор N/I/N/C/I/C/I/N/I суперечив нечинному
prospective-вектору Batch 20 I/I/I/C/I/N/I/I/I.

Це repair одного чинного рецепта, не новий production batch. Історичні Batch 02
і Batch 20 документи не переписано; вони лишаються audit trail.

## Канонічне джерело

Канонічну сторінку [Easy carrot soup — NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/)
відкрито безпосередньо 2026-07-28. Institution, title і URL у production
правильні: NHS Healthier Families, `Easy carrot soup`, canonical HTTPS URL.
Source record лишається `institutional_verified`; початкову registry-дату
`accessedAt: 2026-07-13` навмисно не змінено глобально, а дату цього re-audit
зафіксовано тут.

Підтверджені факти:

- prep 15 хв, cook 25 хв, 4 порції;
- 1 велика нарізана цибулина;
- 8 вимитих і нарізаних морквин, приблизно 500 г;
- 1,2 л овочевого бульйону зі зниженим вмістом солі;
- 100 г м’якого сиру зі зниженим вмістом жиру;
- optional 1 щіпка меленого чорного перцю;
- optional невеликий пучок нарізаного свіжого коріандру;
- цибулю й моркву доводять до кипіння у бульйоні, потім варять 20–25 хвилин
  під частково накритою кришкою до м’якості;
- суп подрібнюють до гладкого пюре, більшу частину сиру вмішують блендером,
  обережно прогрівають, а решту сиру використовують для подачі;
- цільнозерновий хліб є serving suggestion, не ingredient;
- інші коренеплоди є source suggestion, не частина імпортованої формули.

Сторінка також публікує на порцію 100 kcal, 2,1 г жиру, 13,2 г вуглеводів,
11,4 г цукрів, 4,9 г клітковини та 1 г солі. Ці значення використано лише як
контекст compatibility, не як персональну рекомендацію.

## Field-by-field source fidelity

| Поле | До re-audit | Висновок і фінальне представлення |
| --- | --- | --- |
| Identity | правильні ID, slug, title і NHS source | без змін |
| Час і вихід | 15 + 25 хв, 4 порції | без змін; точний об’єм/маса готової порції не вигадані |
| Цибуля | 1 `piece`, large, chopped; note також казав «очистити» | 1 `piece`, large, chopped; непідтверджене «очистити» прибрано |
| Морква | точні `500 g`, а 8 штук лише note | **8 `piece`** computational; «приблизно 500 г» лише note |
| Бульйон | 1200 ml reduced-salt vegetable stock | без змін; це exact 1,2 l у тій самій volume family |
| Сир | 100 g required | без змін; числовий split «most/remainder» не вигадано |
| Перець | optional 1 `pinch` | збережено: схема й product підтримують точну source-native `pinch` |
| Коріандр | optional 1 `bunch`, note «невеликий» | збережено: singular small bunch відтворено як 1 `bunch` + size note; масу або piece count не додано |
| Метод | правильна послідовність і endpoints; reheat було переказано як «без інтенсивного кипіння» | лишено точне «обережно прогріти» без вигаданої температури чи додаткового endpoint |
| Suggestions | bread виключено; root-veg alternative не було явно пояснено | обидва позначено як suggestions і не додано до ingredients |
| Origin/adaptation | `original`, `adaptations: []` | без змін; repair виправляє representation, а не формулу джерела |

Storage instructions зі сторінки не додано. Onion mass, exact carrot mass,
individual carrot mass, coriander mass, cheese split, reheating temperature,
serving mass і mass–piece conversion не створено.

## Рішення щодо моркви

Product `carrot` уже був єдиним canonical product і вже підтримував
`allowedUnits: ['g', 'kg', 'piece']`; нового product або unit change не потрібно.
Production тепер має рівно один carrot ingredient: `amount: 8`, `unit: piece`.
Approximate 500 g збережено лише в `noteUk`; воно не масштабується, не
агрегується і не додається вдруге до shopping list.

## Optional ingredients

Перець лишається optional `1 pinch`; коріандр — optional `1 bunch` із note
«невеликий пучок». Обидві одиниці підтримує чинна schema, тож не потрібні
вигадані tsp, mass або piece. За замовчуванням optional ingredients не входять
до закупівель. Повні 100 г сиру лишаються required.

## Compatibility re-audit

Канонічний repository order: №4, №5, №5п, №8, №9, №10, №12,
НЯК-загострення, НЯК-ремісія. Застосовано чинні profile definitions і enum
`compatible`, `individual_tolerance`, `not_compatible`; adaptations немає.

| Профіль | Фінальний статус | Обґрунтування |
| --- | --- | --- |
| №4 | `individual_tolerance` | Гладке варене пюре механічно м’яке, але onion, 4,9 г fibre/serving і dairy не дають unconditional C; чинне правило не встановлює абсолютної заборони, тому попереднє N змінено на I. |
| №5 | `individual_tolerance` | Варіння без обсмажування й lower-fat cheese відповідають напряму, але onion і dairy залежать від переносимості; старе I підтверджено. |
| №5п | `individual_tolerance` | Після дозволу медичної команди гладка нежирна їжа можлива, але fibre, onion, cheese і склад commercial stock не є нейтральними; попереднє N змінено на I, а C без заміни продуктів не заявляється. |
| №8 | `compatible` | Визначені порції, 2,1 г fat/serving, lower-fat cheese і відсутність frying відповідають довідковому напряму без персональної цілі схуднення; C підтверджено. |
| №9 | `individual_tolerance` | Added sugar немає, але 13,2 г carbohydrate і 11,4 г sugars/serving потребують meal/glucose context; I підтверджено. |
| №10 | `not_compatible` | Reduced-salt stock не нівелює опубліковані 1 г salt/serving; unconditional C було необґрунтованим, тому C змінено на N. |
| №12 | `individual_tolerance` | Warm smooth texture допомагає, але onion, dairy і stock composition не є універсально нейтральними; I підтверджено. |
| НЯК — загострення | `individual_tolerance` | Моркву не наказано чистити, blending не видаляє 4,9 г fibre; onion, dairy і stock лишаються tolerance determinants. Smooth cooked texture не обґрунтовує N як абсолютне виключення, тому N змінено на I. |
| НЯК — ремісія | `individual_tolerance` | Cooked carrot може входити до різноманітного раціону, але onion, dairy, fibre і portion повертають за особистою переносимістю; I підтверджено. |

Попередній production vector: **N/I/N/C/I/C/I/N/I**.

Нечинний prospective Batch 20 vector: **I/I/I/C/I/N/I/I/I**.

Фінальний незалежно виведений vector: **I/I/I/C/I/N/I/I/I**. Збіг із
нечинним prospective vector не робить B20-01 accepted candidate й не змінює
Batch 20: це результат повторного застосування чинних правил до production
identity.

## Production changes та інваріанти

Змінено лише чинний NHS source note, один recipe record, його чотири спірні
compatibility cells і focused tests/UI assertion. Product `carrot` не змінено,
бо `piece` уже підтримувався. Recipe ID, slug, title, source URL,
`originStatus: original`, `adaptations: []`, yield, required product identities,
optional formula та решта recipes/compatibility records не змінені.

Після repair мають лишитися:

- 54 production recipes;
- 486 compatibility records;
- marker `production-catalog-2026-07-28-batch-19`;
- persistence schema v1;
- storage key `dieta26.shopping.v1`;
- Research Batch 20: 0 accept / 11 hold / 2 reject;
- Production Batch 20 відсутній; Research Batch 21 не розпочато.


## Валідація

- `npm.cmd run format` і `npm.cmd run format:check` — успішно;
- `npm.cmd run lint -- --max-warnings=0` — успішно, zero warnings;
- focused `recipeCatalog.test.ts` + `RecipePages.test.tsx` — 2 files / 98 tests;
- full `npm.cmd test -- --run` — 14 files / 248 tests;
- `npm.cmd run build` — TypeScript + Vite + PWA успішно, 10 precache entries
  (706,84 KiB); відомий large-chunk warning non-blocking;
- catalog integrity guards і exact 54/486 invariants — успішно у focused/full
  suite;
- `git diff --check` — успішно.
