import { describe, expect, it } from 'vitest';

import { parseAppDataContainer } from '../../domain/validation';
import { calculateShoppingList, scaleRecipe } from '../../domain/shopping';
import {
  assertProductionRecipeIntegrity,
  productionProducts,
  productionRecipeDataContainer,
  productionRecipes,
  productionRecipeSources,
} from './recipeCatalog';

describe('production recipe batch 01', () => {
  it('валідує container та integrity guards', () => {
    expect(parseAppDataContainer(productionRecipeDataContainer)).toEqual(
      productionRecipeDataContainer,
    );
    expect(assertProductionRecipeIntegrity()).toBeUndefined();
    expect(productionRecipes).toHaveLength(5);
  });

  it('має унікальні ID/slug, HTTPS-джерела, attribution і verification без demo-ознак', () => {
    expect(new Set(productionRecipes.map(({ id }) => id)).size).toBe(5);
    expect(new Set(productionRecipes.map(({ slug }) => slug)).size).toBe(5);
    expect(new Set(productionProducts.map(({ id }) => id)).size).toBe(
      productionProducts.length,
    );
    expect(new Set(productionRecipeSources.map(({ id }) => id)).size).toBe(
      productionRecipeSources.length,
    );

    for (const source of productionRecipeSources) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.url).not.toContain('example.com');
      expect(source.attribution).toBeTruthy();
      expect(source.verificationStatus).toMatch(/verified$/);
    }
    for (const recipe of productionRecipes) {
      expect(recipe.reviewStatus).not.toBe('draft');
      expect(recipe.originStatus).toBe('original');
      expect(recipe.adaptations).toEqual([]);
      expect(recipe.dietCompatibility).toHaveLength(9);
      expect(recipe.dietCompatibility).not.toContainEqual(
        expect.objectContaining({ status: 'compatible_with_adaptation' }),
      );
    }
  });

  it('масштабує кожний рецепт без втрати базової точності', () => {
    for (const recipe of productionRecipes) {
      const scaled = scaleRecipe(recipe, recipe.baseServings * 2, true);
      expect(scaled.ingredients).toHaveLength(recipe.ingredients.length);
      scaled.ingredients.forEach(({ originalAmount, scaledAmount }) =>
        expect(scaledAmount).toBe(originalAmount * 2),
      );
    }
  });

  it('розраховує закупівлі для всіх п’яти, зберігає 4 філе й виключає optional за замовчуванням', () => {
    const selectedRecipes = productionRecipes.map((recipe, index) => ({
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: `2026-07-13T10:0${index}:00.000Z`,
    }));
    const result = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });

    const cod = result.items.find(
      ({ productId }) => productId === 'cod-fillet',
    );
    expect(cod?.exactAmount).toBe(4);
    expect(cod?.exactUnit).toBe('piece');
    expect(
      result.omittedOptionalIngredients
        .map(({ productId }) => productId)
        .sort(),
    ).toEqual(['green-onion-top', 'parsley-fresh']);
    expect(
      result.items
        .flatMap(({ recipeContributions }) => recipeContributions)
        .map(({ recipeId }) => recipeId),
    ).toEqual(expect.arrayContaining(productionRecipes.map(({ id }) => id)));
  });

  it('не перетворює process notes або невиміряні матеріали на закупівельні продукти', () => {
    const productIds = new Set(productionProducts.map(({ id }) => id));
    expect(productIds.has('cooking-spray')).toBe(false);
    expect(productIds.has('black-pepper-ground')).toBe(false);
    const recipesWithShoppingWater = productionRecipes.filter((recipe) =>
      recipe.ingredients.some(({ productId }) => productId === 'water'),
    );
    expect(recipesWithShoppingWater.map(({ slug }) => slug)).toEqual([
      'harbuzovyi-sup',
    ]);
    expect(
      productionRecipes
        .find(({ slug }) => slug === 'rysovyi-pudynh')
        ?.ingredients.filter(({ productId }) => productId === 'milk-whole'),
    ).toHaveLength(1);
  });

  it('додає точні optional garnish лише за явною optional policy', () => {
    const pumpkin = productionRecipes.find(
      ({ slug }) => slug === 'harbuzovyi-sup',
    )!;
    const selectedRecipes = [
      {
        recipeId: pumpkin.id,
        servings: 4,
        selectedAt: '2026-07-13T10:00:00.000Z',
      },
    ];
    const excluded = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    const included = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
      options: { includeOptionalIngredients: true },
    });
    expect(
      excluded.items.some(({ productId }) => productId === 'green-onion-top'),
    ).toBe(false);
    expect(
      included.items.find(({ productId }) => productId === 'green-onion-top')
        ?.exactAmount,
    ).toBe(1);
  });
});
