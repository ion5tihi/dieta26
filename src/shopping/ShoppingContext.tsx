/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';

import {
  productionProducts,
  productionRecipes,
} from '../data/production/recipeCatalog';
import {
  createBrowserShoppingStorageAdapter,
  createShoppingCalculationSignature,
  CURRENT_CATALOG_VERSION,
  type ShoppingStorageAdapter,
  type ShoppingStorageLoadResult,
  type ShoppingStoragePayloadV1,
} from '../domain/persistence';
import {
  calculateShoppingList,
  ShoppingCalculationError,
  type CalculateShoppingListInput,
} from '../domain/shopping';
import type { Recipe } from '../domain/types';
import {
  getShoppingItemKey,
  initialShoppingState,
  isValidServings,
  shoppingReducer,
  type ShoppingState,
} from './shoppingState';

type PersistenceMessageKind = 'status' | 'warning' | 'error';

type ShoppingContextValue = {
  state: ShoppingState;
  persistence: {
    message: string;
    messageKind: PersistenceMessageKind;
    lastSavedAt: string | null;
    blocked: boolean;
  };
  addRecipe: (recipe: Recipe, servings?: number) => void;
  updateServings: (recipeId: string, servings: number) => boolean;
  removeRecipe: (recipeId: string) => void;
  setIncludeOptionalIngredients: (value: boolean) => void;
  calculate: () => void;
  clearCalculation: () => void;
  toggleItemMark: (key: string, mark: 'pantryExcluded' | 'purchased') => void;
  setCopySuccess: (message: string) => void;
  setCopyError: (message: string) => void;
  resetLocalData: () => boolean;
};

type ShoppingProviderProps = {
  children: ReactNode;
  initialState?: ShoppingState;
  calculateFn?: (
    input: CalculateShoppingListInput,
  ) => ReturnType<typeof calculateShoppingList>;
  storageAdapter?: ShoppingStorageAdapter;
};

type PersistenceMeta = ShoppingContextValue['persistence'];

type HydratedShopping = {
  state: ShoppingState;
  persistence: PersistenceMeta;
  initialFingerprint: string | null;
};

const saveErrorMessage = 'Не вдалося зберегти зміни на цьому пристрої';

const knownRecipeIds = new Set(productionRecipes.map(({ id }) => id));
export const defaultShoppingStorageAdapter =
  createBrowserShoppingStorageAdapter();
const ShoppingContext = createContext<ShoppingContextValue | null>(null);

export function ShoppingProvider({
  children,
  initialState,
  calculateFn = calculateShoppingList,
  storageAdapter = defaultShoppingStorageAdapter,
}: ShoppingProviderProps) {
  const persistenceEnabled = initialState === undefined;
  const [hydrated] = useState<HydratedShopping>(() =>
    persistenceEnabled
      ? hydrateShoppingState(
          storageAdapter.loadOnce(knownRecipeIds),
          calculateFn,
        )
      : {
          state: initialState ?? initialShoppingState,
          persistence: emptyPersistenceMeta,
          initialFingerprint: null,
        },
  );
  const [state, dispatch] = useReducer(shoppingReducer, hydrated.state);
  const [persistence, setPersistence] = useState(hydrated.persistence);
  const lastPersistedFingerprint = useRef(hydrated.initialFingerprint);
  const persistedPayload = useMemo(
    () => createPersistedPayload(state),
    [state],
  );
  const persistedFingerprint = useMemo(
    () => JSON.stringify(persistedPayload),
    [persistedPayload],
  );

  useEffect(() => {
    if (
      !persistenceEnabled ||
      persistence.blocked ||
      persistedFingerprint === lastPersistedFingerprint.current
    ) {
      return;
    }
    const saved = storageAdapter.save(persistedPayload);
    if (!saved.ok) {
      // Storage is the external system synchronized by this effect.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPersistence((current) => ({
        ...current,
        message: saveErrorMessage,
        messageKind: 'error',
      }));
      return;
    }
    lastPersistedFingerprint.current = persistedFingerprint;
    // Expose the timestamp returned by the external storage write.
    setPersistence((current) => ({
      message: current.message === saveErrorMessage ? '' : current.message,
      messageKind:
        current.message === saveErrorMessage ? 'status' : current.messageKind,
      lastSavedAt: saved.envelope.savedAt,
      blocked: false,
    }));
  }, [
    persistedFingerprint,
    persistedPayload,
    persistence.blocked,
    persistenceEnabled,
    storageAdapter,
  ]);

  const value = useMemo<ShoppingContextValue>(
    () => ({
      state,
      persistence,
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
            recipes: productionRecipes,
            products: productionProducts,
            options: {
              includeOptionalIngredients: state.includeOptionalIngredients,
            },
          });
          dispatch({
            type: 'calculationSucceeded',
            result,
            signature: createCurrentSignature(state),
          });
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
      resetLocalData() {
        const cleared = storageAdapter.clear();
        if (!cleared.ok) {
          setPersistence((current) => ({
            ...current,
            message: 'Не вдалося очистити локальні дані.',
            messageKind: 'error',
          }));
          return false;
        }
        const resetPayload = createPersistedPayload(initialShoppingState);
        lastPersistedFingerprint.current = JSON.stringify(resetPayload);
        dispatch({ type: 'resetLocalState' });
        setPersistence({
          message: 'Локальні дані очищено.',
          messageKind: 'status',
          lastSavedAt: null,
          blocked: false,
        });
        return true;
      },
    }),
    [calculateFn, persistence, state, storageAdapter],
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

