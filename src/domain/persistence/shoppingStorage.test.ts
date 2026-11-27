import { describe, expect, it } from 'vitest';

import { demoRecipeFixtures } from '../../data/demo/recipeFixtures';
import { productionRecipes } from '../../data/production/recipeCatalog';
import { migrateShoppingV0ToV1 } from './migrations';
import { createShoppingCalculationSignature } from './shoppingSignature';
import {
  clearShoppingStorage,
  createShoppingStorageAdapter,
  readShoppingStorage,
  writeShoppingStorage,
  type StorageLike,
} from './shoppingStorage';
import { shoppingStorageEnvelopeV1Schema } from './shoppingStorageSchema';
import {
  CURRENT_CATALOG_VERSION,
  CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
  SHOPPING_STORAGE_KEY,
} from './storageKeys';

const recipe = demoRecipeFixtures[0];
const secondRecipe = demoRecipeFixtures[1];
const knownIds = new Set(demoRecipeFixtures.map(({ id }) => id));
const validKey = 'demo-product\u001fdry\u001fmass';

class MemoryStorage implements StorageLike {
  readonly values = new Map<string, string>();
  readCount = 0;
  writeCount = 0;
  failRead = false;
  failWrite = false;
  failClear = false;

  getItem(key: string) {
    this.readCount += 1;
    if (this.failRead) throw new DOMException('blocked', 'SecurityError');
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string) {
    this.writeCount += 1;
    if (this.failWrite) throw new DOMException('full', 'QuotaExceededError');
    this.values.set(key, value);
  }

  removeItem(key: string) {
    if (this.failClear) throw new DOMException('blocked', 'SecurityError');
    this.values.delete(key);
  }
}

function selection(recipeId = recipe.id, servings = 2) {
  return {
    recipeId,
    servings,
    selectedAt: '2026-07-13T10:00:00.000Z',
  };
}

function payload(overrides: Record<string, unknown> = {}) {
  return {
    selectedRecipes: [selection()],
    includeOptionalIngredients: true,
    hasCalculated: false,
    lastCalculationSignature: null,
    itemMarks: {
      [validKey]: { pantryExcluded: true, purchased: false },
    },
    catalogVersion: CURRENT_CATALOG_VERSION,
    ...overrides,
  };
}

function envelope(overrides: Record<string, unknown> = {}) {
  return {
    schemaVersion: CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
    savedAt: '2026-07-13T10:30:00.000Z',
    payload: payload(overrides),
  };
}

