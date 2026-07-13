import { Link } from 'react-router-dom';

import { dietProfiles } from '../../data/production/dietProfiles';
import type { Recipe } from '../../domain/types';
import { DietCompatibilityBadge } from './DietCompatibilityBadge';
import { categoryLabels, lactoseLabels } from './recipeLabels';

const dietTitleById = new Map(
  dietProfiles.map((profile) => [profile.id, profile.titleUk]),
);

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const warnings = recipe.dietCompatibility.filter(({ status }) =>
    ['compatible_with_adaptation', 'individual_tolerance'].includes(status),
  );

  return (
    <article className="recipe-card">
      <span className="demo-badge">Демонстраційний рецепт</span>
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
          <dt>Загальний час</dt>
          <dd>{recipe.prepMinutes + recipe.cookMinutes} хв</dd>
        </div>
        <div>
          <dt>Лактоза</dt>
          <dd>{lactoseLabels[recipe.lactoseStatus]}</dd>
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
        {recipe.dietCompatibility.map((item) => (
          <DietCompatibilityBadge
            key={item.dietId}
            compatibility={item}
            dietTitle={dietTitleById.get(item.dietId) ?? item.dietId}
          />
        ))}
      </div>
      {warnings.length > 0 && (
        <p className="recipe-warning">
          Є статус адаптації або індивідуальної переносимості — перегляньте
          деталі.
        </p>
      )}
      <Link className="text-link" to={`/recipes/${recipe.slug}`}>
        Відкрити рецепт
      </Link>
    </article>
  );
}
