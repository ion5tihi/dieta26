import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  findDemoRecipeBySlug,
  getDemoSourcesForRecipe,
} from '../../data/demo/recipeFixtures';
import { dietProfiles } from '../../data/production/dietProfiles';
import type { Recipe } from '../../domain/types';
import { useShopping } from '../../shopping/ShoppingContext';
import { DemoDataNotice } from './DemoDataNotice';
import { RecipeNotFoundState } from './RecipeNotFoundState';
import {
  categoryLabels,
  compatibilityLabels,
  lactoseLabels,
  unitLabels,
} from './recipeLabels';

const dietTitleById = new Map(
  dietProfiles.map((profile) => [profile.id, profile.titleUk]),
);

export function RecipeDetailPage() {
  const { slug } = useParams();
  const recipe = slug ? findDemoRecipeBySlug(slug) : undefined;
  if (!recipe) return <RecipeNotFoundState />;

  const sources = getDemoSourcesForRecipe(recipe);

  return (
    <article className="page recipe-detail" aria-labelledby="page-title">
      <Link className="text-link" to="/recipes">
        Назад до каталогу
      </Link>
      <DemoDataNotice />
      <header className="recipe-detail-header">
        <span className="demo-badge">Демонстраційний рецепт</span>
        <h1 id="page-title">{recipe.titleUk}</h1>
        <p>{recipe.summaryUk}</p>
      </header>

      <dl className="recipe-facts">
        <div>
          <dt>Категорія</dt>
          <dd>{categoryLabels[recipe.category]}</dd>
        </div>
        <div>
          <dt>Порції</dt>
          <dd>{recipe.baseServings}</dd>
        </div>
        <div>
          <dt>Вихід</dt>
          <dd>
            {recipe.yieldAmount} {unitLabels[recipe.yieldUnit]}
          </dd>
        </div>
        <div>
          <dt>Підготовка</dt>
          <dd>{recipe.prepMinutes} хв</dd>
        </div>
        <div>
          <dt>Приготування</dt>
          <dd>{recipe.cookMinutes} хв</dd>
        </div>
        {recipe.temperatureC !== undefined && (
          <div>
            <dt>Температура</dt>
            <dd>{recipe.temperatureC} °C</dd>
          </div>
        )}
        <div>
          <dt>Лактоза</dt>
          <dd>{lactoseLabels[recipe.lactoseStatus]}</dd>
        </div>
        <div>
          <dt>Статус</dt>
          <dd>
            {recipe.originStatus === 'adapted' ? 'Адаптований' : 'Оригінальний'}
          </dd>
        </div>
      </dl>

      <RecipeShoppingControls recipe={recipe} />

      <section className="detail-section">
        <h2>Інгредієнти</h2>
        <ul className="ingredient-list">
          {recipe.ingredients.map((item, index) => (
            <li key={`${item.productId}-${index}`}>
              <strong>{item.displayNameUk}</strong> — {item.amount}{' '}
              {unitLabels[item.unit]}
              {item.optional ? ' (необов’язково)' : ''}
              {item.noteUk ? ` — ${item.noteUk}` : ''}
            </li>
          ))}
        </ul>
      </section>
      <section className="detail-section">
        <h2>Послідовність приготування</h2>
        <ol>
          {recipe.stepsUk.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="detail-section">
        <h2>Алергени</h2>
        <p>
          {recipe.allergens.length
            ? recipe.allergens.join(', ')
            : 'Не зазначені'}
        </p>
      </section>
      <section className="detail-section">
        <h2>Адаптації</h2>
        {recipe.adaptations.length ? (
          <ul>
            {recipe.adaptations.map((item) => (
              <li key={item.id}>
                <strong>{item.descriptionUk}</strong> {item.reasonUk}
              </li>
            ))}
          </ul>
        ) : (
          <p>
            Рецепт позначений як оригінальний demo-fixture; адаптацій немає.
          </p>
        )}
      </section>
      <section className="detail-section compatibility-section">
        <h2>Сумісність із дієтичними профілями</h2>
        <div
          className="compatibility-table"
          role="table"
          aria-label="Таблиця сумісності"
        >
          <div className="compatibility-row compatibility-head" role="row">
            <span role="columnheader">Профіль</span>
            <span role="columnheader">Статус і пояснення</span>
          </div>
          {recipe.dietCompatibility.map((item) => (
            <div className="compatibility-row" role="row" key={item.dietId}>
              <strong role="cell">
                {dietTitleById.get(item.dietId) ?? item.dietId}
              </strong>
              <span role="cell">
                <b>{compatibilityLabels[item.status]}.</b> {item.rationaleUk}
              </span>
            </div>
          ))}
        </div>
      </section>
      <section className="detail-section">
        <h2>Джерело fixture</h2>
        <ul className="source-list">
          {sources.map((source) => (
            <li key={source.id}>
              <a href={source.url} target="_blank" rel="noreferrer noopener">
                {source.title}
              </a>
              <span>
                {source.publisher} · demo · {source.accessedAt}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function RecipeShoppingControls({ recipe }: { recipe: Recipe }) {
  const { state, addRecipe, updateServings, removeRecipe } = useShopping();
  const selection = state.selectedRecipes.find(
    ({ recipeId }) => recipeId === recipe.id,
  );
  const [servings, setServings] = useState(
    String(selection?.servings ?? recipe.baseServings),
  );
  const [error, setError] = useState('');

  function submit() {
    const value = Number(servings);
    if (!Number.isInteger(value) || value < 1) {
      setError('Вкажіть цілу кількість порцій від 1.');
      return;
    }
    if (selection) updateServings(recipe.id, value);
    else addRecipe(recipe, value);
    setError('');
  }

  return (
    <section
      className="recipe-shopping-controls"
      aria-labelledby="shopping-control-title"
    >
      <h2 id="shopping-control-title">Додати до закупів</h2>
      <label>
        <span>Кількість порцій</span>
        <input
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={servings}
          onChange={(event) => setServings(event.target.value)}
          aria-describedby={error ? 'servings-error' : undefined}
        />
      </label>
      {error && (
        <p className="form-error" id="servings-error" role="alert">
          {error}
        </p>
      )}
      <div className="recipe-shopping-actions">
        <button className="primary-button" type="button" onClick={submit}>
          {selection ? 'Оновити порції' : 'Додати в закупи'}
        </button>
        {selection && (
          <button
            className="secondary-button"
            type="button"
            onClick={() => removeRecipe(recipe.id)}
          >
            Прибрати із закупів
          </button>
        )}
      </div>
    </section>
  );
}
