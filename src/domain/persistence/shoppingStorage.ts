import { selectedRecipeSchema } from '../schemas';
import { migrateShoppingV0ToV1 } from './migrations';
import {
  persistedItemMarkSchema,
  persistedAggregationKeySchema,
  shoppingStorageEnvelopeCandidateSchema,
  shoppingStorageEnvelopeV1Schema,
  type PersistedItemMark,
  type ShoppingStorageEnvelopeV1,
  type ShoppingStoragePayloadV1,
} from './shoppingStorageSchema';
import { ShoppingStorageError } from './storageErrors';
import {
  CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
  SHOPPING_STORAGE_KEY,
} from './storageKeys';

export type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export type ShoppingStorageLoadResult =
  | { status: 'empty'; warnings: []; migrated: false }
  | {
      status: 'loaded';
      envelope: ShoppingStorageEnvelopeV1;
      warnings: string[];
      migrated: boolean;
    }
  | {
      status: 'blocked';
      error: ShoppingStorageError;
      warnings: string[];
      migrated: false;
    };

export type ShoppingStorageWriteResult =
  | { ok: true; envelope: ShoppingStorageEnvelopeV1 }
  | { ok: false; error: ShoppingStorageError };

export type ShoppingStorageClearResult =
  { ok: true } | { ok: false; error: ShoppingStorageError };

export type ShoppingStorageAdapter = {
  loadOnce: (knownRecipeIds: ReadonlySet<string>) => ShoppingStorageLoadResult;
  save: (
    payload: ShoppingStoragePayloadV1,
    savedAt?: string,
  ) => ShoppingStorageWriteResult;
  clear: () => ShoppingStorageClearResult;
  resetCache: () => void;
};

export function createShoppingStorageAdapter(
  storage: StorageLike | null,
): ShoppingStorageAdapter {
  let cached: ShoppingStorageLoadResult | undefined;

  return {
    loadOnce(knownRecipeIds) {
      cached ??= readShoppingStorage(storage, knownRecipeIds);
      return cached;
    },
    save(payload, savedAt = new Date().toISOString()) {
      const result = writeShoppingStorage(storage, payload, savedAt);
      if (result.ok) {
        cached = {
          status: 'loaded',
          envelope: result.envelope,
          warnings: [],
          migrated: false,
        };
      }
      return result;
    },
    clear() {
      const result = clearShoppingStorage(storage);
      if (result.ok) {
        cached = { status: 'empty', warnings: [], migrated: false };
      }
      return result;
    },
    resetCache() {
      cached = undefined;
    },
  };
}

export function createBrowserShoppingStorageAdapter() {
  try {
    return createShoppingStorageAdapter(window.localStorage);
  } catch {
    return createShoppingStorageAdapter(null);
  }
}

export function readShoppingStorage(
  storage: StorageLike | null,
  knownRecipeIds: ReadonlySet<string>,
): ShoppingStorageLoadResult {
  if (!storage) {
    return blocked(
      'unavailable',
      'Локальне сховище недоступне. Зміни працюватимуть лише в цій вкладці.',
    );
  }

  let raw: string | null;
  try {
    raw = storage.getItem(SHOPPING_STORAGE_KEY);
  } catch {
    return blocked(
      'read_failed',
      'Не вдалося прочитати локальні дані на цьому пристрої.',
    );
  }
  if (raw === null) return { status: 'empty', warnings: [], migrated: false };

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return blocked(
      'invalid_json',
      'Збережені локальні дані пошкоджені. Їх можна явно очистити в налаштуваннях.',
    );
  }

  const schemaVersion = getSchemaVersion(input);
  if (schemaVersion === undefined) {
    return blocked(
      'invalid_envelope',
      'Збережені локальні дані мають неправильний формат.',
    );
  }
  if (schemaVersion > CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION) {
    return blocked(
      'future_version',
      'Збережені дані створені новішою версією застосунку',
    );
  }
  if (
    schemaVersion < 0 ||
    schemaVersion < CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION - 1
  ) {
    return blocked(
      'unsupported_legacy_version',
      'Версія збережених даних більше не підтримується.',
    );
  }

  try {
    if (schemaVersion === 0) {
      const migrated = migrateShoppingV0ToV1(input);
      const normalized = normalizeEnvelope(migrated.envelope, knownRecipeIds);
      return {
        status: 'loaded',
        envelope: normalized.envelope,
        warnings: [...migrated.warnings, ...normalized.warnings],
        migrated: true,
      };
    }

    const candidate = shoppingStorageEnvelopeCandidateSchema.parse(input);
    const normalized = normalizeEnvelope(candidate, knownRecipeIds);
    return {
      status: 'loaded',
      envelope: normalized.envelope,
      warnings: normalized.warnings,
      migrated: false,
    };
  } catch {
    return blocked(
      'invalid_envelope',
      'Збережені локальні дані не пройшли перевірку формату.',
    );
  }
}