describe('shopping storage adapter', () => {
  it('returns empty state for empty storage and reads only once through adapter', () => {
    const storage = new MemoryStorage();
    const adapter = createShoppingStorageAdapter(storage);
    expect(adapter.loadOnce(knownIds).status).toBe('empty');
    expect(adapter.loadOnce(knownIds).status).toBe('empty');
    expect(storage.readCount).toBe(1);
  });

  it('writes and reads a valid v1 envelope with persisted user fields', () => {
    const storage = new MemoryStorage();
    const written = writeShoppingStorage(
      storage,
      payload() as Parameters<typeof writeShoppingStorage>[1],
      '2026-07-13T10:30:00.000Z',
    );
    expect(written.ok).toBe(true);
    const loaded = readShoppingStorage(storage, knownIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.savedAt).toBe('2026-07-13T10:30:00.000Z');
    expect(loaded.envelope.payload.selectedRecipes).toEqual([selection()]);
    expect(loaded.envelope.payload.includeOptionalIngredients).toBe(true);
    expect(loaded.envelope.payload.itemMarks[validKey]).toEqual({
      pantryExcluded: true,
      purchased: false,
    });
    expect(
      shoppingStorageEnvelopeV1Schema.safeParse(loaded.envelope).success,
    ).toBe(true);
  });

  it('restores a Batch 04 recipe and item mark after a simulated reload', () => {
    const batch04Recipe = productionRecipes.find(
      ({ id }) => id === 'recipe-chicken-sausage-meatballs-mayo',
    )!;
    const batch04Key = 'onion-yellow\u001fraw\u001fpiece';
    const storage = new MemoryStorage();
    const firstAdapter = createShoppingStorageAdapter(storage);
    expect(
      firstAdapter.save({
        selectedRecipes: [selection(batch04Recipe.id, 5)],
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-04-signature',
        itemMarks: {
          [batch04Key]: { pantryExcluded: false, purchased: true },
        },
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const reloadedAdapter = createShoppingStorageAdapter(storage);
    const loaded = reloadedAdapter.loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual([
      selection(batch04Recipe.id, 5),
    ]);
    expect(loaded.envelope.payload.itemMarks[batch04Key]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
  });

  it('restores every Batch 05 recipe and a new product mark after reload', () => {
    const batch05 = productionRecipes.slice(16, 19);
    expect(batch05).toHaveLength(3);
    const batch05Key = 'cabbage-napa\u001fraw\u001fpiece';
    const storage = new MemoryStorage();
    const firstAdapter = createShoppingStorageAdapter(storage);
    const selections = batch05.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings * 2,
      selectedAt: `2026-07-22T10:0${index}:00.000Z`,
    }));
    expect(
      firstAdapter.save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-05-signature',
        itemMarks: {
          [batch05Key]: { pantryExcluded: true, purchased: false },
        },
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.itemMarks[batch05Key]).toEqual({
      pantryExcluded: true,
      purchased: false,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      CURRENT_CATALOG_VERSION,
    );
  });

  it('restores every Batch 06 recipe and an exact spice mark after reload', () => {
    const batch06 = productionRecipes.slice(19, 23);
    expect(batch06).toHaveLength(4);
    const spiceKey = 'cayenne-pepper\u001fdry\u001fspoon';
    const storage = new MemoryStorage();
    const selections = batch06.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings * 2,
      selectedAt: `2026-07-24T10:0${index}:00.000Z`,
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-06-signature',
        itemMarks: {
          [spiceKey]: { pantryExcluded: false, purchased: true },
        },
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.itemMarks[spiceKey]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      CURRENT_CATALOG_VERSION,
    );
  });

  it('restores every Batch 09 recipe, servings, optional policy and item mark', () => {
    const batch09 = productionRecipes.slice(29, 33);
    expect(batch09).toHaveLength(4);
    const itemKey = 'blueberry-fresh-or-frozen\u001funspecified\u001fmass';
    const storage = new MemoryStorage();
    const selections = batch09.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings + index,
      selectedAt: `2026-07-24T14:0${index}:00.000Z`,
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: true,
        hasCalculated: true,
        lastCalculationSignature: 'batch-09-signature',
        itemMarks: {
          [itemKey]: { pantryExcluded: false, purchased: true },
        },
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.includeOptionalIngredients).toBe(true);
    expect(loaded.envelope.payload.itemMarks[itemKey]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      CURRENT_CATALOG_VERSION,
    );
  });

  it('restores every Batch 10 recipe while the saved Batch 09 marker becomes stale', () => {
    const batch10 = productionRecipes.slice(33, 37);
    expect(batch10).toHaveLength(4);
    const itemKey = 'salad-potatoes\u001fraw\u001fmass';
    const storage = new MemoryStorage();
    const selections = batch10.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings + index,
      selectedAt: `2026-07-25T12:0${index}:00.000Z`,
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: true,
        hasCalculated: true,
        lastCalculationSignature: 'batch-10-signature',
        itemMarks: {
          [itemKey]: { pantryExcluded: true, purchased: false },
        },
        catalogVersion: 'production-catalog-2026-07-24-batch-09',
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.includeOptionalIngredients).toBe(true);
    expect(loaded.envelope.payload.itemMarks[itemKey]).toEqual({
      pantryExcluded: true,
      purchased: false,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-24-batch-09',
    );
  });

  it('restores every Batch 11 recipe while the saved Batch 10 marker becomes stale', () => {
    const batch11 = productionRecipes.slice(37, 40);
    expect(batch11).toHaveLength(3);
    const itemKey = 'egg\u001fwhole\u001fpiece';
    const storage = new MemoryStorage();
    const selections = batch11.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings + index,
      selectedAt: `2026-07-25T15:0${index}:00.000Z`,
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-11-signature',
        itemMarks: {
          [itemKey]: { pantryExcluded: false, purchased: true },
        },
        catalogVersion: 'production-catalog-2026-07-25-batch-10',
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.schemaVersion).toBe(1);
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.itemMarks[itemKey]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-25-batch-10',
    );
  });

  it('restores the Batch 12 recipe while the saved Batch 11 marker becomes stale', () => {
    const batch12 = productionRecipes.slice(40, 41);
    expect(batch12).toHaveLength(1);
    const appleSandwiches = batch12[0];
    const itemKey = 'apple\u001fraw\u001fpiece';
    const storage = new MemoryStorage();
    const selections = [
      {
        recipeId: appleSandwiches.id,
        servings: appleSandwiches.baseServings,
        selectedAt: '2026-07-25T16:00:00.000Z',
      },
    ];
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-12-signature',
        itemMarks: {
          [itemKey]: { pantryExcluded: false, purchased: true },
        },
        catalogVersion: 'production-catalog-2026-07-25-batch-11',
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.schemaVersion).toBe(1);
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.itemMarks[itemKey]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-25-batch-11',
    );
  });

  it('preserves Batch 12 selections and marks while its saved marker becomes stale after Batch 13', () => {
    const appleSandwiches = productionRecipes[40];
    expect(appleSandwiches.id).toBe('recipe-apple-sandwiches-medlineplus');
    const itemKey = 'apple\u001fraw\u001fpiece';
    const storage = new MemoryStorage();
    const selections = [
      {
        recipeId: appleSandwiches.id,
        servings: 6,
        selectedAt: '2026-07-26T10:00:00.000Z',
      },
    ];
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: true,
        hasCalculated: true,
        lastCalculationSignature: 'batch-12-signature',
        itemMarks: {
          [itemKey]: { pantryExcluded: true, purchased: false },
        },
        catalogVersion: 'production-catalog-2026-07-25-batch-12',
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.schemaVersion).toBe(1);
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.includeOptionalIngredients).toBe(true);
    expect(loaded.envelope.payload.itemMarks[itemKey]).toEqual({
      pantryExcluded: true,
      purchased: false,
    });
    expect(loaded.envelope.payload.hasCalculated).toBe(true);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-25-batch-12',
    );
  });

  it('persists purchased marks without derived or transient data', () => {
    const storage = new MemoryStorage();
    const written = writeShoppingStorage(
      storage,
      payload({
        itemMarks: {
          [validKey]: { pantryExcluded: false, purchased: true },
        },
      }) as Parameters<typeof writeShoppingStorage>[1],
    );
    expect(written.ok).toBe(true);
    const raw = storage.values.get(SHOPPING_STORAGE_KEY) ?? '';
    expect(raw).toContain('purchased');
    expect(raw).not.toContain('ingredients');
    expect(raw).not.toContain('clipboard');
    expect(raw).not.toContain('errorMessage');
    expect(raw).not.toContain('recipeContributions');
  });

  it('handles invalid JSON and structurally invalid v1 data', () => {
    const storage = new MemoryStorage();
    storage.values.set(SHOPPING_STORAGE_KEY, '{broken');
    expect(readShoppingStorage(storage, knownIds)).toMatchObject({
      status: 'blocked',
      error: { code: 'invalid_json' },
    });
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(envelope({ includeOptionalIngredients: 'yes' })),
    );
    expect(readShoppingStorage(storage, knownIds)).toMatchObject({
      status: 'blocked',
      error: { code: 'invalid_envelope' },
    });
  });

  it('blocks future and unsupported older versions without writing', () => {
    const storage = new MemoryStorage();
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify({ ...envelope(), schemaVersion: 2 }),
    );
    expect(readShoppingStorage(storage, knownIds)).toMatchObject({
      status: 'blocked',
      error: { code: 'future_version' },
    });
    expect(storage.writeCount).toBe(0);
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify({ ...envelope(), schemaVersion: -1 }),
    );
    expect(readShoppingStorage(storage, knownIds)).toMatchObject({
      status: 'blocked',
      error: { code: 'unsupported_legacy_version' },
    });
  });

  it('migrates v0 to v1 without mutating input and preserves compatible marks', () => {
    const legacy = {
      schemaVersion: 0,
      savedAt: '2026-07-13T10:30:00.000Z',
      payload: {
        selectedRecipes: [selection()],
        includeOptionalIngredients: true,
        hasCalculated: false,
        calculationSignature: null,
        pantryKeys: [validKey],
        purchasedKeys: [],
        catalogVersion: CURRENT_CATALOG_VERSION,
      },
    };
    const snapshot = structuredClone(legacy);
    const migrated = migrateShoppingV0ToV1(legacy);
    expect(legacy).toEqual(snapshot);
    expect(migrated.envelope.schemaVersion).toBe(1);
    expect(migrated.envelope.payload.selectedRecipes).toEqual([selection()]);
    expect(migrated.envelope.payload.itemMarks[validKey]?.pantryExcluded).toBe(
      true,
    );

    const storage = new MemoryStorage();
    storage.values.set(SHOPPING_STORAGE_KEY, JSON.stringify(legacy));
    expect(readShoppingStorage(storage, knownIds)).toMatchObject({
      status: 'loaded',
      migrated: true,
    });
  });

  it('drops invalid servings, unknown and duplicate recipes with warnings', () => {
    const storage = new MemoryStorage();
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(
        envelope({
          selectedRecipes: [
            selection(),
            selection(recipe.id, 5),
            selection('removed-recipe'),
            selection(secondRecipe.id, 0),
          ],
        }),
      ),
    );
    const loaded = readShoppingStorage(storage, knownIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual([selection()]);
    expect(loaded.warnings.join(' ')).toMatch(
      /Дубльований|більше не існує|невалідну/,
    );
  });

  it('drops invalid aggregation keys and resolves conflicting marks as purchased', () => {
    const storage = new MemoryStorage();
    storage.values.set(
      SHOPPING_STORAGE_KEY,
      JSON.stringify(
        envelope({
          itemMarks: {
            bad: { pantryExcluded: true, purchased: false },
            [validKey]: { pantryExcluded: true, purchased: true },
          },
        }),
      ),
    );
    const loaded = readShoppingStorage(storage, knownIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.itemMarks).toEqual({
      [validKey]: { pantryExcluded: false, purchased: true },
    });
    expect(loaded.warnings).toHaveLength(2);
  });

  it('handles read, write and clear errors', () => {
    const storage = new MemoryStorage();
    storage.failRead = true;
    expect(readShoppingStorage(storage, knownIds)).toMatchObject({
      status: 'blocked',
      error: { code: 'read_failed' },
    });
    storage.failRead = false;
    storage.failWrite = true;
    expect(
      writeShoppingStorage(
        storage,
        payload() as Parameters<typeof writeShoppingStorage>[1],
      ),
    ).toMatchObject({ ok: false, error: { code: 'write_failed' } });
    storage.failWrite = false;
    storage.failClear = true;
    expect(clearShoppingStorage(storage)).toMatchObject({
      ok: false,
      error: { code: 'clear_failed' },
    });
    expect(readShoppingStorage(null, knownIds)).toMatchObject({
      status: 'blocked',
      error: { code: 'unavailable' },
    });
  });

  it('reset removes only the namespaced DIETA26 key', () => {
    const storage = new MemoryStorage();
    storage.values.set(SHOPPING_STORAGE_KEY, JSON.stringify(envelope()));
    storage.values.set('another.application', 'keep');
    expect(clearShoppingStorage(storage)).toEqual({ ok: true });
    expect(storage.values.has(SHOPPING_STORAGE_KEY)).toBe(false);
    expect(storage.values.get('another.application')).toBe('keep');
  });
});

