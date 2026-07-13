# DIETA26 — кандидати рецептів, партія 02

Дата перевірки: 2026-07-13. Це дослідницький артефакт Підетапу 9C, а не
production-імпорт. Ідентифікатори `B02-*` нові й не замінюють ID Batch 01.

## Межі й метод

Перевірено 16 напрямів: рідка рисова каша, манна каша, дрібна вівсяна каша,
морквяний або картопляно-морквяний пюре-суп, кабачковий пюре-суп, морквяно-
картопляне пюре, poached chicken breast, poached white fish, курячі кнелі або
тефтелі, омлет без скоринки, egg custard, сирне суфле, печене очищене яблуко,
нейтральне желе, metric baked oatmeal для заміни C04 і metric egg bake для
заміни C07. Відкрито 15 сторінок рецептів; до shortlist увійшли 14 кандидатів.
Напрям сирного суфле досліджено, але не дубльовано окремим кандидатом: знайдений
варіант King Arthur має гострі спеції, 246 g масла/сиру та лише вихід «одне
суфле», а перетворення на м'яку запіканку було б `major`.

`accept_for_decision` означає лише готовність до ручного рішення про майбутній
імпорт. Кулінарна сторінка не є медичним доказом. Профільні висновки наведено в
`RECIPE_COMPATIBILITY_AUDIT_BATCH_02.md`.

## Зведена таблиця

