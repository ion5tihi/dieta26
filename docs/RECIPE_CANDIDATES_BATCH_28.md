# DIETA26 — Research Recipe Batch 28

Дата дослідження: **2026-08-14**. Batch 28 є research-only: production data,
compatibility, marker, schema і storage key не змінювалися; Production Recipe
Batch 25 не розпочато.

## Scope і результат

Пошук обмежено трьома archetypes з
`TARGET_RECIPE_BLUEPRINT_5P_UC_FLARE.md`: lean white fish steamed/poached
without sauce; water-only refined cereal to a smooth endpoint; peeled root
boiled fully soft without dairy/fat. Перевірено рівно **40 distinct raw leads**
`R28-L01`–`R28-L40`, після чого застосовано stop rule.

Результат: **1 accept / 0 hold / 0 reject** серед final B28 candidates. Решта
39 raw leads виключено до B28 numbering через formula/evidence, duplicate або
medical OR gate. Batch 28 знайшов один credible target `C`: **B28-01 Farina**,
`№5п C / UC flare C`.

B26-11 лишається accepted and deferred та не є B28 candidate. Batch 27 не дав
жодного accepted candidate.

## Final candidate

| B28 ID | Raw lead | Canonical identity | Source / archetype | Category / type / yield | Decision |
| --- | --- | --- | --- | --- | --- |
| B28-01 | R28-L11 | Farina / Фарина на воді | Mary A. Boland, instructor at the Johns Hopkins Hospital Training-School; [A Handbook of Invalid Cooking](https://www.gutenberg.org/cache/epub/54568/pg54568-images.html), printed pp. 92–93; water-only refined cereal | `breakfast`; vegetarian; one-person small-formula context | **accept** — exact water-only formula, reproducible smooth mush process, no unresolved ingredient/process branch and `C/C` target result |

### B28-01 exact formula and process

- 3 tablespoons farina;
- 1/2 saltspoon salt;
- 1 pint boiling water;
- cook in a saucepan for 20 minutes after the mixture actually boils;
- the source also publishes a one-hour double-boiler alternative, but the
  future importable branch is the exact primary saucepan path;
- no milk, butter, oil, sweetener, fruit, spice, garnish or package direction.

The book states that most small formulas are quantities required for one
person. The formula is distinct from B23-07 `Farina Gruel`: B23-07 requires 1
tablespoon **Hecker's** farina, sugar, 1 cup water, 1 cup milk and a 10+1 minute
process. It is also distinct from live polenta, grits, rice porridge and
arrowroot gruel by grain identity, ratio, liquid structure and cooking process.

Source quality: canonical digitization of the institutional nursing-school
handbook already accepted by DIETA26 for Boland production identities. The
formula is not treated as a modern medical recommendation; compatibility is
derived separately from current project profile evidence.

## Candidate audit

| ID | Formula gate | Duplicate gate | Source gate | №5п / flare | Nine-profile vector | Research decision |
| --- | --- | --- | --- | --- | --- | --- |
| B28-01 | pass: all mandatory ingredients/liquid quantified; exact yield context and saucepan process | pass: unique formula identity | pass: established institutional handbook; exact title and printed pages | `C/C` | `C/C/C/C/I/C/C/C/C` | `accept` |

Vector order: №4 / №5 / №5п / №8 / №9 / №10 / №12 / UC flare / UC
remission. Formula is evaluated exactly as published; no substitution, portion
change or removed mandatory ingredient.

## Archetype result

| Archetype | Raw leads | OR pass | Entered final audit | Accepted | Main finding |
| --- | ---: | ---: | ---: | ---: | --- |
| Lean white fish | 10 | 0 | 0 | 0 | available institutional formulas retained fish/species branches, missing yield/quantities, citrus/allium/seasoning/sauce, or were prior-audited `I/I` |
| Water-only refined cereal | 14 | 5 | 1 | 1 | B28-01 passes; four USDA farina preparations have useful ratios but are food-yield observations without a published recipe yield |
| Peeled root boiled soft | 16 | 2 | 0 | 0 | ACT Boiled Potatoes is already live; the Boland plain version lacks potato quantity/yield and is a near-duplicate; other formulas add dairy/fat/fibre/spice or have unresolved branches |
| **Total** | **40** | **7** | **1** | **1** | stop rule reached at 40 |

## Decisions and stop condition

No weak `I/I`, `N/*` or `*/N` lead was promoted. `Hold` and `reject` totals
apply only after B28 numbering; because only the fully importable lead received
an ID, the final B28 result is `1/0/0`. Raw-lead exclusions remain fully
accounted in `RECIPE_SOURCE_AUDIT_BATCH_28.md`.

Production remains **74 recipes / 209 products / 69 recipe sources / 666
compatibility records**. Production Batch 25, production import, push, deploy
and PR were not performed.
