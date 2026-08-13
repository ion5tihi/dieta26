# Recipe Compatibility Audit — Batch 26

`C` compatible as published; `I` individual tolerance/clinical condition;
`N` incompatible. Order: **№4 / №5 / №5п / №8 / №9 / №10 / №12 /
НЯК-загострення / НЯК-ремісія**.

| ID | Decision | Category | Vector | C | I | N |
| --- | --- | --- | --- | ---: | ---: | ---: |
| B26-01 | reject | main | I/I/I/C/I/N/I/I/I | 1 | 7 | 1 |
| B26-02 | reject | main | I/I/I/I/I/I/I/I/I | 0 | 9 | 0 |
| B26-03 | reject | main | I/C/I/C/I/C/I/C/I | 4 | 5 | 0 |
| B26-04 | reject | main | N/I/N/I/I/C/I/N/I | 1 | 5 | 3 |
| B26-05 | reject | soup | I/I/I/C/I/I/I/I/I | 1 | 8 | 0 |
| B26-06 | reject | soup | N/I/N/C/I/I/I/N/I | 1 | 5 | 3 |
| B26-07 | reject | soup | I/I/I/I/I/I/I/I/I | 0 | 9 | 0 |
| B26-08 | reject | snack | N/I/N/I/I/N/I/N/I | 0 | 5 | 4 |
| B26-09 | reject | snack | N/I/N/C/I/I/I/N/I | 1 | 6 | 2 |
| B26-10 | reject | snack | I/I/I/C/I/I/I/I/I | 1 | 8 | 0 |
| B26-11 | accept | dessert | I/C/I/C/I/C/I/I/I | 3 | 6 | 0 |
| B26-12 | reject | side | I/I/I/C/I/C/I/I/I | 2 | 7 | 0 |
| **Total** | **1/0/11** |  |  | **15** | **79** | **14** |

Matrix: **15+79+14=108**.

## Rationales

- **B26-01:** soft shell/bake support №8 C; tomato, garlic, pepper, lactose and
  510 mg sodium keep №5/№5п/flare I and №10 N.
- **B26-02:** soft zero-fibre pasta pre-screens for №5п/flare, but 13 g fat,
  cheese/lactose, mustard and 420 mg sodium keep all I.
- **B26-03:** refined pasta, 4 g fat, 1 g fibre, 120 mg sodium, no hot spice
  and moist bake support №5/№8/№10 and **flare C** at 1 cup. Onion/egg/cheese
  keep №5п I; spray remains part of the rated formula.
- **B26-04:** whole wheat (9 g fibre), raw tomato/basil and olives make №4/
  №5п/flare N; 233 mg sodium supports №10 C.
- **B26-05:** purée, 3.5 g fat and 1 g fibre pre-screen well, but curry, pepper,
  onion, mushroom, honey and dairy keep №5п/flare I; 110 kcal supports №8 C.
- **B26-06:** tender potato cannot offset intact asparagus/peas/corn/onion,
  3 g fibre and 7 g fat: №4/№5п/flare N; 130 kcal supports №8 C.
- **B26-07:** puréed ≤½-cup vegetable targets flare, but open milk/fat/
  vegetable branches, 11 g sauce fat and seasoning keep every I.
- **B26-08:** whole corn/cornmeal, browned surface and pan fat make №4/№5п/
  flare N; 600 mg sodium is №10 N.
- **B26-09:** berries, granola and 4 g fibre make №4/№5п/flare N. Low fat and
  no added sugar support №8 C; dairy/seeds/granola/carbs keep others I.
- **B26-10:** 110 kcal supports №8 C and 1 g fibre makes flare plausible, but
  sauce, open toppings, toast texture, cheese and sodium keep GI profiles I.
- **B26-11:** smooth, fat-free, 2 g fibre and no hot spice/frying support №5/
  №8/№10 C. №5п/flare remain I because strawberry seeds/acidity, cold texture,
  lactose and 3 tbsp sugar are required; explicit serving is ½ cup.
- **B26-12:** peeled/scooped vegetables are puréed soft; 3 g fat, 2 g fibre,
  no hot spice/acidity support №8/№10 C. Garlic, butter/oil and seasoning keep
  №5п/flare I.

## Accepted-only arithmetic

B26-11 increment `I/C/I/C/I/C/I/I/I` = **3 C + 6 I + 0 N = 9**.

| Profile | Baseline | Increment | Projected C/I/N |
| --- | --- | --- | --- |
| №4 | 10/29/35 | 0/1/0 | **10/30/35** |
| №5 | 25/39/10 | 1/0/0 | **26/39/10** |
| №5п | 7/31/36 | 0/1/0 | **7/32/36** |
| №8 | 39/29/6 | 1/0/0 | **40/29/6** |
| №9 | 19/44/11 | 0/1/0 | **19/45/11** |
| №10 | 39/18/17 | 1/0/0 | **40/18/17** |
| №12 | 16/37/21 | 0/1/0 | **16/38/21** |
| НЯК-загострення | 9/26/39 | 0/1/0 | **9/27/39** |
| НЯК-ремісія | 14/60/0 | 0/1/0 | **14/61/0** |

Rows sum to 75; **666+9=675**. Accepted C for №5п: none; flare: none; both:
none. Dessert increases structurally, but neither medical gap closes.
