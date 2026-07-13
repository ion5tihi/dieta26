import type {
  ShoppingCalculationResult,
  ShoppingCalculationWarning,
} from '../domain/shopping';
import { createAggregationKey, getUnitFamily } from '../domain/shopping';
import type { SelectedRecipe, ShoppingItem } from '../domain/types';

export type ItemMark = { pantryExcluded: boolean; purchased: boolean };
export type CopyStatus = 'idle' | 'success' | 'error';

export type ShoppingState = {
  selectedRecipes: SelectedRecipe[];
  includeOptionalIngredients: boolean;
  hasCalculated: boolean;
  lastCalculationSignature: string | null;
  calculationResult: ShoppingCalculationResult | null;
  isStale: boolean;
  itemMarks: Record<string, ItemMark>;
  errorMessage: string | null;
  copyStatus: CopyStatus;
  copyMessage: string;
};

export const initialShoppingState: ShoppingState = {
  selectedRecipes: [],
  includeOptionalIngredients: false,
  hasCalculated: false,
  lastCalculationSignature: null,
  calculationResult: null,
  isStale: false,
  itemMarks: {},
  errorMessage: null,
  copyStatus: 'idle',
  copyMessage: '',
};

export type ShoppingAction =
  | {
      type: 'addRecipe';
      recipeId: string;
      servings: number;
      selectedAt: string;
    }
  | { type: 'updateServings'; recipeId: string; servings: number }
  | { type: 'removeRecipe'; recipeId: string }
  | { type: 'setIncludeOptional'; value: boolean }
  | {
      type: 'calculationSucceeded';
      result: ShoppingCalculationResult;
      signature: string;
    }
  | { type: 'calculationFailed'; message: string }
  | { type: 'clearCalculation' }
  | { type: 'resetLocalState' }
  | {
      type: 'toggleItemMark';
      key: string;
      mark: 'pantryExcluded' | 'purchased';
    }
  | { type: 'copySucceeded'; message: string }
  | { type: 'copyFailed'; message: string }
  | { type: 'resetCopyStatus' };

export function shoppingReducer(
  state: ShoppingState,
  action: ShoppingAction,
): ShoppingState {
  switch (action.type) {
    case 'addRecipe': {
      if (!isValidServings(action.servings)) return state;
      if (
        state.selectedRecipes.some(
          ({ recipeId }) => recipeId === action.recipeId,
        )
      ) {
        return state;
      }
      return selectionChanged(state, {
        selectedRecipes: [
          ...state.selectedRecipes,
          {
            recipeId: action.recipeId,
            servings: action.servings,
            selectedAt: action.selectedAt,
          },
        ],
      });
    }
    case 'updateServings': {
      if (!isValidServings(action.servings)) return state;
      const existing = state.selectedRecipes.find(
        ({ recipeId }) => recipeId === action.recipeId,
      );
      if (!existing || existing.servings === action.servings) return state;
      return selectionChanged(state, {
        selectedRecipes: state.selectedRecipes.map((selection) =>
          selection.recipeId === action.recipeId
            ? { ...selection, servings: action.servings }
            : selection,
        ),
      });
    }
    case 'removeRecipe': {
      if (
        !state.selectedRecipes.some(
          ({ recipeId }) => recipeId === action.recipeId,
        )
      ) {
        return state;
      }
      return selectionChanged(state, {
        selectedRecipes: state.selectedRecipes.filter(
          ({ recipeId }) => recipeId !== action.recipeId,
        ),
      });
    }
    case 'setIncludeOptional':
      if (state.includeOptionalIngredients === action.value) return state;
      return selectionChanged(state, {
        includeOptionalIngredients: action.value,
      });
    case 'calculationSucceeded': {
      const activeKeys = new Set(action.result.items.map(getShoppingItemKey));
      const itemMarks = Object.fromEntries(
        Object.entries(state.itemMarks).filter(([key]) => activeKeys.has(key)),
      );
      return {
        ...state,
        calculationResult: action.result,
        hasCalculated: true,
        lastCalculationSignature: action.signature,
        itemMarks,
        isStale: false,
        errorMessage: null,
        copyStatus: 'idle',
        copyMessage: '',
      };
    }
    case 'calculationFailed':
      return { ...state, errorMessage: action.message };
    case 'clearCalculation':
      return {
        ...state,
        calculationResult: null,
        hasCalculated: false,
        lastCalculationSignature: null,
        isStale: false,
        itemMarks: {},
        errorMessage: null,
        copyStatus: 'idle',
        copyMessage: '',
      };
    case 'resetLocalState':
      return initialShoppingState;
    case 'toggleItemMark': {
      const previous = state.itemMarks[action.key] ?? {
        pantryExcluded: false,
        purchased: false,
      };
      const nextValue = !previous[action.mark];
      const next: ItemMark =
        action.mark === 'pantryExcluded'
          ? { pantryExcluded: nextValue, purchased: false }
          : { pantryExcluded: false, purchased: nextValue };
      return {
        ...state,
        itemMarks: { ...state.itemMarks, [action.key]: next },
      };
    }
    case 'copySucceeded':
      return { ...state, copyStatus: 'success', copyMessage: action.message };
    case 'copyFailed':
      return { ...state, copyStatus: 'error', copyMessage: action.message };
    case 'resetCopyStatus':
      return { ...state, copyStatus: 'idle', copyMessage: '' };
  }
}

export function getShoppingItemKey(item: ShoppingItem) {
  return createAggregationKey(
    item.productId,
    item.state,
    getUnitFamily(item.normalizedUnit),
  );
}

export function getItemMark(
  state: ShoppingState,
  item: ShoppingItem,
): ItemMark {
  return (
    state.itemMarks[getShoppingItemKey(item)] ?? {
      pantryExcluded: false,
      purchased: false,
    }
  );
}

export function isValidServings(value: number) {
  return Number.isInteger(value) && value >= 1;
}

function selectionChanged(
  state: ShoppingState,
  patch: Partial<ShoppingState>,
): ShoppingState {
  return {
    ...state,
    ...patch,
    isStale: state.calculationResult !== null,
    errorMessage: null,
    copyStatus: 'idle',
    copyMessage: '',
  };
}

export function createTestCalculationResult(
  items: ShoppingItem[] = [],
  warnings: ShoppingCalculationWarning[] = [],
): ShoppingCalculationResult {
  return {
    items,
    warnings,
    omittedOptionalIngredients: [],
    parameters: {
      selectedRecipes: [],
      options: { includeOptionalIngredients: false },
    },
  };
}
