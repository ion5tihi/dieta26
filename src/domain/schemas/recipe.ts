import { z } from 'zod';

import {
  addDuplicateStringIssues,
  idSchema,
  ingredientStateSchema,
  ingredientUnitSchema,
  nonEmptyTextSchema,
  nonNegativeIntegerSchema,
  positiveFiniteNumberSchema,
  positiveIntegerSchema,
  reviewStatusSchema,
  shoppingCategorySchema,
  slugSchema,
} from './primitives';

export const recipeCategories = [
  'breakfast',
  'soup',
  'main',
  'side',
  'snack',
  'dessert',
  'drink',
  'bakery',
] as const;

export const lactoseStatuses = [
  'contains',
  'lactose_free',
  'optional',
  'unknown',
] as const;

export const originStatuses = ['original', 'adapted'] as const;

export const dietCompatibilityStatuses = [
  'compatible',
  'compatible_with_adaptation',
  'individual_tolerance',
  'not_compatible',
] as const;

export const ingredientSchema = z
  .object({
    productId: idSchema,
    displayNameUk: nonEmptyTextSchema,
    amount: positiveFiniteNumberSchema,
    unit: ingredientUnitSchema,
    state: ingredientStateSchema,
    shoppingCategory: shoppingCategorySchema,
    optional: z.boolean(),
    noteUk: nonEmptyTextSchema.optional(),
  })
  .strict();

export const recipeAdaptationSchema = z
  .object({
    id: idSchema,
    descriptionUk: nonEmptyTextSchema,
    reasonUk: nonEmptyTextSchema,
    relatedDietIds: z
      .array(idSchema)
      .nonempty('Адаптація має посилатися хоча б на один режим.'),
    sourceId: idSchema.optional(),
  })
  .strict()
  .superRefine((adaptation, ctx) => {
    addDuplicateStringIssues(adaptation.relatedDietIds, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['relatedDietIds', index],
        message: 'ID режимів в адаптації не мають дублюватися.',
      });
    });
  });

export const dietCompatibilitySchema = z
  .object({
    dietId: idSchema,
    status: z.enum(dietCompatibilityStatuses),
    rationaleUk: nonEmptyTextSchema,
    sourceIds: z.array(idSchema),
  })
  .strict()
  .superRefine((compatibility, ctx) => {
    addDuplicateStringIssues(compatibility.sourceIds, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['sourceIds', index],
        message: 'ID джерел у сумісності не мають дублюватися.',
      });
    });
  });

export const recipeSchema = z
  .object({
    id: idSchema,
    slug: slugSchema,
    titleUk: nonEmptyTextSchema,
    summaryUk: nonEmptyTextSchema,
    category: z.enum(recipeCategories),
    baseServings: positiveIntegerSchema,
    yieldAmount: positiveFiniteNumberSchema,
    yieldUnit: ingredientUnitSchema,
    yieldDescriptionUk: nonEmptyTextSchema.optional(),
    prepMinutes: nonNegativeIntegerSchema,
    cookMinutes: nonNegativeIntegerSchema,
    timeNotesUk: nonEmptyTextSchema.optional(),
    temperatureC: positiveFiniteNumberSchema
      .max(350, 'Температура має бути реалістичною.')
      .optional(),
    ingredients: z
      .array(ingredientSchema)
      .nonempty('Рецепт має містити хоча б один інгредієнт.'),
    stepsUk: z
      .array(nonEmptyTextSchema)
      .nonempty('Рецепт має містити хоча б один крок.'),
    servingSuggestionsUk: z.array(nonEmptyTextSchema).optional(),
    technologyNotesUk: z.array(nonEmptyTextSchema).optional(),
    warningsUk: z.array(nonEmptyTextSchema).optional(),
    dietCompatibility: z
      .array(dietCompatibilitySchema)
      .nonempty('Рецепт має містити дані про сумісність із режимами.'),
    allergens: z.array(nonEmptyTextSchema),
    lactoseStatus: z.enum(lactoseStatuses),
    sourceIds: z
      .array(idSchema)
      .nonempty('Рецепт має містити хоча б одне джерело.'),
    originStatus: z.enum(originStatuses),
    adaptations: z.array(recipeAdaptationSchema),
    reviewStatus: reviewStatusSchema,
  })
  .strict()
  .superRefine((recipe, ctx) => {
    if (recipe.originStatus === 'adapted' && recipe.adaptations.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['adaptations'],
        message: 'Адаптований рецепт має містити опис адаптацій.',
      });
    }

    addDuplicateStringIssues(recipe.sourceIds, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['sourceIds', index],
        message: 'ID джерел рецепта не мають дублюватися.',
      });
    });

    addDuplicateStringIssues(
      recipe.dietCompatibility.map((compatibility) => compatibility.dietId),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: ['dietCompatibility', index, 'dietId'],
          message: 'ID режиму в dietCompatibility має бути унікальним.',
        });
      },
    );

    recipe.dietCompatibility.forEach((compatibility, index) => {
      if (compatibility.status === 'compatible_with_adaptation') {
        const hasRelatedAdaptation = recipe.adaptations.some((adaptation) =>
          adaptation.relatedDietIds.includes(compatibility.dietId),
        );

        if (!hasRelatedAdaptation) {
          ctx.addIssue({
            code: 'custom',
            path: ['dietCompatibility', index, 'status'],
            message:
              'Для compatible_with_adaptation потрібна відповідна адаптація.',
          });
        }
      }

      if (
        ['medically_checked', 'approved'].includes(recipe.reviewStatus) &&
        compatibility.status !== 'not_compatible' &&
        compatibility.sourceIds.length === 0
      ) {
        ctx.addIssue({
          code: 'custom',
          path: ['dietCompatibility', index, 'sourceIds'],
          message: 'Підтверджена сумісність має посилатися на джерело.',
        });
      }
    });
  });

export const recipeCollectionSchema = z
  .array(recipeSchema)
  .superRefine((recipes, ctx) => {
    addDuplicateStringIssues(
      recipes.map((recipe) => recipe.id),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'id'],
          message: 'ID рецепта має бути унікальним у колекції.',
        });
      },
    );

    addDuplicateStringIssues(
      recipes.map((recipe) => recipe.slug),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'slug'],
          message: 'Slug рецепта має бути унікальним у колекції.',
        });
      },
    );
  });
