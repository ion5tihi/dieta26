# Recipe Batch 23 — повторний аудит hold-кандидатів

Дата перевірки: 2026-07-29.

## Висновок

Початковий gate Research Batch 23 був суворішим за реальний production-контракт
для відсутнього prep time, bounded time range і approximate time із фізичним
endpoint. Після повторного аудиту шість із дев'яти hold-кандидатів мають статус
`accept after re-audit`: **B23-01, B23-05, B23-06, B23-08, B23-09, B23-11**.
B23-02 і B23-12 лишаються hold; B23-07 відхилено після безрезультатної
ідентифікації сучасного продукту.

Це governance-рішення, а не production-імпорт. Історичний результат Research
Batch 23 лишається **0 accept / 9 hold / 3 reject**. Окремий post-audit result
для дев'яти переаудитованих holds: **6 accept / 2 hold / 1 reject**. Якщо
показувати актуальні класифікації всіх 12 пронумерованих кандидатів, це
**6 accept / 2 hold / 4 reject**.

## Перевірений baseline

- branch: `master`;
- HEAD: `c1468caf9faf173a98360130a4e41e26c228caa3`;
- subject: `docs: research twenty-third recipe batch`;
- initial working tree: clean;
- 59 production recipes, 172 ProductDefinition, 55 RecipeSource і 531/531
  compatibility records;
- marker: `production-catalog-2026-07-29-batch-21`;
- persistence schema: `v1`;
- storage key: `dieta26.shopping.v1`;
- Production Batch 22 не існує; Research Batch 24 не починався; push/deploy не
  виконувалися.

Три первинні Batch 23 документи є незмінними історичними записами.

## Три різні поняття

1. **Source completeness** — джерело публікує точний склад, yield, повну
   послідовність і достатній process control. Відсутність окремої оцінки prep
   time не робить формулу неповною.
2. **Schema representability** — production-модель може зберегти значення без
   зміни формули. Обов'язковий integer може бути технічним summary, тоді як
   повна авторська range/approximation лишається в `timeNotesUk` і `stepsUk`.
3. **Manufacturing reproducibility** — інший виконавець може відтворити
   результат за кількістю, режимом і endpoint. Саме endpoint, а не штучно
   обраний midpoint, контролює завершення процесу.

Жодне з цих понять не підміняє інші два.

## Production-контракт

### Що вимагає schema

| Поле / умова | Результат |
| --- | --- |
| `prepMinutes` | Обов'язковий non-negative integer; production precedent використовує `0` як «джерело не подає окремого prep time», UI показує «не вказано». |
| `cookMinutes` | Обов'язковий non-negative integer. |
| total time | Поля немає; жоден із 59 рецептів не має структурованого total time. |
| exact single time | Schema вимагає integer summary, але не забороняє повну range/approximation у `timeNotesUk` і `stepsUk`. |
| `temperatureC` | Optional. |
| фізичний/sensory endpoint | Немає окремого поля; він зберігається в обов'язкових `stepsUk` або optional `technologyNotesUk`. |
| yield | `baseServings`, `yieldAmount` і `yieldUnit` обов'язкові. |

### Що schema може зберегти

- range або approximate time — повністю в `timeNotesUk` і кроці; scalar не є
  заміною авторського process window;
- time плюс endpoint — integer summary + повний текст у notes/steps;
- branded product — окремий `ProductDefinition.id`, `canonicalNameUk`, aliases
  і notes;
- generic identity — так само, якщо саме generic class є визначеною
  source-native identity;
- count — `piece`;
- historical terminology — текстово так, але schema не доводить сучасну
  еквівалентність і не робить невизначений продукт reproducible;
- підтримувані одиниці: `g`, `kg`, `ml`, `l`, `piece`, `pinch`, `bunch`, `tsp`,
  `tbsp`, `cup`. `lb`, `oz` і `saltspoon` не є schema units.

Для B23-01 використовується вже прийнятий repository conversion contract:
1 lb = 453.59237 g за NIST; отже 2 lb = 907.18474 g. Для Boland recipes
історична institutional table прямо встановлює 4 saltspoonfuls = 1 teaspoonful:
1 saltspoon = 0.25 tsp, 1/2 saltspoon = 0.125 tsp. Це evidence-backed
conversion, не зміна формули.

## Production precedents

### Репрезентативні прецеденти з повним контролем

