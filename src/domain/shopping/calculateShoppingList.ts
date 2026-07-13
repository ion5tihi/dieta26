import { z } from 'zod';

import {
  productDefinitionCollectionSchema,
  recipeCollectionSchema,
  selectedRecipeSchema,
  shoppingCategories,
  shoppingItemCollectionSchema,
} from '../schemas';
import type {
  Ingredient,
  ProductDefinition,
  Recipe,
  RecipeContribution,
  SelectedRecipe,
  ShoppingItem,
} from '../types';
import { createAggregationKey } from './aggregationKey';
import { ShoppingCalculationError } from './errors';
import { formatQuantity } from './formatQuantity';
import {
  getUnitFamily,
  normalizeUnit,
  type UnitFamily,
} from './normalizeUnits';
import { addWithControlledPrecision } from './precision';
import { scaleRecipe, type ScaledIngredient } from './scaleRecipe';

export type ShoppingCalculationOptions = {
  includeOptionalIngredients?: boolean;
};

export type ShoppingCalculationWarning = {
  code: 'optional_ingredient_omitted' | 'fractional_piece';
  message: string;
  recipeId?: string;
  productId?: string;
  context?: string;
};

export type OmittedOptionalIngredient = {
  recipeId: string;
  recipeTitleUk: string;
  selectedServings: number;
  productId: string;
  displayNameUk: string;
  state: Ingredient['state'];
  shoppingCategory: Ingredient['shoppingCategory'];
  contribution: RecipeContribution;
};

export type ShoppingCalculationResult = {
  items: ShoppingItem[];
  omittedOptionalIngredients: OmittedOptionalIngredient[];
  warnings: ShoppingCalculationWarning[];
  parameters: {
    selectedRecipes: SelectedRecipe[];
    options: Required<ShoppingCalculationOptions>;
  };
};

export type CalculateShoppingListInput = {
  selectedRecipes: readonly unknown[];
  recipes: readonly unknown[];
  products: readonly unknown[];
  options?: ShoppingCalculationOptions;
};

type PendingShoppingItem = {
  product: ProductDefinition;
  state: Ingredient['state'];
  family: UnitFamily;
  normalizedAmount: number;
  normalizedUnit: Ingredient['unit'];
  contributions: RecipeContribution[];
};

const ukrainianCollator = new Intl.Collator('uk', { sensitivity: 'base' });
const categoryOrder = new Map(
  shoppingCategories.map((category, index) => [category, index]),
);

export function calculateShoppingList({
  selectedRecipes: rawSelections,
  recipes: rawRecipes,
  products: rawProducts,
  options = {},
}: CalculateShoppingListInput): ShoppingCalculationResult {
  if (typeof options !== 'object' || options === null) {
    throw new ShoppingCalculationError({
      code: 'incompatible_data',
      message: 'options має бути об’єктом.',
      path: 'options',
    });
  }
  if (!Array.isArray(rawRecipes)) {
    throw new ShoppingCalculationError({
      code: 'invalid_recipe',
      message: 'recipes має бути масивом.',
      path: 'recipes',
    });
  }
  if (!Array.isArray(rawProducts)) {
    throw new ShoppingCalculationError({
      code: 'invalid_product',
      message: 'products має бути масивом.',
      path: 'products',
    });
  }
  if (!Array.isArray(rawSelections)) {
    throw new ShoppingCalculationError({
      code: 'invalid_selection',
      message: 'selectedRecipes має бути масивом.',
      path: 'selectedRecipes',
    });
  }
  if (
    options.includeOptionalIngredients !== undefined &&
    typeof options.includeOptionalIngredients !== 'boolean'
  ) {
    throw new ShoppingCalculationError({
      code: 'incompatible_data',
      message: 'includeOptionalIngredients має бути boolean.',
      path: 'options.includeOptionalIngredients',
    });
  }

  const resolvedOptions: Required<ShoppingCalculationOptions> = {
    includeOptionalIngredients: options.includeOptionalIngredients ?? false,
  };
  const recipes = validateRecipes(rawRecipes);
  const products = validateProducts(rawProducts);
  const selectedRecipes = validateSelections(rawSelections);
  const recipeById = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const productById = new Map(products.map((product) => [product.id, product]));
  const pendingItems = new Map<string, PendingShoppingItem>();
  const omittedOptionalIngredients: OmittedOptionalIngredient[] = [];
  const warnings: ShoppingCalculationWarning[] = [];

  for (const selection of selectedRecipes) {
    const recipe = recipeById.get(selection.recipeId);
    if (!recipe) {
      throw new ShoppingCalculationError({
        code: 'unknown_recipe',
        message: `Не знайдено рецепт ${selection.recipeId}.`,
        recipeId: selection.recipeId,
        path: 'selectedRecipes.recipeId',
      });
    }

    const scaledRecipe = scaleRecipe(
      recipe,
      selection.servings,
      resolvedOptions.includeOptionalIngredients,
    );

    for (const omitted of scaledRecipe.omittedOptionalIngredients) {
      const product = requireProduct(productById, recipe, omitted);
      assertIngredientMatchesProduct(recipe, omitted.ingredient, product);
      const contribution = createContribution(recipe, selection, omitted);
      omittedOptionalIngredients.push({
        recipeId: recipe.id,
        recipeTitleUk: recipe.titleUk,
        selectedServings: selection.servings,
        productId: product.id,
        displayNameUk: product.canonicalNameUk,
        state: omitted.ingredient.state,
        shoppingCategory: product.shoppingCategory,
        contribution,
      });
      warnings.push({
        code: 'optional_ingredient_omitted',
        message: `Необов’язковий інгредієнт «${omitted.ingredient.displayNameUk}» не включено до основного списку.`,
        recipeId: recipe.id,
        productId: product.id,
        context: 'options.includeOptionalIngredients=false',
      });
    }

    for (const scaled of scaledRecipe.ingredients) {
      const product = requireProduct(productById, recipe, scaled);
      assertIngredientMatchesProduct(recipe, scaled.ingredient, product);
      const normalized = normalizeUnit(
        scaled.scaledAmount,
        scaled.ingredient.unit,
      );
      const key = createAggregationKey(
        product.id,
        scaled.ingredient.state,
        normalized.family,
      );
      const contribution = createContribution(recipe, selection, scaled);
      const current = pendingItems.get(key);

      if (current) {
        current.normalizedAmount = addWithControlledPrecision(
          current.normalizedAmount,
          normalized.amount,
        );
        current.contributions.push(contribution);
      } else {
        pendingItems.set(key, {
          product,
          state: scaled.ingredient.state,
          family: normalized.family,
          normalizedAmount: normalized.amount,
          normalizedUnit: normalized.unit,
          contributions: [contribution],
        });
      }
    }
  }

  const items = [...pendingItems.values()]
    .map((pending) => createShoppingItem(pending, warnings))
    .sort(compareShoppingItems);

  const parsedItems = shoppingItemCollectionSchema.safeParse(items);
  if (!parsedItems.success) {
    throw calculationErrorFromZod(
      'invalid_result',
      parsedItems.error,
      'Результат розрахунку не пройшов ShoppingItem runtime-схему.',
    );
  }

  return {
    items: parsedItems.data,
    omittedOptionalIngredients,
    warnings,
    parameters: {
      selectedRecipes: selectedRecipes.map((selection) => ({ ...selection })),
      options: { ...resolvedOptions },
    },
  };
}

