# DIETA26 — кандидати рецептів Batch 23

Дата дослідження: 2026-07-29. Це research-only critical-rescue batch для
дієти №5п і НЯК у загостренні. Production recipes, products, sources,
compatibility, marker, schema, storage key, application code і tests не
змінювалися.

## Checkpoint і baseline

Старт перевірено до редагування: гілка `master`, чисте дерево, commit
`ea54aca44b2dd604ae9509bc94ec8c7ecede280f` (`feat: add twenty-first
production recipe batch`). Дані повторно виведено з repository: **59 recipes,
172 products, 55 sources, 531/531 compatibility records**. Marker —
`production-catalog-2026-07-29-batch-21`; persistence schema — v1; storage key
— `dieta26.shopping.v1`. Research Batch 22 лишається 2 accept / 2 hold / 8
reject; Production Batch 21 — рівно B22-01 і B22-10.

| Category | Count |
| --- | ---: |
| main | 17 |
| breakfast | 10 |
| soup | 8 |
| dessert | 6 |
| side | 9 |
| snack | 2 |
| drink | 5 |
| bakery | 2 |

| Profile | C | I | N |
| --- | ---: | ---: | ---: |
| №4 | 7 | 22 | 30 |
| №5 | 15 | 34 | 10 |
| №5п | 2 | 26 | 31 |
| №8 | 25 | 28 | 6 |
| №9 | 17 | 31 | 11 |
| №10 | 29 | 13 | 17 |
| №12 | 11 | 27 | 21 |
| НЯК — загострення | 1 | 24 | 34 |
| НЯК — ремісія | 5 | 54 | 0 |

№5п має C лише для Basic Polenta (`side`) і Rice Porridge TAMU
(`breakfast`), без C-`soup`/`main`. Загострення НЯК має лише Basic Polenta,
без C-`soup`/`breakfast`/`main`. `individual_tolerance` прогалини не закриває.

## Critical-profile decision map

Чинні profile definitions, compatibility methodology, усі попередні C/I/N для
двох критичних профілів, Batches 01–22, Easy Carrot Soup re-audit і Production
Batch 21 не містять логічної суперечності, яка робила б C неможливим.

- Для C потрібна повна published formula без вилучень, замін і зменшення
  порції; м’яка/гладка low-residue texture вже має бути властивістю source.
- Для №5п пріоритетні варіння, припускання, пара або м’яке запікання; lean
  protein, низький fat, refined starch, без смаження, гострого, кислого,
  алкоголю, грубої клітковини та невизначеного broth.
- Для flare потрібні low-fibre/low-residue, peeled/strained/smooth foods без
  skins, seeds, whole grains, raw/coarse garnish, legumes і подразнювальних
  спецій. Blending не видаляє fibre.
- Onion/garlic/leek, dairy, egg yolk, більша кількість fat, stock, acid і
  seasoning зазвичай переводять рішення щонайменше в I; coarse fibre,
  frying, fatty protein або явно подразнювальна formula можуть дати N.
- Стабільний стан або remission не підставлявся в flare audit. Терапевтична
  назва колекції сама по собі не є доказом C.

## Search funnel

Повністю відкрито й перевірено приблизно **103 canonical recipes** у **18
distinct institutional/professional collections**: NCI, Stanford Health Care,
University Hospitals Sussex, Imperial College Healthcare NHS, University
Hospitals Birmingham NHS, University Health Network, Royal Devon NHS, NSW
Agency for Clinical Innovation, Alberta Health Services, ACT Government,
MedlinePlus/NLM, USDA Family Fare, NOAA/NMFS, Oregon State University
Extension, Mayo Clinic, Japanese Danone Institute, Quaker Oats і Mary A.
Boland / Johns Hopkins Hospital Training School.

Колекції охопили pancreatic/low-fat, low-fibre/low-residue, bland/soft,
texture-modified, GI-recovery, IBD і post-operative матеріали. Додаткові
discovery snippets, недоступні pages, mirrors та secondary reproductions не
зараховано до 103.

До нумерації відсіяно **91** formula: 19 material duplicates, 32 без
правдоподібного critical-C path, 22 без повного yield/formula/method і 18 з
open ingredient, quantity, package або method branches. Приклади duplicate:
MSK Easy Potato Soup = production B17-09; plain hard-cooked egg = production;
plain rice porridge = TAMU production; NOAA Boiled Cod material-identical до
B23-01 за protein/formula/endpoint; AHS/UCLH/MSK recipes, уже зафіксовані в
prior batches.

