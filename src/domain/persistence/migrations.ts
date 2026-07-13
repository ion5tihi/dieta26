import { z } from 'zod';

import { selectedRecipeSchema } from '../schemas';
import {
  shoppingStorageEnvelopeV1Schema,
  type PersistedItemMark,
  type ShoppingStorageEnvelopeV1,
} from './shoppingStorageSchema';
import {
  CURRENT_CATALOG_VERSION,
  CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
} from './storageKeys';

export const legacyShoppingStorageEnvelopeV0Schema = z
  .object({
    schemaVersion: z.literal(0),
    savedAt: z.iso.datetime({ offset: true }),
    payload: z
      .object({
        selectedRecipes: z.array(z.unknown()),
        includeOptionalIngredients: z.boolean().optional().default(false),
        hasCalculated: z.boolean().optional().default(false),
        calculationSignature: z
          .string()
          .min(1)
          .nullable()
          .optional()
          .default(null),
        pantryKeys: z.array(z.string()).optional().default([]),
        purchasedKeys: z.array(z.string()).optional().default([]),
        catalogVersion: z
          .string()
          .min(1)
          .optional()
          .default(CURRENT_CATALOG_VERSION),
      })
      .strict(),
  })
  .strict();

export type MigrationResult = {
  envelope: ShoppingStorageEnvelopeV1;
  warnings: string[];
};

export function migrateShoppingV0ToV1(input: unknown): MigrationResult {
  const legacy = legacyShoppingStorageEnvelopeV0Schema.parse(input);
  const warnings: string[] = [];
  const selectedRecipes = [];
  const seenRecipeIds = new Set<string>();

  for (const candidate of legacy.payload.selectedRecipes) {
    const parsed = selectedRecipeSchema.safeParse(candidate);
    if (!parsed.success) {
      warnings.push(
        'Один тестовий legacy-вибір відкинуто через невалідні дані.',
      );
      continue;
    }
    if (seenRecipeIds.has(parsed.data.recipeId)) {
      warnings.push(
        `Дубльований рецепт «${parsed.data.recipeId}» відкинуто під час міграції.`,
      );
      continue;
    }
    seenRecipeIds.add(parsed.data.recipeId);
    selectedRecipes.push(parsed.data);
  }

  const itemMarks: Record<string, PersistedItemMark> = {};
  for (const key of legacy.payload.pantryKeys) {
    if (!key) {
      warnings.push('Порожній pantry key відкинуто під час міграції.');
      continue;
    }
    itemMarks[key] = { pantryExcluded: true, purchased: false };
  }
  for (const key of legacy.payload.purchasedKeys) {
    if (!key) {
      warnings.push('Порожній purchased key відкинуто під час міграції.');
      continue;
    }
    if (itemMarks[key]?.pantryExcluded) {
      warnings.push(
        `Конфлікт позначок «${key}» вирішено на користь purchased.`,
      );
    }
    itemMarks[key] = { pantryExcluded: false, purchased: true };
  }

  const hasCalculated =
    legacy.payload.hasCalculated &&
    Boolean(legacy.payload.calculationSignature);
  if (legacy.payload.hasCalculated && !hasCalculated) {
    warnings.push('Legacy-ознаку розрахунку скинуто через відсутню signature.');
  }

  const envelope = shoppingStorageEnvelopeV1Schema.parse({
    schemaVersion: CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
    savedAt: legacy.savedAt,
    payload: {
      selectedRecipes,
      includeOptionalIngredients: legacy.payload.includeOptionalIngredients,
      hasCalculated,
      lastCalculationSignature: hasCalculated
        ? legacy.payload.calculationSignature
        : null,
      itemMarks,
      catalogVersion: legacy.payload.catalogVersion,
    },
  });

  return { envelope, warnings };
}
