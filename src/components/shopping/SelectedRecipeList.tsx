import type { Recipe, SelectedRecipe } from '../../domain/types';
import { ServingsControl } from './ServingsControl';

export function SelectedRecipeList({
  selections,
  recipeById,
  onUpdate,
  onRemove,
}: {
  selections: readonly SelectedRecipe[];
  recipeById: ReadonlyMap<string, Recipe>;
  onUpdate: (recipeId: string, servings: number) => void;
  onRemove: (recipeId: string) => void;
}) {
  return (
    <ul className="selected-recipe-list" aria-label="Вибрані рецепти">
      {selections.map((selection) => {
        const recipe = recipeById.get(selection.recipeId);
        if (!recipe) return null;
        return (
          <li key={selection.recipeId} className="selected-recipe-item">
            <div>
              <strong>{recipe.titleUk}</strong>
              <span>Базова кількість: {recipe.baseServings}</span>
            </div>
            <ServingsControl
              recipeTitle={recipe.titleUk}
              value={selection.servings}
              onChange={(servings) => onUpdate(recipe.id, servings)}
            />
            <button
              className="secondary-button"
              type="button"
              onClick={() => onRemove(recipe.id)}
              aria-label={`Прибрати «${recipe.titleUk}» із закупів`}
            >
              Прибрати
            </button>
          </li>
        );
      })}
    </ul>
  );
}
