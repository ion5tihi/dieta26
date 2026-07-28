# DIETA26 — source audit рецептів Batch 20

Дата аудиту: 2026-07-28. Scope: 12 нових soup identities. Результати пошуку
не використовувалися як recipe evidence: кожну формулу звірено з канонічною
HTTPS-сторінкою установи або професійної організації.

## Canonical source index

| ID | Owner / class | Canonical URL |
| --- | --- | --- |
| B20-01 | NHS Healthier Families / `institutional_verified` | <https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/> |
| B20-02 | NHS Healthier Families / `institutional_verified` | <https://www.nhs.uk/healthier-families/recipes/fast-chicken-noodle-soup/> |
| B20-03 | Memorial Sloan Kettering Cancer Center / `institutional_verified` | <https://www.mskcc.org/nutrition-cancer/recipes/lentil-soup> |
| B20-04 | U.S. Department of Veterans Affairs Nutrition and Food Services / `institutional_verified` | <https://www.nutrition.va.gov/docs/Recipes/MainDishes/AsianGingerRiceSoupOCT2022.pdf> |
| B20-05, B20-06 | U.S. Department of Veterans Affairs Nutrition and Food Services / `institutional_verified` | <https://www.nutrition.va.gov/docs/Cookbooks/OncologyCookbookNutritionTipsandRecipesDuringCancerMay2025.pdf> |
| B20-07 | USDA Food and Nutrition Service, WIC Works / `institutional_verified` | <https://wicworks.fns.usda.gov/recipe/chicken-squash-and-rice-soup> |
| B20-08 | Stony Brook Southampton Hospital / `institutional_verified` | <https://southampton.stonybrookmedicine.edu/sites/default/files/SBSH%20PD%20Recipe%20Card%20Honey%20Nut%20Squash%20Soup_11_2024.pdf> |
| B20-09 | University of Maine Cooperative Extension / `institutional_verified` | <https://extension.umaine.edu/food-health/recipes/tomato-soup/> |
| B20-10 | University Hospitals Clinical Nutrition / `institutional_verified` | <https://www.uhhospitals.org/services/clinical-nutrition-services/patient-resources/recipes/chicken-and-vegetable-soup> |
| B20-11 | Cancer Nutrition Consortium; Chef John Rico Griffone / `professional_verified` | <https://www.cancernutrition.org/recipes/chicken-and-rice-soup/> |
| B20-12 | U.S. Department of Veterans Affairs Nutrition and Food Services / `institutional_verified` | <https://www.nutrition.va.gov/NUTRITION/docs/Recipes/MainDishes/Cream-of-Celery-SoupOCT2021.pdf> |

## Fidelity audit

| ID | Complete recipe / quantities / yield | Reproducible endpoint | Alternatives, omissions and mapping risk | Original-source import conclusion |
| --- | --- | --- | --- | --- |
| B20-01 | Так; 4 servings; four mandatory ingredients have exact totals. Pepper and coriander are expressly optional. | 20–25 min or vegetables tender; purée smooth; cheese blended through; gentle reheat. | The 100 g cheese total is fixed although the method divides it as “most” plus the remainder. Root-vegetable substitutions are informational, not the authored carrot baseline. | `accept`: omission of the two expressly optional garnishes leaves one complete original formula. |
| B20-02 | Ні; serves 4, but stock is vegetable **or** chicken and the 300 g vegetables are fresh **or** frozen undefined stir-fry mix. | Noodles soak 6 min; vegetables simmer 5 min; final heat 1–2 min. | Required soaking water has no quantity; stock species and vegetable identities are unresolved. | `hold`: cannot map one formula or one product set. |
| B20-03 | Ні; 4 servings, but broth species, 2–3 rosemary sprigs and green-or-brown lentils branch. | Vegetables/lentils tender after stated stages; 145°F serving endpoint. | Final salt/pepper adjustment is open; lentil, broth and rosemary quantities/identities branch. | `hold`: excellent authority and endpoint, incomplete fixed formula. |
| B20-04 | Ні; 4 × about 1 cup, but broth is chicken **or** vegetable and ginger peeling is optional. | Uncovered simmer 40–45 min until thickened. | Broth identity branches; “peeled if desired” changes ingredient state. Tofu/protein/vegetable and bone-broth notes are optional suggestions and excluded. | `hold`: no single source-native broth/state branch. |
| B20-05 | Ні; 4 × 1½ cups, but broth, flour and milk each have alternatives; salt/pepper are to taste. | Covered 15 min; roux 2–3 min until thick; combined 3–5 min. | Chicken-or-vegetable broth, white-or-whole-wheat flour, dairy-or-nondairy milk; smooth blending is only optional. | `hold`: several material formula and final-texture branches. |
| B20-06 | Ні; 8 × 1 cup, but chicken parts, oil and onion size all branch. | Brown 5 min each batch; covered 20 min; gentle simmer 20–30 min; fine strain, settle and defat. | Optional hacking, multiple poultry-part combinations, canola-or-avocado oil, medium-or-large onion. VA expressly credits the formula as adapted from America’s Test Kitchen. | `reject`: cannot preserve `originStatus: original`, in addition to formula branches. |
| B20-07 | Ні; 6 servings, but salt and pepper are to taste. | Vegetables begin to soften; squash tender after about 15 min. | Two cooked chicken breasts have no mass; open seasoning remains mandatory. Sweet-potato/quinoa notes are optional and excluded. | `hold`: usable concept, not a fixed scalable formula. |
| B20-08 | Ні; yield is 6–8 servings. | Squash 30–35 min (or alternative 50–55), carrots/onion 20–25 min, then simmer soft and purée smooth. | Honeynut-or-butternut squash, vegetable-or-chicken broth, salt/pepper to taste, unmeasured pepitas, open “few minutes” reheat. | `hold`: yield, formula and endpoint remain branched/open. |
| B20-09 | Ні; 4 × 1½ cups, but oil, broth, sugar and milk branch. | Stated sauté/simmer windows; purée smooth; optional creamy branch heats 3–4 min. | 1–2 tsp sugar; vegetable-or-olive oil; chicken-or-vegetable broth; fresh/canned/frozen tomato substitutions; 2%-or-whole optional milk. | `hold`: no single source formula. |
| B20-10 | Ні; 8 × about 2 cups, but broth and greens branch and salt depends on broth. | Covered simmer 35 min or tender; chicken 10 min; greens 5 min. | Chicken-or-vegetable broth; kale/bok choy/etc.; conditional salt; optional Parmesan has no quantity. | `hold`: undefined greens and conditional seasoning block original import. |
| B20-11 | Ні; serves 3, but salt and pepper are to taste. | Chicken no longer pink; vegetables start softening; rice tender after about 45 min. | Half a chicken breast has no mass; no objective poultry temperature; open seasoning. | `hold`: source is identifiable and complete enough to cook, not production-exact. |
| B20-12 | Ні; 4 × 1½ cups, but finishing herb is parsley **or** celery leaves. | Covered 13–15 min until softened; simmer 15–20 min until potato tender; blend 2–3 min smooth. | Mandatory finishing identity branches; potato has an 8–10 oz cross-check range. | `hold`: otherwise strong exact card, but one consumed ingredient identity remains unresolved. |

## Result and import boundary

Fidelity result: **1 accept / 10 hold / 1 reject**. Only B20-01 may be
considered in a separately authorized production-import task. None of the hold
or reject cards may be repaired by choosing a branch, inventing a quantity or
combining sources. Production data, code, products, sources, compatibility,
schema, storage key and catalog marker were not changed.
