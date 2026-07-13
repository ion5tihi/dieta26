export const shoppingCalculationErrorCodes = [
  'invalid_recipe',
  'invalid_product',
  'invalid_selection',
  'invalid_servings',
  'invalid_amount',
  'unknown_recipe',
  'unknown_product',
  'duplicate_selection',
  'duplicate_product',
  'disallowed_unit',
  'incompatible_data',
  'invalid_result',
] as const;

export type ShoppingCalculationErrorCode =
  (typeof shoppingCalculationErrorCodes)[number];

export type ShoppingCalculationErrorDetails = {
  code: ShoppingCalculationErrorCode;
  message: string;
  recipeId?: string;
  productId?: string;
  path?: string;
  context?: string;
};

export class ShoppingCalculationError extends Error {
  readonly code: ShoppingCalculationErrorCode;
  readonly recipeId?: string;
  readonly productId?: string;
  readonly path?: string;
  readonly context?: string;

  constructor(details: ShoppingCalculationErrorDetails) {
    super(details.message);
    this.name = 'ShoppingCalculationError';
    this.code = details.code;
    this.recipeId = details.recipeId;
    this.productId = details.productId;
    this.path = details.path;
    this.context = details.context;
  }
}
