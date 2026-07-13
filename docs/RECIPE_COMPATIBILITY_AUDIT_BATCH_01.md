# DIETA26 — аудит сумісності кандидатів, партія 01

Дата аудиту: 2026-07-13. Це попередня матриця 9A для ручного погодження, а не
медична рекомендація чи автоматично згенерований лікувальний план. Кулінарне
джерело підтверджує склад і технологію; наведені `medical source IDs`
підтверджують лише логіку профілю. Відсутність заборони не трактувалася як
сумісність.

## Позначення адаптацій

| ID | Severity | План |
| --- | --- | --- |
| A01-MILK | `minor` | Для конкретного профілю використати нежирне безлактозне молоко без зміни технології. |
| A02-SEASON | `minor` | Прибрати Old Bay/іншу готову суміш і black pepper; лимон лишити, м'яку зелень зробити optional. |
| A03-SPICE | `minor` | Прибрати ginger, turmeric і nutmeg; cinnamon лишити лише якщо переноситься. |
| A05-PUMPKIN | `minor` | Використати безлактозне fat-free milk; pepper і green-onion garnish прибрати. |
| A06-MASH | `minor` | Використати безлактозне fat-free milk, зменшити garlic за профілем, pepper/parsley зробити optional. |
| A08-FISH-VEG | `moderate` | Для щадного варіанта прибрати tomato seeds, pepper, garlic, green onion і balsamic; овочі очистити й добре розм'якшити. Потребує явного погодження. |
| A09-SOUP-RICE | `moderate` | Додати точно зважений сухий білий рис, спростити набір ароматичних овочів і зафіксувати новий вихід. Потребує явного погодження. |
| A10-SKIN | `minor` | Перед подачею прибрати шкіру, не використовувати pepper, видимий жир і herbs зробити optional. Це не усуває технологічну причину reject C12. |

## Medical source IDs

- Історичні профілі: `mnau-dietology-2023`,
  `nuph-therapeutical-nutrition`; для №5 також `moz-order-931`.
- №5п: `espen-pancreatitis-2024`, `moz-instruction-931`,
  `mnau-dietology-2023`.
- НЯК-загострення: `ecco-ibd-diet-consensus-2025`,
  `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet`.
- НЯК-ремісія: `ecco-ibd-diet-consensus-2025`,
  `ccf-what-should-i-eat-ibd`.

Нижче кожний рядок має status, коротке `rationaleUk`, source IDs, confidence та
adaptation ID. Confidence стосується лише відповідності цьому профілю, не
лікувального ефекту.

## C01 — рисовий пудинг

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `individual_tolerance` | М'яка рисова текстура відповідає історичному щадінню, але молоко й цукор переносяться не всіма. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №5 | `compatible_with_adaptation` | Варіння без обсмаження доречне; ціле молоко слід замінити на нежирне. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | A01-MILK |
| Стіл №5п | `individual_tolerance` | М'яка страва потенційно переносима після дозволу на їжу, але молоко й цукор не мають універсальної сумісності. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `low` | — |
| Класичний стіл №8 | `not_compatible` | Оригінал має ціле молоко й доданий цукор та не відповідає історичному напряму нижчої енергетичної щільності. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №9 | `not_compatible` | 50 g доданого цукру суперечать логіці історичного діабетичного столу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №10 | `compatible_with_adaptation` | М'яка варена страва можлива, але потрібне нежирне молоко. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A01-MILK |
| Класичний стіл №12 | `compatible` | Проста варена м'яка страва без гострих або смажених компонентів узгоджується з історичним описом. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| НЯК — загострення | `individual_tolerance` | Низька груба клітковина й м'якість сприятливі для текстури, але lactose та sugar потребують індивідуальної оцінки. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | — |
| НЯК — ремісія | `individual_tolerance` | У ремісії немає універсальної заборони, але молочні продукти й солодкість оцінюються індивідуально. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: у 9B треба визначити, чи імпортувати оригінал для вузького набору
профілів, чи лише адаптований A01 варіант; extra milk не нормалізовано.

