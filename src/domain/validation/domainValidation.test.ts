import { describe, expect, it } from 'vitest';

import {
  testProductDefinition,
  testSelectedRecipe,
  testShoppingItem,
  validAdaptedTestRecipe,
  validAppDataContainer,
  testDietProfile,
  validTestRecipe,
  testRecipeSource,
} from '../../data/fixtures/domainTestFixtures';
import {
  parseAppDataContainer,
  parseDietProfile,
  parseProductDefinition,
  parseRecipe,
  parseRecipeCollection,
  parseRecipeSource,
  parseRecipeSourceCollection,
  parseSelectedRecipe,
  parseShoppingItem,
  safeParseRecipe,
} from './parsers';

describe('domain runtime validation', () => {
  it('accepts a valid test recipe', () => {
    expect(parseRecipe(validTestRecipe)).toEqual(validTestRecipe);
  });

  it('rejects a negative ingredient amount', () => {
    const result = safeParseRecipe({
      ...validTestRecipe,
      ingredients: [{ ...validTestRecipe.ingredients[0], amount: -1 }],
    });

    expect(result.success).toBe(false);

    if (result.success) {
      throw new Error('Expected recipe validation to fail.');
    }

    expect(result.error.issues[0]).toMatchObject({
      path: 'ingredients.0.amount',
      itemId: 'test-oat-porridge',
    });
  });

  it('rejects zero servings', () => {
    expect(() => parseRecipe({ ...validTestRecipe, baseServings: 0 })).toThrow(
      /baseServings/,
    );
  });

  it('rejects the unknown gram unit', () => {
    expect(() =>
      parseRecipe({
        ...validTestRecipe,
        ingredients: [{ ...validTestRecipe.ingredients[0], unit: 'gram' }],
      }),
    ).toThrow(/ingredients\.0\.unit/);
  });

  it('rejects an HTTP source URL', () => {
    expect(() =>
      parseRecipeSource({
        id: 'test-source',
        title: 'Тестове джерело',
        publisher: 'Example',
        url: 'http://example.com/source',
        sourceType: 'culinary',
        accessedAt: '2026-07-13',
      }),
    ).toThrow(/url/);
  });

  it('rejects a recipe without source IDs', () => {
    expect(() => parseRecipe({ ...validTestRecipe, sourceIds: [] })).toThrow(
      /sourceIds/,
    );
  });

  it('rejects an adapted recipe without adaptations', () => {
    expect(() =>
      parseRecipe({
        ...validTestRecipe,
        originStatus: 'adapted',
        adaptations: [],
      }),
    ).toThrow(/adaptations/);
  });

  it('accepts compatible_with_adaptation with a related adaptation', () => {
    expect(parseRecipe(validAdaptedTestRecipe)).toEqual(validAdaptedTestRecipe);
  });

  it('rejects compatible_with_adaptation without a related adaptation', () => {
    expect(() =>
      parseRecipe({
        ...validAdaptedTestRecipe,
        adaptations: [
          {
            ...validAdaptedTestRecipe.adaptations[0],
            relatedDietIds: ['other-test-diet'],
          },
        ],
      }),
    ).toThrow(/compatible_with_adaptation/);
  });

  it('rejects an approved recipe with unconfirmed compatibility', () => {
    expect(() =>
      parseRecipe({
        ...validTestRecipe,
        reviewStatus: 'approved',
        dietCompatibility: [
          { ...validTestRecipe.dietCompatibility[0], sourceIds: [] },
        ],
      }),
    ).toThrow(/sourceIds/);
  });

  it('rejects an empty ingredient list', () => {
    expect(() => parseRecipe({ ...validTestRecipe, ingredients: [] })).toThrow(
      /ingredients/,
    );
  });

  it('rejects an empty cooking step', () => {
    expect(() => parseRecipe({ ...validTestRecipe, stepsUk: [''] })).toThrow(
      /stepsUk\.0/,
    );
  });

  it('rejects unknown fields through strict schemas', () => {
    expect(() =>
      parseRecipe({ ...validTestRecipe, hiddenField: true }),
    ).toThrow(/невідомі поля/);
  });

  it('rejects a collection with duplicated recipe IDs', () => {
    expect(() =>
      parseRecipeCollection([
        validTestRecipe,
        { ...validAdaptedTestRecipe, id: validTestRecipe.id },
      ]),
    ).toThrow(/ID рецепта/);
  });

  it('rejects a collection with duplicated recipe slugs', () => {
    expect(() =>
      parseRecipeCollection([
        validTestRecipe,
        { ...validAdaptedTestRecipe, slug: validTestRecipe.slug },
      ]),
    ).toThrow(/Slug рецепта/);
  });

  it('reports collection item and field paths', () => {
    expect(() =>
      parseRecipeCollection([
        validTestRecipe,
        {
          ...validAdaptedTestRecipe,
          ingredients: [
            { ...validAdaptedTestRecipe.ingredients[0], amount: -1 },
          ],
        },
      ]),
    ).toThrow(/1\.ingredients\.0\.amount/);
  });

  it('accepts valid selected recipe and shopping item data', () => {
    expect(parseSelectedRecipe(testSelectedRecipe)).toEqual(testSelectedRecipe);
    expect(parseShoppingItem(testShoppingItem)).toEqual(testShoppingItem);
  });

  it('rejects an invalid data container version', () => {
    expect(() =>
      parseAppDataContainer({ ...validAppDataContainer, schemaVersion: 0 }),
    ).toThrow(/schemaVersion/);
  });

  it('accepts a product definition with controlled units', () => {
    expect(parseProductDefinition(testProductDefinition)).toEqual(
      testProductDefinition,
    );
  });

  it('accepts a valid diet profile and source collection', () => {
    expect(parseDietProfile(testDietProfile)).toEqual(testDietProfile);
    expect(parseRecipeSourceCollection([testRecipeSource])).toEqual([
      testRecipeSource,
    ]);
  });

  it('rejects a diet profile with a mismatched visible status label', () => {
    expect(() =>
      parseDietProfile({
        ...testDietProfile,
        statusLabelUk: 'Класична історична система',
      }),
    ).toThrow(/Позначка профілю/);
  });
});
