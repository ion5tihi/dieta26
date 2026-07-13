# DIETA26 — аудит сумісності кандидатів, партія 02

Дата оцінки: 2026-07-13. Це документальний скринінг, не медична рекомендація.
`compatible` для класичного столу означає відповідність історичному опису, а не
сучасне призначення. Для НЯК статус не замінює індивідуальну оцінку симптомів.

## Позначення

Статуси: `C` = `compatible`, `A` = `compatible_with_adaptation`, `I` =
`individual_tolerance`, `N` = `not_compatible`. Confidence: `H`, `M`, `L`.

Medical source IDs:

- `M` — `mnau-dietology-2023`; `N` — `nuph-therapeutical-nutrition`;
- `O` — `moz-order-931`; `Z` — `moz-instruction-931`;
- `P` — `espen-pancreatitis-2024`;
- `E` — `ecco-ibd-diet-consensus-2025`;
- `C` — `ccf-what-should-i-eat-ibd`; `S` — `stanford-low-fiber-diet`.

Адаптації: `RICE-MILK` (`minor`) — несолодке low-fat/lactose-free milk;
`SEM-SMOOTH` (`moderate`) — прибрати курагу, напій за переносимістю;
`OAT-FINE` (`minor`) — дрібні пластівці, hob 5 min, без topping;
`CARROT-GENTLE` (`moderate`) — без onion/pepper/coriander, сир за переносимістю;
`PUREE-LIQUID` (`moderate`) — infant milk замінити погодженою водою/молоком;
`CHICKEN-PLAIN` (`moderate`) — лише poached component, без ginger-oil sauce,
reduced-salt stock; `COD-MILK` (`minor`) — low-fat/lactose-free milk, без солі;
`CUSTARD-PLAIN` (`minor`) — без nutmeg, відповідне молоко;
`APPLE-SMOOTH` (`moderate`) — peel, no cinnamon, yoghurt optional;
`JELLY-PLAIN` (`moderate`) — без цілих плодів, clarified juice;
`OAT-STRIP` (`major`) — вилучити nuts/flax/steel-cut oats/peel/spices/cider.

У `Tolerance` наведено конкретний залишковий фактор; «—» означає, що окремого
recipe-level tolerance trigger у межах історичного зіставлення не встановлено.

## B02-01 — рідка каша з пластівців рису

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | М'яка розварена рисова текстура придатна; молоко треба узгодити. | M,N | H | RICE-MILK | lactose/milk protein |
| №5 | A | Варіння без обсмаження відповідає напряму після low-fat milk. | M,N,O | H | RICE-MILK | lactose |
| №5п | A | Рідка нежирна каша можлива лише після дозволу на їжу. | P,Z,M | M | RICE-MILK | рання переносимість молока |
| №8 | A | Порція визначена, але жирність молока потребує контролю. | M,N | M | RICE-MILK | milk |
| №9 | A | Несолодка основа масштабована; молоко враховується індивідуально. | M,N | M | RICE-MILK | carbohydrate portion не задається застосунком |
| №10 | A | М'яка несолона каша придатна з low-fat milk. | M,N | H | RICE-MILK | lactose |
| №12 | A | Нейтральна варена каша після вибору переносимого молока. | M,N | M | RICE-MILK | milk |
| НЯК загострення | I | Low-fiber texture перспективна, але молочне й обсяг індивідуальні. | E,C,S | M | RICE-MILK | lactose, volume |
| НЯК ремісія | I | Рис і молоко повертаються за особистою переносимістю. | E,C | M | RICE-MILK | milk |

