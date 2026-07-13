/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useReducer,
} from 'react';

import { demoProducts, demoRecipeFixtures } from '../data/demo/recipeFixtures';
import {
  calculateShoppingList,
  ShoppingCalculationError,
  type CalculateShoppingListInput,
} from '../domain/shopping';
import type { Recipe } from '../domain/types';
import {
  initialShoppingState,
  isValidServings,
  shoppingReducer,
  type ShoppingState,
} from './shoppingState';

type ShoppingContextValue = {
  state: ShoppingState;
  addRecipe: (recipe: Recipe, servings?: number) => void;
  updateServings: (recipeId: string, servings: number) => boolean;
  removeRecipe: (recipeId: string) => void;
  setIncludeOptionalIngredients: (value: boolean) => void;
  calculate: () => void;
  clearCalculation: () => void;
  toggleItemMark: (key: string, mark: 'pantryExcluded' | 'purchased') => void;
  setCopySuccess: (message: string) => void;
  setCopyError: (message: string) => void;
};

type ShoppingProviderProps = {
  children: ReactNode;
  initialState?: ShoppingState;
  calculateFn?: (
    input: CalculateShoppingListInput,
  ) => ReturnType<typeof calculateShoppingList>;
};

const ShoppingContext = createContext<ShoppingContextValue | null>(null);

export function ShoppingProvider({
  children,
  initialState = initialShoppingState,
  calculateFn = calculateShoppingList,
}: ShoppingProviderProps) {
  const [state, dispatch] = useReducer(shoppingReducer, initialState);

  const value = useMemo<ShoppingContextValue>(
    () => ({
      state,
      addRecipe(recipe, servings = recipe.baseServings) {
        if (!isValidServings(servings)) return;
        dispatch({
          type: 'addRecipe',
          recipeId: recipe.id,
          servings,
          selectedAt: new Date().toISOString(),
        });
      },
      updateServings(recipeId, servings) {
        if (!isValidServings(servings)) return false;
        dispatch({ type: 'updateServings', recipeId, servings });
        return true;
      },
      removeRecipe(recipeId) {
        dispatch({ type: 'removeRecipe', recipeId });
      },
      setIncludeOptionalIngredients(value) {
        dispatch({ type: 'setIncludeOptional', value });
      },
      calculate() {
        try {
          const result = calculateFn({
            selectedRecipes: state.selectedRecipes,
            recipes: demoRecipeFixtures,
            products: demoProducts,
            options: {
              includeOptionalIngredients: state.includeOptionalIngredients,
            },
          });
          dispatch({ type: 'calculationSucceeded', result });
        } catch (error) {
          const reason =
            error instanceof ShoppingCalculationError
              ? error.message
              : 'Невідома помилка розрахунку.';
          dispatch({
            type: 'calculationFailed',
            message: `Список не вдалося розрахувати. ${reason}`,
          });
        }
      },
      clearCalculation() {
        dispatch({ type: 'clearCalculation' });
      },
      toggleItemMark(key, mark) {
        dispatch({ type: 'toggleItemMark', key, mark });
      },
      setCopySuccess(message) {
        dispatch({ type: 'copySucceeded', message });
      },
      setCopyError(message) {
        dispatch({ type: 'copyFailed', message });
      },
    }),
    [calculateFn, state],
  );

  return (
    <ShoppingContext.Provider value={value}>
      {children}
    </ShoppingContext.Provider>
  );
}

export function useShopping() {
  const value = useContext(ShoppingContext);
  if (!value) {
    throw new Error('useShopping має використовуватися в ShoppingProvider.');
  }
  return value;
}
