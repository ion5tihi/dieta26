# DIETA26 — compatibility audit Recipe Batch 22

Дата аудиту: 2026-07-29. Scope: дві accepted source-original formulas.
B22-06 і B22-08 hold не отримують pseudo-exact vectors: невідомі mandatory
seasoning quantities є частиною consumed formula і можуть змінити висновок.
Reject candidates також не аудіюються як вигадані редакційні варіанти.

## Метод

Canonical order: №4, №5, №5п, №8, №9, №10, №12, НЯК-загострення,
НЯК-ремісія. Exact enum: `compatible`, `individual_tolerance`,
`not_compatible`; `compatible_with_adaptation` не використовується. Governing
evidence лишається чинною repository methodology: `mnau-dietology-2023` і
`nuph-therapeutical-nutrition` для historical profiles; `moz-order-931` where
applicable; `espen-pancreatitis-2024` + `moz-instruction-931` для №5п;
`ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` і
`stanford-low-fiber-diet` для IBD.

Повну published formula і published portion оцінено без substitutions,
omissions, меншої порції чи іншого stock. Smooth/low-fibre label не створює C;
блендер не видаляє клітковину; `individual_tolerance` не закриває gap.

## B22-01 — Easy Perfectly Poached Chicken Breast

Published serving: one 4-oz boneless skinless breast, poached in measured
low-sodium chicken broth with onion, carrot, celery, garlic, bay, 1/2 tsp each
kosher salt/pepper across four servings. Chicken is cooked covered on low to
165°F, rested and sliced or shredded. Published per serving: 180 kcal, 3 g fat,
8 g carbohydrate, 2 g fibre, 27 g protein and 420 mg sodium.

| Профіль | Статус | Обґрунтування |
| --- | --- | --- |
| №4 | `individual_tolerance` | Ніжне припускання і можливість подрібнити допомагають, але ціла білкова порція та настій цибулі, часнику, селери й перцю не є безумовно протертою нейтральною формулою. |
| №5 | `individual_tolerance` | Пісна грудка і лише 3 г жиру сприятливі, проте ароматний комерційний бульйон, часник і перець лишаються tolerance factors. |
| №5п | `individual_tolerance` | Low-fat poached chicken має кращий напрям, ніж browned mains, але 4-oz ціла грудка, broth/alliums/pepper не відповідають консервативному C baseline без адаптації. |
| №8 | `compatible` | Фіксована пісна 180-kcal порція, 3 г жиру і відсутність смаження утворюють відтворювану легку основну страву без weight-loss target. |
| №9 | `compatible` | Фіксовані 8 г carbohydrate і 1 г added sugar при 27 г protein дають контрольоване навантаження без солодкої або борошняної основи. |
| №10 | `individual_tolerance` | 420 мг sodium на одну грудку та sodium/composition конкретного low-sodium broth не підтримують безумовний C. |
| №12 | `individual_tolerance` | М’яка волога курка допомагає, але часник, цибуля, селера, лавр і перець можуть стимулювати індивідуально. |
| НЯК — загострення | `individual_tolerance` | Ніжна нежирна курка корисна за текстурою, однак 2 г fibre у published analysis і настій alliums/celery/pepper не дозволяють unconditional flare C. |
| НЯК — ремісія | `individual_tolerance` | Lean chicken може підходити, а broth, garlic/onion/celery і pepper лишаються індивідуальними determinants. |

Vector: **I/I/I/C/C/I/I/I/I**; C/I/N = **2/7/0**. №5п C: no. Flare C:
no. Category-specific critical gap closed: none. Future Production Batch 21
eligibility: **yes**, for source quality/catalog variety only.

## B22-10 — White Rice with Vegetables

Audited fixed base excludes the source-explicit optional 1/2 cup mixed
vegetables: per one of six 1/2-cup servings it contains 1/6 cup dry long-grain
white rice, about 1/12 medium onion, 1/6 tsp garlic, 1/12 tbsp vegetable oil,
1/12 tsp salt and water. Rice/alliums are sautéed, then rice simmers covered 15
min and rests covered off heat 15 min. Published nutrition (source recipe): 140
kcal, 0.5 g fat, 30 g carbohydrate, 1 g fibre and 200 mg sodium per serving.

| Профіль | Статус | Обґрунтування |
| --- | --- | --- |
| №4 | `individual_tolerance` | М’який білий рис має щадну основу, але sautéed onion/garlic і непротерті зерна не дають unconditional mechanically gentle C. |
| №5 | `individual_tolerance` | Жиру лише 0.5 г, проте обсмажена ароматична основа з цибулі й часнику потребує переносимості. |
| №5п | `individual_tolerance` | Refined rice і мала жирність сприятливі, але sautéed onion/garlic відрізняють формулу від нейтрального production Rice Porridge TAMU; gap не закрито. |
| №8 | `compatible` | 140 kcal, 0.5 г fat і фіксована 1/2-cup side portion є відтворюваним помірним гарніром. |
| №9 | `individual_tolerance` | 30 г carbohydrate на гарнір потребують meal-level glucose context, попри відсутність added sugar. |
| №10 | `compatible` | Фіксовані 200 мг sodium і мінімум жиру в опублікованій порції підтримують контрольований side result. |
| №12 | `individual_tolerance` | Теплий м’який рис допомагає, але sautéed onion/garlic можуть бути стимулювальними. |
| НЯК — загострення | `individual_tolerance` | 1 г fibre і soft refined rice є promising, однак onion/garlic та sautéed preparation не є unconditional flare formula. |
| НЯК — ремісія | `individual_tolerance` | Білий рис може підходити, а sautéed alliums лишаються особистим determinant. |

Vector: **I/I/I/C/I/C/I/I/I**; C/I/N = **2/7/0**. №5п C: no. Flare C:
no. Category-specific critical gap closed: none. Future Production Batch 21
eligibility: **yes**, for catalog variety only.

## Matrix result і failure analysis

Prospective accepted matrix: **18/18**; C/I/N = **4/14/0**. Eligible future
Production Batch 21 candidates are exactly **B22-01 and B22-10**. Neither is C
for №5п or НЯК-загострення; no `individual_tolerance` cell is reported as gap
closure.

No accepted candidate achieved critical C. The recurring hard boundary was not
texture alone: otherwise gentle formulas repeatedly retained onion/garlic,
commercial broth/sodium, whole egg or dairy/fat, vegetable skin/fibre,
acid/spice, or an unresolved required quantity/branch. Removing any of those
would be an adaptation and was not assumed.

After research №5п still has C only in `side` and `breakfast`, without C-soup
or C-main. Flare still has C only in `side`, without C-soup, C-breakfast or
C-main. Production remains 57 recipes and 513/513 compatibility records; no
research vector was transferred to production and Production Batch 21 was not
created.