| ID | Назва кандидата | Категорія | Джерело / автор | Вихід | Одиниці | Original / adapted | Найбільша адаптація | Перспективні профілі | Ризики нормалізації | Рішення | Причина |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B02-01 | Рідка каша з пластівців рису | каша | [Frimley Health NHS FT](https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/paediatric-moving-milk-free-solids-guide-milk-free-weaning), Dietetics service | 2 порції | 25 g, 200 ml, piece-free | `original` | `minor`: обрати несолодке молоко потрібної жирності/лактозності | №4, №5, №5п, №10, №12; НЯК-загострення за переносимістю | `rounded tablespoons` дублюють 25 g, у модель брати лише 25 g; додаткова рідина умовна | `accept_for_decision` | Нове NHS-джерело 2026 року має точний metric, порції, 10 min і endpoint «thickened». |
| B02-02 | Манна каша на соєвому напої | каша | [First Steps Nutrition Trust через NHS Healthier Together](https://healthiertogether.westlondon.nhs.uk/download_file/view/1391/4737), інституційна редакція | 4 порції ≈100 g | 65 g, 400 ml, 80 g | `adapted` | `moderate`: прибрати шматочки кураги; напій обрати за переносимістю | №4, №5, №5п, №10, №12; НЯК-загострення | сторінка не дає хвилин, але має endpoint «thickened and softened»; PDF-відкриття нестабільне | `accept_for_decision` | Точні metric і вихід; основа відтворювана без universal cup conversion. |
| B02-03 | Проста вівсяна каша | каша | [Doncaster and Bassetlaw Teaching Hospitals NHS FT](https://www.dbth.nhs.uk/wp-content/uploads/2021/08/WPR48070-Porridge.pdf), інституційна редакція | 1 порція | 40 g, 275 ml | `original` | `minor`: для щадної текстури брати дрібні пластівці й доварювати | №5, №8, №9, №10, №12; НЯК-ремісія | microwave дає діапазон 3.5–6 min; hob-гілка точна — 5 min | `accept_for_decision` | Metric-first, простий склад, точне масштабування; для production брати лише hob-гілку. |
| B02-04 | Морквяний крем-суп без обсмаження | суп | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/), NHS editorial responsibility | 4 порції | 500 g, 1.2 l, 100 g, pieces | `adapted` | `moderate`: прибрати onion/pepper/coriander для найсуворіших профілів; сир — за переносимістю | №5, №8, №10, №12 | 8 carrots мають контрольну масу ≈500 g; 1 large onion лишається `piece` | `accept_for_decision` | Без обсмаження, точні основні продукти, 20–25 min та endpoint «tender», потім blend. |
| B02-05 | Пюре з кабачка та горошку | овочеве пюре | [NHS Best Start in Life](https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/green-mash/), NHS editorial responsibility | приблизно 8 порцій | 200 g, 100 g; умовне молоко | `original` | `moderate`: для №4/НЯК-загострення горошок довелося б вилучити й отримати іншу страву | №5, №8, №9, №10, №12; НЯК-ремісія | вихід лише approximate; умовна рідина без кількості | `hold` | Добра metric-технологія 8 min + tender + blend, але немає точного yield для моделі. |
| B02-06 | Картопляно-морквяне пюре | овочеве пюре | [Cambridge University Hospitals NHS FT](https://www.cuh.nhs.uk/patient-information/milk-and-soya-free-recipes-for-weaning/), Dietetics | 3 порції | 1 potato, 1 carrot, 30 ml | `adapted` | `moderate`: infant milk замінити на визначене молоко/воду лише після ручного погодження | №4, №5, №5п, №10, №12; НЯК-загострення | маси овочів відсутні, але `piece` дозволений; size «large» треба зберегти в note | `accept_for_decision` | Exact servings, process water не є ingredient, чіткі boil/steam → soft → mash. |
| B02-07 | Пашотована куряча грудка без шкіри | основна страва | [Great British Chefs](https://www.greatbritishchefs.com/recipes/poached-chicken-breast-spring-onion-ginger-sauce-recipe), GBC Kitchen | 2 порції | 400 ml, 2 pieces | `adapted` | `moderate`: імпортувати відтворюваний poached-chicken component без жирного ginger sauce | №4, №5, №5п, №8, №9, №10, №12 | breast mass не вказана, але piece дозволений; stock має бути визначений reduced-salt | `accept_for_decision` | Професійний автор, skinless breast, exact servings і режим 8 + 4 min; sauce не переноситься. |
| B02-08 | Тріска, пашотована в молоці | основна страва | [Great British Chefs](https://www.greatbritishchefs.com/how-to-cook/how-to-poach-cod), editorial team | 2 fillets / 2 порції за рішенням | 500 ml, 2 × 150 g | `adapted` | `minor`: low-fat або lactose-free milk; сіль optional/omit | №4, №5, №5п, №8, №9, №10, №12; НЯК-загострення | yield прямо не названо «serves», але дві порційні fillets по 150 g однозначні | `accept_for_decision` | Metric toggle, точна маса, 5–8 min і фізичний endpoint «no resistance». |
| B02-09 | Тефтелі з фаршу в томатному соусі | основна страва | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/meatballs-and-sauce/), NHS editorial responsibility | 4 порції | 200 g mince, 400 g tomatoes, 200 g pasta, pieces/spoons | `original` | `major`: потрібні саме chicken mince, відмова від browning, tomato/garlic/onion і нова moist-cooking схема | №8, №9; НЯК-ремісія лише individual tolerance | «any mince» не фіксує продукт; напрям chicken quenelles не виконано | `reject` | Перетворення на щадні курячі кнелі створило б новий рецепт. |
| B02-10 | Овочева фритата | яєчна страва | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/courgette-and-tomato-vegetable-frittata/), NHS editorial responsibility | 4 порції | 6 eggs, 2 tbsp milk, pieces | `original` | `major`: прибрати frying/grill crust і vegetables та розробити steam/bake temperature | №8, №9; НЯК-ремісія за переносимістю | grill має лише «medium-high», tbsp milk без ml; toast не є частиною яєчної основи | `reject` | Не є омлетом без скоринки; major adaptation забороняє вважати його replacement C07. |
| B02-11 | Запечений яєчний custard | яєчна страва / десерт | [University Hospital Southampton NHS FT](https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Medicinestherapiesandanaesthetics/Nourishing-puddings-2393-PIL.pdf), Dietetics / SLT | 4 порції | 4 eggs, 100 g, 500 ml, tsp | `adapted` | `minor`: прибрати nutmeg; milk — за жирністю/лактозністю профілю | №4, №5, №5п, №8, №10, №12 | vanilla у tsp допустима; документ має прострочену дату review, але стабільний NHS URL | `accept_for_decision` | Exact servings, 200°C, 45 min / until set; найкращий metric replacement C07. |
| B02-12 | М'яке печене яблуко з йогуртом | десерт | [First Steps Nutrition Trust через NHS Healthier Together](https://healthiertogether.westlondon.nhs.uk/download_file/view/1389/4737), інституційна редакція | 4 порції ≈80 g | 2 apples, 120 g yoghurt, 1 tbsp water | `adapted` | `moderate`: зняти шкірку, прибрати cinnamon; yoghurt optional/за переносимістю | №4, №5, №5п, №8, №9, №10, №12; НЯК-загострення | oven-гілка не вказує °C; microwave має 1–2 min та endpoint soft | `hold` | Склад і вихід точні, але для духовки бракує температури; production-рішення можливе лише для microwave-гілки. |
| B02-13 | Яблучно-ягідне желе | десерт | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/eyeball-juice-jellies/), NHS editorial responsibility | 4 порції | 250 ml juice + 250 ml cold water; 90 ml process water, pieces, 1 sachet | `adapted` | `moderate`: прибрати цілі ягоди/лічі й лишити neutral clarified juice jelly | №4, №5, №5п, №8, №10, №12; НЯК-загострення | sachet gelatin без маси product-specific; 90 ml окропу з method відсутні в ingredient list і є process water | `hold` | Exact servings і set 2–3 h, але невідома маса желатину блокує масштабування. |
| B02-14 | Запечена вівсянка з яблуком | каша / запіканка | [King Arthur Baking](https://www.kingarthurbaking.com/recipes/apple-cinnamon-baked-oatmeal-recipe), Charlotte Rutledge | 1 × 9-inch dish; 9–12 порцій | усі основні продукти мають g; eggs absent | `original` | `major` для щадних профілів: вилучення nuts, flax, steel-cut oats, peel/spices/cider змінює основу | №8, №9; НЯК-ремісія за переносимістю | serving range 9–12 не дає baseServings; 350°F треба зберегти як 177°C лише через точну °F→°C формулу | `hold` | Metric source для напряму C04 знайдено, але це не готова replacement через yield і major adaptation. |

## Рішення партії

- `accept_for_decision` — 8: B02-01, B02-02, B02-03, B02-04, B02-06,
  B02-07, B02-08, B02-11.
- `hold` — 4: B02-05, B02-12, B02-13, B02-14.
- `reject` — 2: B02-09, B02-10.
- C04: знайдено metric-first сторінку B02-14, але replacement не підтверджено.
- C07: B02-11 є відтворюваним metric replacement для ручного рішення.

Жоден кандидат не імпортовано. Наступна дія — лише ручне погодження конкретних
`accept_for_decision` перед окремим production-підетапом.
