import { useMemo, useState } from 'react';

import { dietProfiles } from '../../data/production/dietProfiles';
import { productionRecipes } from '../../data/production/recipeCatalog';
import {
  filterRecipes,
  initialRecipeFilters,
  type RecipeFiltersState,
} from '../../domain/recipes/filterRecipes';
import { RecipeCard } from './RecipeCard';
import { RecipeFilters } from './RecipeFilters';

export function RecipeCatalogPage() {
  const [filters, setFilters] =
    useState<RecipeFiltersState>(initialRecipeFilters);
  const recipes = useMemo(
    () => filterRecipes(productionRecipes, filters),
    [filters],
  );

  return (
    <section className="page recipes-page" aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">
          {productionRecipes.length} перевірених рецептів
        </p>
        <h1 id="page-title">Каталог рецептів</h1>
        <p>Шукайте рецепти та перевіряйте сумісність із вибраними профілями.</p>
      </div>
      <RecipeFilters
        filters={filters}
        profiles={dietProfiles}
        onChange={setFilters}
        onClear={() => setFilters({ ...initialRecipeFilters })}
      />
      <p className="result-count" role="status" aria-live="polite">
        Знайдено рецептів: <strong>{recipes.length}</strong>
      </p>
      {recipes.length ? (
        <div className="recipe-grid" aria-label="Знайдені рецепти">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Рецептів за цими умовами не знайдено</h2>
          <p>Спробуйте змінити пошук, категорію або набір профілів.</p>
        </div>
      )}
    </section>
  );
}
