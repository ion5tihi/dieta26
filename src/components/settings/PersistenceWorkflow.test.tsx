import { StrictMode } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { App } from '../../App';
import {
  productionProducts,
  productionRecipes,
} from '../../data/production/recipeCatalog';
import {
  createShoppingCalculationSignature,
  createShoppingStorageAdapter,
  CURRENT_CATALOG_VERSION,
  SHOPPING_STORAGE_KEY,
  type StorageLike,
} from '../../domain/persistence';
import { calculateShoppingList } from '../../domain/shopping';
import { getShoppingItemKey } from '../../shopping/shoppingState';

class TestStorage implements StorageLike {
  readonly values = new Map<string, string>();
  readCount = 0;
  writeCount = 0;
  failWrite = false;

  getItem(key: string) {
    this.readCount += 1;
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.writeCount += 1;
    if (this.failWrite) throw new DOMException('full', 'QuotaExceededError');
    this.values.set(key, value);
  }

  removeItem(key: string) {
    this.values.delete(key);
  }
}

function renderApp(storage: TestStorage, route = '/recipes', strict = false) {
  const app = (
    <MemoryRouter initialEntries={[route]}>
      <App storageAdapter={createShoppingStorageAdapter(storage)} />
    </MemoryRouter>
  );
  return render(strict ? <StrictMode>{app}</StrictMode> : app);
}

function persistedEnvelope(overrides: Record<string, unknown> = {}) {
  const selectedRecipes = [
    {
      recipeId: productionRecipes[0].id,
      servings: 3,
      selectedAt: '2026-07-13T10:00:00.000Z',
    },
  ];
  return {
    schemaVersion: 1,
    savedAt: '2026-07-13T10:30:00.000Z',
    payload: {
      selectedRecipes,
      includeOptionalIngredients: false,
      hasCalculated: false,
      lastCalculationSignature: null,
      itemMarks: {},
      catalogVersion: CURRENT_CATALOG_VERSION,
      ...overrides,
    },
  };
}

