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
    amount: positiveFiniteNumberSchema,
    unit: ingredientUnitSchema,
  })
  .strict();

export const shoppingItemSchema = z
  .object({
    productId: idSchema,
    displayNameUk: nonEmptyTextSchema,
    normalizedAmount: positiveFiniteNumberSchema,
    normalizedUnit: ingredientUnitSchema,
    state: ingredientStateSchema,
    shoppingCategory: shoppingCategorySchema,
    recipeContributions: z
      .array(recipeContributionSchema)
      .nonempty('Позиція закупівель має містити походження з рецепта.'),
    pantryExcluded: z.boolean(),
    purchased: z.boolean(),
  })
  .strict();
