import { z } from 'zod';

import {
  idSchema,
  ingredientStateSchema,
  selectedRecipeSchema,
} from '../schemas';
import { unitFamilies } from '../shopping/normalizeUnits';
import { CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION } from './storageKeys';

export const persistedItemMarkSchema = z
  .object({
    pantryExcluded: z.boolean(),
    purchased: z.boolean(),
  })
  .strict();

const persistedUnitFamilies = new Set<string>(unitFamilies);

export const persistedAggregationKeySchema = z.string().refine((key) => {
  const parts = key.split('\u001f');
  return (
    parts.length === 3 &&
    idSchema.safeParse(parts[0]).success &&
    ingredientStateSchema.safeParse(parts[1]).success &&
    persistedUnitFamilies.has(parts[2])
  );
}, 'Невалідний aggregation key.');

export const shoppingStoragePayloadV1Schema = z
  .object({
    selectedRecipes: z.array(selectedRecipeSchema),
    includeOptionalIngredients: z.boolean(),
    hasCalculated: z.boolean(),
    lastCalculationSignature: z.string().min(1).nullable(),
    itemMarks: z.record(persistedAggregationKeySchema, persistedItemMarkSchema),
    catalogVersion: z.string().min(1),
  })
  .strict()
  .superRefine((payload, context) => {
    if (payload.hasCalculated && !payload.lastCalculationSignature) {
      context.addIssue({
        code: 'custom',
        path: ['lastCalculationSignature'],
        message: 'Розрахований стан повинен мати signature.',
      });
    }
    if (!payload.hasCalculated && payload.lastCalculationSignature !== null) {
      context.addIssue({
        code: 'custom',
        path: ['lastCalculationSignature'],
        message: 'Нерозрахований стан не повинен мати signature.',
      });
    }
  });

export const shoppingStorageEnvelopeV1Schema = z
  .object({
    schemaVersion: z.literal(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION),
    savedAt: z.iso.datetime({ offset: true }),
    payload: shoppingStoragePayloadV1Schema,
  })
  .strict();

export const shoppingStorageEnvelopeCandidateSchema = z
  .object({
    schemaVersion: z.literal(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION),
    savedAt: z.iso.datetime({ offset: true }),
    payload: z
      .object({
        selectedRecipes: z.array(z.unknown()),
        includeOptionalIngredients: z.boolean(),
        hasCalculated: z.boolean(),
        lastCalculationSignature: z.string().min(1).nullable(),
        itemMarks: z.record(z.string(), z.unknown()),
        catalogVersion: z.string().min(1),
      })
      .strict(),
  })
  .strict();

export type PersistedItemMark = z.infer<typeof persistedItemMarkSchema>;
export type ShoppingStorageEnvelopeV1 = z.infer<
  typeof shoppingStorageEnvelopeV1Schema
>;
export type ShoppingStoragePayloadV1 = z.infer<
  typeof shoppingStoragePayloadV1Schema
>;