describe('shopping calculation signature', () => {
  const base = {
    selectedRecipes: [selection(), selection(secondRecipe.id, 3)],
    includeOptionalIngredients: false,
    catalogVersion: CURRENT_CATALOG_VERSION,
  };

  it('is stable when selection order changes', () => {
    expect(createShoppingCalculationSignature(base)).toBe(
      createShoppingCalculationSignature({
        ...base,
        selectedRecipes: [...base.selectedRecipes].reverse(),
      }),
    );
  });

  it('changes with servings, optional policy and catalog version', () => {
    const signature = createShoppingCalculationSignature(base);
    expect(
      createShoppingCalculationSignature({
        ...base,
        selectedRecipes: [
          selection(recipe.id, 7),
          selection(secondRecipe.id, 3),
        ],
      }),
    ).not.toBe(signature);
    expect(
      createShoppingCalculationSignature({
        ...base,
        includeOptionalIngredients: true,
      }),
    ).not.toBe(signature);
    expect(
      createShoppingCalculationSignature({ ...base, catalogVersion: 'next' }),
    ).not.toBe(signature);
  });
});

describe('production Batch 21 persistence marker', () => {
  const batch21 = productionRecipes.slice(57, 59);

  it('hydrates both new selections with the current marker after reload', () => {
    expect(batch21).toHaveLength(2);
    const storage = new MemoryStorage();
    const selections = batch21.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings * 2,
      selectedAt: '2026-07-29T12:1' + index + ':00.000Z',
    }));
    const itemKey = 'rice-long-grain-white-dry\u001fdry\u001fvolume';
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-21-signature',
        itemMarks: {
          [itemKey]: { pantryExcluded: false, purchased: true },
        },
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.itemMarks[itemKey]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });

  it('preserves user data while the saved Batch 20 marker is detected as stale', () => {
    const storage = new MemoryStorage();
    const selections = batch21.map((item) =>
      selection(item.id, item.baseServings),
    );
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: false,
        lastCalculationSignature: null,
        itemMarks: {},
        catalogVersion: 'production-catalog-2026-07-29-batch-20',
      }).ok,
    ).toBe(true);

    const loaded = createShoppingStorageAdapter(storage).loadOnce(
      new Set(productionRecipes.map(({ id }) => id)),
    );
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-29-batch-20',
    );
    expect(loaded.envelope.payload.catalogVersion).not.toBe(
      CURRENT_CATALOG_VERSION,
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });
});

