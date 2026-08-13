import type { Ingredient } from '../types';
import { toControlledPrecision } from './precision';

export const unitFamilies = [
  'mass',
  'volume',
  'piece',
  'spoon',
  'cup',
  'pinch',
  'bunch',
] as const;
export type UnitFamily = (typeof unitFamilies)[number];
export type IngredientUnit = Ingredient['unit'];

const unitDefinitions: Record<
  IngredientUnit,
  { family: UnitFamily; canonicalUnit: IngredientUnit; multiplier: number }
> = {
  g: { family: 'mass', canonicalUnit: 'g', multiplier: 1 },
  kg: { family: 'mass', canonicalUnit: 'g', multiplier: 1000 },
  ml: { family: 'volume', canonicalUnit: 'ml', multiplier: 1 },
  l: { family: 'volume', canonicalUnit: 'ml', multiplier: 1000 },
  lb: { family: 'mass', canonicalUnit: 'lb', multiplier: 1 },
  piece: { family: 'piece', canonicalUnit: 'piece', multiplier: 1 },
  pinch: { family: 'pinch', canonicalUnit: 'pinch', multiplier: 1 },
  bunch: { family: 'bunch', canonicalUnit: 'bunch', multiplier: 1 },
  tsp: { family: 'spoon', canonicalUnit: 'tsp', multiplier: 1 },
  tbsp: { family: 'spoon', canonicalUnit: 'tsp', multiplier: 3 },
  cup: { family: 'cup', canonicalUnit: 'cup', multiplier: 1 },
};

export type NormalizedQuantity = {
  amount: number;
  unit: IngredientUnit;
  family: UnitFamily;
};

export function getUnitFamily(unit: IngredientUnit): UnitFamily {
  return unitDefinitions[unit].family;
}

export function normalizeUnit(
  amount: number,
  unit: IngredientUnit,
): NormalizedQuantity {
  const definition = unitDefinitions[unit];

  return {
    amount: toControlledPrecision(
      amount * definition.multiplier,
      `кількість у ${unit}`,
    ),
    unit: definition.canonicalUnit,
    family: definition.family,
  };
}