Кожен B23 ID порівняно з усіма 59 production recipes, B01–22 та іншими B23 за
owner/URL/title, повною formula, proportions, yield, method і endpoint. Усі 12
— `unique`; translation, scale або alternate URL не використовувалися як
ознака нової identity.

## Рішення B23-01…B23-12

| ID | Original / робоча українська назва | Owner; category | Preliminary critical path | Рішення; controlling blocker |
| --- | --- | --- | --- | --- |
| B23-01 | Steamed Cod / Тріска на парі | NOAA/NMFS; `main` | lean cod, water-steam, no fat; C path for both | `hold` — source has cook time but no exact schema-required prep time |
| B23-02 | Poached Fish / Припущена риба | USDA Family Fare; `main` | gentle poaching and no added fat | `hold` — generic `fish fillets` leaves one unresolved product identity |
| B23-03 | Seasoned Baked Cod / Запечена тріска з приправою | Mayo Clinic; `main` | lean cod initially looked critical-safe | `reject` — mandatory lemon plus Old Bay/seasoning branch and unmeasured spray defeat the gate |
| B23-04 | Microwave Steamed Fish / Риба на парі в мікрохвильовці | Oregon State University Extension; `main` | steam method and lean-fish options looked safe | `reject` — species, liquid and seasoning branches; pepper is mandatory |
| B23-05 | Arrowroot Gruel / Рідка каша з ароруту | Mary A. Boland; `soup` | strained smooth starch; credible №5п C | `hold` — no exact prep-time value for schema; formula is otherwise single-valued |
| B23-06 | Oyster-Tea No. 1 / Проціджений устричний відвар | Mary A. Boland; `soup` | strained fibre-free liquid; credible flare C path | `hold` — source has cook time but no exact schema-required prep time |
| B23-07 | Farina Gruel / Рідка каша з фарини | Mary A. Boland; `soup` | smooth prepared wheat; credible №5п C | `hold` — historical `Hecker's farina` product identity is unresolved |
| B23-08 | Quick Grits — 4 servings / Швидка каша з гоміні | Quaker Oats; `breakfast` | water-only smooth refined corn; C path for both | `hold` — published 5–7-minute range cannot populate one exact cook minute |
| B23-09 | Old Fashioned Standard Grits — 4 servings / Класична каша з гоміні | Quaker Oats; `breakfast` | water-only smooth corn; C path for both | `hold` — published 15–20-minute range cannot populate one exact cook minute |
| B23-10 | Stove Top Cream of Rice / Рисовий крем на плиті | B&G Foods; `breakfast` | fat-, fibre- and sodium-free when made with water | `reject` — canonical page omits exact water quantity and complete directions |
| B23-11 | Boiled Potatoes / Відварена очищена картопля | ACT Government; `side` | peeled, plain, soft; C path for both | `hold` — only approximate/ranged total time is published, not exact prep/cook fields |
| B23-12 | Pasta / Відварені макарони | ACT Government; `side` | plain refined pasta and water; C path for both | `hold` — brand-dependent 12–15-minute instruction leaves one unresolved time specification |

Distribution: **4 main / 3 soup / 3 breakfast / 2 side**. Final result:
**0 accept / 9 hold / 3 reject**. The three rejects are the allowed near
misses: each appeared plausible from title/method/summary and failed only when
the complete canonical formula was inspected.

No hold is silently treated as accepted. Consequently no category gap is
closed, and **no B23 candidate is eligible for Production Batch 22**. The
meaningful hold vectors are documented separately only to preserve the exact
research result if the canonical owner later supplies the missing metadata.

## Hard conclusion and recurring blockers

The 103-formula search found no source-original recipe satisfying both the
critical C gate and every production reproducibility field. Institutional
low-residue lists commonly describe foods rather than publish recipes;
recipe collections commonly add broth, dairy, alliums, acid, pepper, skins or
open seasoning; the simplest plain formulas commonly omit yield/prep time,
publish time ranges, or defer to package directions. These are source gaps,
not invitations to invent values.

№5п therefore still lacks accepted C-`soup`/`main`; flare still lacks accepted
C-`soup`/`breakfast`/`main`. Production remains **59 recipes / 172 products /
55 sources / 531 compatibility records**, with marker, schema and storage key
unchanged. Production Batch 22, Research Batch 24, push і deploy не виконано.