describe('production Batch 22 persistence marker', () => {
  const batch22 = productionRecipes.slice(59, 65);
  const knownProductionIds = new Set(productionRecipes.map(({ id }) => id));

  it('hydrates all six new selections and valid current selections after reload', () => {
    expect(batch22).toHaveLength(6);
    const storage = new MemoryStorage();
    const selections = [productionRecipes[0], ...batch22].map(
      (item, index) => ({
        recipeId: item.id,
        servings: item.baseServings,
        selectedAt: new Date(Date.UTC(2026, 6, 30, 10, 0, index)).toISOString(),
      }),
    );
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-22-signature',
        itemMarks: {},
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const loaded =
      createShoppingStorageAdapter(storage).loadOnce(knownProductionIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });

  it('detects saved Batch 21 marker as stale without losing recoverable selections', () => {
    const storage = new MemoryStorage();
    const selections = batch22.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings * 2,
      selectedAt: new Date(Date.UTC(2026, 6, 30, 11, 0, index)).toISOString(),
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: false,
        lastCalculationSignature: null,
        itemMarks: {},
        catalogVersion: 'production-catalog-2026-07-29-batch-21',
      }).ok,
    ).toBe(true);

    const loaded =
      createShoppingStorageAdapter(storage).loadOnce(knownProductionIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-29-batch-21',
    );
    expect(loaded.envelope.payload.catalogVersion).not.toBe(
      CURRENT_CATALOG_VERSION,
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });

  it('persists only selections and user state, never recipes, products or computed quantities', () => {
    const storage = new MemoryStorage();
    const selected = batch22[0];
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: [
          {
            recipeId: selected.id,
            servings: selected.baseServings,
            selectedAt: '2026-07-30T12:00:00.000Z',
          },
        ],
        includeOptionalIngredients: false,
        hasCalculated: false,
        lastCalculationSignature: null,
        itemMarks: {},
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);
    const raw = storage.values.get(SHOPPING_STORAGE_KEY) ?? '';
    const parsed = JSON.parse(raw);
    expect(parsed.payload.selectedRecipes).toEqual([
      {
        recipeId: selected.id,
        servings: selected.baseServings,
        selectedAt: '2026-07-30T12:00:00.000Z',
      },
    ]);
    expect(raw).not.toContain('ingredients');
    expect(raw).not.toContain('productDefinitions');
    expect(raw).not.toContain('shoppingItems');
    expect(raw).not.toContain('exactAmount');
    expect(Object.keys(parsed.payload).sort()).toEqual([
      'catalogVersion',
      'hasCalculated',
      'includeOptionalIngredients',
      'itemMarks',
      'lastCalculationSignature',
      'selectedRecipes',
    ]);
  });
});
describe('production Batch 23 persistence marker', () => {
  const batch23 = productionRecipes.slice(65, 69);
  const knownProductionIds = new Set(productionRecipes.map(({ id }) => id));

  it('hydrates all four new selections and current Batch 23 marker after reload', () => {
    expect(batch23).toHaveLength(4);
    const storage = new MemoryStorage();
    const selections = batch23.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings,
      selectedAt: new Date(Date.UTC(2026, 6, 30, 15, 0, index)).toISOString(),
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: true,
        hasCalculated: false,
        lastCalculationSignature: null,
        itemMarks: {},
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);

    const loaded =
      createShoppingStorageAdapter(storage).loadOnce(knownProductionIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });

  it('treats saved Batch 22 marker as stale while keeping all recoverable selections', () => {
    const storage = new MemoryStorage();
    const selections = batch23.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings * 2,
      selectedAt: new Date(Date.UTC(2026, 6, 30, 16, 0, index)).toISOString(),
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-22-calculation-signature',
        itemMarks: {},
        catalogVersion: 'production-catalog-2026-07-30-batch-22',
      }).ok,
    ).toBe(true);

    const loaded =
      createShoppingStorageAdapter(storage).loadOnce(knownProductionIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-30-batch-22',
    );
    expect(loaded.envelope.payload.catalogVersion).not.toBe(
      CURRENT_CATALOG_VERSION,
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });

  it('persists only the four selections and user state, never catalog or computed data', () => {
    const storage = new MemoryStorage();
    const selections = batch23.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings,
      selectedAt: new Date(Date.UTC(2026, 6, 30, 17, 0, index)).toISOString(),
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: false,
        lastCalculationSignature: null,
        itemMarks: {},
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);
    const raw = storage.values.get(SHOPPING_STORAGE_KEY) ?? '';
    const parsed = JSON.parse(raw);
    expect(parsed.payload.selectedRecipes).toEqual(selections);
    expect(raw).not.toContain('ingredients');
    expect(raw).not.toContain('productDefinitions');
    expect(raw).not.toContain('shoppingItems');
    expect(raw).not.toContain('exactAmount');
    expect(Object.keys(parsed.payload).sort()).toEqual([
      'catalogVersion',
      'hasCalculated',
      'includeOptionalIngredients',
      'itemMarks',
      'lastCalculationSignature',
      'selectedRecipes',
    ]);
  });
});