export function hydrateShoppingState(
  loaded: ShoppingStorageLoadResult,
  calculateFn: typeof calculateShoppingList = calculateShoppingList,
): HydratedShopping {
  if (loaded.status === 'empty') {
    return {
      state: initialShoppingState,
      persistence: emptyPersistenceMeta,
      initialFingerprint: JSON.stringify(
        createPersistedPayload(initialShoppingState),
      ),
    };
  }
  if (loaded.status === 'blocked') {
    return {
      state: initialShoppingState,
      persistence: {
        message: loaded.error.message,
        messageKind: 'error',
        lastSavedAt: null,
        blocked: true,
      },
      initialFingerprint: null,
    };
  }

  const payload = loaded.envelope.payload;
  const currentSignature = createShoppingCalculationSignature({
    selectedRecipes: payload.selectedRecipes,
    includeOptionalIngredients: payload.includeOptionalIngredients,
    catalogVersion: CURRENT_CATALOG_VERSION,
  });
  const signatureMatches =
    payload.catalogVersion === CURRENT_CATALOG_VERSION &&
    payload.lastCalculationSignature === currentSignature;
  let calculationResult = null;
  let errorMessage: string | null = null;
  let isStale = payload.hasCalculated && !signatureMatches;
  let itemMarks = payload.itemMarks;

  if (payload.hasCalculated && signatureMatches) {
    try {
      calculationResult = calculateFn({
        selectedRecipes: payload.selectedRecipes,
        recipes: productionRecipes,
        products: productionProducts,
        options: {
          includeOptionalIngredients: payload.includeOptionalIngredients,
        },
      });
      const activeKeys = new Set(
        calculationResult.items.map(getShoppingItemKey),
      );
      itemMarks = Object.fromEntries(
        Object.entries(itemMarks).filter(([key]) => activeKeys.has(key)),
      );
    } catch {
      isStale = true;
      errorMessage = 'Збережений розрахунок потрібно виконати повторно.';
    }
  }

  const warnings = loaded.warnings.join(' ');
  return {
    state: {
      ...initialShoppingState,
      selectedRecipes: payload.selectedRecipes,
      includeOptionalIngredients: payload.includeOptionalIngredients,
      hasCalculated: payload.hasCalculated,
      lastCalculationSignature: payload.lastCalculationSignature,
      calculationResult,
      isStale,
      itemMarks,
      errorMessage,
    },
    persistence: {
      message: warnings
        ? `Локальні дані відновлено частково. ${warnings}`
        : 'Локальні дані відновлено.',
      messageKind: warnings ? 'warning' : 'status',
      lastSavedAt: loaded.envelope.savedAt,
      blocked: false,
    },
    initialFingerprint: loaded.migrated ? null : JSON.stringify(payload),
  };
}

function createPersistedPayload(
  state: ShoppingState,
): ShoppingStoragePayloadV1 {
  return {
    selectedRecipes: state.selectedRecipes,
    includeOptionalIngredients: state.includeOptionalIngredients,
    hasCalculated: state.hasCalculated,
    lastCalculationSignature: state.hasCalculated
      ? state.lastCalculationSignature
      : null,
    itemMarks: Object.fromEntries(
      Object.entries(state.itemMarks).filter(
        ([, mark]) => mark.pantryExcluded || mark.purchased,
      ),
    ),
    catalogVersion: CURRENT_CATALOG_VERSION,
  };
}

function createCurrentSignature(state: ShoppingState) {
  return createShoppingCalculationSignature({
    selectedRecipes: state.selectedRecipes,
    includeOptionalIngredients: state.includeOptionalIngredients,
    catalogVersion: CURRENT_CATALOG_VERSION,
  });
}

const emptyPersistenceMeta: PersistenceMeta = {
  message: '',
  messageKind: 'status',
  lastSavedAt: null,
  blocked: false,
};
