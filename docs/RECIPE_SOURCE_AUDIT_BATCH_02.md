# DIETA26 — аудит кулінарних джерел, партія 02

Дата доступу: 2026-07-13. Перевірено стабільність HTTPS, відповідального
видавця/автора, вихід, точність основних кількостей, технологічний endpoint,
metric availability і придатність до безпечного переказу. Сторінки рецептів не
копіюються; майбутній production-запис може містити лише власний стислий переказ,
атрибуцію й URL.

| ID | URL / видавець | Автор / тип | Що перевірено | Точність і metric | Copyright-safe use | Статус джерела |
| --- | --- | --- | --- | --- | --- | --- |
| B02-01 | [Frimley Health NHS FT](https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/paediatric-moving-milk-free-solids-guide-milk-free-weaning) | Dietetics service; `institutional` | 2 servings; approval 2026-06-01, review 2029-06-01; 10 min + thickened | 25 g rice, 200 ml milk; metric-first | Переказ двох коротких дій із повною атрибуцією | `institutional_verified` |
| B02-02 | [First Steps Nutrition Trust / NHS Healthier Together PDF](https://healthiertogether.westlondon.nhs.uk/download_file/view/1391/4737) | institutional editorial team; `institutional` | 4 × ≈100 g; simmer до thickened/softened | 65 g, 400 ml, 80 g; повний metric | Не переносити пояснювальний дитячий текст чи оформлення | `institutional_verified` |
| B02-03 | [DBTH NHS FT PDF](https://www.dbth.nhs.uk/wp-content/uploads/2021/08/WPR48070-Porridge.pdf) | institutional editorial team; `institutional` | serves 1; hob simmer 5 min | 40 g + 275 ml; повний metric | Використати власний стислий переказ hob-гілки | `institutional_verified` |
| B02-04 | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/) | NHS editorial responsibility; `institutional` | serves 4; 20–25 min / tender / blend | main ingredients metric; carrots мають ≈500 g; onion piece | Не копіювати intro, nutrition prose або поради | `institutional_verified` |
| B02-05 | [NHS Best Start in Life](https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/green-mash/) | NHS editorial responsibility; `institutional` | portions ≈8; 8 min / tender / blend | 200 g + 100 g; conditional liquid unmeasured | Переказ технології; не переносити baby guidance | `institutional_verified_with_yield_risk` |
| B02-06 | [Cambridge University Hospitals NHS FT](https://www.cuh.nhs.uk/patient-information/milk-and-soya-free-recipes-for-weaning/) | Dietetics; `institutional` | makes 3; boil/steam until soft, mash | vegetables in allowed pieces; milk 30 ml | Переказ лише vegetable-purée subsection | `institutional_verified` |
| B02-07 | [Great British Chefs](https://www.greatbritishchefs.com/recipes/poached-chicken-breast-spring-onion-ginger-sauce-recipe) | GBC Kitchen; `professional` | serves 2; 8 min simmer + 4 min covered | 400 ml + 2 skinless breasts; breast weight absent | Не копіювати sauce чи prose; атрибутувати component adaptation | `professional_verified` |
| B02-08 | [Great British Chefs](https://www.greatbritishchefs.com/how-to-cook/how-to-poach-cod) | Great British Chefs editorial team; `professional` | 2 fillets; 5–8 min; skewer/no resistance endpoint | 500 ml; 2 × 150 g; metric toggle | Власний переказ короткої базової техніки | `professional_verified` |
| B02-09 | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/meatballs-and-sauce/) | NHS editorial responsibility; `institutional` | serves 4; brown + simmer 30 min | main masses metric, але protein = «any mince» | Атрибуція достатня; кандидат відхилено до імпорту | `institutional_verified_recipe_rejected` |
| B02-10 | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/courgette-and-tomato-vegetable-frittata/) | NHS editorial responsibility; `institutional` | serves 4; pan + grill до set | eggs/pieces/spoons; grill без °C | Атрибуція достатня; кандидат відхилено до імпорту | `institutional_verified_recipe_rejected` |
| B02-11 | [University Hospital Southampton NHS FT PDF](https://www.uhs.nhs.uk/Media/UHS-website-2019/Patientinformation/Medicinestherapiesandanaesthetics/Nourishing-puddings-2393-PIL.pdf) | Dietetics / Speech and Language Therapy; `institutional` | 4 servings; 200°C; 45 min or until set | eggs, 100 g sugar, 500 ml milk; vanilla tsp | Переказати технологію; review date документа прострочена — позначити | `institutional_verified_with_review_date_risk` |
| B02-12 | [First Steps Nutrition Trust / NHS Healthier Together PDF](https://healthiertogether.westlondon.nhs.uk/download_file/view/1389/4737) | institutional editorial team; `institutional` | 4 × ≈80 g; microwave 1–2 min або oven 30–40 min; soft | apples pieces, yoghurt 120 g, water tbsp | Не копіювати дитячі рекомендації; microwave branch only if approved | `institutional_verified_with_temperature_risk` |
| B02-13 | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/eyeball-juice-jellies/) | NHS editorial responsibility; `institutional` | serves 4; dissolve 5 min; set 2–3 h | liquids metric; 90 ml boiling process water є лише в method; gelatin only «1 sachet» | Переказ neutral adaptation; не переносити themed presentation | `institutional_verified_with_product_risk` |
| B02-14 | [King Arthur Baking](https://www.kingarthurbaking.com/recipes/apple-cinnamon-baked-oatmeal-recipe) | Charlotte Rutledge; `professional` | one 9-inch dish, 9–12 servings; 350°F; 55–65 min/endpoint | усі основні продукти мають авторські g поряд із volume | Не копіювати prose/photos; зберегти автора, назву й URL | `professional_verified_with_yield_risk` |

## Відхилені під час пошуку сторінки

- King Arthur `Classic Cheese Soufflé`, David Turner: професійне і metric джерело,
  але лише yield «1 large soufflé» та major adaptation для щадного кандидата.
- Great British Chefs `Poached cod with an Asian broth`, Andy McLeish: metric і
  професійне, але склад/consommé надто складні; обрано просту editorial technique.
- NHS `Traffic light vegetable omelettes`: exact servings, але frying + grill,
  peppers/onions і нечислова grill temperature; слабше за B02-10.
- North Tees and Hartlepool `Rice Pudding` / `Semolina or Ground Rice`: надійна
  установа, але cups/tablespoons без metric; не використовувалось для конверсій.

## Конверсії та невизначеності

- Universal cup→g не застосовано.
- B02-14: 350°F може стати 177°C лише як математична конверсія температури;
  кількості беруться з авторських gram equivalents, не з cups.
- B02-13: масу sachet gelatin не підтверджено; кандидат лишається `hold`.
- B02-12: oven temperature не підтверджено; кандидат лишається `hold`.
- B02-05 і B02-14: exact `baseServings` не підтверджено.
- Process water, grease/spray, seasoning `to taste` і conditional liquid не
  трактуються як shopping ingredients.

## Рішення 9D щодо джерел

- B02-03 і B02-04 використані як основні джерела оригінальних production-
  рецептів.
- B02-08 використане як джерело оригінальної технології; заміна whole milk на
  low-fat milk є окремою редакційною адаптацією DIETA26, не авторським
  схваленням Great British Chefs.
- B02-01/B02-02/B02-06 мають статус `hold_for_adult_source`. Їхні дитячі та
  weaning-видавці не відкинуті як неякісні; обмеження стосується придатності
  сторінки як основного provenance для дорослого production-каталогу.
- B02-07 — `hold_for_simpler_source`; B02-11 —
  `hold_for_gentle_egg_source`; B02-05/B02-12/B02-13/B02-14 — `hold`;
  B02-09/B02-10 — `reject`.
