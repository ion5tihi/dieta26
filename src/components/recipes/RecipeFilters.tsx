import { recipeCategories } from '../../domain/schemas';
import type { DietProfile } from '../../domain/types';
import type { RecipeFiltersState } from '../../domain/recipes/filterRecipes';
import { categoryLabels } from './recipeLabels';

export function RecipeFilters({
  filters,
  profiles,
  onChange,
  onClear,
}: {
  filters: RecipeFiltersState;
  profiles: readonly DietProfile[];
  onChange: (next: RecipeFiltersState) => void;
  onClear: () => void;
}) {
  const toggleDiet = (dietId: string, checked: boolean) => {
    onChange({
      ...filters,
      dietIds: checked
        ? [...filters.dietIds, dietId]
        : filters.dietIds.filter((id) => id !== dietId),
    });
  };

  return (
    <section className="recipe-filters" aria-labelledby="recipe-filters-title">
      <h2 id="recipe-filters-title">Пошук і фільтри</h2>
      <div className="filter-row">
        <label className="filter-field">
          <span>Пошук за назвою, описом або інгредієнтом</span>
          <input
            type="search"
            value={filters.query}
            onChange={(event) =>
              onChange({ ...filters, query: event.target.value })
            }
            placeholder="Наприклад, гарбуз"
          />
        </label>
        <label className="filter-field">
          <span>Категорія</span>
          <select
            value={filters.category}
            onChange={(event) =>
              onChange({
                ...filters,
                category: event.target.value as RecipeFiltersState['category'],
              })
            }
          >
            <option value="all">Усі категорії</option>
            {recipeCategories.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="diet-filter-list">
        <legend>Дієтичні профілі — застосовується перетин AND</legend>
        <div>
          {profiles.map((profile) => (
            <label key={profile.id}>
              <input
                type="checkbox"
                checked={filters.dietIds.includes(profile.id)}
                onChange={(event) =>
                  toggleDiet(profile.id, event.target.checked)
                }
              />
              <span>{profile.titleUk}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="tolerance-toggle">
        <input
          type="checkbox"
          checked={filters.includeIndividualTolerance}
          onChange={(event) =>
            onChange({
              ...filters,
              includeIndividualTolerance: event.target.checked,
            })
          }
        />
        <span>Включити рецепти з індивідуальною переносимістю</span>
      </label>

      <button className="secondary-button" type="button" onClick={onClear}>
        Очистити фільтри
      </button>
    </section>
  );
}