## C02 — тріска, запечена у фользі

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `compatible_with_adaptation` | Нежирне філе й запікання у фользі відповідають м'якій технології; spice blend треба прибрати. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A02-SEASON |
| Класичний стіл №5 | `compatible_with_adaptation` | Нежирна риба без смаження узгоджується з історичним профілем після прибирання готової приправи. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `high` | A02-SEASON |
| Стіл №5п | `compatible_with_adaptation` | Порційне нежирне філе та запікання є нейтральними; гостроту й зайву сіль слід виключити. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | A02-SEASON |
| Класичний стіл №8 | `compatible_with_adaptation` | Нежирний білковий продукт відповідає напряму, але солону spice blend треба прибрати. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A02-SEASON |
| Класичний стіл №9 | `compatible_with_adaptation` | Страва не містить вуглеводного гарніру чи цукру; приправа потребує контролю складу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A02-SEASON |
| Класичний стіл №10 | `compatible_with_adaptation` | Низькожирна риба придатна за історичною логікою після зменшення солі/готової приправи. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A02-SEASON |
| Класичний стіл №12 | `compatible_with_adaptation` | Просте запікання придатне, якщо прибрати потенційно стимулюючу суміш спецій. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A02-SEASON |
| НЯК — загострення | `compatible_with_adaptation` | Філе має м'яку low-fiber текстуру; готову приправу й pepper слід прибрати. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | A02-SEASON |
| НЯК — ремісія | `individual_tolerance` | Проста риба загалом вписується в різноманітне харчування, але recipe-level універсальної сумісності джерела не встановлюють. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: зафіксувати одну масу філе в межах 4–5 oz та вирішити, чи lemon
лишається для flare-профілю.

## C03 — золоте яблучне пюре

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `compatible_with_adaptation` | Очищене пюре відповідає механічному щадінню, але набір спецій надто активний. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A03-SPICE |
| Класичний стіл №5 | `compatible_with_adaptation` | Печене/варене фруктове пюре придатне після спрощення спецій. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | A03-SPICE |
| Стіл №5п | `compatible_with_adaptation` | Пюреподібна нежирна страва нейтральна, але ginger/nutmeg/turmeric слід прибрати. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | A03-SPICE |
| Класичний стіл №8 | `compatible_with_adaptation` | Доданого цукру немає; для нейтральності достатньо спростити спеції. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A03-SPICE |
| Класичний стіл №9 | `compatible_with_adaptation` | Без доданого цукру, але порцію фрукту не можна перетворювати на персональну вуглеводну норму. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A03-SPICE |
| Класичний стіл №10 | `compatible_with_adaptation` | Нежирне несолоне фруктове пюре відповідає простій технології після спрощення спецій. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A03-SPICE |
| Класичний стіл №12 | `compatible_with_adaptation` | М'яка фруктова страва придатна після прибирання активних спецій. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A03-SPICE |
| НЯК — загострення | `compatible_with_adaptation` | Очищене й пюроване яблуко відповідає low-fiber текстурі; активні спеції прибираються. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | A03-SPICE |
| НЯК — ремісія | `individual_tolerance` | Пюре може бути частиною різноманітного раціону, але переносимість фруктів і спецій індивідуальна. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: перетворити approximate 2-cup yield на base servings без
вигадування та вирішити, чи зберігати оригінал поряд з A03.

## C04 — запечена вівсянка

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `not_compatible` | Щільна запечена rolled-oat текстура й 4 g fiber на порцію не відповідають базовому історичному щадінню. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №5 | `individual_tolerance` | Нежирне випікання можливе, але coarse oats і солодкість не дають впевненого recipe-level статусу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | — |
| Стіл №5п | `not_compatible` | Щільна клітковинна запіканка не є нейтральним стартовим варіантом після гострого епізоду. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | — |
| Класичний стіл №8 | `compatible` | Порційна запечена вівсянка з skim milk позначена для weight management, без персональної цілі схуднення. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №9 | `individual_tolerance` | Mayo позначає diabetes meal plan, але brown sugar потребує оцінки порції й не доводить універсальну сумісність. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `low` | — |
| Класичний стіл №10 | `compatible` | Нежирний baked варіант без солоного соусу узгоджується з історичним напрямом. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №12 | `compatible` | Запікання без гострих компонентів відповідає простій історичній технології. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| НЯК — загострення | `not_compatible` | Щільна rolled-oat запіканка не відповідає тимчасово м'якій low-fiber текстурі. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `high` | — |
| НЯК — ремісія | `individual_tolerance` | Oats можна повертати поступово, але клітковина й солодкість оцінюються індивідуально. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: обрати egg whites чи комерційний egg substitute; нормалізувати
cups без довільного перерахунку.

