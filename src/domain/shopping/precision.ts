import { ShoppingCalculationError } from './errors';

export const CALCULATION_PRECISION_DIGITS = 12;
const precisionFactor = 10 ** CALCULATION_PRECISION_DIGITS;

export function toControlledPrecision(
  value: number,
  context = 'кількість',
): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new ShoppingCalculationError({
      code: 'invalid_amount',
      message: `${context} має бути додатним скінченним числом.`,
      context,
    });
  }

  const rounded =
    Math.round((value + Number.EPSILON) * precisionFactor) / precisionFactor;
  if (!Number.isFinite(rounded) || rounded <= 0) {
    throw new ShoppingCalculationError({
      code: 'invalid_amount',
      message: `${context} виходить за межі контрольованої точності.`,
      context,
    });
  }

  return rounded;
}

export function addWithControlledPrecision(left: number, right: number) {
  return toControlledPrecision(left + right, 'сума кількостей');
}

export function amountsAreEqual(left: number, right: number) {
  return Math.abs(left - right) <= 10 ** -CALCULATION_PRECISION_DIGITS;
}