## B02-02 — манна каша на соєвому напої

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | Однорідна манна основа придатна лише без шматків кураги. | M,N | H | SEM-SMOOTH | soy |
| №5 | A | Варена каша без fruit pieces відповідає щадній технології. | M,N,O | H | SEM-SMOOTH | soy |
| №5п | A | Нежирна однорідна текстура можлива після дозволу на їжу. | P,Z,M | M | SEM-SMOOTH | soy, timing |
| №8 | A | Exact serving є, але dried fruit вилучається. | M,N | M | SEM-SMOOTH | sweetened beverage |
| №9 | A | Крупа/напій мають точні кількості; персональну carb-норму не задаємо. | M,N | M | SEM-SMOOTH | glucose response |
| №10 | A | Без солі та шматків фруктів; напій обрати несолодкий. | M,N | H | SEM-SMOOTH | soy |
| №12 | A | М'яка каша придатна після нейтралізації fruit addition. | M,N | M | SEM-SMOOTH | soy |
| НЯК загострення | I | Smooth low-residue texture можлива, але soy індивідуальна. | E,C,S | M | SEM-SMOOTH | soy |
| НЯК ремісія | I | Крупа й soy beverage оцінюються окремо. | E,C | M | SEM-SMOOTH | soy |

## B02-03 — проста вівсяна каша

Production-рішення 9D: `original`, без уточнення типу пластівців і без
адаптації. Матриця імпортованої версії:

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | I | Тип і структура пластівців не підтверджені як механічно щадні; milk індивідуальне. | M,N | M | — | oat fibre, milk |
| №5 | I | Hob-варіння без topping доречне, але жирність milk не визначена. | M,N,O | M | — | milk, fibre |
| №5п | I | Oat fibre, структура пластівців, milk і timing індивідуальні. | P,Z,M | M | — | fibre, timing |
| №8 | I | Без підсолоджувачів, але жирність milk не визначена. | M,N | M | — | milk |
| №9 | C | Exact oats/liquid дозволяють масштабування без carb target. | M,N | M | — | glucose response |
| №10 | I | Без солі/topping, але тип milk не дозволяє безумовний статус. | M,N | M | — | milk |
| №12 | C | Проста варена каша без spices, frying і topping. | M,N | M | — | oat fibre |
| НЯК загострення | I | Волокна вівса та milk можуть не переноситися під час симптомів. | E,C,S | H | — | stool frequency/bloating |
| НЯК ремісія | I | Oats і milk повертаються поступово за переносимістю. | E,C | H | — | oat fibre, milk |

## B02-04 — морквяний крем-суп без обсмаження

Production-рішення 9D: `original`; onion і lower-fat soft cheese збережено,
pepper/coriander є optional serving ingredients. Матриця імпортованої версії:

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | N | Оригінал містить onion і soft cheese та не є суворо щадною версією. | M,N | H | — | — |
| №5 | I | Без frying і з lower-fat cheese, але onion/dairy потребують оцінки. | M,N,O | M | — | onion, lactose |
| №5п | N | Onion і soft cheese не дають універсальної ранньої сумісності. | P,Z,M | H | — | — |
| №8 | C | Без frying, lower-fat cheese, exact servings; без персональної weight goal. | M,N | M | — | dairy |
| №9 | I | Без sugar, але carrot portion не є персональною carb-нормою. | M,N | M | — | glucose response |
| №10 | C | Reduced-salt stock; optional pepper виключений за замовчуванням. | M,N | H | — | stock sodium |
| №12 | I | Smooth texture м'яка, але onion/dairy індивідуальні. | M,N | M | — | onion, dairy |
| НЯК загострення | N | Original onion/soft cheese не є neutral temporary low-fibre base. | E,C,S | H | — | — |
| НЯК ремісія | I | Onion, carrot і soft cheese оцінюються за переносимістю. | E,C | M | — | onion/dairy |

## B02-05 — пюре з кабачка та горошку

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | N | Pea skins/fibre не відповідають механічно щадному базовому кандидату. | M,N | H | major removal required | — |
| №5 | C | Варіння й blend без жиру відповідають широкому історичному напряму. | M,N,O | M | — | peas |
| №5п | I | Pea fibre та момент введення їжі індивідуальні. | P,Z,M | M | — | peas |
| №8 | C | Овочева нежирна страва без смаження. | M,N | M | — | — |
| №9 | C | Без доданого цукру; application не визначає carb quota. | M,N | M | — | peas |
| №10 | C | Несолоне варене пюре відповідає простій технології. | M,N | H | — | — |
| №12 | C | М'яке овочеве пюре без активних приправ. | M,N | M | — | peas |
| НЯК загострення | N | Видалення горошку змінює двокомпонентну основу. | E,C,S | H | major removal required | — |
| НЯК ремісія | I | Peas/courgette залежать від переносимості й обсягу. | E,C | M | — | peas, volume |

