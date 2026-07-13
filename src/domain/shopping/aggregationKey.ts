import type { Ingredient } from '../types';
import type { UnitFamily } from './normalizeUnits';

export function createAggregationKey(
  productId: string,
  state: Ingredient['state'],
  unitFamily: UnitFamily,
) {
  return `${productId}\u001f${state}\u001f${unitFamily}`;
}