## C05 — гарбузовий крем-суп

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `compatible_with_adaptation` | Пюреподібна текстура придатна; pepper, garnish і lactose слід прибрати. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A05-PUMPKIN |
| Класичний стіл №5 | `compatible_with_adaptation` | Нежирний суп без обсмаження відповідає історичній технології після м'якої адаптації. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `high` | A05-PUMPKIN |
| Стіл №5п | `compatible_with_adaptation` | Fat-free blended soup є нейтральним після дозволу на їжу; lactose і pepper прибираються. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | A05-PUMPKIN |
| Класичний стіл №8 | `compatible_with_adaptation` | Mayo позначає weight management і low-fat; адаптація не створює ціль схуднення. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A05-PUMPKIN |
| Класичний стіл №9 | `compatible_with_adaptation` | Немає доданого цукру; порція 1 cup визначена, але milk/pepper адаптуються. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A05-PUMPKIN |
| Класичний стіл №10 | `compatible_with_adaptation` | Low-sodium vegetable broth і fat-free milk відповідають напряму після прибирання pepper. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A05-PUMPKIN |
| Класичний стіл №12 | `compatible_with_adaptation` | М'який суп придатний після прибирання активних приправ і garnish. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A05-PUMPKIN |
| НЯК — загострення | `individual_tolerance` | Blended texture може переноситися краще, але onion, pumpkin fiber і milk не мають універсальної сумісності. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | — |
| НЯК — ремісія | `individual_tolerance` | Пюреподібні овочі можуть входити до різноманітного раціону; onion і milk оцінюються індивідуально. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: `small onion` потребує фактичної маси або стабільного `piece`; для
flare не робити позитивний тег без окремого клінічного перегляду.

## C06 — картопляне пюре з вареним часником

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `compatible_with_adaptation` | Очищене пюре має м'яку low-fiber текстуру; garlic, lactose й pepper треба пом'якшити. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A06-MASH |
| Класичний стіл №5 | `compatible_with_adaptation` | Варіння й low-fat milk відповідають профілю після м'якої адаптації спецій/лактози. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `high` | A06-MASH |
| Стіл №5п | `compatible_with_adaptation` | Нежирне пюре потенційно придатне після дозволу лікаря; garlic і lactose зменшуються. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | A06-MASH |
| Класичний стіл №8 | `compatible_with_adaptation` | Mayo позначає weight management/low-fat; адаптація не задає персональної порції. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A06-MASH |
| Класичний стіл №9 | `compatible_with_adaptation` | Mayo має diabetes meal-plan serving, але застосунок не встановлює вуглеводну норму; потрібна м'яка адаптація. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A06-MASH |
| Класичний стіл №10 | `compatible_with_adaptation` | Low-sodium, low-fat пюре придатне після прибирання pepper. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A06-MASH |
| Класичний стіл №12 | `compatible_with_adaptation` | М'яка варена страва придатна після спрощення garlic/pepper. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A06-MASH |
| НЯК — загострення | `individual_tolerance` | Peeled mashed potato має щадну текстуру, але garlic і milk часто потребують персональної оцінки. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | — |
| НЯК — ремісія | `individual_tolerance` | Страва може бути частиною раціону, але garlic/dairy tolerance індивідуальна. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: узгодити, чи зменшення 6 cloves не руйнує ідентичність назви;
інакше імпортувати лише для профілів без A06.

## C07 — овочева яєчна запіканка

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `not_compatible` | Whole-grain bread, spinach, onion, pepper і browned cheese не відповідають базовому історичному щадінню. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №5 | `individual_tolerance` | Запікання без смаження доречне, але сир, spinach і whole-grain bread не дають впевненого статусу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | — |
| Стіл №5п | `not_compatible` | Складна запіканка з cheese, whole grains і грубішими овочами не є нейтральним раннім варіантом. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | — |
| Класичний стіл №8 | `compatible` | Порційна baked egg dish із skim milk і reduced-fat cheese відповідає ширшому історичному напряму без калькулятора схуднення. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №9 | `individual_tolerance` | Mayo позначає diabetes meal plan, але bread і cheese потребують оцінки конкретної порції. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `low` | — |
| Класичний стіл №10 | `compatible` | Baked, reduced-fat, portioned страва без доданої солі узгоджується з історичним напрямом. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №12 | `compatible` | Запікання без обсмажування придатне для історичного профілю, який не є сучасним лікуванням. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| НЯК — загострення | `not_compatible` | Whole-grain bread, spinach, pepper й onion не відповідають тимчасово м'якій low-fiber стратегії. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `high` | — |
| НЯК — ремісія | `individual_tolerance` | Різноманітний склад можливий у ремісії, але fiber/dairy tolerance індивідуальна. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: уточнити масу bread slices і drained spinach; імпортувати тільки
для ширших профілів без спроби створити щадну версію.