function validateRecipes(input: readonly unknown[]): Recipe[] {
  const result = recipeCollectionSchema.safeParse(input);
  if (!result.success) {
    const firstIssue = result.error.issues[0];
    const recipeIndex =
      typeof firstIssue?.path[0] === 'number' ? firstIssue.path[0] : undefined;
    const recipeId = getStringProperty(
      recipeIndex === undefined ? undefined : input[recipeIndex],
      'id',
    );
    const isAmount = firstIssue?.path.at(-1) === 'amount';
    throw calculationErrorFromZod(
      isAmount ? 'invalid_amount' : 'invalid_recipe',
      result.error,
      'Рецепт не проходить runtime-валідацію.',
      { recipeId },
    );
  }
  return result.data;
}

function validateProducts(input: readonly unknown[]): ProductDefinition[] {
  const duplicateId = findDuplicateId(input);
  if (duplicateId) {
    throw new ShoppingCalculationError({
      code: 'duplicate_product',
      message: `ProductDefinition id «${duplicateId}» дублюється.`,
      productId: duplicateId,
      path: 'products.id',
    });
  }

  const result = productDefinitionCollectionSchema.safeParse(input);
  if (!result.success) {
    throw calculationErrorFromZod(
      'invalid_product',
      result.error,
      'ProductDefinition не проходить runtime-валідацію.',
    );
  }
  return result.data;
}

function validateSelections(input: readonly unknown[]): SelectedRecipe[] {
  const duplicateId = findDuplicateId(input, 'recipeId');
  if (duplicateId) {
    throw new ShoppingCalculationError({
      code: 'duplicate_selection',
      message: `Рецепт ${duplicateId} вибрано більше одного разу.`,
      recipeId: duplicateId,
      path: 'selectedRecipes.recipeId',
    });
  }

  return input.map((selection, index) => {
    const result = selectedRecipeSchema.safeParse(selection);
    if (!result.success) {
      const servingsIssue = result.error.issues.some((issue) =>
        issue.path.includes('servings'),
      );
      throw calculationErrorFromZod(
        servingsIssue ? 'invalid_servings' : 'invalid_selection',
        result.error,
        'Вибір рецепта не проходить runtime-валідацію.',
        {
          recipeId: getStringProperty(selection, 'recipeId'),
          context: `selectedRecipes[${index}]`,
        },
      );
    }
    return result.data;
  });
}

