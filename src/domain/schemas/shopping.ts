import { z } from 'zod';

import {
  idSchema,
  ingredientStateSchema,
  ingredientUnitSchema,
  isoDateTimeSchema,
  nonEmptyTextSchema,
  positiveFiniteNumberSchema,
  positiveIntegerSchema,
  shoppingCategorySchema,
} from './primitives';

export const purchaseSuggestionKinds = [
  'exact',
  'rounded_up_piece',
  'exact_only',
] as const;

export const selectedRecipeSchema = z
  .object({
    recipeId: idSchema,
    servings: positiveIntegerSchema,
    selectedAt: isoDateTimeSchema,
  })
  .strict();

export const recipeContributionSchema = z
  .object({
    recipeId: idSchema,
    recipeTitleUk: nonEmptyTextSchema,
    selectedServings: positiveIntegerSchema,
    originalAmount: positiveFiniteNumberSchema,
    originalUnit: ingredientUnitSchema,
    scaledAmount: positiveFiniteNumberSchema,
    normalizedAmount: positiveFiniteNumberSchema,
    normalizedUnit: ingredientUnitSchema,
    optional: z.boolean(),
  })
  .strict();

export const shoppingItemSchema = z
  .object({
    productId: idSchema,
    displayNameUk: nonEmptyTextSchema,
    normalizedAmount: positiveFiniteNumberSchema,
    normalizedUnit: ingredientUnitSchema,
    exactAmount: positiveFiniteNumberSchema,
    exactUnit: ingredientUnitSchema,
    displayAmount: positiveFiniteNumberSchema,
    displayUnit: ingredientUnitSchema,
    suggestedPurchaseAmount: positiveFiniteNumberSchema,
    suggestedPurchaseUnit: ingredientUnitSchema,
    purchaseSuggestionKind: z.enum(purchaseSuggestionKinds),
    state: ingredientStateSchema,
    shoppingCategory: shoppingCategorySchema,
    recipeContributions: z
      .array(recipeContributionSchema)
      .nonempty('Позиція закупівель має містити походження з рецепта.'),
    pantryExcluded: z.boolean(),
    purchased: z.boolean(),
  })
  .strict()
  .superRefine((item, ctx) => {
    const precision = 1e-10;
    const contributionTotal = item.recipeContributions.reduce(
      (total, contribution) => total + contribution.normalizedAmount,
      0,
    );

    if (Math.abs(contributionTotal - item.normalizedAmount) > precision) {
      ctx.addIssue({
        code: 'custom',
        path: ['recipeContributions'],
        message:
          'Сума нормалізованих внесків має дорівнювати кількості позиції.',
      });
    }

    item.recipeContributions.forEach((contribution, index) => {
      if (contribution.normalizedUnit !== item.normalizedUnit) {
        ctx.addIssue({
          code: 'custom',
          path: ['recipeContributions', index, 'normalizedUnit'],
          message:
            'Одиниця нормалізованого внеску має відповідати одиниці позиції.',
        });
      }
    });

    if (
      item.exactUnit !== item.normalizedUnit ||
      Math.abs(item.exactAmount - item.normalizedAmount) > precision
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['exactAmount'],
        message:
          'Точна кількість має відповідати нормалізованій внутрішній кількості.',
      });
    }
  });

export const shoppingItemCollectionSchema = z.array(shoppingItemSchema);
