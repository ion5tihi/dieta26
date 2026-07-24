# DIETA26 — source audit рецептів Batch 08

Дата доступу: 2026-07-24. Усі 12 canonical cards відкрито напряму на Mayo
Clinic. Search snippets, агрегатори й перекази не використано як evidence.

## Реєстр canonical sources

| ID | Canonical card | Авторство / status | Card completeness | Yield / method / endpoint | Verdict |
| --- | --- | --- | --- | --- | --- |
| B08-01 | [Baked chicken and wild rice](https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-chicken-and-wild-rice-with-onion-and-tarragon/rcp-20049636) | Mayo Clinic Staff; institutional; 2019-06-01 | 8 ingredients, complete method | serves 6; 300°F/60 min; tender only | source pass; project reject |
| B08-02 | [Italian chicken packet](https://www.mayoclinic.org/healthy-lifestyle/recipes/italian-chicken-and-vegetable-packet/rcp-20135324) | Mayo Clinic Staff; institutional; 2024-07-27 | 8 ingredients, complete packet method | serves 4; 350°F/45 min; tender only | source pass; project reject |
| B08-03 | [Roasted Cornish hen](https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-cornish-hen/rcp-20197741) | Mayo Clinic Staff + Healthy Living Program; institutional; 2016-05-24 | 7 ingredients, complete roast/rest method | serves 4; 160°F + rest to 165°F | full pass |
| B08-04 | [Brown rice pilaf](https://www.mayoclinic.org/healthy-lifestyle/recipes/brown-rice-pilaf-with-asparagus-and-mushrooms/rcp-20049647) | Mayo Clinic Staff; institutional; 2022-07-27 | 10 ingredients, complete method | serves 6; simmer 30+5 min | metric hold |
| B08-05 | [Roasted squash soup](https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-squash-soup/rcp-20049957) | Mayo Clinic Staff + DAHLC chefs; institutional; 2018-09-15 | 11 ingredients, complete roast/blend method | serves 4; 400°F/40 min; tender/brown | metric hold |
| B08-06 | [Dijon Parmesan salmon](https://www.mayoclinic.org/healthy-lifestyle/recipes/dijon-parmesan-crusted-salmon/rcp-20197715) | Mayo Clinic Staff + Healthy Living Program; institutional; 2016-06-02 | 8 ingredients, complete sear/bake method | serves 4; 375°F/≈6 min; flakes | metric hold |
| B08-07 | [Almond crusted chicken](https://www.mayoclinic.org/healthy-lifestyle/recipes/almond-crusted-chicken/rcp-20197655) | Mayo Clinic Staff + Healthy Living Program; institutional; 2016-04-19 | 10 ingredients, complete method | serves 4; 400°F/≈10 min; 165°F | metric hold |
| B08-08 | [Crispy baked chicken legs](https://www.mayoclinic.org/healthy-lifestyle/recipes/crispy-baked-chicken-legs/rcp-20166398) | Mayo Clinic Staff + DAHLC chefs; institutional | 13 ingredients, marinade and bake method | serves 5; 425°F/40–50 min; 165°F | metric hold |
| B08-09 | [Parmesan roasted cauliflower](https://www.mayoclinic.org/healthy-lifestyle/recipes/parmesan-roasted-cauliflower/rcp-20197731) | Mayo Clinic Staff + Healthy Living Program; institutional; 2022-07-28 | 8 ingredients, complete boil/bake method | serves 6; boil 3 + bake ≈15 min | metric hold |
| B08-10 | [Thyme roasted beets](https://www.mayoclinic.org/healthy-lifestyle/recipes/thyme-roasted-beets/rcp-20197766) | Mayo Clinic Staff + Healthy Living Program; institutional; 2016-04-23 | 5 ingredients, complete two-stage roast | serves 4; 400°F/40 + 5–10 min; tender | full pass |
| B08-11 | [Orange slices with citrus syrup](https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-slices-with-citrus-syrup/rcp-20049616) | Mayo Clinic Staff; institutional; 2018-09-15 | full base, measured optional and garnish | serves 4; syrup 5 + 3–5 min; chill | full pass |
| B08-12 | [Baked blueberry French toast](https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-blueberry-french-toast/rcp-20049934) | Mayo Clinic Staff; institutional; 2024-05-21 | 9 ingredients, soak/bake method | serves 5; ≥8 h + 400°F/≈20 min | metric hold; secondary endpoint uncertainty |

## Duplicate and registry audit

Усі 12 URL порівняно з production source registry і Batch 01–07: точних URL
або повністю досліджених identities немає. Найближчі production recipes
відрізняються основним продуктом, cut, методом або композицією. Тому
`reject_duplicate` не застосовано.

## Decision register

| Decision | IDs | Evidence |
| --- | --- | --- |
| `accept_for_9p` | B08-03, B08-10, B08-11 | full canonical card, exact servings, representable quantities, adequate or unnecessary endpoint |
| `hold_for_metric_data` | B08-04…B08-09, B08-12, крім B08-10/B08-11 | required shopping solid or main ingredient lacks author mass |
| `reject_duplicate` | — | no duplicate survived the pre-numbering gate |
| `reject` | B08-01, B08-02 | no adequate poultry endpoint; B08-01 also depends on wine |

Окремі prep/cook/total fields відсутні на cards; source-authored stage times
збережено. Production registry не змінювався.