| Recipe / source | Source control | Production representation | Чому reproducible |
| --- | --- | --- | --- |
| `recipe-rice-pudding-gbc` / Great British Chefs | приблизно 30 хвилин, доки рис не стане м'яким | `prepMinutes: 0`, `cookMinutes: 30`, approximation та endpoint у notes/step | Немає вигаданої prep duration; завершення контролює м'якість. |
| `recipe-poached-cod-low-fat-milk-gbc` / Great British Chefs | 5–8 хвилин залежно від товщини | scalar summary + повні 5–8 у notes/step | Bounded window не втрачено, endpoint залежить від товщини. |
| `recipe-semolina-porridge-nwk` / North Wild Kitchen | близько 10 хвилин до загустіння | `prepMinutes: 0`, `cookMinutes: 10`, approximation + thickening endpoint | Час не є єдиним контролем. |
| `recipe-cauliflower-mash-mayo` / Mayo Clinic | 20–30 хвилин до м'якості | integer summary; повний window і softness у notes/step | Верхню межу не видають за авторський exact time. |
| `recipe-banana-bread-muffins-msk` / Memorial Sloan Kettering | 20–25 хвилин, golden/clean toothpick | `prepMinutes: 0`, `cookMinutes: 25`; повний range + два endpoints | Безпечний bounded baking window. |
| `recipe-easy-perfectly-poached-chicken-breast-ada` / American Diabetes Association | 15–20 хвилин до 165°F | integer summary; range і 165°F лишаються в notes/step | Food safety контролюється температурою, не midpoint. |
| `recipe-easy-chicken-dumplings-myplate` / USDA MyPlate | джерело не відокремлює prep; covered cook 15 хвилин | `prepMinutes: 0`, повна послідовність | Missing prep metadata не потребує вигаданої операції. |
| `recipe-easy-chicken-dumplings-myplate` / USDA MyPlate | source-native cooked diced chicken без частини туші | `cooked-chicken-diced-unspecified` | Generic protein допустимий, бо опублікований стан визначений і species не змінюється. |

У production немає рецепта, де mandatory cook process делеговано невідомому
бренду/варіанту упаковки. Ця відсутність є контрольним precedent для B23-12.
Так само немає precedent, який прирівнює недоступний historical branded cereal
до іншого сучасного продукту.

### Повна інвентаризація релевантних production-полів

`prepMinutes: 0` мають 31 рецепти:

`recipe-rice-pudding-gbc`, `recipe-seasoned-baked-cod-mayo`,
`recipe-pumpkin-soup-mayo`, `recipe-garlic-mashed-potatoes-mayo`,
`recipe-simple-porridge-dbth`, `recipe-poached-cod-low-fat-milk-gbc`,
`recipe-semolina-porridge-nwk`, `recipe-steamed-water-egg-custard-food52`,
`recipe-summer-vegetable-soup-mayo`, `recipe-potato-fennel-soup-mayo`,
`recipe-cod-lemon-capers-mayo`, `recipe-carrot-soup-mayo`,
`recipe-cauliflower-mash-mayo`, `recipe-orange-rosemary-roasted-chicken-mayo`,
`recipe-fish-tacos-tomatillo-mayo`, `recipe-cold-potato-leek-soup-mayo`,
`recipe-blackened-sole-mayo`, `recipe-balsamic-roast-chicken-mayo`,
`recipe-halibut-tomato-basil-salsa-mayo`,
`recipe-broiled-white-sea-bass-mayo`, `recipe-roasted-cornish-hen-mayo`,
`recipe-thyme-roasted-beets-mayo`, `recipe-orange-slices-citrus-syrup-mayo`,
`recipe-uguisu-tofu-gbc`, `recipe-banana-bread-muffins-msk`,
`recipe-rice-porridge-tamu`, `recipe-lime-coconut-chicken-msk`,
`recipe-easy-chicken-dumplings-myplate`,
`recipe-baked-stuffed-chicken-spinach-goat-cheese-bwh`,
`recipe-creamy-mashed-potatoes-ahs`, `recipe-sweet-potato-leek-soup-msk`.

Повний published range зберігають 28 production recipes:

`recipe-seasoned-baked-cod-mayo`, `recipe-golden-applesauce-umass`,
`recipe-easy-carrot-soup-nhs`, `recipe-poached-cod-low-fat-milk-gbc`,
`recipe-steamed-water-egg-custard-food52`,
`recipe-chicken-sausage-meatballs-mayo`, `recipe-cauliflower-mash-mayo`,
`recipe-orange-rosemary-roasted-chicken-mayo`,
`recipe-banana-raspberry-porridge-nhs`, `recipe-cold-potato-leek-soup-mayo`,
`recipe-blackened-sole-mayo`, `recipe-balsamic-roast-chicken-mayo`,
`recipe-halibut-tomato-basil-salsa-mayo`,
`recipe-broiled-white-sea-bass-mayo`, `recipe-roasted-cornish-hen-mayo`,
`recipe-thyme-roasted-beets-mayo`, `recipe-orange-slices-citrus-syrup-mayo`,
`recipe-warm-bananas-yoghurt-nhs`, `recipe-carrot-courgette-muffins-nhs`,
`recipe-three-bears-breakfast-nhs`,
`recipe-roasted-parsnips-carrots-medlineplus`,
`recipe-apple-sandwiches-medlineplus`, `recipe-egg-shakshuka-nhs`,
`recipe-banana-bread-muffins-msk`, `recipe-scrambly-eggs-muffin-nhs`,
`recipe-lime-coconut-chicken-msk`, `recipe-sweet-potato-leek-soup-msk`,
`recipe-easy-perfectly-poached-chicken-breast-ada`.

Approximate language збережено в 37 production recipes:

`recipe-rice-pudding-gbc`, `recipe-seasoned-baked-cod-mayo`,
`recipe-golden-applesauce-umass`, `recipe-pumpkin-soup-mayo`,
`recipe-garlic-mashed-potatoes-mayo`, `recipe-easy-carrot-soup-nhs`,
`recipe-semolina-porridge-nwk`, `recipe-steamed-water-egg-custard-food52`,
`recipe-summer-vegetable-soup-mayo`, `recipe-potato-fennel-soup-mayo`,
`recipe-japanese-rice-porridge-okayu-joc`,
`recipe-chicken-sausage-meatballs-mayo`, `recipe-cod-lemon-capers-mayo`,
`recipe-carrot-soup-mayo`, `recipe-cauliflower-mash-mayo`,
`recipe-orange-rosemary-roasted-chicken-mayo`,
`recipe-fish-tacos-tomatillo-mayo`, `recipe-cold-potato-leek-soup-mayo`,
`recipe-balsamic-feta-chicken-mayo`, `recipe-blackened-sole-mayo`,
`recipe-balsamic-roast-chicken-mayo`,
`recipe-halibut-tomato-basil-salsa-mayo`,
`recipe-broiled-white-sea-bass-mayo`, `recipe-roasted-cornish-hen-mayo`,
`recipe-thyme-roasted-beets-mayo`, `recipe-orange-slices-citrus-syrup-mayo`,
`recipe-pizza-crumpets-nhs`, `recipe-roasted-parsnips-carrots-medlineplus`,
`recipe-potato-wedges-medlineplus`, `recipe-egg-shakshuka-nhs`,
`recipe-basic-polenta-food-network`, `recipe-banana-bread-muffins-msk`,
`recipe-lime-coconut-chicken-msk`, `recipe-easy-chicken-dumplings-myplate`,
`recipe-baked-stuffed-chicken-spinach-goat-cheese-bwh`,
`recipe-creamy-mashed-potatoes-ahs`, `recipe-sweet-potato-leek-soup-msk`.

Endpoint-controlled wording є щонайменше у 49 production recipes; catalog scan
виявив усі наведені вище time precedents, а також `recipe-easy-banana-ice-cream-nhs`,
`recipe-mediterranean-potato-tray-bake-nhs`,
`recipe-perfect-hard-cooked-egg-medlineplus`,
`recipe-tofu-banana-pudding-medlineplus`, `recipe-uguisu-tofu-gbc`,
`recipe-rice-porridge-tamu` і `recipe-white-rice-vegetables-illinois-extension`.
Контролі — soft/tender, thickened, golden/browned, absorbed, clear/set,
flake/opaque або measured internal temperature. Для кожного source wording
збережене у відповідному `stepsUk`/`timeNotesUk`, scalar не є єдиним endpoint.