## B02-06 — картопляно-морквяне пюре

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | Очищені варені овочі й mash придатні; рідину визначити. | M,N | H | PUREE-LIQUID | milk |
| №5 | A | Boil/steam без обсмаження; low-fat liquid. | M,N,O | H | PUREE-LIQUID | lactose |
| №5п | A | Однорідне нежирне пюре можливе після дозволу на їжу. | P,Z,M | M | PUREE-LIQUID | timing, milk |
| №8 | A | Простий склад; infant milk не переноситься в production. | M,N | M | PUREE-LIQUID | milk |
| №9 | A | Exact pieces/servings, але не персональна carb-норма. | M,N | M | PUREE-LIQUID | glucose response |
| №10 | A | Несолона м'яка страва після вибору відповідної рідини. | M,N | H | PUREE-LIQUID | milk |
| №12 | A | Варене пюре відповідає простій технології. | M,N | M | PUREE-LIQUID | milk |
| НЯК загострення | I | Peeled smooth texture перспективна; milk/portion індивідуальні. | E,C,S | M | PUREE-LIQUID | milk, portion |
| НЯК ремісія | I | Овочі й молоко оцінюються за переносимістю. | E,C | M | PUREE-LIQUID | milk |

## B02-07 — пашотована куряча грудка без шкіри

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | Skinless tender breast придатна без жирного sauce. | M,N | H | CHICKEN-PLAIN | stock sodium |
| №5 | A | Lean poultry і poaching відповідають напряму. | M,N,O | H | CHICKEN-PLAIN | stock |
| №5п | A | Нежирний білок можливий після дозволу на їжу. | P,Z,M | M | CHICKEN-PLAIN | timing, portion |
| №8 | A | Lean protein без sauce; персональну energy goal не задаємо. | M,N | H | CHICKEN-PLAIN | — |
| №9 | A | Білкова страва без starch; sauce вилучено. | M,N | M | CHICKEN-PLAIN | portion |
| №10 | A | Reduced-salt stock і відсутність oil sauce обов'язкові. | M,N | H | CHICKEN-PLAIN | sodium |
| №12 | A | Gentle moist cooking без ginger/aromatics. | M,N | M | CHICKEN-PLAIN | stock |
| НЯК загострення | I | Tender skinless chicken може переноситися, але portion індивідуальна. | E,C,S | M | CHICKEN-PLAIN | portion, stock |
| НЯК ремісія | I | Lean poultry можлива в різноманітному раціоні за переносимістю. | E,C | M | CHICKEN-PLAIN | stock |

## B02-08 — тріска, пашотована в молоці

Production-рішення 9D: оцінюється вже створена `adapted` версія з low-fat
milk. Тому `compatible_with_adaptation` не використовується:

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | C | Current version має lean fillet, gentle poaching і low-fat milk без spices. | M,N | H | COD-MILK | lactose/milk protein |
| №5 | C | Lean fish без frying; current version уже використовує low-fat milk. | M,N,O | H | COD-MILK | lactose |
| №5п | I | Texture м'яка, але timing і milk індивідуальні. | P,Z,M | M | COD-MILK | timing, milk |
| №8 | C | Точна 150 g portion, low-fat milk, без added fat. | M,N | H | COD-MILK | milk |
| №9 | C | Немає starch/sugar; застосунок не задає білкову порцію. | M,N | M | COD-MILK | milk |
| №10 | C | Salt не є ingredient; current version має low-fat milk. | M,N | H | COD-MILK | lactose |
| №12 | C | М'яка риба без spice/frying відповідає простій технології. | M,N | H | COD-MILK | milk |
| НЯК загострення | I | Flaky low-fibre fish перспективна, але milk/portion індивідуальні. | E,C,S | M | COD-MILK | milk, portion |
| НЯК ремісія | I | Fish і dairy оцінюються за переносимістю. | E,C | M | COD-MILK | dairy |