describe('shopping persistence UI', () => {
  it('відновлює adapted cod і точний shopping result після remount', async () => {
    const storage = new TestStorage();
    const user = userEvent.setup();
    const firstRender = renderApp(storage);
    await user.click(
      screen.getByRole('button', {
        name: 'Додати «Пашотована тріска в нежирному молоці» в закупи',
      }),
    );
    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    expect(screen.getByText('філе тріски').closest('li')).toHaveTextContent(
      '300 г',
    );
    expect(screen.getByText('нежирне молоко').closest('li')).toHaveTextContent(
      '500 мл',
    );
    expect(screen.queryByText(/^Сіль$/i)).not.toBeInTheDocument();
    await waitFor(() => expect(storage.writeCount).toBeGreaterThan(0));
    firstRender.unmount();

    renderApp(storage, '/shopping');
    expect(screen.getByText('Локальні дані відновлено.')).toBeInTheDocument();
    expect(screen.getByText('філе тріски').closest('li')).toHaveTextContent(
      '300 г',
    );
    expect(screen.getByText('нежирне молоко').closest('li')).toHaveTextContent(
      '500 мл',
    );
  });

  it('restores selection, servings, optional policy, calculation and marks after remount', async () => {
    const storage = new TestStorage();
    const user = userEvent.setup();
    const firstRender = renderApp(storage);
    await user.click(
      screen.getAllByRole('button', { name: /Додати .* в закупи/ })[0],
    );
    await user.click(
      screen.getAllByRole('button', { name: /Додати .* в закупи/ })[1],
    );
    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    const servings = screen.getAllByRole('spinbutton', {
      name: /Порції для/,
    })[0];
    await user.clear(servings);
    await user.type(servings, '5');
    await user.click(
      screen.getByRole('checkbox', {
        name: 'Включити необов’язкові інгредієнти',
      }),
    );
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    const needed = screen
      .getByRole('heading', { name: 'Потрібно придбати' })
      .closest('section');
    const firstItem = within(needed!).getAllByRole('listitem')[0];
    await user.click(
      within(firstItem).getByRole('checkbox', { name: 'Уже є вдома' }),
    );
    await waitFor(() => expect(storage.writeCount).toBeGreaterThan(0));
    firstRender.unmount();

    renderApp(storage, '/shopping');
    expect(screen.getByText('Локальні дані відновлено.')).toBeInTheDocument();
    expect(
      screen.getAllByRole('spinbutton', { name: /Порції для/ })[0],
    ).toHaveValue(5);
    expect(
      screen.getByRole('checkbox', {
        name: 'Включити необов’язкові інгредієнти',
      }),
    ).toBeChecked();
    expect(
      screen.getByRole('heading', { name: 'Список продуктів' }),
    ).toBeInTheDocument();
    const pantry = screen
      .getByRole('heading', { name: 'Уже є вдома' })
      .closest('section');
    expect(within(pantry!).getAllByRole('listitem').length).toBeGreaterThan(0);
  });

  it('restores only existing marks and drops disappeared aggregation keys', async () => {
    const storage = new TestStorage();
    const selectedRecipes = persistedEnvelope().payload.selectedRecipes;
    const signature = createShoppingCalculationSignature({
      selectedRecipes,
      includeOptionalIngredients: false,
      catalogVersion: CURRENT_CATALOG_VERSION,
    });
    const result = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    const activeKey = getShoppingItemKey(result.items[0]);
    const disappearedKey = 'removed-product\u001fdry\u001fmass';
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(
        persistedEnvelope({
          hasCalculated: true,
          lastCalculationSignature: signature,
          itemMarks: {
            [activeKey]: { pantryExcluded: false, purchased: true },
            [disappearedKey]: { pantryExcluded: true, purchased: false },
          },
        }),
      ),
    );
    renderApp(storage, '/shopping');
    const purchased = screen
      .getByRole('heading', { name: 'Куплено' })
      .closest('section');
    expect(purchased!.querySelectorAll('.shopping-list-item')).toHaveLength(1);
    await waitFor(() =>
      expect(storage.values.get(SHOPPING_STORAGE_KEY)).not.toContain(
        'removed-product',
      ),
    );
  });

  it('shows Batch 08 as stale after the Batch 09 marker and warns for unknown recipes', () => {
    const storage = new TestStorage();
    const validSelection = persistedEnvelope().payload.selectedRecipes;
    const previousCatalogVersion = 'production-catalog-2026-07-24-batch-08';
    const oldSignature = createShoppingCalculationSignature({
      selectedRecipes: validSelection,
      includeOptionalIngredients: false,
      catalogVersion: previousCatalogVersion,
    });
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(
        persistedEnvelope({
          selectedRecipes: [
            ...validSelection,
            {
              recipeId: 'removed-recipe',
              servings: 2,
              selectedAt: '2026-07-13T10:00:00.000Z',
            },
          ],
          hasCalculated: true,
          lastCalculationSignature: oldSignature,
          catalogVersion: previousCatalogVersion,
        }),
      ),
    );
    renderApp(storage, '/shopping');
    expect(
      screen.getByText(/Локальні дані відновлено частково/),
    ).toHaveTextContent('більше не існує');
    expect(
      screen.getByText(/не відповідає поточному каталогу/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Перерахувати продукти' }),
    ).toBeInTheDocument();
  });

  it('keeps corrupt and future data untouched while the in-memory UI works', async () => {
    for (const raw of [
      '{broken',
      JSON.stringify({ ...persistedEnvelope(), schemaVersion: 2 }),
    ]) {
      const storage = new TestStorage();
      storage.values.set(SHOPPING_STORAGE_KEY, raw);
      const user = userEvent.setup();
      const view = renderApp(storage);
      expect(screen.getByRole('alert')).toBeInTheDocument();
      if (raw.includes('schemaVersion')) {
        expect(screen.getByRole('alert')).toHaveTextContent(
          'Збережені дані створені новішою версією застосунку',
        );
      }
      await user.click(
        screen.getAllByRole('button', { name: /Додати .* в закупи/ })[0],
      );
      expect(screen.getByLabelText('1 вибраних рецептів')).toBeInTheDocument();
      expect(storage.values.get(SHOPPING_STORAGE_KEY)).toBe(raw);
      expect(storage.writeCount).toBe(0);
      view.unmount();
    }
  });

  it('reports write failure and StrictMode does not clear stored data', async () => {
    const storage = new TestStorage();
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(persistedEnvelope()),
    );
    storage.failWrite = true;
    const original = storage.values.get(SHOPPING_STORAGE_KEY);
    const user = userEvent.setup();
    renderApp(storage, '/recipes', true);
    expect(storage.readCount).toBe(1);
    await user.click(
      screen.getAllByRole('button', { name: /Додати .* в закупи/ })[0],
    );
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Не вдалося зберегти зміни на цьому пристрої',
    );
    expect(storage.values.get(SHOPPING_STORAGE_KEY)).toBe(original);
  });

  it('requires two-step reset, clears shopping and preserves other keys and catalog', async () => {
    const storage = new TestStorage();
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(persistedEnvelope()),
    );
    storage.values.set('another.application', 'keep');
    const user = userEvent.setup();
    renderApp(storage, '/settings');
    expect(screen.getByText(/Останнє успішне збереження/)).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: 'Очистити локальні дані' }),
    );
    expect(storage.values.has(SHOPPING_STORAGE_KEY)).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Так, очистити' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Локальні дані очищено',
    );
    expect(storage.values.has(SHOPPING_STORAGE_KEY)).toBe(false);
    expect(storage.values.get('another.application')).toBe('keep');

    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    expect(
      screen.getByText('Ще немає рецептів для розрахунку.'),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Рецепти/ }));
    expect(
      screen.getAllByRole('link', { name: 'Відкрити рецепт' }),
    ).toHaveLength(productionRecipes.length);
    await user.click(screen.getByRole('link', { name: /Режими/ }));
    expect(
      screen.getByRole('heading', { name: 'Дієтичні режими' }),
    ).toBeInTheDocument();
  });
});
