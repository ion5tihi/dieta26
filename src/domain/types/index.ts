import { z } from 'zod';

import {
  appDataContainerSchema,
  appDataPayloadSchema,
  dietCompatibilitySchema,
  dietProfileCollectionSchema,
  dietProfileSchema,
  ingredientSchema,
  productDefinitionCollectionSchema,
  productDefinitionSchema,
  recipeAdaptationSchema,
  recipeCollectionSchema,
  recipeContributionSchema,
  recipeSourceCollectionSchema,
  recipeSchema,
  recipeSourceSchema,
  selectedRecipeSchema,
  shoppingItemSchema,
} from '../schemas';

export type AppDataContainer = z.infer<typeof appDataContainerSchema>;
export type AppDataPayload = z.infer<typeof appDataPayloadSchema>;
export type DietCompatibility = z.infer<typeof dietCompatibilitySchema>;
export type DietProfile = z.infer<typeof dietProfileSchema>;
export type DietProfileCollection = z.infer<typeof dietProfileCollectionSchema>;
export type Ingredient = z.infer<typeof ingredientSchema>;
export type ProductDefinition = z.infer<typeof productDefinitionSchema>;
export type ProductDefinitionCollection = z.infer<
  typeof productDefinitionCollectionSchema
>;
export type Recipe = z.infer<typeof recipeSchema>;
export type RecipeAdaptation = z.infer<typeof recipeAdaptationSchema>;
export type RecipeCollection = z.infer<typeof recipeCollectionSchema>;
export type RecipeContribution = z.infer<typeof recipeContributionSchema>;
export type RecipeSource = z.infer<typeof recipeSourceSchema>;
export type RecipeSourceCollection = z.infer<
  typeof recipeSourceCollectionSchema
>;
export type SelectedRecipe = z.infer<typeof selectedRecipeSchema>;
export type ShoppingItem = z.infer<typeof shoppingItemSchema>;