## C08 — біла риба з літніми овочами у фользі

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `not_compatible` | Tomato seeds, pepper, garlic, onion і balsamic у вихідному складі не відповідають базовому щадінню. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №5 | `individual_tolerance` | Нежирна риба й запікання доречні, але склад овочів/кислоти не дає універсального статусу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | — |
| Стіл №5п | `not_compatible` | Кілька ароматичних і кислих компонентів роблять вихідний варіант ненейтральним. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | — |
| Класичний стіл №8 | `compatible` | Нежирна риба з овочами без смаження відповідає ширшому історичному напряму. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №9 | `individual_tolerance` | Без доданого цукру, але набір овочів і oil потребує оцінки порції. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `low` | — |
| Класичний стіл №10 | `compatible` | Нежирна fish-and-vegetable packet технологія узгоджується з історичним напрямом, якщо salt optional. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №12 | `compatible` | Запікання без смаження допустиме в межах історичної довідки. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| НЯК — загострення | `compatible_with_adaptation` | Філе придатне за текстурою, але seeded/rough vegetables і aromatics потребують A08. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | A08-FISH-VEG |
| НЯК — ремісія | `individual_tolerance` | Овочеве різноманіття можливе, але seeds, garlic та onion повертаються за переносимістю. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: знайти фактичну масу fennel/basil та точні порції; A08 не може
перейти в першу production-партію без явного погодження.

## C09 — класичний курячий суп

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `not_compatible` | Непротертий набір turnip, parsnip, celery, leek/onion і herbs не відповідає базовому історичному щадінню. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №5 | `compatible` | Курка готується без смаження, жир знімається, овочі варяться у бульйоні. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | — |
| Стіл №5п | `individual_tolerance` | Нежирне біле м'ясо можливе після дозволу на їжу, але насичений stock і склад овочів потребують оцінки. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `low` | — |
| Класичний стіл №8 | `compatible` | Нежирний суп із контрольованими порціями білка й овочів відповідає ширшому напряму без персональної цілі. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №9 | `compatible` | У вихідному супі немає доданого цукру чи крохмального гарніру; персональні норми не задаються. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №10 | `compatible` | Low-sodium stock і знятий жир узгоджуються з історичним напрямом. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №12 | `compatible` | Варіння без обсмаження відповідає простій історичній технології. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| НЯК — загострення | `individual_tolerance` | Broth і tender chicken можуть переноситися, але кілька овочів і herbs не дають універсальної сумісності. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `moderate` | — |
| НЯК — ремісія | `individual_tolerance` | Різноманітний суп можливий, але конкретні vegetables і stock оцінюються індивідуально. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: C09 не є chicken-rice soup. A09 потребує окремого погодження,
повторного технологічного розрахунку й нової матриці.

## C10 — congee зі свининою та смаженими shallots

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `not_compatible` | Смажені shallots, 6 tbsp oil, pork і pepper суперечать щадній історичній технології. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №5 | `not_compatible` | Жирна смажена добавка та pork не відповідають вихідному напряму. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `high` | — |
| Стіл №5п | `not_compatible` | Pork, fried garnish і значна oil quantity не є нейтральним варіантом після панкреатиту. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `high` | — |
| Класичний стіл №8 | `not_compatible` | 6 tbsp oil і fried garnish не відповідають історичному напряму lower energy density. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №9 | `not_compatible` | Велика рисова основа з pork/oil не має достатньої підстави для позитивної сумісності. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №10 | `not_compatible` | Fried shallots, oil і потенційно солоний stock суперечать історичному напряму. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №12 | `not_compatible` | Смажена ароматична добавка й pepper не відповідають простій історичній технології. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| НЯК — загострення | `not_compatible` | Fried shallots, pork fat, green onion і pepper суперечать тимчасово м'якій low-fiber адаптації. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `high` | — |
| НЯК — ремісія | `individual_tolerance` | У ремісії склад оцінюється індивідуально, але це не скасовує project-level reject через pork. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `low` | — |

