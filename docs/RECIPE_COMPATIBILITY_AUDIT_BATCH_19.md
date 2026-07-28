# DIETA26 — compatibility audit Recipe Batch 19

Дата аудиту: 2026-07-28. Scope: лише accepted source-original B19-02. Hold і
reject cards не мають importable fixed formula та не отримують prospective
matrix.

## Метод і governing evidence

Порядок профілів: №4, №5, №5п, №8, №9, №10, №12, НЯК-загострення,
НЯК-ремісія. Оцінено exact MyPlate formula без substitution, omission
mandatory ingredients або adaptation. Optional 1/4 tsp soup salt не входить
до fixed branch; mandatory 1/4 tsp dumpling salt and source-defined 1/16 tsp
pepper лишаються.

Governing project evidence: `mnau-dietology-2023` і
`nuph-therapeutical-nutrition` для historical profiles;
`espen-pancreatitis-2024` + `moz-instruction-931` для №5п;
`ecco-ibd-diet-consensus-2025`, `ccf-what-should-i-eat-ibd` і
`stanford-low-fiber-diet` для IBD. Recipe source ownership або low-fibre
composition не замінюють profile evidence.

## B19-02 — Easy Chicken and Dumplings

На одну з двох порцій: 1/2 cup cooked diced chicken, 1/2 cup low-sodium broth,
flour-thickened liquid, two refined-flour dumplings, 1 tbsp nonfat milk,
1/8 tsp dumpling salt and 1/32 tsp black pepper. Soup thickens on medium heat;
dumplings cook covered at a gentle boil for 15 minutes. Published nutrition:
237 kcal, 4 g fat, 24 g carbohydrate, 1 g fibre, 26 g protein and 789 mg sodium
per serving.

| Profile | Status | Profile-specific rationale |
| --- | --- | --- |
| №4 | `individual_tolerance` | Soft simmered chicken/dumplings and 1 g fibre help mechanically, але wheat, milk, broth and black pepper prevent unconditional C. |
| №5 | `compatible` | Lean cooked chicken, nonfat milk, no frying and a covered simmered endpoint form a low-fat, non-browned fixed soup. |
| №5п | `individual_tolerance` | Soft low-fat method helps, але commercial broth, refined dumpling dough, milk and pepper make it less neutral than current plain polenta/rice C formulas. |
| №8 | `compatible` | Defined 237-kcal serving with 26 g protein and 4 g fat supports contextual portioning without a rich sauce. |
| №9 | `compatible` | Fixed 24 g carbohydrate, 26 g protein and no added sugar provide a reproducible mixed meal. |
| №10 | `not_compatible` | Published 789 mg sodium per serving is a material sodium load despite the broth label and omitted optional soup salt. |
| №12 | `individual_tolerance` | Soft warm texture helps, але broth seasoning and black pepper remain stimulating determinants. |
| НЯК — загострення | `individual_tolerance` | Low fibre and soft texture help, але wheat, mandatory dairy, commercial broth and pepper prevent a defensible flare C. |
| НЯК — ремісія | `individual_tolerance` | Lean chicken and soft texture may fit, while wheat, dairy, broth and pepper remain individual tolerance determinants. |

Vector: **I/C/I/C/C/N/I/I/I**. Coverage: **9/9**; C/I/N = **3/5/1**.

## Critical-gap effect and transfer rule

B19-02 would be a new production `soup`, but would add no C for №5п or
НЯК-загострення. Projected critical compatible totals remain №5п **2** and
flare **1**; it is not the first compatible soup for either profile because it
is not compatible for either. No accepted candidate adds a UC-flare-compatible
recipe, and therefore Batch 19 does not create a first flare-compatible soup,
breakfast or main. Formula-level reasons are mandatory wheat dumplings,
nonfat milk, commercial broth and measured black pepper; these were not
removed or reinterpreted.

A future import must transfer all nine statuses/rationales without
reclassification and keep `originStatus: original`, `adaptations: []`.
Research-only state remains 53 recipes and 477/477 compatibility cells.