Generic identities, які вже може подати ProductDefinition:
`milk-unspecified`, `vanilla-unspecified`,
`yoghurt-plain-unspecified-fat`, `greek-yoghurt-plain-unspecified-fat`,
`flour-unspecified`, `white-rice-unspecified`, `mushroom-unspecified`,
`sugar-unspecified`, `coconut-milk-unspecified-fat`,
`cooked-chicken-diced-unspecified`, `mrs-dash-seasoning-unspecified`,
`cheddar-cheese-grated-unspecified`, `vegetable-stock-unspecified`.
Це доводить representability generic identity, але не доводить взаємозамінність
усіх fish species або historical brands.

## Source resolution

Перевірено canonical pages/PDF повністю, разом із сусіднім текстом:

- NMFS `Fishery Leaflet 269` прямо дає B23-01: 2 lb cod, 1 tsp salt, 1 cup
  boiling water, 8 minutes at 15 lb pressure, return pressure to zero, 6
  servings: <https://spo.nmfs.noaa.gov/Fishery%20Leaflets/leaflet269.pdf>.
- USDA Family Fare друкує B23-02 як `1 pound fish fillets`, salted-water
  concentration, `about 10 minutes`, 4 servings. Сусідній текст лише каже, що
  lean fish (cod, flounder, haddock, pike, rosefish, sea bass, striped bass,
  perch, carp) **preferred** for water cooking; це не обмежує формулу до цієї
  групи і не додає doneness endpoint:
  <https://library.wyo.gov/wp-content/uploads/2022/10/Family-Fare-Food-Management.pdf>.
- Boland підтверджує точні B23-05/06/07 formulas і one-person context для
  більшості малих formulas. Arrowroot: 20 min, milk to boiling point, strain;
  Oyster Tea: 8 oysters, 1 cup water, 5 min, strain; Farina: саме **Hecker's
  farina**, 10 + 1 min:
  <https://www.gutenberg.org/cache/epub/54568/pg54568-images.html>.
- Historical institutional conversion table встановлює
  `4 saltspoonfuls = 1 teaspoonful`:
  <https://tile.loc.gov/storage-services/public/gdcmassbookdig/businessofbeingh00male/businessofbeingh00male.pdf>.
  Вона уточнює лише термін міри й не додає склад/метод.
- Quaker current first-party pages дають точні branded identities, 4-serving
  water formulas, optional salt, 5–7 або 15–20 хвилин **or until thickened**:
  <https://www.quakeroats.com/products/hot-cereals/grits/quick-grits> і
  <https://www.quakeroats.com/products/hot-cereals/grits/grits-old-fashioned>.
- ACT Government дає B23-11 `around 15 minutes` **until soft through**. B23-12
  одночасно каже 12–15 minutes until tender і наказує перевірити packet, бо
  brand cooking times and measurements vary:
  <https://www.act.gov.au/__data/assets/pdf_file/0004/2163388/The-Mixing-Bowl_-Healthy-Recipes-for-One-or-Two.pdf>.
- Federal standard підтверджує, що generic farina — non-durum wheat endosperm
  у визначеному particle-size interval, але не доводить composition,
  enrichment або cooking identity історичного Hecker's product:
  <https://www.govinfo.gov/content/pkg/CFR-2014-title21-vol2/pdf/CFR-2014-title21-vol2-part137-subpartB.pdf>.
- Current first-party Heckers product catalog містить all-purpose,
  self-rising і whole-wheat flour, але не Hecker's Farina:
  <https://www.heckersceresota.com/Heckers/Heckers-Products/>. Історичний бренд
  не має прямо перевіреної сучасної purchasable identity.

## Рішення по дев'яти holds