## B02-09 — тефтелі з фаршу в томатному соусі

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | N | Browning, onion/garlic/tomato і невизначений mince суперечать напряму. | M,N | H | major new recipe | — |
| №5 | N | Смаження й невизначений вид м'яса не дають надійної сумісності. | M,N,O | H | major new recipe | — |
| №5п | N | Не є steamed chicken quenelles; major переробка заборонена. | P,Z,M | H | major new recipe | — |
| №8 | I | Lean turkey option можлива, але original product не визначений. | M,N | L | — | mince type, sauce |
| №9 | I | Tomato/pasta composition потребує індивідуальної порції. | M,N | L | — | tomato, pasta |
| №10 | N | Browning і sodium у sauce не відповідають нейтральній страві. | M,N | H | major new recipe | — |
| №12 | N | Garlic/onion/tomato і frying не є щадною технологією. | M,N | H | major new recipe | — |
| НЯК загострення | N | Rough sauce/aromatics і fried surface не підходять для temporary soft pattern. | E,C,S | H | major new recipe | — |
| НЯК ремісія | I | Meat/tomato/pasta переносяться індивідуально; project reject лишається. | E,C | M | — | tomato, onion, mince |

## B02-10 — овочева фритата

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | N | Fried base, grill crust, tomato/courgette не дають парового омлету. | M,N | H | major new method | — |
| №5 | N | Усунення frying/crust і овочів створює інший рецепт. | M,N,O | H | major new method | — |
| №5п | N | Не виконує напрям омлету без скоринки. | P,Z,M | H | major new method | — |
| №8 | I | Eggs можливі, але oil/cheese/vegetables і toast оцінюються окремо. | M,N | L | — | fat, vegetables |
| №9 | I | Egg base не солодка, але додатки й toast впливають на meal composition. | M,N | L | — | toast, tomato |
| №10 | N | Нечислова grill temperature і browned base неприйнятні. | M,N | H | major new method | — |
| №12 | N | Grilled/fried surface суперечить потрібній м'якій технології. | M,N | H | major new method | — |
| НЯК загострення | N | Tomato/courgette й crust не дають нейтральної low-residue текстури. | E,C,S | H | major new method | — |
| НЯК ремісія | I | Eggs/vegetables залежать від переносимості; project reject лишається. | E,C | M | — | eggs, tomato |

## B02-11 — запечений яєчний custard

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | Однорідна set texture придатна без nutmeg і з відповідним молоком. | M,N | H | CUSTARD-PLAIN | lactose, sugar |
| №5 | A | Запікання без frying; milk fat/nutmeg адаптуються. | M,N,O | M | CUSTARD-PLAIN | lactose, sugar |
| №5п | A | М'яка яєчна страва можлива після дозволу, але солодкість значна. | P,Z,M | M | CUSTARD-PLAIN | sugar, timing |
| №8 | I | 25 g sugar/serving і full-fat milk не дають широкого статусу. | M,N | H | CUSTARD-PLAIN | sugar, fat |
| №9 | I | Exact sugar відомий, але застосунок не призначає carb allowance. | M,N | H | CUSTARD-PLAIN | glucose response |
| №10 | A | Без nutmeg; молоко зниженої жирності, sodium низький. | M,N | M | CUSTARD-PLAIN | sugar, milk |
| №12 | A | Soft baked egg texture після прибирання spice. | M,N | M | CUSTARD-PLAIN | milk |
| НЯК загострення | I | Smooth low-fibre texture можлива, але dairy/sugar індивідуальні. | E,C,S | M | CUSTARD-PLAIN | lactose, sugar |
| НЯК ремісія | I | Eggs і milk повертаються за переносимістю. | E,C | M | CUSTARD-PLAIN | dairy |

