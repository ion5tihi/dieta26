import { describe, expect, it } from 'vitest';

import {
  assertDemoRecipeIntegrity,
  demoProducts,
  demoRecipeFixtures,
  demoRecipeSources,
} from './recipeFixtures';

describe('demo recipe fixtures', () => {
  it('містить ізольовану валідну колекцію з 10 draft-рецептів', () => {
    expect(() => assertDemoRecipeIntegrity()).not.toThrow();
    expect(demoRecipeFixtures).toHaveLength(10);
    expect(
      demoRecipeFixtures.every(({ reviewStatus }) => reviewStatus === 'draft'),
    ).toBe(true);
    expect(
      demoRecipeSources.every(({ url }) =>
        url.startsWith('https://example.com/'),
      ),
    ).toBe(true);
    expect(demoProducts.length).toBeGreaterThan(0);
  });

  it('покриває всі категорії та доменні статуси', () => {
    expect(
      new Set(demoRecipeFixtures.map(({ category }) => category)).size,
    ).toBe(8);
    expect(
      new Set(demoRecipeFixtures.map(({ lactoseStatus }) => lactoseStatus)),
    ).toEqual(new Set(['contains', 'lactose_free', 'optional', 'unknown']));
    expect(
      new Set(
        demoRecipeFixtures.flatMap(({ dietCompatibility }) =>
          dietCompatibility.map(({ status }) => status),
        ),
      ),
    ).toEqual(
      new Set([
        'compatible',
        'compatible_with_adaptation',
        'individual_tolerance',
        'not_compatible',
      ]),
    );
    expect(
      demoRecipeFixtures.some(({ temperatureC }) => temperatureC === undefined),
    ).toBe(true);
    expect(
      demoRecipeFixtures.some(({ temperatureC }) => temperatureC !== undefined),
    ).toBe(true);
  });
});