| ID | Original blocker | Schema / precedent | Reproducibility and compatibility | Final | Prod 22 |
| --- | --- | --- | --- | --- | --- |
| B23-01 | missing exact prep | `prepMinutes: 0` established; exact NIST lb→g conversion | Повна pressure-steam sequence, exact 8 min/15 lb and zero-pressure endpoint; vector unchanged, C for both critical profiles | **accept after re-audit** | eligible |
| B23-02 | generic fish identity | generic identity representable, але source class не bounded | `fish fillets` охоплює різний fat/texture/thickness; adjacent lean list is preference, not formula; `about 10` без doneness/safety endpoint. Vector неможливо чесно визначити | **remain hold** | not eligible |
| B23-05 | missing exact prep | `0` precedent; saltspoon = 0.25 tsp authoritative | Усі operations і 20-min boil + boiling-point + strained endpoint explicit; vector unchanged, C for №5п only | **accept after re-audit** | eligible |
| B23-06 | missing exact prep | `0` precedent; 1/2 saltspoon = 0.125 tsp | Chopping, slow boil, exact 5-min simmer and full strain explicit; vector unchanged, C for flare only | **accept after re-audit** | eligible |
| B23-07 | historical farina identity | historical wording storable, identity not resolved | Generic farina standard does not prove equivalence to Hecker's; current brand catalog has no farina. Substitution could change composition/granulation/enrichment/cooking. No vector reconstructed | **reject after re-audit** | not eligible |
| B23-08 | 5–7 min range | 28 range precedents preserve full window in notes/steps | Branded Quick Grits, bounded range and `until thickened`; midpoint не потрібен; vector unchanged, C for both | **accept after re-audit** | eligible |
| B23-09 | 15–20 min range | same | Branded Old Fashioned Standard Grits, bounded range and `until thickened`; vector unchanged, C for both | **accept after re-audit** | eligible |
| B23-11 | approximate/ranged time | approximate + endpoint precedents | `around 15` is process estimate inside published total window; `until soft through` controls completion; vector unchanged, C for both | **accept after re-audit** | eligible |
| B23-12 | brand-dependent time | branded identity possible only when exact brand exists | Formula says generic pasta and explicitly warns variants change time **and measurements**. No exact brand or stable first-party panel is incorporated; tender endpoint does not resolve identity/measurement dependency | **remain hold** | not eligible |

Exact unresolved blockers:

- B23-02: unbounded fish product identity, material species/fat/thickness
  variability, approximate safety-relevant cook time without endpoint;
- B23-12: no exact branded pasta identity/variant and no canonical
  manufacturer panel whose time and measurements can be preserved;
- B23-07 is no longer an actionable hold: authoritative evidence cannot map
  historical Hecker's Farina to a current product without substitution.

## Compatibility preservation

Canonical order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / НЯК-загострення /
НЯК-ремісія.

| Eligible candidate | Preserved vector | Critical unconditional C | Potential gap closure after import |
| --- | --- | --- | --- |
| B23-01 | `I/C/C/C/C/I/C/C/C` | №5п + flare | `main` for both |
| B23-05 | `I/C/C/C/I/I/C/I/C` | №5п | №5п `soup` |
| B23-06 | `I/I/I/C/C/I/I/C/C` | flare | flare `soup` |
| B23-08 | `C/C/C/C/I/C/C/C/C` | №5п + flare | flare `breakfast`; №5п breakfast already has C |
| B23-09 | `C/C/C/C/I/C/C/C/C` | №5п + flare | flare `breakfast`; №5п breakfast already has C |
| B23-11 | `C/C/C/C/I/C/C/C/C` | №5п + flare | none: `side` already has C for both |

Короткі rationales збережені без opportunistic upgrade: plain moist cod;
strained mild starch/milk gruel; fully strained fibre-free oyster liquid;
water-only branded hominy thickened to endpoint; peeled potatoes simmered soft.
`I` для carbohydrate, sodium, renal, dairy або extractive tolerance не
рахується як gap closure.

B23-02 і B23-07 не мають vector у historical compatibility audit, бо product
identity недостатньо визначена; реконструкція дала б удавану точність. Вектор
B23-12 збережено історично, але він не дає eligibility, доки manufacturer
dependency не закрито.

## Production Batch 22 eligibility

Governance eligibility мають рівно:

`B23-01`, `B23-05`, `B23-06`, `B23-08`, `B23-09`, `B23-11`.

Якщо окремою прямою командою буде дозволено Production Batch 22, потенційно
закриваються всі поточні critical category gaps:

- №5п: `main` через B23-01 і `soup` через B23-05;
- НЯК-загострення: `main` через B23-01, `soup` через B23-06,
  `breakfast` через B23-08 або B23-09.

Це лише prospective closure. До імпорту production gaps фактично не змінилися.
Production Batch 22 у цій задачі не створено.

## Незмінні інваріанти

Production data, application code, tests, marker, persistence schema і storage
key не змінено: **59 / 172 / 55 / 531**, marker
`production-catalog-2026-07-29-batch-21`, schema `v1`, key
`dieta26.shopping.v1`. Missing time не вигадано; ranges не згорнуто; fish
species не обрано; historical farina mapping не припущено; manufacturer
direction не узагальнено; compatibility vectors не підвищено.
