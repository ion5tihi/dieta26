import { Link } from 'react-router-dom';

import { productionRecipes } from '../../data/production/recipeCatalog';
import type { ShoppingItem } from '../../domain/types';
import { useShopping } from '../../shopping/ShoppingContext';
import { getItemMark } from '../../shopping/shoppingState';
import { SelectedRecipeList } from './SelectedRecipeList';
import { ShoppingCategoryGroup } from './ShoppingCategoryGroup';
import { ShoppingCopyButton } from './ShoppingCopyButton';

const recipeById = new Map(
  productionRecipes.map((recipe) => [recipe.id, recipe]),
);

export function ShoppingPage() {
  const {
    state,
    updateServings,
    removeRecipe,
    setIncludeOptionalIngredients,
    calculate,
    clearCalculation,
    toggleItemMark,
  } = useShopping();
  const result = state.calculationResult;

  return (
    <section className="page shopping-page" aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">Локальний розрахунок</p>
        <h1 id="page-title">Закупи</h1>
        <p>
          Виберіть рецепти та кількість порцій. Вибір і позначки зберігаються
          локально в цьому браузері.
        </p>
      </div>

      <section className="shopping-panel" aria-labelledby="selected-title">
        <div className="section-heading-row">
          <h2 id="selected-title">Вибрані рецепти</h2>
          <span className="count-badge">{state.selectedRecipes.length}</span>
        </div>
        {state.selectedRecipes.length === 0 ? (
          <div className="shopping-empty-state">
            <p>Ще немає рецептів для розрахунку.</p>
            <Link className="primary-button" to="/recipes">
              Перейти до рецептів
            </Link>
            {result && (
              <button
                className="secondary-button"
                type="button"
                onClick={clearCalculation}
              >
                Очистити розрахунок
              </button>
            )}
          </div>
        ) : (
          <>
            <SelectedRecipeList
              selections={state.selectedRecipes}
              recipeById={recipeById}
              onUpdate={updateServings}
              onRemove={removeRecipe}
            />
            <label className="optional-toggle">
              <input
                type="checkbox"
                checked={state.includeOptionalIngredients}
                onChange={(event) =>
                  setIncludeOptionalIngredients(event.target.checked)
                }
              />
              Включити необов’язкові інгредієнти
            </label>
            <button
              className="primary-button"
              type="button"
              onClick={calculate}
            >
              {state.hasCalculated
                ? 'Перерахувати продукти'
                : 'Розрахувати продукти'}
            </button>
          </>
        )}
        {state.isStale && !result && (
          <p className="stale-notice" role="status" aria-live="polite">
            Збережений розрахунок не відповідає поточному каталогу або вибору.
            Перерахуйте продукти, щоб отримати актуальний список.
          </p>
        )}
        {state.errorMessage && (
          <p className="form-error" role="alert">
            {state.errorMessage}
          </p>
        )}
      </section>

      {result && (
        <section className="shopping-results" aria-labelledby="results-title">
          <div className="section-heading-row">
            <h2 id="results-title">Список продуктів</h2>
            {state.isStale && <span className="stale-badge">Неактуальний</span>}
          </div>
          {state.isStale && (
            <p className="stale-notice" role="status" aria-live="polite">
              Вибір змінився. Видимий список відповідає попередньому розрахунку
              — натисніть «Перерахувати продукти».
            </p>
          )}

          <ShoppingItemSection
            title="Потрібно придбати"
            idPrefix="needed"
            items={result.items.filter((item) => {
              const mark = getItemMark(state, item);
              return !mark.pantryExcluded && !mark.purchased;
            })}
            emptyText="Усі продукти вже є вдома або придбані."
            marks={state.itemMarks}
            onToggle={toggleItemMark}
          />
          <ShoppingItemSection
            title="Куплено"
            idPrefix="purchased"
            items={result.items.filter(
              (item) => getItemMark(state, item).purchased,
            )}
            emptyText="Позначених придбаних продуктів немає."
            marks={state.itemMarks}
            onToggle={toggleItemMark}
          />
          <ShoppingItemSection
            title="Уже є вдома"
            idPrefix="pantry"
            items={result.items.filter(
              (item) => getItemMark(state, item).pantryExcluded,
            )}
            emptyText="Продуктів, які вже є вдома, не позначено."
            marks={state.itemMarks}
            onToggle={toggleItemMark}
          />

          {result.omittedOptionalIngredients.length > 0 && (
            <details className="shopping-note-block">
              <summary>
                Не включено необов’язкових інгредієнтів:{' '}
                {result.omittedOptionalIngredients.length}
              </summary>
              <ul>
                {result.omittedOptionalIngredients.map((item, index) => (
                  <li key={`${item.recipeId}-${item.productId}-${index}`}>
                    {item.displayNameUk} — {item.recipeTitleUk}
                  </li>
                ))}
              </ul>
            </details>
          )}

          {result.warnings.some(({ code }) => code === 'fractional_piece') && (
            <section
              className="shopping-warning"
              aria-labelledby="warning-title"
            >
              <h3 id="warning-title">Зверніть увагу</h3>
              <ul>
                {result.warnings
                  .filter(({ code }) => code === 'fractional_piece')
                  .map((warning, index) => (
                    <li key={`${warning.productId}-${index}`}>
                      {warning.message}
                    </li>
                  ))}
              </ul>
            </section>
          )}

          <ShoppingCopyButton />
        </section>
      )}
    </section>
  );
}

function ShoppingItemSection({
  title,
  idPrefix,
  items,
  emptyText,
  marks,
  onToggle,
}: {
  title: string;
  idPrefix: string;
  items: readonly ShoppingItem[];
  emptyText: string;
  marks: ReturnType<typeof useShopping>['state']['itemMarks'];
  onToggle: ReturnType<typeof useShopping>['toggleItemMark'];
}) {
  const groups = groupByCategory(items);
  return (
    <section
      className="shopping-result-section"
      aria-labelledby={`${idPrefix}-title`}
    >
      <h3 id={`${idPrefix}-title`}>{title}</h3>
      {items.length === 0 ? (
        <p className="empty-caption">{emptyText}</p>
      ) : (
        groups.map(([category, groupedItems]) => (
          <ShoppingCategoryGroup
            key={category}
            idPrefix={idPrefix}
            category={category}
            items={groupedItems}
            marks={marks}
            onToggle={onToggle}
          />
        ))
      )}
    </section>
  );
}

function groupByCategory(items: readonly ShoppingItem[]) {
  const grouped = new Map<ShoppingItem['shoppingCategory'], ShoppingItem[]>();
  for (const item of items) {
    const group = grouped.get(item.shoppingCategory) ?? [];
    group.push(item);
    grouped.set(item.shoppingCategory, group);
  }
  return [...grouped.entries()];
}
