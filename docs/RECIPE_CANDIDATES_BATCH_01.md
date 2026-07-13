# DIETA26 — кандидати рецептів, партія 01

Дата аудиту: 2026-07-13. Підетап: 9A. Стартовий commit:
`064676f8a455a22770057f6890473eed9f8cb2cd`.

Це досьє для ручного погодження перед 9B, а не production-каталог. Рецепти,
ProductDefinition, demo-дані та UI не змінювалися. Повні способи приготування не
копіювалися.

## Перевірені напрями

Перевірено 11 напрямів із початкового списку: congee, рисовий пудинг, вівсяна
каша, запечена вівсянка, м'яке яблуко, біла риба у фользі, курка без
обсмажування, курячий суп, гарбузовий крем-суп, картопляне пюре та яєчна страва
без обсмажування. Окремого достатньо точного кандидата для риби на парі,
морквяної страви або несолодкого сирного суфле до партії не включено.

## Зведена таблиця

| ID | Робоча українська назва | Оригінальна назва | Publisher | Author/editor | URL | Professional status | Servings | Measurement quality | Adaptation severity | Proposed decision | Коротка причина |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C01 | Рисовий пудинг | How to make rice pudding | Great British Chefs | Great British Chefs editorial team | [джерело](https://www.greatbritishchefs.com/how-to-cook/how-to-make-rice-pudding) | `professional_verified` | 4 | висока: metric, точні основні кількості; температура плити не числова | `minor` | `accept_for_9b` | Відтворювана редакційна технологія; для окремих профілів потрібне нежирне або безлактозне молоко. |
| C02 | Тріска, запечена у фользі | Seasoned baked cod | Mayo Clinic | Mayo Clinic Staff | [джерело](https://www.mayoclinic.org/healthy-lifestyle/recipes/seasoned-baked-cod/rcp-20049818) | `institutional_verified` | 4 | висока: маса кожного філе, температура і час; cooking spray без кількості є лише технічною приміткою | `minor` | `accept_for_9b` | Простий low-fat/low-fiber рецепт; готову суміш спецій треба прибрати для частини профілів. |
| C03 | Золоте яблучне пюре | Golden Applesauce | UMass Chan Medical School, Center for Applied Nutrition | відповідальний видавець UMass Chan; персональний автор не вказаний | [джерело](https://www.umassmed.edu/nutrition/ibd-aid/desserts/golden-applesauce/) | `institutional_verified` | вихід ≈2 cups; порції не задані | середня: 3 medium apples як `piece`, точні спеції, приблизний вихід | `minor` | `accept_for_9b` | Яблука очищені й пюровані; сильні спеції можна прибрати без зміни основи. Порції треба визначити з виходу в 9B. |
| C04 | Запечена вівсянка | Baked oatmeal | Mayo Clinic | Mayo Clinic Staff; первинно Good Books cookbook | [джерело](https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-oatmeal/rcp-20049931) | `institutional_verified` | 8 | висока: точні об'єми, порції, 350°F і 30 min; cups потребують авторитетної нормалізації | `none` | `accept_for_9b` | Відтворювана страва для ширших режимів; не пропонується для активних кишкових симптомів. |
| C05 | Гарбузовий крем-суп | Pumpkin soup | Mayo Clinic | Mayo Clinic Staff | [джерело](https://www.mayoclinic.org/healthy-lifestyle/recipes/pumpkin-soup/rcp-20049697) | `institutional_verified` | 4 | середня-висока: точні рідини й 15 oz пюре; `small onion` лишається `piece`; задані етапи часу | `minor` | `accept_for_9b` | Без обсмажування, low-fat і low-sodium; для окремих профілів потрібні безлактозне молоко та м'якші приправи. |
| C06 | Картопляне пюре з вареним часником | Garlic mashed potatoes | Mayo Clinic | Mayo Clinic Staff | [джерело](https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-mashed-potatoes/rcp-20049783) | `institutional_verified` | 8 | висока: 3 lb очищеної картоплі, точні молоко/маргарин, час; pepper `to taste` лише optional note | `minor` | `accept_for_9b` | Low-fat, low-sodium і low-fiber; перець/зелень та лактозу можна адаптувати без зміни технології. |
| C07 | Овочева яєчна запіканка | Veggie egg bake | Mayo Clinic | Mayo Clinic Staff | [джерело](https://www.mayoclinic.org/healthy-lifestyle/recipes/veggie-egg-bake/rcp-20125130) | `institutional_verified` | 6 | висока: точні pieces/volume/oz, 375°F і час; bread slices та cooking spray не мають маси | `none` | `accept_for_9b` | Повністю запечена яєчна страва без обсмажування для ширших профілів; не маркувати як щадну для загострень. |
| C08 | Біла риба з літніми овочами у фользі | Foil-Baked Fish with Summer Veggies | UMass Chan Medical School, Center for Applied Nutrition | відповідальний видавець UMass Chan; персональний автор не вказаний | [джерело](https://www.umassmed.edu/nutrition/ibd-aid/entrees/foil-baked-fish-with-summer-veggies/) | `institutional_verified` | приблизно 3 | середня-низька: філе мають масу, але є `1-inch piece` фенхелю, loose cup і приблизні порції | `moderate` | `hold` | Технологія добра, але нормалізація слабка; адаптація для загострення змінює кілька овочів та ароматиків. |
| C09 | Класичний курячий суп | Homemade Chicken Soup Recipe | Serious Eats | Daniel Gritzer; Serious Eats editorial guidelines | [джерело](https://www.seriouseats.com/classic-chicken-soup) | `professional_verified` | 12; yield 3 quarts | висока: основні продукти мають g/oz/L, порції, вихід і час; herbs/seasoning optional | `moderate` | `hold` | Професійна відтворювана база, але це не курячо-рисовий суп; додавання рису й спрощення складу потребують окремого погодження. |
| C10 | Congee зі свининою та смаженою цибулею | Congee (Rice Porridge) With Minced Pork and Crispy Shallots | Serious Eats | Yvonne Ruperti; Serious Eats editorial guidelines | [джерело](https://www.seriouseats.com/congee-rice-porridge-minced-pork-crispy-shallots-recipe) | `professional_verified` | 3–4; yield ≈6 cups | висока для оригіналу: точні об'єми, час і вихід; діапазон води та порцій | `reject` | `reject` | Містить заборонену для першої бази свинину й смажені shallots; їх вилучення змінює основу подачі. Лише технологічний орієнтир, не кандидат на імпорт. |
| C11 | Вівсянка «Яблучний пиріг» | Apple Pie Oatmeal | UMass Chan Medical School, Center for Applied Nutrition | Sierra Andersen; UMass Chan | [джерело](https://www.umassmed.edu/nutrition/ibd-aid/breakfast/apple-pie-oatmeal/) | `institutional_verified` | не вказано | низька: 1–1.5 cups liquid, альтернативні види/кількості oats, `as needed`, 1–2 dates; порцій немає | `reject` | `reject` | Не має стабільної бази масштабування; виправлення рідини, крупи й порцій перетворило б рецепт на нову рецептуру. |
| C12 | Запечена ціла курка | Roast Chicken | UMass Chan Medical School, Center for Applied Nutrition | відповідальний видавець UMass Chan; персональний автор не вказаний | [джерело](https://www.umassmed.edu/nutrition/ibd-aid/entrees/roast-chicken/) | `institutional_verified` | 4–6 | низька-середня: маса птиці є, але oil, herbs, salt/pepper невизначені; порції діапазоном | `reject` | `reject` | Напрям вимагав філе; перехід від цілої птиці зі шкірою до філе змінює основу і тепловий режим. |

## Підсумок рішення

- `accept_for_9b` (7): C01, C02, C03, C04, C05, C06, C07.
- `hold` (2): C08 — нормалізація та moderate-адаптація; C09 — лише після
  явного погодження перетворення на курячо-рисовий суп.
- `reject` (3): C10 — свинина/смажені добавки; C11 — немає відтворюваної бази
  порцій; C12 — ціла птиця і невизначені кількості не відповідають напряму.

`accept_for_9b` означає лише рекомендацію для ручного погодження. Жоден кандидат
не є імпортованим або `approved` рецептом.
