# DIETA26 — Research Recipe Batch 28

Дата дослідження: **2026-08-14**. Виправлено **2026-08-15** після read-only
перевірки exact yield. Batch 28 є research-only: production data,
compatibility, marker, schema і storage key не змінювалися; Production Recipe
Batch 25 не розпочато.

## Scope і виправлений результат

Пошук обмежено трьома archetypes з TARGET_RECIPE_BLUEPRINT_5P_UC_FLARE.md:
lean white fish steamed/poached without sauce; water-only refined cereal to a
smooth endpoint; peeled root boiled fully soft without dairy/fat. Перевірено
рівно **40 distinct raw leads** R28-L01–R28-L40, після чого застосовано stop
rule.

Medical OR gate незмінний: **7 pass / 30 fail / 3 unresolved**. Однак усі сім
OR-pass leads відсіяно downstream: шість через formula/evidence failures і
один як live duplicate. Тому final B28 candidate set порожній, а результат
серед final candidates — **0 accept / 0 hold / 0 reject**.

R28-L11 Farina лишається корисним medically qualifying raw lead із
№5п C / UC flare C, але не є production-ready: джерело не публікує exact
serving count або exact finished yield. Колишній ID B28-01 відкликано й
зарезервовано як retired; повторно використовувати його не можна. Lead не
перекласифіковано як hold або reject, оскільки B28 ID дозволялися лише після
проходження всіх hard gates.

B26-11 лишається єдиним accepted and deferred recipe та не є B28 candidate.
Новий research batch цим виправленням не розпочато.

## R28-L11 formula, process і exact-yield blocker

Mandatory base proportions:

- 3 tablespoons farina;
- 1/2 saltspoon salt;
- 1 pint boiling water.

Джерело дає два відтворювані cooking paths: 20 хвилин у saucepan після
фактичного закипання суміші або одну годину в double boiler. Milk, cream і
sugar відсутні в mandatory base proportions, але наведені як unmeasured
serving suggestions; їх не можна описувати як частину точної базової формули
або як такі, що взагалі відсутні в джерелі.

Загальна передмова говорить лише, що **most** small formulas intended for one
person. Це не recipe-specific serving count і не exact finished yield, тому не
задовольняє hard complete yield gate. Exact-yield failure самостійно виключає
lead незалежно від ширшого трактування source policy.

Project Gutenberg є stable digitization host; Mary A. Boland — original
author, а її роль у Johns Hopkins Hospital Training-School — author
affiliation. Ні Project Gutenberg, ні The Century Co. не описуються як medical
institution. Історична книга може підтверджувати formula і culinary-process
facts, але не є modern clinical evidence; target compatibility оцінено окремо
за чинними medical sources проєкту.

## Final candidate audit

Final candidate table порожня: **0 candidates**. Compatibility matrix для
final candidates не застосовується, запропоновано **0 compatibility records**.
Provisional raw-lead assessment R28-L11 = C/C зберігається лише в medical
audit і не входить до final matrix або projections.

## Archetype result

| Archetype | Raw leads | OR pass | Entered final audit | Accepted | Main finding |
| --- | ---: | ---: | ---: | ---: | --- |
| Lean white fish | 10 | 0 | 0 | 0 | formula/evidence or medical gate failures |
| Water-only refined cereal | 14 | 5 | 0 | 0 | R28-L11 and four USDA preparations fail yield or broader recipe-evidence gates |
| Peeled root boiled soft | 16 | 2 | 0 | 0 | one live duplicate and one formula/yield failure |
| **Total** | **40** | **7** | **0** | **0** | stop rule reached at 40 |

## Decisions and stop condition

No incomplete lead was promoted. Hold and reject totals apply only after B28
numbering; because no lead survived every hard gate, final B28 result is
**0/0/0**. Raw-lead exclusions remain fully accounted in
RECIPE_SOURCE_AUDIT_BATCH_28.md.

Production remains **74 recipes / 209 products / 69 recipe sources / 666/666
compatibility records**, marker production-catalog-2026-07-30-batch-24,
schema v1, storage key dieta26.shopping.v1. Production Batch 25, production
import, push, deploy and PR were not performed.