describe('production Batch 24 persistence marker', () => {
  const batch24 = productionRecipes.slice(69, 74);
  const knownProductionIds = new Set(productionRecipes.map(({ id }) => id));

  it('hydrates all five new selections with marker Batch 24 after reload', () => {
    expect(batch24).toHaveLength(5);
    const storage = new MemoryStorage();
    const selections = batch24.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings,
      selectedAt: new Date(Date.UTC(2026, 6, 30, 17, 0, index)).toISOString(),
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: false,
        hasCalculated: true,
        lastCalculationSignature: 'batch-24-signature',
        itemMarks: {},
        catalogVersion: CURRENT_CATALOG_VERSION,
      }).ok,
    ).toBe(true);
    const loaded =
      createShoppingStorageAdapter(storage).loadOnce(knownProductionIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(loaded.envelope.schemaVersion).toBe(1);
  });

  it('treats saved Batch 23 marker as stale without losing recoverable selections', () => {
    const storage = new MemoryStorage();
    const selections = batch24.map((item, index) => ({
      recipeId: item.id,
      servings: item.baseServings * 2,
      selectedAt: new Date(Date.UTC(2026, 6, 30, 18, 0, index)).toISOString(),
    }));
    expect(
      createShoppingStorageAdapter(storage).save({
        selectedRecipes: selections,
        includeOptionalIngredients: true,
        hasCalculated: true,
        lastCalculationSignature: 'batch-23-signature',
        itemMarks: {},
        catalogVersion: 'production-catalog-2026-07-30-batch-23',
      }).ok,
    ).toBe(true);
    const loaded =
      createShoppingStorageAdapter(storage).loadOnce(knownProductionIds);
    expect(loaded.status).toBe('loaded');
    if (loaded.status !== 'loaded') return;
    expect(loaded.envelope.payload.selectedRecipes).toEqual(selections);
    expect(loaded.envelope.payload.catalogVersion).toBe(
      'production-catalog-2026-07-30-batch-23',
    );
    expect(loaded.envelope.payload.catalogVersion).not.toBe(
      CURRENT_CATALOG_VERSION,
    );
  });
});

