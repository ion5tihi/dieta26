import { describe, expect, it } from 'vitest';

import { testShoppingItem } from '../data/fixtures/domainTestFixtures';
import {
  createTestCalculationResult,
  getShoppingItemKey,
  initialShoppingState,
  shoppingReducer,
} from './shoppingState';

const added = shoppingReducer(initialShoppingState, {
  type: 'addRecipe',
  recipeId: 'recipe-a',
  servings: 2,
  selectedAt: '2026-07-13T10:00:00.000Z',
});

describe('shoppingReducer', () => {
  it('adds a recipe once and rejects invalid servings', () => {
    expect(added.selectedRecipes).toHaveLength(1);
    expect(
      shoppingReducer(added, {
        type: 'addRecipe',
        recipeId: 'recipe-a',
        servings: 4,
        selectedAt: 'later',
      }),
    ).toBe(added);
    expect(
      shoppingReducer(added, {
        type: 'updateServings',
        recipeId: 'recipe-a',
        servings: 0,
      }),
    ).toBe(added);
  });

  it('updates servings and removes a selection', () => {
    const updated = shoppingReducer(added, {
      type: 'updateServings',
      recipeId: 'recipe-a',
      servings: 5,
    });
    expect(updated.selectedRecipes[0].servings).toBe(5);
    expect(
      shoppingReducer(updated, { type: 'removeRecipe', recipeId: 'recipe-a' })
        .selectedRecipes,
    ).toEqual([]);
  });

  it('stores a calculation and marks it stale only after input changes', () => {
    const calculated = shoppingReducer(added, {
      type: 'calculationSucceeded',
      result: createTestCalculationResult([testShoppingItem]),
      signature: 'test-signature',
    });
    expect(calculated.isStale).toBe(false);

    for (const action of [
      { type: 'updateServings', recipeId: 'recipe-a', servings: 3 },
      { type: 'setIncludeOptional', value: true },
      { type: 'removeRecipe', recipeId: 'recipe-a' },
      {
        type: 'addRecipe',
        recipeId: 'recipe-b',
        servings: 1,
        selectedAt: 'later',
      },
    ] as const) {
      expect(shoppingReducer(calculated, action).isStale).toBe(true);
    }

    const stale = shoppingReducer(calculated, {
      type: 'updateServings',
      recipeId: 'recipe-a',
      servings: 3,
    });
    expect(
      shoppingReducer(stale, {
        type: 'calculationSucceeded',
        result: createTestCalculationResult([testShoppingItem]),
        signature: 'test-signature',
      }).isStale,
    ).toBe(false);
  });

  it('keeps pantry and purchased marks mutually exclusive', () => {
    const key = getShoppingItemKey(testShoppingItem);
    const pantry = shoppingReducer(initialShoppingState, {
      type: 'toggleItemMark',
      key,
      mark: 'pantryExcluded',
    });
    expect(pantry.itemMarks[key]).toEqual({
      pantryExcluded: true,
      purchased: false,
    });
    const purchased = shoppingReducer(pantry, {
      type: 'toggleItemMark',
      key,
      mark: 'purchased',
    });
    expect(purchased.itemMarks[key]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
  });

  it('preserves marks for unchanged items and removes disappeared marks', () => {
    const key = getShoppingItemKey(testShoppingItem);
    const marked = {
      ...initialShoppingState,
      itemMarks: { [key]: { pantryExcluded: false, purchased: true } },
    };
    const preserved = shoppingReducer(marked, {
      type: 'calculationSucceeded',
      result: createTestCalculationResult([testShoppingItem]),
      signature: 'test-signature',
    });
    expect(preserved.itemMarks[key]?.purchased).toBe(true);
    const cleaned = shoppingReducer(preserved, {
      type: 'calculationSucceeded',
      result: createTestCalculationResult([]),
      signature: 'test-signature',
    });
    expect(cleaned.itemMarks).toEqual({});
  });

  it('stores calculation and copy errors without discarding the old result', () => {
    const calculated = {
      ...initialShoppingState,
      calculationResult: createTestCalculationResult([testShoppingItem]),
    };
    const failed = shoppingReducer(calculated, {
      type: 'calculationFailed',
      message: 'Помилка',
    });
    expect(failed.errorMessage).toBe('Помилка');
    expect(failed.calculationResult).toBe(calculated.calculationResult);
    expect(
      shoppingReducer(failed, { type: 'copyFailed', message: 'Не скопійовано' })
        .copyStatus,
    ).toBe('error');
  });

  it('keeps an old result stale when recalculation fails', () => {
    const stale = {
      ...initialShoppingState,
      calculationResult: createTestCalculationResult([testShoppingItem]),
      isStale: true,
    };
    expect(
      shoppingReducer(stale, {
        type: 'calculationFailed',
        message: 'Помилка',
      }).isStale,
    ).toBe(true);
  });
});
