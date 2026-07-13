# DIETA26 — food-safety audit рецептів Batch 03

Дата: 2026-07-13. Офіційна контрольна сторінка:
<https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food>
(Food Standards Agency content, redirect із заданого URL FSA).

FSA вимагає, щоб середина продукту досягла 70°C на 2 хвилини або еквівалента:
60°C/45 min, 65°C/10 min, 70°C/2 min, 75°C/30 sec, 80°C/6 sec. Для точного
підтвердження потрібен чистий food thermometer. Птиця має бути приготовлена
повністю; без термометра FSA дозволяє лише комплексні visual cues, але загальне
“cooked through” без описаного огляду не вважається достатнім audit evidence.

## Ризикові кандидати

| ID | Ризиковий продукт | Recipe temperature | Recipe time / endpoint | Official requirement | Відповідність | Thermometer | Рішення | Джерело перевірки |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B03-01 | 2 boneless skinless breasts, 250 g each | boiling water, pot removed from heat; author note 66°C for smaller breast | 20 min residual heat; standard route says no thermometer | Одна з FSA core time/temperature pairs | ні: core pair не вимірюється; initial fridge rest, breast mass, lid і timing задані, але cooling curve залежить від pot/water/altitude | recipe says no; audit says required | `hold_for_food_safety` | RecipeTin + FSA |
| B03-02 | 2 skin-on bone-in breast halves, ≈680 g total | bath 150–160°F (65.6–71.1°C) | until thickest core 150°F (65.6°C), about 1 h; remove immediately | 65°C core must be held 10 min, or another FSA pair | ні: endpoint is not a documented 10-minute core hold | так, recipe requires instant-read | `hold_for_food_safety` | Serious Eats + FSA |
| B03-04 | 2 large eggs diluted with 125 ml water | covered steam over lowest heat after rolling boil | ≈10 min; centre must be set, extra 1 min if needed; then covered rest 5 min | Egg must be fully cooked; no raw/semi-raw centre without separate evidence | так для candidate audit: explicit set-centre check plus covered rest; “slight wobble” describes custard movement, not liquid centre | no, visual set criterion | food-safety pass; `approve_for_9f` | Food52 recipe card; FSA general cooking principle |
| B03-07 | 2 boneless skinless breasts, 1 lb total, pounded to ¾ inch | bath 175–180°F; core 165°F (≈73.9°C) | residual 20 min, remove at 165°F; rest 5 min | FSA lists 75°C/30 sec or 70°C/2 min, not an unheld 73.9°C endpoint | не доведено буквально: 165°F core і rest дуже близькі, але recipe не фіксує FSA hold pair | так, instant-read required | `hold_for_food_safety` pending explicit FSA-equivalent hold | Washington Post + FSA |
| B03-10 | 2 eggs in baked oatmeal | 375°F oven | 20–30 min until top golden brown | Egg-containing bake should have fully set interior/doneness evidence | частково: golden top не доводить centre set/core | no | `hold_for_food_safety` secondary to metric hold | MedlinePlus/Food Hero + FSA |
| B03-13 | 500 g chicken thighs minced into 20 meatballs | 200°C / 180°C fan oven | 20 min “until cooked through and golden brown” | Poultry must be fully cooked; FSA core pair or complete visual checks | недостатньо для audit: немає core temp, clear juices або no-pink check for largest meatball | no | `hold_for_food_safety` | Good Food + FSA |
| B03-14 | 3 egg whites in four soufflés | 375°F oven | 30 min; video recipe gives no centre-set/core criterion | Egg dish must be fully cooked, without raw centre | недостатньо: time/oven given, doneness endpoint absent | no | food-safety hold secondary to metric hold | Mayo Clinic + FSA |

## Residual-heat висновок

- B03-01 задає mass, room-temperature rest, boiling restart, lid і 20 minutes,
  але не доводить фактичну core pair; author confidence не є safety evidence.
- B03-02 контролює bath/core thermometer, але recipe завершується при досягненні
  150°F і не тримає core 65°C 10 minutes.
- B03-07 є найкращим chicken candidate завдяки ¾-inch thickness і 165°F core
  check, однак у суворому FSA-only аудиті все ще потрібне явне 75°C/30 sec або
  70°C/2 min підтвердження. Метод не переписувався редакцією DIETA26.

Жоден safety blocker не “виправлено” самостійним додаванням часу або температури:
це утворило б новий неперевірений рецепт.

## Рішення підетапу 9F

B03-04 імпортовано з перевіреним критерієм: центр має повністю схопитися без
рідкої середини; нову температуру або час не вигадано. B03-01, B03-02, B03-07 і
B03-13 лишаються `hold_for_food_safety`; курячі рецепти Batch 03 не імпортовані.
B03-10 і B03-14 також лишаються поза production із вторинними safety blockers.
