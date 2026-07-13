import type { Ingredient, Recipe } from '../types';
import { ShoppingCalculationError } from './errors';
import { toControlledPrecision } from './precision';

export type ScaledIngredient = {
  ingredient: Ingredient;
  originalAmount: number;
  originalUnit: Ingredient['unit'];
  scaledAmount: number;
};

export type ScaledRecipeResult = {
  scaleFactor: number;
  ingredients: ScaledIngredient[];
  omittedOptionalIngredients: ScaledIngredient[];
};

export function scaleRecipe(
  recipe: Recipe,
  selectedServings: number,
  includeOptionalIngredients = false,
): ScaledRecipeResult {
  if (!Number.isInteger(selectedServings) || selectedServings <= 0) {
    throw new ShoppingCalculationError({
      code: 'invalid_servings',
      message: 'Кількість вибраних порцій має бути додатним цілим числом.',
      recipeId: recipe.id,
      path: 'selectedRecipes.servings',
    });
  }

  if (!Number.isInteger(recipe.baseServings) || recipe.baseServings <= 0) {
    throw new ShoppingCalculationError({
      code: 'invalid_recipe',
      message:
        'Базова кількість порцій рецепта має бути додатним цілим числом.',
      recipeId: recipe.id,
      path: 'baseServings',
    });
  }

  const scaleFactor = toControlledPrecision(
    selectedServings / recipe.baseServings,
    'коефіцієнт масштабування',
  );
  const ingredients: ScaledIngredient[] = [];
  const omittedOptionalIngredients: ScaledIngredient[] = [];

  for (const ingredient of recipe.ingredients) {
    const scaled = {
      ingredient: { ...ingredient },
      originalAmount: ingredient.amount,
      originalUnit: ingredient.unit,
      scaledAmount: toControlledPrecision(
        (ingredient.amount * selectedServings) / recipe.baseServings,
        `масштабована кількість ${ingredient.productId}`,
      ),
    };

    if (ingredient.optional && !includeOptionalIngredients) {
      omittedOptionalIngredients.push(scaled);
    } else {
      ingredients.push(scaled);
    }
  }

  return { scaleFactor, ingredients, omittedOptionalIngredients };
}
