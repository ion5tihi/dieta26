import type { SelectedRecipe } from '../types';

export function createShoppingCalculationSignature({
  selectedRecipes,
  includeOptionalIngredients,
  catalogVersion,
}: {
  selectedRecipes: readonly Pick<SelectedRecipe, 'recipeId' | 'servings'>[];
  includeOptionalIngredients: boolean;
  catalogVersion: string;
}) {
  const selections = selectedRecipes
    .map(({ recipeId, servings }) => ({ recipeId, servings }))
    .sort(
      (left, right) =>
        left.recipeId.localeCompare(right.recipeId) ||
        left.servings - right.servings,
    );
  return JSON.stringify({
    catalogVersion,
    includeOptionalIngredients,
    selectedRecipes: selections,
  });
}
