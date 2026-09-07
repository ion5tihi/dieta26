import type { ShoppingItem } from '../types';
import type { IngredientUnit, UnitFamily } from './normalizeUnits';
import { toControlledPrecision } from './precision';

export type FormattedQuantity = Pick<
  ShoppingItem,
  | 'displayAmount'
  | 'displayUnit'
  | 'suggestedPurchaseAmount'
  | 'suggestedPurchaseUnit'
  | 'purchaseSuggestionKind'
>;

export function formatQuantity(
  exactAmount: number,
  exactUnit: IngredientUnit,
  family: UnitFamily,
): FormattedQuantity {
  const controlledExactAmount = toControlledPrecision(
    exactAmount,
    'точна кількість для форматування',
  );

  if (family === 'mass' && exactUnit === 'g' && controlledExactAmount >= 1000) {
    const amount = toControlledPrecision(
      controlledExactAmount / 1000,
      'display mass',
    );
    return exactSuggestion(amount, 'kg');
  }

  if (family === 'volume' && controlledExactAmount >= 1000) {
    const amount = toControlledPrecision(
      controlledExactAmount / 1000,
      'display volume',
    );
    return exactSuggestion(amount, 'l');
  }

  if (family === 'piece') {
    const suggestedPurchaseAmount = Math.ceil(controlledExactAmount);
    return {
      displayAmount: controlledExactAmount,
      displayUnit: 'piece',
      suggestedPurchaseAmount,
      suggestedPurchaseUnit: 'piece',
      purchaseSuggestionKind:
        suggestedPurchaseAmount === controlledExactAmount
          ? 'exact'
          : 'rounded_up_piece',
    };
  }

  if (family === 'spoon') {
    return {
      displayAmount: controlledExactAmount,
      displayUnit: 'tsp',
      suggestedPurchaseAmount: controlledExactAmount,
      suggestedPurchaseUnit: 'tsp',
      purchaseSuggestionKind: 'exact_only',
    };
  }

  if (family === 'pinch' || family === 'bunch') {
    return {
      displayAmount: controlledExactAmount,
      displayUnit: exactUnit,
      suggestedPurchaseAmount: controlledExactAmount,
      suggestedPurchaseUnit: exactUnit,
      purchaseSuggestionKind: 'exact_only',
    };
  }

  return exactSuggestion(controlledExactAmount, exactUnit);
}

function exactSuggestion(
  amount: number,
  unit: IngredientUnit,
): FormattedQuantity {
  return {
    displayAmount: amount,
    displayUnit: unit,
    suggestedPurchaseAmount: amount,
    suggestedPurchaseUnit: unit,
    purchaseSuggestionKind: 'exact',
  };
}
