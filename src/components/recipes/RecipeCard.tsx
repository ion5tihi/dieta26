import { Link } from 'react-router-dom';

import { dietProfiles } from '../../data/production/dietProfiles';
import type { Recipe } from '../../domain/types';
import { useShopping } from '../../shopping/ShoppingContext';
import { DietCompatibilityBadge } from './DietCompatibilityBadge';
import { categoryLabels } from './recipeLabels';

const dietTitleById = new Map(
  dietProfiles.map((profile) => [profile.id, profile.titleUk]),
);

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { state, addRecipe, removeRecipe } = useShopping();
  const selection = state.selectedRecipes.find(
    ({ recipeId }) => recipeId === recipe.id,
  );
  const warnings = recipe.dietCompatibility.filter(({ status }) =>
    ['compatible_with_adaptation', 'individual_tolerance'].includes(status),
  );

  return (
    <article className="recipe-card">
      <span className="status-badge">Джерело перевірено</span>
      <h2>{recipe.titleUk}</h2>
      <p>{recipe.summaryUk}</p>
      <dl className="recipe-card-facts">
        <div>
          <dt>Категорія</dt>
          <dd>{categoryLabels[recipe.category]}</dd>
        </div>
        <div>
          <dt>Порції</dt>
          <dd>{recipe.baseServings}</dd>
        </div>
        <div>
          <dt>Версія</dt>
          <dd>
            {recipe.originStatus === 'original' ? 'Оригінальна' : 'Адаптована'}
          </dd>
        </div>
        <div>
          <dt>Перевірка</dt>
          <dd>Джерельна й медична</dd>
        </div>
      </dl>
      <p className="allergen-line">
        <strong>Алергени:</strong>{' '}
        {recipe.allergens.length ? recipe.allergens.join(', ') : 'не зазначені'}
      </p>
      <div
        className="badge-list"
        aria-label="Сумісність із дієтичними профілями"
      >
        {recipe.dietCompatibility
          .filter(({ status }) => status === 'compatible')
          .map((item) => (
            <DietCompatibilityBadge
              key={item.dietId}
              compatibility={item}
              dietTitle={dietTitleById.get(item.dietId) ?? item.dietId}
            />
          ))}
      </div>
      {!recipe.dietCompatibility.some(
        ({ status }) => status === 'compatible',
      ) && (
        <p className="recipe-warning">
          Немає профілів із безумовною сумісністю.
        </p>
      )}
      {warnings.length > 0 && (
        <p className="recipe-warning">
          Є статус адаптації або індивідуальної переносимості — перегляньте
          деталі.
        </p>
      )}
      <div className="recipe-card-actions">
        <Link className="text-link" to={`/recipes/${recipe.slug}`}>
          Відкрити рецепт
        </Link>
        {selection ? (
          <>
            <span className="selected-shopping-status">
              У закупах · {selection.servings} порц.
            </span>
            <button
              className="secondary-button"
              type="button"
              onClick={() => removeRecipe(recipe.id)}
              aria-label={`Прибрати «${recipe.titleUk}» із закупів`}
            >
              Прибрати із закупів
            </button>
          </>
        ) : (
          <button
            className="primary-button"
            type="button"
            onClick={() => addRecipe(recipe)}
            aria-label={`Додати «${recipe.titleUk}» в закупи`}
          >
            Додати в закупи
          </button>
        )}
      </div>
    </article>
  );
}
