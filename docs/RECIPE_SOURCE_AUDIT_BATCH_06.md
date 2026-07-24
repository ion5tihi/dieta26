# DIETA26 — аудит джерел рецептів Batch 06

Дата аудиту: 2026-07-24. Scope — рівно B06-01…B06-12.

## Реєстр джерел і evidence of access

| ID | Canonical source | Publisher / source type | Source date | Що фактично відкрито | Access result |
| --- | --- | --- | --- | --- | --- |
| B06-01 | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/banana-and-raspberry-porridge/) | NHS editorial responsibility; public-health institutional | не показана | full HTML card: title, prep/cook, serves 6, 6 ingredients, 3 method steps | `institutional_verified` |
| B06-02 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/sweet-potato-souffle/rcp-20197764) | Mayo Clinic Staff + Healthy Living Program chef/dietitians; institutional | 2016-06-07 | full HTML card: serves 6, 10 ingredients, temperature, method, firm-centre endpoint | `institutional_verified` |
| B06-03 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/sweet-carrots/rcp-20049722) | Mayo Clinic Staff; institutional | 2022-07-29 | full HTML card: serves 4, 7 ingredients, ≈5 min method, evaporation endpoint | `institutional_verified` |
| B06-04 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/cold-potatoleek-soup-vichyssoise/rcp-20049767) | Mayo Clinic Staff; institutional | 2025-06-12 | full HTML card: serves 6, 9 ingredients, sauté/cook/blend/chill method | `institutional_verified` |
| B06-05 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/corn-pudding/rcp-20166401) | Mayo Clinic Staff; institutional | 2026-01-24 | full HTML card: serves 8, 9 ingredients, timed boil/simmer/rest method | `institutional_verified` |
| B06-06 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/vanilla-poached-peaches/rcp-20049725) | Mayo Clinic Staff; institutional | 2023-07-21 | full HTML card: serves 4, 5 ingredients, syrup + poaching times | `institutional_verified` |
| B06-07 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-feta-chicken/rcp-20197661) | Mayo Clinic Staff + Healthy Living Program chef/dietitians; institutional | 2016-05-21 | full HTML card: serves 6, 9 ingredients, marinate/bake, 165°F | `institutional_verified` |
| B06-08 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/oriental-chicken-with-braised-pineapple-ring/rcp-20049688) | Mayo Clinic Staff; institutional | 2021-05-19 | full HTML card: serves 6, 10 ingredients, microwave + sauté method | `institutional_verified` |
| B06-09 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/honey-crusted-chicken/rcp-20049790) | Mayo Clinic Staff; institutional | 2020-07-03 | full HTML card: serves 2, 4 ingredients, 375°F/20–25 min method | `institutional_verified` |
| B06-10 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/blackened-sole/rcp-20197679) | Mayo Clinic Staff + Healthy Living Program chef/dietitians; institutional | 2026-05-22 | full HTML card: serves 2, 12 ingredients, pan times, flakes + 145°F | `institutional_verified` |
| B06-11 | [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-roughy-with-lemon-and-thyme/rcp-20049795) | Mayo Clinic Staff; institutional | 2018-06-09 | full HTML card: serves 2, 3 ingredients, broiler distance/time, opaque endpoint | `institutional_verified` |
| B06-12 | [NHS Healthier Families](https://www.nhs.uk/healthier-families/recipes/fabulous-fish-pie/) | NHS editorial responsibility; public-health institutional | не показана | full HTML card: prep/cook, serves 4, 9 ingredients, 4-step method | `institutional_verified` |

Усі 12 target pages відкрилися з першої спроби; timeout, retry, print fallback, 403,
snippet substitution або inaccessible card не було. Пошукові/категорійні сторінки
використовувалися лише для discovery. Evidence для ingredients, yield і method
взято тільки з повних canonical cards.

## Metric, yield і safety audit

| ID | Yield exact | Source-native complete | Допустимі точні конверсії | Блокер / невизначеність |
| --- | --- | --- | --- | --- |
| B06-01 | yes, 6 | yes | already g/ml | banana piece variability; yoghurt tbsp remains native |
| B06-02 | yes, 6 ramekins | yes | milk cup→ml; 375°F→≈190.6°C | panko, mashed sweet potato, Gruyère cup→g absent |
| B06-03 | yes, 4 | yes except sweetener amount | water cup→ml | shredded carrot cup→g absent; sweetener `to taste` |
| B06-04 | yes, 6 × ≈1 cup | yes | liquid cups/tbsp→ml | pieces vary; chill duration absent but no invented quantity required |
| B06-05 | yes, 8 × ≈1 cup | yes | liquids→ml | dry cornmeal/polenta and raisins cup→g absent |
| B06-06 | yes, 4 | yes except garnish | water cup→ml | solid sugar cup→g absent |
| B06-07 | yes, 6 | yes except process coating | 24 oz chicken→680.38848 g; liquid volumes→ml; 375°F→≈190.6°C | marinade retention unknown; does not block source quantities |
| B06-08 | yes, 6 | yes except spray | 30 oz chicken→850.4856 g; wine cup→ml | microwave wattage and poultry core temperature absent |
| B06-09 | yes, 2 | yes except spray | 8 oz chicken→226.79616 g; 375°F→≈190.6°C | `cooked through` only; no numerical poultry endpoint |
| B06-10 | yes, 2 | yes | 8 oz fish→226.79616 g; 145°F→≈62.8°C | only 2 tsp of the prepared spice batch used; leftover must stay explicit |
| B06-11 | yes, 2 | yes except spray | 8 oz fish→226.79616 g | broiler output variable; opaque only, no numeric endpoint |
| B06-12 | yes, 4 | yes | source already g/ml; 200°C/fan 180°C native | golden top is not a fish endpoint |

Застосовано лише mass→mass, liquid-volume→liquid-volume і °F→°C conversions.
Жодного cup chopped solid→g, piece→g, cooked→raw або package→drained conversion не
виконано.

## Food-safety findings

- B06-07 має source-authored thermometer endpoint 165°F у найтовстішій частині
  chicken breast.
- B06-10 має flakes criterion і source-authored internal endpoint 145°F.
- B06-08 microwave chicken має лише `until done`; wattage і numerical core endpoint
  відсутні.
- B06-09 baked chicken має лише `cooked through`; час/oven temperature не замінюють
  числовий endpoint.
- B06-11 має opaque-throughout criterion, але не numeric fish endpoint.
- B06-12 описує лише golden potato-cheese top; fish готується під sauce і mash, тому
  візуальний endpoint зверху не підтверджує його готовність.
- B06-02 має firm-centre endpoint для egg-white soufflé. Для інших vegetable/grain/
  fruit cards окремий microbiological core endpoint не потрібний.

## Duplicate audit

| Група | Найближчі попередні cards | Identity result |
| --- | --- | --- |
| B06-01 | B02-03 plain porridge, B05-01 overnight oatmeal, C04 baked oatmeal | distinct: banana/raspberry/yoghurt, ratios, stovetop and serves 6 |
| B06-02 | C07/B04-08 veggie egg bake, B04-09 spinach soufflé | distinct: sweet-potato base, egg whites, ramekins |
| B06-03 | B02-04/B04-12 carrot soups | distinct: shredded side dish, evaporation method |
| B06-04 | B03-12 potato-fennel soup, B05-03/04 creamy soups | distinct: leek, evaporated milk, chilling |
| B06-05 | C01 rice pudding, B03-03 semolina, B05-02 six-grain cereal | distinct grain, ratio, spices/raisins and yield |
| B06-06 | C03 applesauce, B03-08/B04-05 baked apples, B05-12 fruit gratin | distinct peach syrup-poaching identity |
| B06-07/08/09 | B05-07/08 and prior poached chicken leads | three distinct cards: balsamic-feta bake; wine-pineapple microwave; honey-cracker bake |
| B06-10/11/12 | C02, B02-08, B04-11, B05-09/10 | distinct species/composition/method: blackened sole; lemon-thyme roughy; composite fish pie |

Також виконано pairwise B06 comparison. URL, publisher+card identity, ingredient
proportions, yield і method не збігаються. Duplicates/rejects: 0.

## Decision register

| Рішення | Кандидати | Точна причина |
| --- | --- | --- |
| `accept_for_9l` | B06-01, B06-04, B06-07, B06-10 | complete canonical card, exact yield, importable source quantities; required poultry/fish endpoint present |
| `hold_for_metric_data` | B06-02 | three key solid cup quantities have no author masses |
| `hold_for_metric_data` | B06-03 | shredded carrot volume has no mass; sweetener unmeasured |
| `hold_for_metric_data` | B06-05 | dry grain and raisin cup masses absent |
| `hold_for_metric_data` | B06-06 | sugar solid cup mass absent |
| `hold_for_safety_endpoint` | B06-08 | microwave chicken has no numerical core endpoint |
| `hold_for_safety_endpoint` | B06-09 | baked chicken has no numerical core endpoint |
| `hold_for_safety_endpoint` | B06-11 | fish has only opaque criterion |
| `hold_for_safety_endpoint` | B06-12 | composite bake has no fish-specific endpoint |

`accept_for_9l` не є імпортом або медичною рекомендацією. Він лише означає, що
source data достатні для окремого майбутнього ручного production-рішення.
