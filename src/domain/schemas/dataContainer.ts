import { z } from 'zod';

import { dietProfileCollectionSchema } from './dietProfile';
import { isoDateTimeSchema } from './primitives';
import { productDefinitionCollectionSchema } from './product';
import { recipeCollectionSchema } from './recipe';
import { selectedRecipeSchema, shoppingItemSchema } from './shopping';
import { recipeSourceCollectionSchema } from './source';

export const CURRENT_SCHEMA_VERSION = 1 as const;

export const appDataPayloadSchema = z
  .object({
    productDefinitions: productDefinitionCollectionSchema,
    sources: recipeSourceCollectionSchema,
    dietProfiles: dietProfileCollectionSchema,
    recipes: recipeCollectionSchema,
    selectedRecipes: z.array(selectedRecipeSchema),
    shoppingItems: z.array(shoppingItemSchema),
  })
  .strict();

export const appDataContainerSchema = z
  .object({
    schemaVersion: z.literal(CURRENT_SCHEMA_VERSION),
    exportedAt: isoDateTimeSchema,
    payload: appDataPayloadSchema,
  })
  .strict();