function requireProduct(
  productById: ReadonlyMap<string, ProductDefinition>,
  recipe: Recipe,
  scaled: ScaledIngredient,
) {
  const product = productById.get(scaled.ingredient.productId);
  if (!product) {
    throw new ShoppingCalculationError({
      code: 'unknown_product',
      message: `Не знайдено продукт ${scaled.ingredient.productId}.`,
      recipeId: recipe.id,
      productId: scaled.ingredient.productId,
      path: 'ingredients.productId',
    });
  }
  return product;
}

function assertIngredientMatchesProduct(
  recipe: Recipe,
  ingredient: Ingredient,
  product: ProductDefinition,
) {
  if (!product.allowedUnits.includes(ingredient.unit)) {
    throw new ShoppingCalculationError({
      code: 'disallowed_unit',
      message: `Одиниця ${ingredient.unit} не дозволена для продукту ${product.id}.`,
      recipeId: recipe.id,
      productId: product.id,
      path: 'ingredients.unit',
    });
  }

  if (ingredient.shoppingCategory !== product.shoppingCategory) {
    throw new ShoppingCalculationError({
      code: 'incompatible_data',
      message: `Категорія інгредієнта не відповідає ProductDefinition ${product.id}.`,
      recipeId: recipe.id,
      productId: product.id,
      path: 'ingredients.shoppingCategory',
    });
  }
}

function createContribution(
  recipe: Recipe,
  selection: SelectedRecipe,
  scaled: ScaledIngredient,
): RecipeContribution {
  const normalized = normalizeUnit(scaled.scaledAmount, scaled.ingredient.unit);
  return {
    recipeId: recipe.id,
    recipeTitleUk: recipe.titleUk,
    selectedServings: selection.servings,
    originalAmount: scaled.originalAmount,
    originalUnit: scaled.originalUnit,
    scaledAmount: scaled.scaledAmount,
    normalizedAmount: normalized.amount,
    normalizedUnit: normalized.unit,
    optional: scaled.ingredient.optional,
  };
}

function createShoppingItem(
  pending: PendingShoppingItem,
  warnings: ShoppingCalculationWarning[],
): ShoppingItem {
  const formatted = formatQuantity(
    pending.normalizedAmount,
    pending.normalizedUnit,
    pending.family,
  );
  const contributions = [...pending.contributions].sort(compareContributions);

  if (
    pending.family === 'piece' &&
    !Number.isInteger(pending.normalizedAmount)
  ) {
    warnings.push({
      code: 'fractional_piece',
      message: `Точна потреба «${pending.product.canonicalNameUk}» становить ${pending.normalizedAmount} шт.; запропоновано придбати щонайменше ${Math.ceil(pending.normalizedAmount)} шт.`,
      productId: pending.product.id,
      context: 'fractional exact piece amount',
    });
  }

  return {
    productId: pending.product.id,
    displayNameUk: pending.product.canonicalNameUk,
    normalizedAmount: pending.normalizedAmount,
    normalizedUnit: pending.normalizedUnit,
    exactAmount: pending.normalizedAmount,
    exactUnit: pending.normalizedUnit,
    ...formatted,
    state: pending.state,
    shoppingCategory: pending.product.shoppingCategory,
    recipeContributions: contributions,
    pantryExcluded: false,
    purchased: false,
  };
}

function compareShoppingItems(left: ShoppingItem, right: ShoppingItem) {
  return (
    (categoryOrder.get(left.shoppingCategory) ?? 999) -
      (categoryOrder.get(right.shoppingCategory) ?? 999) ||
    ukrainianCollator.compare(left.displayNameUk, right.displayNameUk) ||
    left.state.localeCompare(right.state) ||
    getUnitFamily(left.normalizedUnit).localeCompare(
      getUnitFamily(right.normalizedUnit),
    )
  );
}

function compareContributions(
  left: RecipeContribution,
  right: RecipeContribution,
) {
  return (
    ukrainianCollator.compare(left.recipeTitleUk, right.recipeTitleUk) ||
    left.recipeId.localeCompare(right.recipeId) ||
    left.normalizedUnit.localeCompare(right.normalizedUnit) ||
    left.normalizedAmount - right.normalizedAmount
  );
}

function findDuplicateId(input: readonly unknown[], field = 'id') {
  const seen = new Set<string>();
  for (const item of input) {
    const id = getStringProperty(item, field)?.trim();
    if (!id) continue;
    if (seen.has(id)) return id;
    seen.add(id);
  }
  return undefined;
}

function getStringProperty(input: unknown, field: string) {
  if (typeof input !== 'object' || input === null) return undefined;
  const value = Reflect.get(input, field);
  return typeof value === 'string' ? value : undefined;
}

function calculationErrorFromZod(
  code: ConstructorParameters<typeof ShoppingCalculationError>[0]['code'],
  error: z.ZodError,
  message: string,
  details: Partial<
    Omit<
      ConstructorParameters<typeof ShoppingCalculationError>[0],
      'code' | 'message'
    >
  > = {},
) {
  const issue = error.issues[0];
  return new ShoppingCalculationError({
    code,
    message: `${message} ${issue?.message ?? ''}`.trim(),
    path: issue?.path.map(String).join('.') || details.path,
    ...details,
  });
}