## B02-12 — м'яке печене яблуко з йогуртом

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | Peel/mash і no cinnamon дають м'яку текстуру. | M,N | H | APPLE-SMOOTH | yoghurt/lactose |
| №5 | A | Печений фрукт придатний після peel/spice adaptation. | M,N,O | M | APPLE-SMOOTH | yoghurt |
| №5п | A | Нежирний mashed fruit можливий після дозволу на їжу. | P,Z,M | M | APPLE-SMOOTH | fruit acidity, timing |
| №8 | A | Без доданого цукру; yoghurt optional. | M,N | M | APPLE-SMOOTH | dairy |
| №9 | A | Fruit portion визначена; не перетворюємо її на carb prescription. | M,N | M | APPLE-SMOOTH | glucose response |
| №10 | A | Несолоний м'який десерт після peel/no spice. | M,N | H | APPLE-SMOOTH | yoghurt |
| №12 | A | Печена пюрована текстура придатна без cinnamon. | M,N | M | APPLE-SMOOTH | dairy |
| НЯК загострення | I | Peeled mashed apple може переноситися, yoghurt/portion індивідуальні. | E,C,S | M | APPLE-SMOOTH | fruit, lactose |
| НЯК ремісія | I | Fruit і yoghurt оцінюються поступово. | E,C | M | APPLE-SMOOTH | fruit, dairy |

## B02-13 — яблучно-ягідне желе

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | A | Neutral smooth jelly можливе лише без whole fruit. | M,N | M | JELLY-PLAIN | juice acidity |
| №5 | A | Нежирний десерт без pieces після adaptation. | M,N,O | M | JELLY-PLAIN | juice |
| №5п | A | Smooth dessert можливий після дозволу; fruit juice індивідуальний. | P,Z,M | L | JELLY-PLAIN | juice, timing |
| №8 | I | Juice sugars і невизначена gelatin mass обмежують висновок. | M,N | M | JELLY-PLAIN | sugar |
| №9 | I | Liquid sugar відомий за volume, але carb portion не встановлюється. | M,N | M | JELLY-PLAIN | glucose response |
| №10 | A | Unsalted/fat-free, без whole fruit. | M,N | M | JELLY-PLAIN | juice |
| №12 | A | М'яка структура придатна після усунення декору. | M,N | M | JELLY-PLAIN | acidity |
| НЯК загострення | I | No-pieces texture перспективна, але juice/sugar індивідуальні. | E,C,S | M | JELLY-PLAIN | juice acidity |
| НЯК ремісія | I | Juice й gelatin dessert оцінюються за переносимістю. | E,C | M | JELLY-PLAIN | juice |

## B02-14 — запечена вівсянка з яблуком

| Профіль | Status | Rationale | Medical IDs | Conf. | Adaptation | Tolerance |
| --- | --- | --- | --- | --- | --- | --- |
| №4 | N | Nuts/flax/steel-cut oats/peel/spices суперечать щадній текстурі. | M,N | H | OAT-STRIP major | — |
| №5 | I | Baking без frying добре, але rich fibre/spice mix не нейтральний. | M,N,O | M | — | fibre, fat, spice |
| №5п | N | Видалення грубих компонентів є major adaptation. | P,Z,M | H | OAT-STRIP major | — |
| №8 | I | Exact grams є, але sugar/cider/nuts і serving range обмежують оцінку. | M,N | M | — | energy density |
| №9 | I | Склад масштабований лише на dish, не на точну порцію. | M,N | H | — | sugar, serving size |
| №10 | I | Sodium невисокий, але nuts/spices і fat потребують індивідуальної оцінки. | M,N | L | — | nuts, spice |
| №12 | I | Baked texture можлива, однак активні additions не нейтральні. | M,N | L | — | spice, nuts |
| НЯК загострення | N | Coarse oats, flax, nuts і apple peel не відповідають temporary low-fibre pattern. | E,C,S | H | OAT-STRIP major | — |
| НЯК ремісія | I | Whole grains/nuts/fruit повертаються поступово за переносимістю. | E,C | H | — | fibre, nuts |

## Межі рішення

- Жоден `compatible` або `compatible_with_adaptation` не означає лікування,
  універсальну переносимість чи призначення персональної порції.
- `major` не використано для adapted shortlist: B02-09, B02-10 відхилені, а
  B02-14 лишено `hold` в оригіналі.
- B02-05, B02-12, B02-13 і B02-14 не можуть перейти до production, доки не
  закрито відповідно exact yield, oven temperature, gelatin mass і baseServings.