Невирішене: немає. Кандидат остаточно `reject`; дозволено лише посилатися на
сторінку як технологічний орієнтир розварювання рису.

## C11 — Apple Pie Oatmeal

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `not_compatible` | Chia, dates, sliced apple і old-fashioned/steel-cut oats не відповідають базовій щадній текстурі. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №5 | `individual_tolerance` | Варіння без обсмаження доречне, але насіння, dates і variable oats не дають впевненого статусу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `low` | — |
| Стіл №5п | `not_compatible` | Chia, dates і грубіша крупа не є нейтральною ранньою текстурою. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | — |
| Класичний стіл №8 | `not_compatible` | Honey, date paste і optional nut butter створюють щільну солодку страву без визначеної порції. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | — |
| Класичний стіл №9 | `not_compatible` | Кілька концентрованих солодких компонентів і відсутня порція не дають підстав для сумісності. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | — |
| Класичний стіл №10 | `individual_tolerance` | Страва не смажена, але nuts/seeds і невизначена порція потребують індивідуальної оцінки. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `low` | — |
| Класичний стіл №12 | `individual_tolerance` | Варена каша можлива, але активні spices, seeds і sweeteners не дають упевненого статусу. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `low` | — |
| НЯК — загострення | `not_compatible` | Seeds, dates, apple pieces і coarse oats не відповідають тимчасово м'якій low-fiber текстурі. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `high` | — |
| НЯК — ремісія | `individual_tolerance` | Oats, fruit, seeds і nut butter можуть повертатися поступово, але лише за переносимістю. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: немає надійної base serving, тому кандидат `reject` незалежно від
окремих можливих профільних статусів.

## C12 — запечена ціла курка

| Профіль | Status | rationaleUk | Medical source IDs | Confidence | Adaptation |
| --- | --- | --- | --- | --- | --- |
| Класичний стіл №4 | `compatible_with_adaptation` | М'ясо після прибирання skin/pepper може мати м'яку текстуру, але ціла птиця не є потрібним fillet-кандидатом. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A10-SKIN |
| Класичний стіл №5 | `compatible_with_adaptation` | Запікання без попереднього смаження придатне після прибирання skin/visible fat. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition`, `moz-order-931` | `moderate` | A10-SKIN |
| Стіл №5п | `compatible_with_adaptation` | Нежирне біле м'ясо потенційно придатне після дозволу на їжу; skin/fat/pepper прибираються. | `espen-pancreatitis-2024`, `moz-instruction-931`, `mnau-dietology-2023` | `moderate` | A10-SKIN |
| Класичний стіл №8 | `compatible_with_adaptation` | Skinless portion може відповідати ширшому профілю без персональної calorie goal. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A10-SKIN |
| Класичний стіл №9 | `compatible_with_adaptation` | Skinless chicken не додає вуглеводів, але персональні норми не визначаються. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A10-SKIN |
| Класичний стіл №10 | `compatible_with_adaptation` | Skinless, unsalted portion відповідає історичному напряму після A10. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `high` | A10-SKIN |
| Класичний стіл №12 | `compatible_with_adaptation` | Просте запікання придатне після прибирання pepper й активних herbs. | `mnau-dietology-2023`, `nuph-therapeutical-nutrition` | `moderate` | A10-SKIN |
| НЯК — загострення | `individual_tolerance` | Skinless tender chicken може переноситися, але ціла-птиця технологія та aromatics не доводять універсальну сумісність. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd`, `stanford-low-fiber-diet` | `low` | — |
| НЯК — ремісія | `individual_tolerance` | Chicken може бути частиною різноманітного раціону, але recipe-level переносимість індивідуальна. | `ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` | `moderate` | — |

Невирішене: кандидат усе одно `reject`, бо whole chicken не можна перетворити
на fillet без нової температурно-часової схеми, а oil/herbs не мають кількості.

## Загальні межі матриці

- `compatible` для класичних столів є лише відповідністю історичному опису, а
  не сучасною клінічною рекомендацією.
- Для НЯК `individual_tolerance` не підвищується до `compatible` без додаткової
  recipe-level перевірки.
- Профіль №5 не використовувався як заміна №5п; №4 не використовувався як
  заміна НЯК-загострення.
- Жоден status не означає, що страва лікує захворювання або задає персональну
  порцію, норму солі, вуглеводів чи енергії.
