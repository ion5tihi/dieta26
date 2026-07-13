import type { Recipe } from '../types';

export type RecipeCategory = Recipe['category'];

export type RecipeFiltersState = {
  query: string;
  category: RecipeCategory | 'all';
  dietIds: string[];
  includeIndividualTolerance: boolean;
};

export const initialRecipeFilters: RecipeFiltersState = {
  query: '',
  category: 'all',
  dietIds: [],
  includeIndividualTolerance: false,
};

const ukrainianCollator = new Intl.Collator('uk', {
  sensitivity: 'base',
  usage: 'sort',
});

export function filterRecipes(
  recipes: readonly Recipe[],
  filters: RecipeFiltersState,
): Recipe[] {
  const query = normalizeSearchText(filters.query);

  return recipes
    .map((recipe, index) => ({ recipe, index }))
    .filter(({ recipe }) => {
      if (filters.category !== 'all' && recipe.category !== filters.category) {
        return false;
      }

      if (query && !getSearchText(recipe).includes(query)) {
        return false;
      }

      return filters.dietIds.every((dietId) => {
        const match = recipe.dietCompatibility.find(
          (item) => item.dietId === dietId,
        );

        if (!match || match.status === 'not_compatible') return false;
        if (match.status === 'individual_tolerance') {
          return filters.includeIndividualTolerance;
        }

        return true;
      });
    })
    .sort(
      (left, right) =>
        ukrainianCollator.compare(left.recipe.titleUk, right.recipe.titleUk) ||
        left.index - right.index,
    )
    .map(({ recipe }) => recipe);
}

function getSearchText(recipe: Recipe) {
  return normalizeSearchText(
    [
      recipe.titleUk,
      recipe.summaryUk,
      ...recipe.ingredients.map((item) => item.displayNameUk),
    ].join(' '),
  );
}

function normalizeSearchText(value: string) {
  return value.trim().replace(/\s+/gu, ' ').toLocaleLowerCase('uk-UA');
}