export function writeShoppingStorage(
  storage: StorageLike | null,
  payload: ShoppingStoragePayloadV1,
  savedAt = new Date().toISOString(),
): ShoppingStorageWriteResult {
  if (!storage) {
    return {
      ok: false,
      error: new ShoppingStorageError(
        'unavailable',
        'Локальне сховище недоступне.',
      ),
    };
  }

  let envelope: ShoppingStorageEnvelopeV1;
  try {
    envelope = shoppingStorageEnvelopeV1Schema.parse({
      schemaVersion: CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
      savedAt,
      payload,
    });
  } catch {
    return {
      ok: false,
      error: new ShoppingStorageError(
        'invalid_envelope',
        'Дані не пройшли перевірку перед збереженням.',
      ),
    };
  }

  try {
    storage.setItem(SHOPPING_STORAGE_KEY, JSON.stringify(envelope));
    return { ok: true, envelope };
  } catch {
    return {
      ok: false,
      error: new ShoppingStorageError(
        'write_failed',
        'Не вдалося зберегти зміни на цьому пристрої',
      ),
    };
  }
}

export function clearShoppingStorage(
  storage: StorageLike | null,
): ShoppingStorageClearResult {
  if (!storage) {
    return {
      ok: false,
      error: new ShoppingStorageError(
        'unavailable',
        'Локальне сховище недоступне.',
      ),
    };
  }
  try {
    storage.removeItem(SHOPPING_STORAGE_KEY);
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: new ShoppingStorageError(
        'clear_failed',
        'Не вдалося очистити локальні дані.',
      ),
    };
  }
}

function normalizeEnvelope(
  candidate: {
    schemaVersion: 1;
    savedAt: string;
    payload: {
      selectedRecipes: unknown[];
      includeOptionalIngredients: boolean;
      hasCalculated: boolean;
      lastCalculationSignature: string | null;
      itemMarks: Record<string, unknown>;
      catalogVersion: string;
    };
  },
  knownRecipeIds: ReadonlySet<string>,
) {
  const warnings: string[] = [];
  const selectedRecipes = [];
  const seenRecipeIds = new Set<string>();

  for (const input of candidate.payload.selectedRecipes) {
    const parsed = selectedRecipeSchema.safeParse(input);
    if (!parsed.success) {
      warnings.push(
        'Один вибір рецепта відкинуто через невалідну кількість порцій.',
      );
      continue;
    }
    if (!knownRecipeIds.has(parsed.data.recipeId)) {
      warnings.push(
        `Рецепт «${parsed.data.recipeId}» більше не існує й не був відновлений.`,
      );
      continue;
    }
    if (seenRecipeIds.has(parsed.data.recipeId)) {
      warnings.push(`Дубльований рецепт «${parsed.data.recipeId}» відкинуто.`);
      continue;
    }
    seenRecipeIds.add(parsed.data.recipeId);
    selectedRecipes.push(parsed.data);
  }

  const itemMarks: Record<string, PersistedItemMark> = {};
  for (const [key, input] of Object.entries(candidate.payload.itemMarks)) {
    if (!persistedAggregationKeySchema.safeParse(key).success) {
      warnings.push('Невалідну позначку продукту відкинуто.');
      continue;
    }
    const parsed = persistedItemMarkSchema.safeParse(input);
    if (!parsed.success) {
      warnings.push(`Позначку «${key}» відкинуто через невалідні дані.`);
      continue;
    }
    if (parsed.data.pantryExcluded && parsed.data.purchased) {
      warnings.push(
        `Конфлікт позначок «${key}» вирішено на користь purchased.`,
      );
      itemMarks[key] = { pantryExcluded: false, purchased: true };
    } else if (parsed.data.pantryExcluded || parsed.data.purchased) {
      itemMarks[key] = parsed.data;
    }
  }

  const envelope = shoppingStorageEnvelopeV1Schema.parse({
    schemaVersion: CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
    savedAt: candidate.savedAt,
    payload: {
      ...candidate.payload,
      selectedRecipes,
      itemMarks,
    },
  });
  return { envelope, warnings };
}

function getSchemaVersion(input: unknown) {
  if (typeof input !== 'object' || input === null) return undefined;
  const version = Reflect.get(input, 'schemaVersion');
  return Number.isInteger(version) ? (version as number) : undefined;
}

function blocked(
  code: ConstructorParameters<typeof ShoppingStorageError>[0],
  message: string,
): ShoppingStorageLoadResult {
  return {
    status: 'blocked',
    error: new ShoppingStorageError(code, message),
    warnings: [],
    migrated: false,
  };
}