it.each([
  { pantryExcluded: true, purchased: false },
  { pantryExcluded: false, purchased: true },
])('preserves cup marks and subsequent edits across restart: %j', (mark) => {
  const storage = new MemoryStorage();
  const cupKey = 'banana-ripe-mashed\u001fraw\u001fcup';
  const saved = payload({ itemMarks: { [cupKey]: mark } }) as Parameters<
    typeof writeShoppingStorage
  >[1];
  expect(writeShoppingStorage(storage, saved).ok).toBe(true);
  const restarted = createShoppingStorageAdapter(storage).loadOnce(knownIds);
  expect(restarted.status).toBe('loaded');
  if (restarted.status !== 'loaded') return;
  expect(restarted.envelope.payload.itemMarks[cupKey]).toEqual(mark);
  expect(
    writeShoppingStorage(storage, {
      ...restarted.envelope.payload,
      selectedRecipes: [selection(recipe.id, 3)],
    }).ok,
  ).toBe(true);
  const edited = createShoppingStorageAdapter(storage).loadOnce(knownIds);
  expect(edited.status).toBe('loaded');
  if (edited.status !== 'loaded') return;
  expect(edited.envelope.payload.selectedRecipes[0].servings).toBe(3);
  expect(edited.envelope.payload.itemMarks[cupKey]).toEqual(mark);
});
