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

describe('production recipe batches 01–03', () => {
  it('валідує container та integrity guards', () => {
    expect(parseAppDataContainer(productionRecipeDataContainer)).toEqual(
      productionRecipeDataContainer,
    );
    expect(assertProductionRecipeIntegrity()).toBeUndefined();
    expect(productionRecipes).toHaveLength(12);
  });

  it('має унікальні ID/slug, HTTPS-джерела, attribution і verification без demo-ознак', () => {
    expect(new Set(productionRecipes.map(({ id }) => id)).size).toBe(12);
    expect(new Set(productionRecipes.map(({ slug }) => slug)).size).toBe(12);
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
      expect(recipe.dietCompatibility).toHaveLength(9);
      expect(recipe.dietCompatibility).not.toContainEqual(
        expect.objectContaining({ status: 'compatible_with_adaptation' }),
      );
    }

    const batch02 = productionRecipes.filter(({ id }) =>
      [
        'recipe-simple-porridge-dbth',
        'recipe-easy-carrot-soup-nhs',
        'recipe-poached-cod-low-fat-milk-gbc',
      ].includes(id),
    );
    expect(batch02).toHaveLength(3);
    expect(batch02.map(({ slug }) => slug).sort()).toEqual([
      'morkvyanyi-krem-sup',
      'pashotovana-triska-v-nezhyrnomu-molotsi',
      'prosta-vivsyana-kasha',
    ]);

    const adaptedCod = batch02.find(
      ({ originStatus }) => originStatus === 'adapted',
    )!;
    expect(adaptedCod.id).toBe('recipe-poached-cod-low-fat-milk-gbc');
    expect(adaptedCod.adaptations).toEqual([
      expect.objectContaining({
        id: 'dieta26-low-fat-poaching-milk',
        descriptionUk: expect.stringMatching(
          /незбиране молоко.*нежирне молоко/i,
        ),
        reasonUk: expect.stringMatching(/minor.*DIETA26/i),
      }),
    ]);
    expect(
      batch02.filter(({ originStatus }) => originStatus === 'original'),
    ).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: 'recipe-simple-porridge-dbth',
          adaptations: [],
        }),
        expect.objectContaining({
          id: 'recipe-easy-carrot-soup-nhs',
          adaptations: [],
        }),
      ]),
    );

    const batch03 = productionRecipes.filter(({ id }) =>
      [
        'recipe-semolina-porridge-nwk',
        'recipe-steamed-water-egg-custard-food52',
        'recipe-summer-vegetable-soup-mayo',
        'recipe-potato-fennel-soup-mayo',
      ].includes(id),
    );
    expect(batch03).toHaveLength(4);
    expect(batch03.map(({ slug }) => slug).sort()).toEqual([
      'kartopliano-fenkhelevyi-sup',
      'litnii-ovochevyi-sup',
      'manna-kasha',
      'parovyi-yaiechnyi-kastard',
    ]);
    expect(batch03).toEqual(
      expect.arrayContaining(
        batch03.map(({ id }) =>
          expect.objectContaining({
            id,
            originStatus: 'original',
            adaptations: [],
          }),
        ),
      ),
    );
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

  it('розраховує закупівлі для всіх дванадцяти й виключає optional за замовчуванням', () => {
    const selectedRecipes = productionRecipes.map((recipe, index) => ({
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: `2026-07-13T10:${String(index).padStart(2, '0')}:00.000Z`,
    }));
    const result = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });

    const originalCod = result.items.find(
      ({ productId, exactUnit }) =>
        productId === 'cod-fillet' && exactUnit === 'piece',
    );
    const adaptedCod = result.items.find(
      ({ productId, exactUnit }) =>
        productId === 'cod-fillet' && exactUnit === 'g',
    );
    expect(originalCod?.exactAmount).toBe(4);
    expect(adaptedCod?.exactAmount).toBe(300);
    expect(adaptedCod?.recipeContributions).toEqual([
      expect.objectContaining({
        recipeId: 'recipe-poached-cod-low-fat-milk-gbc',
        scaledAmount: 300,
      }),
    ]);
    expect(
      result.items.find(({ productId }) => productId === 'milk-low-fat')
        ?.exactAmount,
    ).toBe(500);
    expect(
      result.omittedOptionalIngredients
        .map(({ productId }) => productId)
        .sort(),
    ).toEqual([
      'black-pepper-ground',
      'coriander-fresh',
      'green-onion-top',
      'parsley-fresh',
    ]);
    expect(
      result.items
        .flatMap(({ recipeContributions }) => recipeContributions)
        .map(({ recipeId }) => recipeId),
    ).toEqual(expect.arrayContaining(productionRecipes.map(({ id }) => id)));
  });

  it('не перетворює process notes або невиміряні матеріали на закупівельні продукти', () => {
    const productIds = new Set(productionProducts.map(({ id }) => id));
    expect(productIds.has('cooking-spray')).toBe(false);
    expect(productIds.has('salt')).toBe(true);
    const recipesWithShoppingWater = productionRecipes.filter((recipe) =>
      recipe.ingredients.some(({ productId }) => productId === 'water'),
    );
    expect(recipesWithShoppingWater.map(({ slug }) => slug).sort()).toEqual([
      'harbuzovyi-sup',
      'parovyi-yaiechnyi-kastard',
    ]);
    expect(
      productionRecipes
        .find(({ slug }) => slug === 'rysovyi-pudynh')
        ?.ingredients.filter(({ productId }) => productId === 'milk-whole'),
    ).toHaveLength(1);
  });

  it('масштабує точні основи трьох рецептів batch 02', () => {
    const porridge = productionRecipes.find(
      ({ id }) => id === 'recipe-simple-porridge-dbth',
    )!;
    const soup = productionRecipes.find(
      ({ id }) => id === 'recipe-easy-carrot-soup-nhs',
    )!;
    const cod = productionRecipes.find(
      ({ id }) => id === 'recipe-poached-cod-low-fat-milk-gbc',
    )!;

    expect(scaleRecipe(porridge, 2).ingredients).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ scaledAmount: 80 }),
        expect.objectContaining({ scaledAmount: 550 }),
      ]),
    );
    expect(
      scaleRecipe(soup, 8).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'carrot',
      )?.scaledAmount,
    ).toBe(1000);
    expect(
      scaleRecipe(cod, 2).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'cod-fillet',
      )?.scaledAmount,
    ).toBe(300);
  });

  it('агрегує повторно використані onion і cod без хибної конверсії mass/piece', () => {
    const selectedRecipes = productionRecipes
      .filter(({ id }) =>
        [
          'recipe-pumpkin-soup-mayo',
          'recipe-easy-carrot-soup-nhs',
          'recipe-seasoned-baked-cod-mayo',
          'recipe-poached-cod-low-fat-milk-gbc',
        ].includes(id),
      )
      .map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-13T11:0${index}:00.000Z`,
      }));
    const result = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    const onion = result.items.find(
      ({ productId }) => productId === 'onion-yellow',
    );
    expect(onion?.exactAmount).toBe(2);
    expect(onion?.recipeContributions).toHaveLength(2);
    expect(
      result.items.filter(({ productId }) => productId === 'cod-fillet'),
    ).toEqual([
      expect.objectContaining({ exactAmount: 300, exactUnit: 'g' }),
      expect.objectContaining({ exactAmount: 4, exactUnit: 'piece' }),
    ]);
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

  it('зберігає pepper і coriander супу як optional з чесними source units', () => {
    const soup = productionRecipes.find(
      ({ id }) => id === 'recipe-easy-carrot-soup-nhs',
    )!;
    const selectedRecipes = [
      {
        recipeId: soup.id,
        servings: soup.baseServings,
        selectedAt: '2026-07-13T12:00:00.000Z',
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
    expect(excluded.items).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ productId: 'black-pepper-ground' }),
      ]),
    );
    expect(included.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productId: 'black-pepper-ground',
          exactAmount: 1,
          exactUnit: 'pinch',
        }),
        expect.objectContaining({
          productId: 'coriander-fresh',
          exactAmount: 1,
          exactUnit: 'bunch',
        }),
      ]),
    );
  });

  it('масштабує точні основи чотирьох рецептів batch 03', () => {
    const semolina = productionRecipes.find(
      ({ id }) => id === 'recipe-semolina-porridge-nwk',
    )!;
    const custard = productionRecipes.find(
      ({ id }) => id === 'recipe-steamed-water-egg-custard-food52',
    )!;
    const summerSoup = productionRecipes.find(
      ({ id }) => id === 'recipe-summer-vegetable-soup-mayo',
    )!;
    const fennelSoup = productionRecipes.find(
      ({ id }) => id === 'recipe-potato-fennel-soup-mayo',
    )!;

    expect(scaleRecipe(semolina, 8).ingredients).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ scaledAmount: 2 }),
        expect.objectContaining({ scaledAmount: 240 }),
        expect.objectContaining({ scaledAmount: 6 }),
        expect.objectContaining({ scaledAmount: 4 }),
        expect.objectContaining({ scaledAmount: 0.5 }),
      ]),
    );
    expect(scaleRecipe(custard, 4).ingredients).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ scaledAmount: 4 }),
        expect.objectContaining({ scaledAmount: 250 }),
        expect.objectContaining({ scaledAmount: 1 }),
      ]),
    );
    expect(
      scaleRecipe(summerSoup, 16).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'vegetable-broth-unsalted',
      )?.scaledAmount,
    ).toBe(1892.7056);
    expect(
      scaleRecipe(fennelSoup, 16).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'fennel-bulb',
      )?.scaledAmount,
    ).toBe(2);
  });

  it('розраховує shopping batch 03 без serving suggestions і не губить фенхель', () => {
    const batch03 = productionRecipes.filter(({ id }) =>
      [
        'recipe-semolina-porridge-nwk',
        'recipe-steamed-water-egg-custard-food52',
        'recipe-summer-vegetable-soup-mayo',
        'recipe-potato-fennel-soup-mayo',
      ].includes(id),
    );
    const result = calculateShoppingList({
      selectedRecipes: batch03.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-13T13:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });

    expect(result.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productId: 'semolina-durum',
          exactAmount: 120,
        }),
        expect.objectContaining({ productId: 'egg', exactAmount: 2 }),
        expect.objectContaining({ productId: 'fennel-bulb', exactAmount: 1 }),
        expect.objectContaining({ productId: 'fennel-seeds', exactAmount: 2 }),
      ]),
    );
    const custard = batch03.find(
      ({ id }) => id === 'recipe-steamed-water-egg-custard-food52',
    )!;
    expect(custard.baseServings).toBe(2);
    expect(custard.ingredients.map(({ productId }) => productId)).toEqual([
      'egg',
      'water',
      'salt',
    ]);
    expect(custard.servingSuggestionsUk).toHaveLength(1);
  });

  it('не імпортує курку або решту Batch 03', () => {
    const sourceUrls = productionRecipeSources.map(({ url }) => url);
    expect(sourceUrls).not.toEqual(
      expect.arrayContaining([
        'https://www.recipetineats.com/poached-chicken/',
        'https://www.seriouseats.com/how-to-poach-chicken-recipe-8641609',
        'https://www.thekitchn.com/how-to-make-congee-226778',
        'https://www.washingtonpost.com/recipes/poached-chicken-breasts/',
        'https://www.bbcgoodfood.com/recipes/chicken-meatballs-0',
      ]),
    );
    const batch03 = productionRecipes.slice(8);
    expect(
      batch03.some((recipe) =>
        recipe.ingredients.some(
          ({ shoppingCategory }) => shoppingCategory === 'poultry',
        ),
      ),
    ).toBe(false);
  });
});
