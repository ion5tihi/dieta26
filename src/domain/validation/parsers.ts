import { z } from 'zod';

import {
  appDataContainerSchema,
  dietProfileCollectionSchema,
  dietProfileSchema,
  productDefinitionCollectionSchema,
  productDefinitionSchema,
  recipeCollectionSchema,
  recipeSchema,
  recipeSourceCollectionSchema,
  recipeSourceSchema,
  selectedRecipeSchema,
  shoppingItemSchema,
} from '../schemas';
import type {
  AppDataContainer,
  DietProfile,
  DietProfileCollection,
  ProductDefinition,
  ProductDefinitionCollection,
  Recipe,
  RecipeCollection,
  RecipeSource,
  RecipeSourceCollection,
  SelectedRecipe,
  ShoppingItem,
} from '../types';
import { DomainValidationError, normalizeZodError } from './errors';

export type DomainParseResult<T> =
  { success: true; data: T } | { success: false; error: DomainValidationError };

export function parseRecipe(input: unknown): Recipe {
  return parseWithSchema(recipeSchema, input, 'рецепт');
}

export function safeParseRecipe(input: unknown): DomainParseResult<Recipe> {
  return safeParseWithSchema(recipeSchema, input, 'рецепт');
}

export function parseDietProfile(input: unknown): DietProfile {
  return parseWithSchema(dietProfileSchema, input, 'дієтичний профіль');
}

export function parseProductDefinition(input: unknown): ProductDefinition {
  return parseWithSchema(productDefinitionSchema, input, 'продукт');
}

export function parseProductDefinitionCollection(
  input: unknown,
): ProductDefinitionCollection {
  return parseWithSchema(
    productDefinitionCollectionSchema,
    input,
    'колекцію продуктів',
  );
}

export function parseRecipeSource(input: unknown): RecipeSource {
  return parseWithSchema(recipeSourceSchema, input, 'джерело рецепта');
}

export function parseRecipeSourceCollection(
  input: unknown,
): RecipeSourceCollection {
  return parseWithSchema(
    recipeSourceCollectionSchema,
    input,
    'колекцію джерел',
  );
}

export function parseRecipeCollection(input: unknown): RecipeCollection {
  return parseWithSchema(recipeCollectionSchema, input, 'колекцію рецептів');
}

export function parseDietProfileCollection(
  input: unknown,
): DietProfileCollection {
  return parseWithSchema(
    dietProfileCollectionSchema,
    input,
    'колекцію дієтичних профілів',
  );
}

export function parseSelectedRecipe(input: unknown): SelectedRecipe {
  return parseWithSchema(selectedRecipeSchema, input, 'обраний рецепт');
}

export function parseShoppingItem(input: unknown): ShoppingItem {
  return parseWithSchema(shoppingItemSchema, input, 'позицію закупівель');
}

export function parseAppDataContainer(input: unknown): AppDataContainer {
  return parseWithSchema(appDataContainerSchema, input, 'контейнер даних');
}

export function safeParseAppDataContainer(
  input: unknown,
): DomainParseResult<AppDataContainer> {
  return safeParseWithSchema(appDataContainerSchema, input, 'контейнер даних');
}

function parseWithSchema<T>(
  schema: z.ZodType<T>,
  input: unknown,
  context: string,
) {
  const result = safeParseWithSchema(schema, input, context);

  if (!result.success) {
    throw result.error;
  }

  return result.data;
}

function safeParseWithSchema<T>(
  schema: z.ZodType<T>,
  input: unknown,
  context: string,
): DomainParseResult<T> {
  const result = schema.safeParse(input);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return {
    success: false,
    error: normalizeZodError(context, result.error, input),
  };
}
