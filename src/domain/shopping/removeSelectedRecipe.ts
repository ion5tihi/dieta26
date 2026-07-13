import type { SelectedRecipe } from '../types';

export function removeSelectedRecipe(
  selectedRecipes: readonly SelectedRecipe[],
  recipeId: string,
): SelectedRecipe[] {
  return selectedRecipes
    .filter((selection) => selection.recipeId !== recipeId)
    .map((selection) => ({ ...selection }));
}
