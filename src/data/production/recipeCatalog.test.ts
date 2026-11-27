import { describe, expect, it } from 'vitest';

import { parseAppDataContainer } from '../../domain/validation';
import { calculateShoppingList, scaleRecipe } from '../../domain/shopping';
import {
  CURRENT_CATALOG_VERSION,
  CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION,
  SHOPPING_STORAGE_KEY,
} from '../../domain/persistence/storageKeys';
import {
  getShoppingItemKey,
  initialShoppingState,
  shoppingReducer,
} from '../../shopping/shoppingState';
import {
  assertProductionRecipeIntegrity,
  productionProducts,
  productionRecipeDataContainer,
  productionRecipes,
  productionRecipeSources,
} from './recipeCatalog';

describe('production recipe batches 01–23', () => {
  it('структурно зберігає попередні production recipes, compatibility records, sources і products', () => {
    const fingerprint = (value: unknown) => {
      let hash = 0x811c9dc5;
      for (const character of JSON.stringify(value)) {
        hash ^= character.charCodeAt(0);
        hash = Math.imul(hash, 0x01000193);
      }
      return (hash >>> 0).toString(16).padStart(8, '0');
    };
    expect(fingerprint(productionRecipes.slice(0, 49))).toBe('a72e3d56');
    expect(
      fingerprint(
        productionRecipes
          .slice(0, 49)
          .flatMap(({ dietCompatibility }) => dietCompatibility),
      ),
    ).toBe('74c5072e');
    expect(fingerprint(productionRecipeSources.slice(0, 47))).toBe('fffefb53');
    expect(fingerprint(productionRecipes.slice(0, 50))).toBe('71be12f2');
    expect(
      fingerprint(
        productionRecipes
          .slice(0, 50)
          .flatMap(({ dietCompatibility }) => dietCompatibility),
      ),
    ).toBe('f5b831b5');
    expect(
      fingerprint(
        productionProducts.slice(0, 151).map((product) => {
          if (product.id === 'water')
            return { ...product, allowedUnits: ['ml', 'l'] };
          if (product.id === 'milk-whole' || product.id === 'milk-low-fat')
            return { ...product, allowedUnits: ['ml'] };
          if (product.id === 'milk-fat-free')
            return { ...product, allowedUnits: ['ml', 'tbsp'] };
          if (product.id === 'milk-unspecified')
            return { ...product, allowedUnits: ['ml', 'l'] };
          if (product.id === 'chicken-broth-reduced-sodium')
            return { ...product, allowedUnits: ['ml'] };
          if (product.id === 'all-purpose-flour')
            return { ...product, allowedUnits: ['tbsp'] };
          if (product.id === 'orange-juice')
            return { ...product, allowedUnits: ['ml'] };
          if (product.id === 'onion-yellow')
            return { ...product, allowedUnits: ['piece'] };
          if (product.id === 'leek')
            return { ...product, allowedUnits: ['piece'] };
          if (product.id === 'vegetable-stock-reduced-salt')
            return { ...product, allowedUnits: ['ml'] };
          if (product.id === 'parmesan-grated')
            return { ...product, allowedUnits: ['tbsp'] };
          if (product.id === 'chicken-breast-boneless-skinless')
            return { ...product, allowedUnits: ['g'] };
          if (product.id === 'carrot')
            return { ...product, allowedUnits: ['g', 'kg', 'piece'] };
          return product;
        }),
      ),
    ).toBe('8943c776');
  });
  it('валідує container та integrity guards', () => {
    expect(parseAppDataContainer(productionRecipeDataContainer)).toEqual(
      productionRecipeDataContainer,
    );
    expect(assertProductionRecipeIntegrity()).toBeUndefined();
    expect(productionRecipes).toHaveLength(76);
  });

  it('має унікальні ID/slug, HTTPS-джерела, attribution і verification без demo-ознак', () => {
    expect(new Set(productionRecipes.map(({ id }) => id)).size).toBe(76);
    expect(new Set(productionRecipes.map(({ slug }) => slug)).size).toBe(76);
    expect(new Set(productionProducts.map(({ id }) => id)).size).toBe(
      productionProducts.length,
    );
    expect(new Set(productionRecipeSources.map(({ id }) => id)).size).toBe(
      productionRecipeSources.length,
    );
    expect(
      new Set(
        productionProducts.map(({ canonicalNameUk }) =>
          canonicalNameUk.toLocaleLowerCase('uk'),
        ),
      ).size,
    ).toBe(productionProducts.length);
    expect(
      new Set(productionRecipeSources.map(({ url }) => url.replace(/\/$/, '')))
        .size,
    ).toBe(productionRecipeSources.length);
    const referencedRecipeSourceIds = new Set(
      productionRecipes.flatMap(({ sourceIds }) => sourceIds),
    );
    expect(
      productionRecipeSources.every(({ id }) =>
        referencedRecipeSourceIds.has(id),
      ),
    ).toBe(true);
    expect(
      new Set(
        productionRecipeSources.map(
          ({ publisher, title }) =>
            `${publisher.toLocaleLowerCase()}::${title.toLocaleLowerCase()}`,
        ),
      ).size,
    ).toBe(productionRecipeSources.length);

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

    const batch04 = productionRecipes.filter(({ id }) =>
      [
        'recipe-japanese-rice-porridge-okayu-joc',
        'recipe-chicken-sausage-meatballs-mayo',
        'recipe-cod-lemon-capers-mayo',
        'recipe-carrot-soup-mayo',
      ].includes(id),
    );
    expect(batch04).toHaveLength(4);
    expect(batch04).toEqual(
      expect.arrayContaining(
        batch04.map(({ id }) =>
          expect.objectContaining({
            id,
            originStatus: 'original',
            adaptations: [],
            dietCompatibility: expect.arrayContaining([
              expect.objectContaining({ dietId: 'classic-table-4' }),
              expect.objectContaining({ dietId: 'classic-table-5' }),
              expect.objectContaining({ dietId: 'table-5p-pancreatitis' }),
              expect.objectContaining({ dietId: 'classic-table-8' }),
              expect.objectContaining({ dietId: 'classic-table-9' }),
              expect.objectContaining({ dietId: 'classic-table-10' }),
              expect.objectContaining({ dietId: 'classic-table-12' }),
              expect.objectContaining({ dietId: 'uc-flare' }),
              expect.objectContaining({ dietId: 'uc-remission' }),
            ]),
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

  it('розраховує закупівлі для всіх production-рецептів і виключає optional за замовчуванням', () => {
    const selectedRecipes = productionRecipes.map((recipe, index) => ({
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: new Date(Date.UTC(2026, 6, 13, 10, 0, index)).toISOString(),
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
    expect(adaptedCod?.exactAmount).toBe(2227.76746);
    expect(adaptedCod?.recipeContributions).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          recipeId: 'recipe-poached-cod-low-fat-milk-gbc',
          scaledAmount: 300,
        }),
        expect.objectContaining({
          recipeId: 'recipe-cod-lemon-capers-mayo',
          scaledAmount: 680.38848,
        }),
        expect.objectContaining({
          recipeId: 'recipe-fish-tacos-tomatillo-mayo',
          scaledAmount: 340.19424,
        }),
      ]),
    );
    expect(
      result.items.find(({ productId }) => productId === 'milk-low-fat')
        ?.exactAmount,
    ).toBe(500);
    expect(
      new Set(
        result.omittedOptionalIngredients.map(({ productId }) => productId),
      ),
    ).toEqual(
      new Set([
        'black-pepper-ground',
        'aubergine',
        'bell-pepper-red',
        'bell-pepper-yellow',
        'coriander-fresh',
        'green-onion-top',
        'mixed-spice-or-cinnamon-ground',
        'oil-unspecified',
        'tortilla-chip-seasoning-choice',
        'orange-liqueur',
        'parsley-fresh',
        'red-pesto',
        'salt',
        'vanilla-extract',
        'zucchini',
      ]),
    );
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
      'bazova-miaka-polenta',
      'bilyi-rys-iz-tsybuleiu-ta-chasnykom',
      'burhery-z-chornoi-kvasoli-z-ketchupom-chypotle',
      'harbuzovyi-sup',
      'klasychna-kasha-z-homini',
      'morkvianyi-sup-piure-na-molotsi',
      'parovyi-yaiechnyi-kastard',
      'parovyi-yaiechnyi-tofu-z-edamame',
      'piure-z-batatu-i-morkvy',
      'prostyi-kuriachyi-sup-z-kliotskamy',
      'protsidzhenyi-ustrychnyi-vidvar',
      'ridka-kasha-z-arorutu',
      'rysova-kasha-tamu',
      'shvydka-kasha-z-homini',
      'smuzi-z-buriakom-iablukom-ta-imbyrom',
      'smuzi-z-manho-ta-bananom',
      'sup-piure-z-batatu-i-poreiu',
      'triska-na-pari-pid-tyskom',
      'vidvarena-ochyshchena-kartoplia',
      'vivsiana-kasha-try-vedmedi',
      'yaiechnia-z-bilym-mafinom',
      'yaponska-rysova-kasha-okayu',
      'zapechena-triska-z-lymonom-i-kapersamy',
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
    ).toBe(16);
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

  it('source-faithfully re-audits the existing NHS carrot soup without changing its identity or catalog invariants', () => {
    const soup = productionRecipes.find(
      ({ id }) => id === 'recipe-easy-carrot-soup-nhs',
    )!;
    const source = productionRecipeSources.find(
      ({ id }) => id === 'nhs-easy-carrot-soup',
    );
    const carrots = soup.ingredients.filter(
      ({ productId }) => productId === 'carrot',
    );
    const requiredProductIds = soup.ingredients
      .filter(({ optional }) => !optional)
      .map(({ productId }) => productId);

    expect(soup).toMatchObject({
      id: 'recipe-easy-carrot-soup-nhs',
      slug: 'morkvyanyi-krem-sup',
      baseServings: 4,
      yieldAmount: 4,
      originStatus: 'original',
      adaptations: [],
    });
    expect(source).toMatchObject({
      title: 'Easy carrot soup',
      publisher: 'NHS Healthier Families',
      url: 'https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/',
      verificationStatus: 'institutional_verified',
    });
    expect(requiredProductIds).toEqual([
      'onion-yellow',
      'carrot',
      'vegetable-stock-reduced-salt',
      'soft-cheese-lower-fat',
    ]);
    expect(carrots).toEqual([
      expect.objectContaining({
        amount: 8,
        unit: 'piece',
        noteUk: expect.stringMatching(/приблизно 500 г.*нечисловою довідкою/i),
      }),
    ]);
    expect(soup.ingredients).not.toEqual(
      expect.arrayContaining([
        expect.objectContaining({ productId: 'carrot', unit: 'g' }),
      ]),
    );
    expect(productionProducts.find(({ id }) => id === 'carrot')).toMatchObject({
      allowedUnits: ['g', 'kg', 'piece', 'cup'],
    });
    expect(soup.ingredients.filter(({ optional }) => optional)).toMatchObject([
      { productId: 'black-pepper-ground', amount: 1, unit: 'pinch' },
      { productId: 'coriander-fresh', amount: 1, unit: 'bunch' },
    ]);
    expect(
      soup.ingredients.some(({ productId, shoppingCategory }) =>
        [productId, shoppingCategory].some((value) => /oil|bread/i.test(value)),
      ),
    ).toBe(false);
    expect(
      soup.ingredients.some(({ productId }) =>
        ['butternut-squash', 'swede', 'sweet-potato', 'parsnip'].includes(
          productId,
        ),
      ),
    ).toBe(false);
    expect(
      soup.ingredients.every(({ productId }) =>
        productionProducts.some(({ id }) => id === productId),
      ),
    ).toBe(true);
    expect(soup.dietCompatibility).toHaveLength(9);
    expect(soup.dietCompatibility.map(({ status }) => status)).toEqual([
      'individual_tolerance',
      'individual_tolerance',
      'individual_tolerance',
      'compatible',
      'individual_tolerance',
      'not_compatible',
      'individual_tolerance',
      'individual_tolerance',
      'individual_tolerance',
    ]);
    expect(productionRecipes).toHaveLength(76);
    expect(
      productionRecipes
        .slice(0, 57)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(513);
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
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
    const batch03 = productionRecipes.slice(8, 12);
    expect(
      batch03.some((recipe) =>
        recipe.ingredients.some(
          ({ shoppingCategory }) => shoppingCategory === 'poultry',
        ),
      ),
    ).toBe(false);
  });

  it('масштабує точні основи чотирьох рецептів batch 04', () => {
    const byId = new Map(
      productionRecipes.map((recipe) => [recipe.id, recipe]),
    );
    const okayu = byId.get('recipe-japanese-rice-porridge-okayu-joc')!;
    const meatballs = byId.get('recipe-chicken-sausage-meatballs-mayo')!;
    const cod = byId.get('recipe-cod-lemon-capers-mayo')!;
    const soup = byId.get('recipe-carrot-soup-mayo')!;

    expect(scaleRecipe(okayu, 2).ingredients).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ scaledAmount: 100 }),
        expect.objectContaining({ scaledAmount: 500 }),
      ]),
    );
    expect(
      scaleRecipe(meatballs, 10).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'chicken-breast-ground',
      )?.scaledAmount,
    ).toBe(907.18474);
    expect(
      scaleRecipe(cod, 8).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'cod-fillet',
      )?.scaledAmount,
    ).toBe(1360.77696);
    expect(
      scaleRecipe(soup, 12).ingredients.find(
        ({ ingredient }) => ingredient.productId === 'water',
      )?.scaledAmount,
    ).toBe(946.3528);
  });

  it('зберігає fractional onion, source mass і food-safety endpoints batch 04', () => {
    const meatballs = productionRecipes.find(
      ({ id }) => id === 'recipe-chicken-sausage-meatballs-mayo',
    )!;
    const cod = productionRecipes.find(
      ({ id }) => id === 'recipe-cod-lemon-capers-mayo',
    )!;
    const soup = productionRecipes.find(
      ({ id }) => id === 'recipe-carrot-soup-mayo',
    )!;
    const onion = meatballs.ingredients.find(
      ({ productId }) => productId === 'onion-yellow',
    );
    expect(onion).toMatchObject({ amount: 0.25, unit: 'piece' });
    expect(
      meatballs.ingredients.find(
        ({ productId }) => productId === 'chicken-breast-ground',
      )?.amount,
    ).toBe(453.59237);
    expect(meatballs.stepsUk.join(' ')).toMatch(/165°F.*74°C/);
    expect(
      cod.ingredients.find(({ productId }) => productId === 'cod-fillet')
        ?.amount,
    ).toBe(24 * 28.34952);
    expect(cod.stepsUk.join(' ')).toMatch(/145°F.*63°C/);
    expect(
      soup.ingredients.filter(({ productId }) => productId === 'water'),
    ).toEqual([expect.objectContaining({ amount: 473.1764, unit: 'ml' })]);

    const shopping = calculateShoppingList({
      selectedRecipes: [
        {
          recipeId: meatballs.id,
          servings: meatballs.baseServings,
          selectedAt: '2026-07-21T10:00:00.000Z',
        },
      ],
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      shopping.items.find(({ productId }) => productId === 'onion-yellow'),
    ).toMatchObject({
      exactAmount: 0.25,
      exactUnit: 'piece',
      suggestedPurchaseAmount: 1,
      suggestedPurchaseUnit: 'piece',
      purchaseSuggestionKind: 'rounded_up_piece',
    });
    expect(shopping.warnings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'fractional_piece',
          productId: 'onion-yellow',
        }),
      ]),
    );
  });

  it('агрегує shopping batch 04 й не імпортує B04-08/B04-09', () => {
    const batch04 = productionRecipes.slice(12, 16);
    const result = calculateShoppingList({
      selectedRecipes: batch04.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-21T11:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(result.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productId: 'rice-short-grain-japanese',
          exactAmount: 50,
        }),
        expect.objectContaining({
          productId: 'chicken-breast-ground',
          exactAmount: 453.59237,
        }),
        expect.objectContaining({
          productId: 'cod-fillet',
          exactAmount: 680.38848,
          exactUnit: 'g',
        }),
        expect.objectContaining({ productId: 'carrot', exactAmount: 10 }),
      ]),
    );
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/veggie-egg-bake/rcp-20125130',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/spinach-mushroom-souffle/rcp-20197757',
      ]),
    );
  });

  it('позначає нові shopping items як pantry/purchased і робить розрахунок stale після зміни порцій', () => {
    const recipe = productionRecipes.find(
      ({ id }) => id === 'recipe-carrot-soup-mayo',
    )!;
    const selection = {
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: '2026-07-21T12:00:00.000Z',
    };
    const result = calculateShoppingList({
      selectedRecipes: [selection],
      recipes: productionRecipes,
      products: productionProducts,
    });
    const carrot = result.items.find(
      ({ productId }) => productId === 'carrot',
    )!;
    const key = getShoppingItemKey(carrot);
    const calculated = shoppingReducer(
      { ...initialShoppingState, selectedRecipes: [selection] },
      { type: 'calculationSucceeded', result, signature: 'batch-04' },
    );
    const pantry = shoppingReducer(calculated, {
      type: 'toggleItemMark',
      key,
      mark: 'pantryExcluded',
    });
    expect(pantry.itemMarks[key]).toEqual({
      pantryExcluded: true,
      purchased: false,
    });
    const purchased = shoppingReducer(pantry, {
      type: 'toggleItemMark',
      key,
      mark: 'purchased',
    });
    expect(purchased.itemMarks[key]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    const stale = shoppingReducer(purchased, {
      type: 'updateServings',
      recipeId: recipe.id,
      servings: 12,
    });
    expect(stale.isStale).toBe(true);
    const recalculatedResult = calculateShoppingList({
      selectedRecipes: stale.selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    const recalculated = shoppingReducer(stale, {
      type: 'calculationSucceeded',
      result: recalculatedResult,
      signature: 'batch-04-scaled',
    });
    expect(recalculated.isStale).toBe(false);
    expect(
      recalculated.calculationResult?.items.find(
        ({ productId }) => productId === 'carrot',
      )?.exactAmount,
    ).toBe(20);
  });

  it('імпортує рівно три погоджені original recipes Batch 05 і не змінює склад попередніх 16', () => {
    const previousIds = [
      'recipe-rice-pudding-gbc',
      'recipe-seasoned-baked-cod-mayo',
      'recipe-golden-applesauce-umass',
      'recipe-pumpkin-soup-mayo',
      'recipe-garlic-mashed-potatoes-mayo',
      'recipe-simple-porridge-dbth',
      'recipe-easy-carrot-soup-nhs',
      'recipe-poached-cod-low-fat-milk-gbc',
      'recipe-semolina-porridge-nwk',
      'recipe-steamed-water-egg-custard-food52',
      'recipe-summer-vegetable-soup-mayo',
      'recipe-potato-fennel-soup-mayo',
      'recipe-japanese-rice-porridge-okayu-joc',
      'recipe-chicken-sausage-meatballs-mayo',
      'recipe-cod-lemon-capers-mayo',
      'recipe-carrot-soup-mayo',
    ];
    expect(productionRecipes.slice(0, 16).map(({ id }) => id)).toEqual(
      previousIds,
    );

    const batch05 = productionRecipes.slice(16, 19);
    expect(batch05.map(({ id, slug }) => ({ id, slug }))).toEqual([
      {
        id: 'recipe-cauliflower-mash-mayo',
        slug: 'piure-z-tsvitnoi-kapusty',
      },
      {
        id: 'recipe-orange-rosemary-roasted-chicken-mayo',
        slug: 'zapechena-kurka-z-apelsynom-i-rozmarynom',
      },
      {
        id: 'recipe-fish-tacos-tomatillo-mayo',
        slug: 'tako-z-biloiu-ryboiu-i-tomatilio',
      },
    ]);
    for (const recipe of batch05) {
      expect(recipe).toMatchObject({
        originStatus: 'original',
        adaptations: [],
        reviewStatus: 'medically_checked',
      });
      expect(recipe.dietCompatibility).toHaveLength(9);
    }

    const newProductIds = [
      'cauliflower-head',
      'leek',
      'chicken-breast-bone-in-skinless',
      'chicken-leg-thigh-bone-in-skinless',
      'orange-juice',
      'rosemary-fresh',
      'cabbage-napa',
      'paprika-ground',
      'chili-powder',
      'pepper-fresno-red',
      'lime',
      'tomatillo-salsa',
      'wheat-tortilla-6-inch',
    ];
    expect(productionProducts).toHaveLength(212);
    expect(
      productionProducts
        .filter(({ id }) => newProductIds.includes(id))
        .map(({ id }) => id),
    ).toEqual(newProductIds);
    expect(
      productionProducts.find(({ id }) => id === 'butter')?.allowedUnits,
    ).toEqual(['tbsp', 'tsp', 'cup']);
  });

  it('зберігає source, yield і повні audited compatibility matrices Batch 05', () => {
    const byId = new Map(
      productionRecipes.map((recipe) => [recipe.id, recipe]),
    );
    const expectations = [
      {
        id: 'recipe-cauliflower-mash-mayo',
        sourceId: 'mayo-cauliflower-mashed-potatoes',
        servings: 4,
        statuses: [
          'not_compatible',
          'individual_tolerance',
          'not_compatible',
          'individual_tolerance',
          'individual_tolerance',
          'compatible',
          'individual_tolerance',
          'not_compatible',
          'individual_tolerance',
        ],
      },
      {
        id: 'recipe-orange-rosemary-roasted-chicken-mayo',
        sourceId: 'mayo-orange-rosemary-roasted-chicken',
        servings: 6,
        statuses: [
          'not_compatible',
          'individual_tolerance',
          'not_compatible',
          'individual_tolerance',
          'individual_tolerance',
          'individual_tolerance',
          'individual_tolerance',
          'not_compatible',
          'individual_tolerance',
        ],
      },
      {
        id: 'recipe-fish-tacos-tomatillo-mayo',
        sourceId: 'mayo-fish-tacos-tomatillo',
        servings: 4,
        statuses: [
          'not_compatible',
          'not_compatible',
          'not_compatible',
          'individual_tolerance',
          'individual_tolerance',
          'individual_tolerance',
          'not_compatible',
          'not_compatible',
          'individual_tolerance',
        ],
      },
    ] as const;

    for (const expected of expectations) {
      const recipe = byId.get(expected.id)!;
      expect(recipe.baseServings).toBe(expected.servings);
      expect(recipe.yieldAmount).toBe(expected.servings);
      expect(recipe.sourceIds).toEqual([expected.sourceId]);
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expected.statuses,
      );
      expect(
        recipe.dietCompatibility.every(
          ({ rationaleUk }) => rationaleUk.length > 30,
        ),
      ).toBe(true);
    }

    expect(
      productionRecipeSources.find(
        ({ id }) => id === 'mayo-cauliflower-mashed-potatoes',
      )?.url,
    ).toBe(
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/cauliflower-mashed-potatoes/rcp-20049924',
    );
    expect(
      productionRecipeSources.find(
        ({ id }) => id === 'mayo-orange-rosemary-roasted-chicken',
      )?.url,
    ).toBe(
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-rosemary-roasted-chicken/rcp-20049687',
    );
    expect(
      productionRecipeSources.find(
        ({ id }) => id === 'mayo-fish-tacos-tomatillo',
      )?.url,
    ).toBe(
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-tacos-with-tomatillo-sauce/rcp-20049956',
    );
  });

  it('не імпортує дев’ять hold candidates Batch 05', () => {
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/overnight-refrigerator-oatmeal/rcp-20197730',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/6-grain-hot-cereal/rcp-20197750',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-asparagus-soup/rcp-20049771',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-butternut-squash-soup/rcp-20197685',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-cauliflower-potato-mash/rcp-20197719',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/stuffed-chicken-breasts/rcp-20049834',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-veracruz/rcp-20125128',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/creamy-fruit-dessert/rcp-20049657',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/summer-fruit-gratin/rcp-20049623',
      ]),
    );
  });

  it('масштабує Batch 05 на 0,5×, 1× і 2× та зберігає точні conversions', () => {
    const mash = productionRecipes.find(
      ({ id }) => id === 'recipe-cauliflower-mash-mayo',
    )!;
    const chicken = productionRecipes.find(
      ({ id }) => id === 'recipe-orange-rosemary-roasted-chicken-mayo',
    )!;
    const tacos = productionRecipes.find(
      ({ id }) => id === 'recipe-fish-tacos-tomatillo-mayo',
    )!;

    for (const recipe of [mash, chicken, tacos]) {
      for (const factor of [0.5, 1, 2]) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              scaledAmount === originalAmount * factor,
          ),
        ).toBe(true);
      }
    }

    expect(
      chicken.ingredients.find(
        ({ productId }) => productId === 'chicken-breast-bone-in-skinless',
      )?.amount,
    ).toBe(3 * 226.79624);
    expect(
      chicken.ingredients.find(({ productId }) => productId === 'orange-juice')
        ?.amount,
    ).toBe(78.862733);
    expect(
      tacos.ingredients.find(({ productId }) => productId === 'cod-fillet')
        ?.amount,
    ).toBe(340.19424);
    expect(chicken.stepsUk.join(' ')).toMatch(/165°F.*74°C/);
    expect(tacos.stepsUk.join(' ')).toMatch(/145°F.*63°C/);
  });

  it('не дублює Napa cabbage або process water і не змішує різні product identities', () => {
    const mash = productionRecipes.find(
      ({ id }) => id === 'recipe-cauliflower-mash-mayo',
    )!;
    const chicken = productionRecipes.find(
      ({ id }) => id === 'recipe-orange-rosemary-roasted-chicken-mayo',
    )!;
    const tacos = productionRecipes.find(
      ({ id }) => id === 'recipe-fish-tacos-tomatillo-mayo',
    )!;
    expect(
      mash.ingredients.some(({ productId }) => productId === 'water'),
    ).toBe(false);
    expect(
      tacos.ingredients.filter(({ productId }) => productId === 'cabbage-napa'),
    ).toEqual([expect.objectContaining({ amount: 0.25, unit: 'piece' })]);

    const result = calculateShoppingList({
      selectedRecipes: [mash, chicken, tacos].map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-22T10:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.filter(({ productId }) => productId === 'cabbage-napa'),
    ).toEqual([
      expect.objectContaining({
        exactAmount: 0.25,
        suggestedPurchaseAmount: 1,
        purchaseSuggestionKind: 'rounded_up_piece',
      }),
    ]);
    expect(result.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productId: 'chicken-breast-bone-in-skinless',
          exactAmount: 680.38872,
        }),
        expect.objectContaining({
          productId: 'chicken-leg-thigh-bone-in-skinless',
          exactAmount: 680.38872,
        }),
        expect.objectContaining({
          productId: 'rosemary-fresh',
          exactAmount: 3,
        }),
        expect.objectContaining({
          productId: 'paprika-ground',
          exactAmount: 2,
        }),
        expect.objectContaining({
          productId: 'chili-powder',
          exactAmount: 0.5,
        }),
        expect.objectContaining({
          productId: 'pepper-fresno-red',
          exactAmount: 2,
        }),
        expect.objectContaining({
          productId: 'tomatillo-salsa',
          exactAmount: 12,
        }),
      ]),
    );
    expect(
      result.items.some(({ productId }) => productId === 'rosemary-dried'),
    ).toBe(false);
    expect(result.warnings).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          code: 'fractional_piece',
          productId: 'cabbage-napa',
        }),
        expect.objectContaining({
          code: 'fractional_piece',
          productId: 'onion-yellow',
        }),
      ]),
    );

    const halfMash = calculateShoppingList({
      selectedRecipes: [
        {
          recipeId: mash.id,
          servings: 2,
          selectedAt: '2026-07-22T10:30:00.000Z',
        },
      ],
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      halfMash.items.find(({ productId }) => productId === 'cauliflower-head'),
    ).toMatchObject({
      exactAmount: 0.5,
      suggestedPurchaseAmount: 1,
      purchaseSuggestionKind: 'rounded_up_piece',
    });
    expect(
      halfMash.items.find(({ productId }) => productId === 'leek'),
    ).toMatchObject({
      exactAmount: 0.5,
      suggestedPurchaseAmount: 1,
      purchaseSuggestionKind: 'rounded_up_piece',
    });
    expect(
      halfMash.warnings
        .filter(({ code }) => code === 'fractional_piece')
        .map(({ productId }) => productId)
        .sort(),
    ).toEqual(['cauliflower-head', 'garlic-clove', 'leek']);
  });

  it('підтримує pantry, purchased, stale і recalculate з Batch 05', () => {
    const recipe = productionRecipes.find(
      ({ id }) => id === 'recipe-fish-tacos-tomatillo-mayo',
    )!;
    const selection = {
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: '2026-07-22T11:00:00.000Z',
    };
    const result = calculateShoppingList({
      selectedRecipes: [selection],
      recipes: productionRecipes,
      products: productionProducts,
    });
    const cabbage = result.items.find(
      ({ productId }) => productId === 'cabbage-napa',
    )!;
    const key = getShoppingItemKey(cabbage);
    const calculated = shoppingReducer(
      { ...initialShoppingState, selectedRecipes: [selection] },
      { type: 'calculationSucceeded', result, signature: 'batch-05' },
    );
    const pantry = shoppingReducer(calculated, {
      type: 'toggleItemMark',
      key,
      mark: 'pantryExcluded',
    });
    const purchased = shoppingReducer(pantry, {
      type: 'toggleItemMark',
      key,
      mark: 'purchased',
    });
    expect(purchased.itemMarks[key]).toEqual({
      pantryExcluded: false,
      purchased: true,
    });
    const stale = shoppingReducer(purchased, {
      type: 'updateServings',
      recipeId: recipe.id,
      servings: 8,
    });
    expect(stale.isStale).toBe(true);
    const recalculatedResult = calculateShoppingList({
      selectedRecipes: stale.selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    const recalculated = shoppingReducer(stale, {
      type: 'calculationSucceeded',
      result: recalculatedResult,
      signature: 'batch-05-scaled',
    });
    expect(recalculated.isStale).toBe(false);
    expect(
      recalculated.calculationResult?.items.find(
        ({ productId }) => productId === 'cabbage-napa',
      )?.exactAmount,
    ).toBe(0.5);
  });

  it('імпортує лише чотири погоджені original recipes Batch 06 після незмінених 19', () => {
    expect(productionRecipes.slice(0, 19).map(({ id }) => id)).toEqual([
      'recipe-rice-pudding-gbc',
      'recipe-seasoned-baked-cod-mayo',
      'recipe-golden-applesauce-umass',
      'recipe-pumpkin-soup-mayo',
      'recipe-garlic-mashed-potatoes-mayo',
      'recipe-simple-porridge-dbth',
      'recipe-easy-carrot-soup-nhs',
      'recipe-poached-cod-low-fat-milk-gbc',
      'recipe-semolina-porridge-nwk',
      'recipe-steamed-water-egg-custard-food52',
      'recipe-summer-vegetable-soup-mayo',
      'recipe-potato-fennel-soup-mayo',
      'recipe-japanese-rice-porridge-okayu-joc',
      'recipe-chicken-sausage-meatballs-mayo',
      'recipe-cod-lemon-capers-mayo',
      'recipe-carrot-soup-mayo',
      'recipe-cauliflower-mash-mayo',
      'recipe-orange-rosemary-roasted-chicken-mayo',
      'recipe-fish-tacos-tomatillo-mayo',
    ]);

    const batch06 = productionRecipes.slice(19, 23);
    expect(batch06.map(({ id, slug }) => ({ id, slug }))).toEqual([
      {
        id: 'recipe-banana-raspberry-porridge-nhs',
        slug: 'vivsiana-kasha-z-bananom-i-malynoiu',
      },
      {
        id: 'recipe-cold-potato-leek-soup-mayo',
        slug: 'kholodnyi-kartopliano-poreievyi-sup',
      },
      {
        id: 'recipe-balsamic-feta-chicken-mayo',
        slug: 'zapechena-kuriacha-hrudka-z-balzamikom-i-fetoiu',
      },
      {
        id: 'recipe-blackened-sole-mayo',
        slug: 'priana-kambala-na-patelni',
      },
    ]);
    for (const recipe of batch06) {
      expect(recipe).toMatchObject({
        originStatus: 'original',
        adaptations: [],
        reviewStatus: 'medically_checked',
      });
      expect(recipe.dietCompatibility).toHaveLength(9);
    }
  });

  it('зберігає канонічні source URL і не імпортує вісім hold candidates Batch 06', () => {
    expect(
      productionRecipeSources.slice(19, 23).map(({ id, url }) => ({ id, url })),
    ).toEqual([
      {
        id: 'nhs-banana-raspberry-porridge',
        url: 'https://www.nhs.uk/healthier-families/recipes/banana-and-raspberry-porridge/',
      },
      {
        id: 'mayo-cold-potato-leek-soup',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/cold-potatoleek-soup-vichyssoise/rcp-20049767',
      },
      {
        id: 'mayo-balsamic-feta-chicken',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-feta-chicken/rcp-20197661',
      },
      {
        id: 'mayo-blackened-sole',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/blackened-sole/rcp-20197679',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/sweet-potato-souffle/rcp-20197764',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/sweet-carrots/rcp-20049722',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/corn-pudding/rcp-20166401',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/vanilla-poached-peaches/rcp-20049725',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/oriental-chicken-with-braised-pineapple-ring/rcp-20049688',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/honey-crusted-chicken/rcp-20197709',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-roughy-with-lemon-and-thyme/rcp-20049750',
        'https://www.nhs.uk/healthier-families/recipes/fabulous-fish-pie/',
      ]),
    );
  });

  it('зберігає quantities, conversions і повні audited matrices Batch 06', () => {
    const batch06 = productionRecipes.slice(19, 23);
    const expectedStatuses = [
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
    ];
    batch06.forEach((recipe, index) => {
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expectedStatuses[index],
      );
      expect(recipe.dietCompatibility).not.toContainEqual(
        expect.objectContaining({ status: 'compatible_with_adaptation' }),
      );
    });

    const porridge = batch06[0];
    expect(
      porridge.ingredients.map(({ productId, amount, unit }) => ({
        productId,
        amount,
        unit,
      })),
    ).toEqual([
      { productId: 'oats', amount: 200, unit: 'g' },
      { productId: 'milk-fat-free', amount: 300, unit: 'ml' },
      { productId: 'banana-large-ripe', amount: 2, unit: 'piece' },
      { productId: 'raspberry', amount: 200, unit: 'g' },
      { productId: 'greek-yoghurt-fat-free', amount: 4, unit: 'tbsp' },
    ]);
    expect(porridge.stepsUk.join(' ')).toContain('750 мл води');

    const soup = batch06[1];
    expect(
      soup.ingredients.find(
        ({ productId }) => productId === 'chicken-broth-unsalted',
      )?.amount,
    ).toBe(946.3528);
    expect(
      soup.ingredients.find(
        ({ productId }) => productId === 'evaporated-skim-milk',
      )?.amount,
    ).toBe(473.1764);
    expect(
      soup.ingredients.find(({ productId }) => productId === 'olive-oil')
        ?.amount,
    ).toBe(14.7868);
    expect(soup.stepsUk.join(' ')).toMatch(/охолодити|холодн/i);

    const chicken = batch06[2];
    expect(
      chicken.ingredients.find(
        ({ productId }) => productId === 'chicken-breast-boneless-skinless',
      )?.amount,
    ).toBe(680.38848);
    expect(
      chicken.ingredients.find(
        ({ productId }) => productId === 'balsamic-vinegar',
      )?.amount,
    ).toBe(118.2941);
    expect(chicken.stepsUk.join(' ')).toMatch(/165°F.*74°C/);

    const sole = batch06[3];
    expect(
      sole.ingredients.find(({ productId }) => productId === 'sole-fillet')
        ?.amount,
    ).toBe(226.79616);
    expect(
      sole.ingredients
        .filter(({ productId }) =>
          [
            'paprika-ground',
            'onion-powder',
            'salt',
            'thyme-dried',
            'garlic-powder',
            'sugar-granulated',
            'black-pepper-ground',
            'oregano-dried',
            'cumin-ground',
            'cayenne-pepper',
          ].includes(productId),
        )
        .reduce((sum, ingredient) => sum + ingredient.amount, 0),
    ).toBe(2);
    expect(sole.stepsUk.join(' ')).toMatch(/16 ч\. л\..*2 ч\. л\./);
    expect(sole.stepsUk.join(' ')).toMatch(/145°F.*63°C/);
  });

  it('масштабує Batch 06 на 0,5×, 1× і 2× без overcount process materials', () => {
    const batch06 = productionRecipes.slice(19, 23);
    for (const recipe of batch06) {
      for (const factor of [0.5, 1, 2]) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              scaledAmount === originalAmount * factor,
          ),
        ).toBe(true);
      }
    }

    const sole = batch06[3];
    for (const [factor, expectedTsp] of [
      [0.5, 1],
      [1, 2],
      [2, 4],
    ] as const) {
      const scaled = scaleRecipe(sole, sole.baseServings * factor);
      expect(
        scaled.ingredients
          .filter(({ ingredient }) =>
            [
              'paprika-ground',
              'onion-powder',
              'salt',
              'thyme-dried',
              'garlic-powder',
              'sugar-granulated',
              'black-pepper-ground',
              'oregano-dried',
              'cumin-ground',
              'cayenne-pepper',
            ].includes(ingredient.productId),
          )
          .reduce((sum, ingredient) => sum + ingredient.scaledAmount, 0),
      ).toBe(expectedTsp);
    }

    const result = calculateShoppingList({
      selectedRecipes: batch06.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-24T10:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(result.items.some(({ productId }) => productId === 'water')).toBe(
      false,
    );
    expect(
      result.items.filter(({ productId }) => productId === 'olive-oil'),
    ).toHaveLength(2);
    expect(
      result.items.find(({ productId }) => productId === 'banana-large-ripe'),
    ).toMatchObject({
      exactAmount: 2,
      suggestedPurchaseAmount: 2,
    });
    expect(
      result.items.some(({ displayNameUk }) =>
        /spray|маринад/i.test(displayNameUk),
      ),
    ).toBe(false);
  });

  it('підтримує pantry, purchased, stale і recalculate з Batch 06', () => {
    const recipe = productionRecipes.find(
      ({ id }) => id === 'recipe-blackened-sole-mayo',
    )!;
    const selection = {
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: '2026-07-24T11:00:00.000Z',
    };
    const result = calculateShoppingList({
      selectedRecipes: [selection],
      recipes: productionRecipes,
      products: productionProducts,
    });
    const sole = result.items.find(
      ({ productId }) => productId === 'sole-fillet',
    )!;
    const key = getShoppingItemKey(sole);
    const calculated = shoppingReducer(
      { ...initialShoppingState, selectedRecipes: [selection] },
      { type: 'calculationSucceeded', result, signature: 'batch-06' },
    );
    const purchased = shoppingReducer(calculated, {
      type: 'toggleItemMark',
      key,
      mark: 'purchased',
    });
    expect(purchased.itemMarks[key]?.purchased).toBe(true);
    const stale = shoppingReducer(purchased, {
      type: 'updateServings',
      recipeId: recipe.id,
      servings: 4,
    });
    expect(stale.isStale).toBe(true);
    const recalculated = shoppingReducer(stale, {
      type: 'calculationSucceeded',
      result: calculateShoppingList({
        selectedRecipes: stale.selectedRecipes,
        recipes: productionRecipes,
        products: productionProducts,
      }),
      signature: 'batch-06-scaled',
    });
    expect(recalculated.isStale).toBe(false);
    expect(
      recalculated.calculationResult?.items.find(
        ({ productId }) => productId === 'sole-fillet',
      )?.exactAmount,
    ).toBe(453.59232);
  });

  it('імпортує лише три погоджені original recipes Batch 07 після незмінених 23', () => {
    expect(productionRecipes.slice(0, 23).map(({ id }) => id)).toEqual([
      'recipe-rice-pudding-gbc',
      'recipe-seasoned-baked-cod-mayo',
      'recipe-golden-applesauce-umass',
      'recipe-pumpkin-soup-mayo',
      'recipe-garlic-mashed-potatoes-mayo',
      'recipe-simple-porridge-dbth',
      'recipe-easy-carrot-soup-nhs',
      'recipe-poached-cod-low-fat-milk-gbc',
      'recipe-semolina-porridge-nwk',
      'recipe-steamed-water-egg-custard-food52',
      'recipe-summer-vegetable-soup-mayo',
      'recipe-potato-fennel-soup-mayo',
      'recipe-japanese-rice-porridge-okayu-joc',
      'recipe-chicken-sausage-meatballs-mayo',
      'recipe-cod-lemon-capers-mayo',
      'recipe-carrot-soup-mayo',
      'recipe-cauliflower-mash-mayo',
      'recipe-orange-rosemary-roasted-chicken-mayo',
      'recipe-fish-tacos-tomatillo-mayo',
      'recipe-banana-raspberry-porridge-nhs',
      'recipe-cold-potato-leek-soup-mayo',
      'recipe-balsamic-feta-chicken-mayo',
      'recipe-blackened-sole-mayo',
    ]);

    const batch07 = productionRecipes.slice(23, 26);
    expect(batch07.map(({ id, slug }) => ({ id, slug }))).toEqual([
      {
        id: 'recipe-balsamic-roast-chicken-mayo',
        slug: 'zapekena-kurka-z-balzamichnym-sousom',
      },
      {
        id: 'recipe-halibut-tomato-basil-salsa-mayo',
        slug: 'paltus-iz-tomatno-bazylikovoiu-salsoiu',
      },
      {
        id: 'recipe-broiled-white-sea-bass-mayo',
        slug: 'bilyi-morskyi-okun-pid-hrylem',
      },
    ]);
    for (const recipe of batch07) {
      expect(recipe).toMatchObject({
        originStatus: 'original',
        adaptations: [],
        reviewStatus: 'medically_checked',
      });
      expect(recipe.dietCompatibility).toHaveLength(9);
    }
    expect(
      batch07.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(27);
  });

  it('зберігає три accepted source URL Batch 07 і виключає всі hold/reject URL', () => {
    expect(
      productionRecipeSources.slice(23, 26).map(({ id, url }) => ({ id, url })),
    ).toEqual([
      {
        id: 'mayo-balsamic-roast-chicken',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-roast-chicken/rcp-20049638',
      },
      {
        id: 'mayo-halibut-tomato-basil-salsa',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/halibut-with-tomato-basil-salsa/rcp-20049671',
      },
      {
        id: 'mayo-broiled-white-sea-bass',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/broiled-white-sea-bass/rcp-20049750',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-oatmeal/rcp-20049931',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/banana-oatmeal-pancakes/rcp-20197673',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/broccoli-cheddar-bake/rcp-20049747',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/polenta-with-roasted-mediterranean-vegetables/rcp-20049695',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/hearty-chicken-bowl/rcp-20152940',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/french-country-chicken/rcp-20049778',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/mediterranean-fish-fillets/rcp-20125107',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/poached-pears/rcp-20049694',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/lemon-pudding-cakes/rcp-20197725',
      ]),
    );
    expect(
      productionRecipes
        .map(({ id }) => id)
        .some((id) => /b07-(?:0[1-6]|1[0-2])/i.test(id)),
    ).toBe(false);
  });

  it('зберігає exact quantities, endpoints і audited matrices Batch 07', () => {
    const [chicken, halibut, seaBass] = productionRecipes.slice(23, 74);
    const expectedStatuses = [
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
    ];
    [chicken, halibut, seaBass].forEach((recipe, index) => {
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expectedStatuses[index],
      );
    });

    expect(
      chicken.ingredients.map(({ productId, amount, unit }) => ({
        productId,
        amount,
        unit,
      })),
    ).toEqual([
      { productId: 'chicken-whole', amount: 1814.36948, unit: 'g' },
      { productId: 'rosemary-fresh', amount: 1, unit: 'tbsp' },
      { productId: 'garlic-clove', amount: 1, unit: 'piece' },
      { productId: 'olive-oil', amount: 1, unit: 'tbsp' },
      { productId: 'black-pepper-ground', amount: 0.125, unit: 'tsp' },
      { productId: 'rosemary-fresh', amount: 8, unit: 'piece' },
      { productId: 'balsamic-vinegar', amount: 118.294, unit: 'ml' },
      { productId: 'brown-sugar', amount: 1, unit: 'tsp' },
    ]);
    expect(chicken.stepsUk.join(' ')).toMatch(/165°F.*74°C/);
    expect(chicken.stepsUk.join(' ')).toMatch(/зняти шкіру/i);

    expect(
      halibut.ingredients.find(
        ({ productId }) => productId === 'halibut-fillet',
      )?.amount,
    ).toBe(453.59232);
    expect(halibut.stepsUk.join(' ')).toMatch(/непрозорою по всій товщині/i);

    expect(
      seaBass.ingredients.find(
        ({ productId }) => productId === 'white-sea-bass-fillet',
      )?.amount,
    ).toBe(226.79616);
    expect(seaBass.stepsUk.join(' ')).toMatch(/4 inch.*8–10 хвилин/i);
    expect(
      seaBass.ingredients.some(
        ({ productId }) => productId === 'black-pepper-ground',
      ),
    ).toBe(false);
  });

  it('масштабує й агрегує Batch 07 без process materials, orphan або duplicate products', () => {
    const batch07 = productionRecipes.slice(23, 26);
    for (const recipe of batch07) {
      for (const factor of [0.5, 1, 2]) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              scaledAmount === originalAmount * factor &&
              Number.isFinite(scaledAmount) &&
              scaledAmount > 0,
          ),
        ).toBe(true);
      }
    }

    const result = calculateShoppingList({
      selectedRecipes: batch07.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-24T12:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.find(({ productId }) => productId === 'balsamic-vinegar'),
    ).toMatchObject({ exactAmount: 118.294, exactUnit: 'ml' });
    expect(
      result.items.find(({ productId }) => productId === 'halibut-fillet'),
    ).toMatchObject({ exactAmount: 453.59232, exactUnit: 'g' });
    expect(
      result.items.find(
        ({ productId }) => productId === 'white-sea-bass-fillet',
      ),
    ).toMatchObject({ exactAmount: 226.79616, exactUnit: 'g' });
    expect(
      result.items.some(({ displayNameUk }) =>
        /spray|pepper to taste|process water/i.test(displayNameUk),
      ),
    ).toBe(false);

    const referencedProductIds = new Set(
      productionRecipes.flatMap((recipe) =>
        recipe.ingredients.map(({ productId }) => productId),
      ),
    );
    expect(
      productionProducts.every(({ id }) => referencedProductIds.has(id)),
    ).toBe(true);
    expect(
      new Set(
        productionProducts.map(({ canonicalNameUk }) =>
          canonicalNameUk.toLocaleLowerCase('uk'),
        ),
      ).size,
    ).toBe(productionProducts.length);
  });

  it('імпортує лише три погоджені original recipes Batch 08 після незмінених 26', () => {
    expect(productionRecipes.slice(0, 26).map(({ id }) => id)).toEqual([
      'recipe-rice-pudding-gbc',
      'recipe-seasoned-baked-cod-mayo',
      'recipe-golden-applesauce-umass',
      'recipe-pumpkin-soup-mayo',
      'recipe-garlic-mashed-potatoes-mayo',
      'recipe-simple-porridge-dbth',
      'recipe-easy-carrot-soup-nhs',
      'recipe-poached-cod-low-fat-milk-gbc',
      'recipe-semolina-porridge-nwk',
      'recipe-steamed-water-egg-custard-food52',
      'recipe-summer-vegetable-soup-mayo',
      'recipe-potato-fennel-soup-mayo',
      'recipe-japanese-rice-porridge-okayu-joc',
      'recipe-chicken-sausage-meatballs-mayo',
      'recipe-cod-lemon-capers-mayo',
      'recipe-carrot-soup-mayo',
      'recipe-cauliflower-mash-mayo',
      'recipe-orange-rosemary-roasted-chicken-mayo',
      'recipe-fish-tacos-tomatillo-mayo',
      'recipe-banana-raspberry-porridge-nhs',
      'recipe-cold-potato-leek-soup-mayo',
      'recipe-balsamic-feta-chicken-mayo',
      'recipe-blackened-sole-mayo',
      'recipe-balsamic-roast-chicken-mayo',
      'recipe-halibut-tomato-basil-salsa-mayo',
      'recipe-broiled-white-sea-bass-mayo',
    ]);

    const batch08 = productionRecipes.slice(26, 29);
    expect(batch08.map(({ id, slug }) => ({ id, slug }))).toEqual([
      {
        id: 'recipe-roasted-cornish-hen-mayo',
        slug: 'zapechena-kornishska-kurka',
      },
      {
        id: 'recipe-thyme-roasted-beets-mayo',
        slug: 'zapekanyi-buriak-z-chebretsem',
      },
      {
        id: 'recipe-orange-slices-citrus-syrup-mayo',
        slug: 'apelsynovi-skibochky-z-tsytrusovym-syropom',
      },
    ]);
    for (const recipe of batch08) {
      expect(recipe).toMatchObject({
        originStatus: 'original',
        adaptations: [],
        reviewStatus: 'medically_checked',
      });
      expect(recipe.dietCompatibility).toHaveLength(9);
    }
    expect(
      batch08.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(27);
  });

  it('зберігає три accepted source URL Batch 08 і виключає hold/reject URL', () => {
    expect(
      productionRecipeSources.slice(26, 29).map(({ id, url }) => ({ id, url })),
    ).toEqual([
      {
        id: 'mayo-roasted-cornish-hen',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-cornish-hen/rcp-20197741',
      },
      {
        id: 'mayo-thyme-roasted-beets',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/thyme-roasted-beets/rcp-20197766',
      },
      {
        id: 'mayo-orange-slices-citrus-syrup',
        url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-slices-with-citrus-syrup/rcp-20049616',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-chicken-and-wild-rice-with-onion-and-tarragon/rcp-20049636',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/italian-chicken-and-vegetable-packet/rcp-20135324',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/brown-rice-pilaf-with-asparagus-and-mushrooms/rcp-20049647',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-squash-soup/rcp-20049957',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/dijon-parmesan-crusted-salmon/rcp-20197715',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/almond-crusted-chicken/rcp-20197655',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/crispy-baked-chicken-legs/rcp-20166398',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/parmesan-roasted-cauliflower/rcp-20197731',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/baked-blueberry-french-toast/rcp-20049934',
      ]),
    );
  });

  it('зберігає exact quantities, endpoints і audited matrices Batch 08', () => {
    const [hen, beets, oranges] = productionRecipes.slice(26, 29);
    const expectedStatuses = [
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'compatible',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
    ];
    [hen, beets, oranges].forEach((recipe, index) => {
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expectedStatuses[index],
      );
    });

    expect(
      hen.ingredients.map(({ productId, amount, unit }) => ({
        productId,
        amount,
        unit,
      })),
    ).toEqual([
      { productId: 'cornish-hen-whole', amount: 907.18464, unit: 'g' },
      { productId: 'orange-fresh', amount: 1, unit: 'piece' },
      { productId: 'garlic-clove', amount: 2, unit: 'piece' },
      { productId: 'thyme-fresh', amount: 1, unit: 'tsp' },
      { productId: 'rosemary-fresh', amount: 1, unit: 'tsp' },
      { productId: 'kosher-salt', amount: 0.75, unit: 'tsp' },
      { productId: 'black-pepper-ground', amount: 0.25, unit: 'tsp' },
    ]);
    expect(hen.stepsUk.join(' ')).toMatch(/160°F.*165°F/);
    expect(hen.stepsUk.join(' ')).toMatch(/зняти та викинути шкіру/i);

    expect(
      beets.ingredients.find(({ productId }) => productId === 'beet-medium'),
    ).toMatchObject({ amount: 2, unit: 'piece' });
    expect(beets.stepsUk.join(' ')).toMatch(/40 хвилин.*5–10 хвилин/);

    expect(
      oranges.ingredients.find(({ productId }) => productId === 'orange-juice'),
    ).toMatchObject({ amount: 354.882, unit: 'ml' });
    expect(
      oranges.ingredients.find(
        ({ productId }) => productId === 'orange-liqueur',
      ),
    ).toMatchObject({ amount: 2, unit: 'tbsp', optional: true });
    expect(oranges.technologyNotesUk?.join(' ')).toMatch(
      /process material.*не входить до shopping/i,
    );
  });

  it('масштабує й агрегує Batch 08, керує optional та не додає process water', () => {
    const batch08 = productionRecipes.slice(26, 29);
    for (const recipe of batch08) {
      for (const factor of [0.5, 1, 2]) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              scaledAmount === originalAmount * factor &&
              Number.isFinite(scaledAmount) &&
              scaledAmount > 0,
          ),
        ).toBe(true);
      }
    }

    const selectedRecipes = batch08.map((recipe, index) => ({
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: `2026-07-24T13:0${index}:00.000Z`,
    }));
    const baseResult = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      baseResult.items.find(({ productId }) => productId === 'orange-fresh'),
    ).toMatchObject({ exactAmount: 5, exactUnit: 'piece' });
    expect(
      baseResult.items.find(
        ({ productId }) => productId === 'cornish-hen-whole',
      ),
    ).toMatchObject({ exactAmount: 907.18464, exactUnit: 'g' });
    expect(
      baseResult.items.some(({ productId }) => productId === 'orange-liqueur'),
    ).toBe(false);
    expect(
      baseResult.items.some(({ displayNameUk }) =>
        /вода|цедра|process/i.test(displayNameUk),
      ),
    ).toBe(false);

    const withOptional = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
      options: { includeOptionalIngredients: true },
    });
    expect(
      withOptional.items.find(
        ({ productId }) => productId === 'orange-liqueur',
      ),
    ).toMatchObject({ exactAmount: 6, exactUnit: 'tsp' });
  });

  it('append-only імпортує чотири original recipes Batch 09 після незмінених 29', () => {
    expect(productionRecipes.slice(0, 29).map(({ id }) => id)).toEqual([
      'recipe-rice-pudding-gbc',
      'recipe-seasoned-baked-cod-mayo',
      'recipe-golden-applesauce-umass',
      'recipe-pumpkin-soup-mayo',
      'recipe-garlic-mashed-potatoes-mayo',
      'recipe-simple-porridge-dbth',
      'recipe-easy-carrot-soup-nhs',
      'recipe-poached-cod-low-fat-milk-gbc',
      'recipe-semolina-porridge-nwk',
      'recipe-steamed-water-egg-custard-food52',
      'recipe-summer-vegetable-soup-mayo',
      'recipe-potato-fennel-soup-mayo',
      'recipe-japanese-rice-porridge-okayu-joc',
      'recipe-chicken-sausage-meatballs-mayo',
      'recipe-cod-lemon-capers-mayo',
      'recipe-carrot-soup-mayo',
      'recipe-cauliflower-mash-mayo',
      'recipe-orange-rosemary-roasted-chicken-mayo',
      'recipe-fish-tacos-tomatillo-mayo',
      'recipe-banana-raspberry-porridge-nhs',
      'recipe-cold-potato-leek-soup-mayo',
      'recipe-balsamic-feta-chicken-mayo',
      'recipe-blackened-sole-mayo',
      'recipe-balsamic-roast-chicken-mayo',
      'recipe-halibut-tomato-basil-salsa-mayo',
      'recipe-broiled-white-sea-bass-mayo',
      'recipe-roasted-cornish-hen-mayo',
      'recipe-thyme-roasted-beets-mayo',
      'recipe-orange-slices-citrus-syrup-mayo',
    ]);

    const batch09 = productionRecipes.slice(29, 33);
    expect(batch09.map(({ id, slug }) => ({ id, slug }))).toEqual([
      {
        id: 'recipe-blueberry-banana-smoothie-nhs',
        slug: 'chornychnyi-smuzi-z-bananom',
      },
      {
        id: 'recipe-pizza-crumpets-nhs',
        slug: 'krampety-z-tomatamy-i-syrom',
      },
      {
        id: 'recipe-warm-bananas-yoghurt-nhs',
        slug: 'tepli-banany-z-yohurtom',
      },
      {
        id: 'recipe-carrot-courgette-muffins-nhs',
        slug: 'morkviano-kabachkovi-mafiny',
      },
    ]);
    expect(
      batch09.every(
        (recipe) =>
          recipe.originStatus === 'original' &&
          recipe.adaptations.length === 0 &&
          recipe.reviewStatus === 'medically_checked' &&
          recipe.dietCompatibility.length === 9,
      ),
    ).toBe(true);
    expect(
      batch09.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(36);
  });

  it('зберігає чотири canonical NHS sources Batch 09 і не імпортує hold URL', () => {
    expect(
      productionRecipeSources.slice(29, 33).map(({ id, url }) => ({ id, url })),
    ).toEqual([
      {
        id: 'nhs-blueberry-banana-smoothie',
        url: 'https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-smoothie/',
      },
      {
        id: 'nhs-pizza-crumpets',
        url: 'https://www.nhs.uk/healthier-families/recipes/pizza-crumpets/',
      },
      {
        id: 'nhs-warm-bananas-yoghurt',
        url: 'https://www.nhs.uk/healthier-families/recipes/warm-bananas-and-yoghurt/',
      },
      {
        id: 'nhs-carrot-courgette-muffins',
        url: 'https://www.nhs.uk/healthier-families/recipes/carrot-and-courgette-muffins/',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-muffins/',
        'https://www.nhs.uk/healthier-families/recipes/creamy-hummus-dip-with-pitta-bread-and-vegetable-sticks/',
        'https://www.nhs.uk/healthier-families/recipes/veggie-spag-bol-recipe/',
        'https://www.nhs.uk/healthier-families/recipes/vegetable-jalfrezi/',
        'https://www.nhs.uk/healthier-families/recipes/pasta-ratatouille-bake/',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/quinoa-salad/rcp-20125126',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/green-smoothie/rcp-20049958',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-dream/rcp-20049615',
      ]),
    );
  });

  it('зберігає source quantities, optional policy й audited statuses Batch 09', () => {
    const [smoothie, crumpets, bananas, muffins] = productionRecipes.slice(
      29,
      33,
    );
    expect(
      smoothie.ingredients.map(({ productId, amount, unit, optional }) => ({
        productId,
        amount,
        unit,
        optional,
      })),
    ).toEqual([
      {
        productId: 'blueberry-fresh-or-frozen',
        amount: 75,
        unit: 'g',
        optional: false,
      },
      {
        productId: 'banana-small-ripe',
        amount: 2,
        unit: 'piece',
        optional: false,
      },
      {
        productId: 'milk-low-fat',
        amount: 400,
        unit: 'ml',
        optional: false,
      },
      {
        productId: 'vanilla-extract',
        amount: 0.5,
        unit: 'tsp',
        optional: true,
      },
    ]);
    expect(
      crumpets.ingredients.map(({ productId, amount, unit }) => ({
        productId,
        amount,
        unit,
      })),
    ).toEqual([
      { productId: 'crumpet', amount: 4, unit: 'piece' },
      { productId: 'tomato-puree', amount: 4, unit: 'tbsp' },
      { productId: 'tomato-fresh', amount: 4, unit: 'piece' },
      { productId: 'mixed-herbs-dried', amount: 2, unit: 'tsp' },
      { productId: 'hard-cheese-reduced-fat', amount: 40, unit: 'g' },
      { productId: 'black-pepper-ground', amount: 1, unit: 'pinch' },
    ]);
    expect(
      bananas.ingredients.map(({ productId, amount, unit }) => ({
        productId,
        amount,
        unit,
      })),
    ).toEqual([
      { productId: 'spread-lower-fat', amount: 20, unit: 'g' },
      { productId: 'banana-ripe', amount: 4, unit: 'piece' },
      { productId: 'orange-fresh', amount: 1, unit: 'piece' },
      {
        productId: 'greek-yoghurt-low-fat-natural',
        amount: 4,
        unit: 'tbsp',
      },
    ]);
    expect(
      muffins.ingredients.map(({ productId, amount, unit }) => ({
        productId,
        amount,
        unit,
      })),
    ).toEqual([
      { productId: 'spread-lower-fat', amount: 125, unit: 'g' },
      { productId: 'milk-fat-free', amount: 2, unit: 'tbsp' },
      { productId: 'egg', amount: 2, unit: 'piece' },
      { productId: 'carrot', amount: 100, unit: 'g' },
      { productId: 'zucchini', amount: 100, unit: 'g' },
      {
        productId: 'wholemeal-self-raising-flour',
        amount: 100,
        unit: 'g',
      },
      { productId: 'baking-powder', amount: 1, unit: 'tsp' },
      { productId: 'mixed-herbs-dried', amount: 1, unit: 'tsp' },
      { productId: 'oats', amount: 75, unit: 'g' },
    ]);

    const expectedStatuses = [
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
    ];
    [smoothie, crumpets, bananas, muffins].forEach((recipe, index) => {
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expectedStatuses[index],
      );
    });
  });

  it('масштабує й агрегує Batch 09 без orphan або duplicate products', () => {
    const batch09 = productionRecipes.slice(29, 33);
    for (const recipe of batch09) {
      for (const factor of [0.5, 1, 2]) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              scaledAmount === originalAmount * factor &&
              Number.isFinite(scaledAmount) &&
              scaledAmount > 0,
          ),
        ).toBe(true);
      }
    }

    const selectedRecipes = batch09.map((recipe, index) => ({
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: `2026-07-24T14:0${index}:00.000Z`,
    }));
    const baseResult = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      baseResult.items.find(
        ({ productId }) => productId === 'spread-lower-fat',
      ),
    ).toMatchObject({ exactAmount: 145, exactUnit: 'g' });
    expect(
      baseResult.items.find(
        ({ productId }) => productId === 'mixed-herbs-dried',
      ),
    ).toMatchObject({ exactAmount: 3, exactUnit: 'tsp' });
    expect(
      baseResult.items.some(({ productId }) => productId === 'vanilla-extract'),
    ).toBe(false);

    const withOptional = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
      options: { includeOptionalIngredients: true },
    });
    expect(
      withOptional.items.find(
        ({ productId }) => productId === 'vanilla-extract',
      ),
    ).toMatchObject({ exactAmount: 0.5, exactUnit: 'tsp' });

    const referencedProductIds = new Set(
      productionRecipes.flatMap((recipe) =>
        recipe.ingredients.map(({ productId }) => productId),
      ),
    );
    expect(
      productionProducts.every(({ id }) => referencedProductIds.has(id)),
    ).toBe(true);
    expect(
      new Set(
        productionProducts.map(({ canonicalNameUk }) =>
          canonicalNameUk.toLocaleLowerCase('uk'),
        ),
      ).size,
    ).toBe(productionProducts.length);
  });

  it('append-only імпортує чотири original recipes Batch 10 після незмінених 33', () => {
    const previousIds = productionRecipes.slice(0, 33).map(({ id }) => id);
    expect(previousIds.slice(-4)).toEqual([
      'recipe-blueberry-banana-smoothie-nhs',
      'recipe-pizza-crumpets-nhs',
      'recipe-warm-bananas-yoghurt-nhs',
      'recipe-carrot-courgette-muffins-nhs',
    ]);

    const batch10 = productionRecipes.slice(33, 37);
    expect(
      batch10.map(({ id, slug, titleUk, baseServings, ingredients }) => ({
        id,
        slug,
        titleUk,
        baseServings,
        ingredientCount: ingredients.length,
      })),
    ).toEqual([
      {
        id: 'recipe-three-bears-breakfast-nhs',
        slug: 'vivsiana-kasha-try-vedmedi',
        titleUk: 'Вівсяна каша «Три ведмеді»',
        baseServings: 4,
        ingredientCount: 6,
      },
      {
        id: 'recipe-easy-overnight-oats-nhs',
        slug: 'prosta-vivsianka-na-nich',
        titleUk: 'Проста вівсянка на ніч',
        baseServings: 4,
        ingredientCount: 8,
      },
      {
        id: 'recipe-easy-banana-ice-cream-nhs',
        slug: 'proste-bananove-morozyvo',
        titleUk: 'Просте бананове морозиво',
        baseServings: 4,
        ingredientCount: 1,
      },
      {
        id: 'recipe-mediterranean-potato-tray-bake-nhs',
        slug: 'seredzemnomorska-kartoplia-z-ovochamy',
        titleUk: 'Середземноморська картопля з овочами',
        baseServings: 4,
        ingredientCount: 8,
      },
    ]);
    expect(
      batch10.every(
        (recipe) =>
          recipe.originStatus === 'original' &&
          recipe.adaptations.length === 0 &&
          recipe.reviewStatus === 'medically_checked' &&
          recipe.dietCompatibility.length === 9,
      ),
    ).toBe(true);
    expect(
      batch10.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(36);
  });

  it('зберігає canonical sources і не імпортує вісім hold URL Batch 10', () => {
    expect(
      productionRecipeSources.slice(33, 37).map(({ id, url }) => ({ id, url })),
    ).toEqual([
      {
        id: 'nhs-three-bears-breakfast',
        url: 'https://www.nhs.uk/healthier-families/recipes/three-bears-breakfast/',
      },
      {
        id: 'nhs-easy-overnight-oats',
        url: 'https://www.nhs.uk/healthier-families/recipes/easy-overnight-oats/',
      },
      {
        id: 'nhs-easy-banana-ice-cream',
        url: 'https://www.nhs.uk/healthier-families/recipes/easy-frozen-banana-ice-cream/',
      },
      {
        id: 'nhs-mediterranean-potato-tray-bake',
        url: 'https://www.nhs.uk/healthier-families/recipes/mediterranean-potato-bake/',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.nhs.uk/healthier-families/recipes/super-scrambled-eggs/',
        'https://www.nhs.uk/healthier-families/recipes/meat-free-cottage-pie/',
        'https://www.nhs.uk/healthier-families/recipes/veg-mix-with-cheese-sauce/',
        'https://www.nhs.uk/healthier-families/recipes/roasted-root-veg-with-beetroot-and-cucumber-dips/',
        'https://www.nhs.uk/healthier-families/recipes/herby-pasta-with-veg/',
        'https://www.nhs.uk/healthier-families/recipes/super-mixed-veg-rice/',
        'https://www.nhs.uk/healthier-families/recipes/sweet-potato-chips-with-salsa/',
        'https://www.nhs.uk/healthier-families/recipes/no-pastry-mini-mushroom-quiches/',
      ]),
    );
  });

  it('переносить exact audited compatibility matrix 36/36 Batch 10', () => {
    const expectedStatuses = [
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
    ];
    productionRecipes.slice(33, 37).forEach((recipe, index) => {
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expectedStatuses[index],
      );
    });
  });

  it('додає лише потрібні products і безпечно масштабує shopping Batch 10', () => {
    expect(productionProducts.slice(113, 123).map(({ id }) => id)).toEqual([
      'yoghurt-low-fat-natural',
      'cranberries-dried',
      'apricots-ready-to-eat',
      'sultanas',
      'apple-juice-unsweetened',
      'salad-potatoes',
      'pine-nuts',
      'aubergine',
      'bell-pepper-red',
      'red-pesto',
    ]);

    const batch10 = productionRecipes.slice(33, 37);
    for (const recipe of batch10) {
      const scaled = scaleRecipe(recipe, recipe.baseServings * 2);
      expect(
        scaled.ingredients.every(
          ({ originalAmount, scaledAmount }) =>
            scaledAmount === originalAmount * 2 &&
            Number.isFinite(scaledAmount),
        ),
      ).toBe(true);
    }
    const selectedRecipes = batch10.map((recipe, index) => ({
      recipeId: recipe.id,
      servings: recipe.baseServings,
      selectedAt: `2026-07-25T10:0${index}:00.000Z`,
    }));
    const baseResult = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      baseResult.items.find(({ productId }) => productId === 'oats'),
    ).toMatchObject({ exactAmount: 350, exactUnit: 'g' });
    expect(
      baseResult.items.find(({ productId }) => productId === 'salad-potatoes'),
    ).toMatchObject({ exactAmount: 800, exactUnit: 'g' });
    expect(
      baseResult.items.some(({ productId }) => productId === 'red-pesto'),
    ).toBe(false);

    const withOptional = calculateShoppingList({
      selectedRecipes,
      recipes: productionRecipes,
      products: productionProducts,
      options: { includeOptionalIngredients: true },
    });
    expect(
      withOptional.items.find(({ productId }) => productId === 'red-pesto'),
    ).toMatchObject({ exactAmount: 3, exactUnit: 'tsp' });
    expect(
      withOptional.items.every(
        ({ exactAmount }) => Number.isFinite(exactAmount) && exactAmount > 0,
      ),
    ).toBe(true);
  });

  it('append-only імпортує три original recipes Batch 11 після незмінених 37', () => {
    expect(productionRecipes.slice(0, 37).map(({ id }) => id)).toEqual([
      'recipe-rice-pudding-gbc',
      'recipe-seasoned-baked-cod-mayo',
      'recipe-golden-applesauce-umass',
      'recipe-pumpkin-soup-mayo',
      'recipe-garlic-mashed-potatoes-mayo',
      'recipe-simple-porridge-dbth',
      'recipe-easy-carrot-soup-nhs',
      'recipe-poached-cod-low-fat-milk-gbc',
      'recipe-semolina-porridge-nwk',
      'recipe-steamed-water-egg-custard-food52',
      'recipe-summer-vegetable-soup-mayo',
      'recipe-potato-fennel-soup-mayo',
      'recipe-japanese-rice-porridge-okayu-joc',
      'recipe-chicken-sausage-meatballs-mayo',
      'recipe-cod-lemon-capers-mayo',
      'recipe-carrot-soup-mayo',
      'recipe-cauliflower-mash-mayo',
      'recipe-orange-rosemary-roasted-chicken-mayo',
      'recipe-fish-tacos-tomatillo-mayo',
      'recipe-banana-raspberry-porridge-nhs',
      'recipe-cold-potato-leek-soup-mayo',
      'recipe-balsamic-feta-chicken-mayo',
      'recipe-blackened-sole-mayo',
      'recipe-balsamic-roast-chicken-mayo',
      'recipe-halibut-tomato-basil-salsa-mayo',
      'recipe-broiled-white-sea-bass-mayo',
      'recipe-roasted-cornish-hen-mayo',
      'recipe-thyme-roasted-beets-mayo',
      'recipe-orange-slices-citrus-syrup-mayo',
      'recipe-blueberry-banana-smoothie-nhs',
      'recipe-pizza-crumpets-nhs',
      'recipe-warm-bananas-yoghurt-nhs',
      'recipe-carrot-courgette-muffins-nhs',
      'recipe-three-bears-breakfast-nhs',
      'recipe-easy-overnight-oats-nhs',
      'recipe-easy-banana-ice-cream-nhs',
      'recipe-mediterranean-potato-tray-bake-nhs',
    ]);

    const batch11 = productionRecipes.slice(37, 40);
    expect(
      batch11.map(
        ({
          id,
          slug,
          titleUk,
          baseServings,
          yieldDescriptionUk,
          ingredients,
        }) => ({
          id,
          slug,
          titleUk,
          baseServings,
          yieldDescriptionUk,
          ingredientCount: ingredients.length,
        }),
      ),
    ).toEqual([
      {
        id: 'recipe-roasted-parsnips-carrots-medlineplus',
        slug: 'zapecheni-pasternak-i-morkva',
        titleUk: 'Запечені пастернак і морква',
        baseServings: 6,
        yieldDescriptionUk: '6 порцій; розмір порції — 1/2 cup (116 г).',
        ingredientCount: 6,
      },
      {
        id: 'recipe-potato-wedges-medlineplus',
        slug: 'kartopliani-chastochky-zi-spetsiiamy',
        titleUk: 'Картопляні часточки зі спеціями',
        baseServings: 8,
        yieldDescriptionUk: '8 порцій; розмір порції — 3 часточки (119 г).',
        ingredientCount: 6,
      },
      {
        id: 'recipe-perfect-hard-cooked-egg-medlineplus',
        slug: 'iaitse-zvarene-kruto',
        titleUk: 'Яйце, зварене круто',
        baseServings: 1,
        yieldDescriptionUk: '1 порція — 1 яйце (50 г).',
        ingredientCount: 1,
      },
    ]);
    expect(
      batch11.every(
        (recipe) =>
          recipe.originStatus === 'original' &&
          recipe.adaptations.length === 0 &&
          recipe.reviewStatus === 'medically_checked' &&
          recipe.dietCompatibility.length === 9,
      ),
    ).toBe(true);
    expect(
      batch11.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(27);
    expect(
      productionRecipes
        .slice(0, 41)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(369);
  });

  it('зберігає три canonical MedlinePlus sources і не імпортує hold Batch 11', () => {
    expect(
      productionRecipeSources.slice(37, 40).map(({ id, title, url }) => ({
        id,
        title,
        url,
      })),
    ).toEqual([
      {
        id: 'medlineplus-roasted-parsnips-carrots',
        title: 'Roasted Parsnips and Carrots',
        url: 'https://medlineplus.gov/recipes/roasted-parsnips-and-carrots/',
      },
      {
        id: 'medlineplus-potato-wedges',
        title: 'Potato Wedges',
        url: 'https://medlineplus.gov/recipes/potato-wedges/',
      },
      {
        id: 'medlineplus-perfect-hard-cooked-eggs',
        title: 'Perfect Hard-Cooked Eggs',
        url: 'https://medlineplus.gov/recipes/perfect-hard-cooked-eggs/',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://medlineplus.gov/recipes/baked-tofu/',
        'https://medlineplus.gov/recipes/tofu-scramble/',
        'https://medlineplus.gov/recipes/mushroom-bulgur-pilaf/',
        'https://medlineplus.gov/recipes/savory-oatmeal/',
        'https://medlineplus.gov/recipes/veggie-stew/',
        'https://medlineplus.gov/recipes/dry-roasted-garbanzo-beans/',
        'https://medlineplus.gov/recipes/roasted-asparagus/',
        'https://extension.umaine.edu/food-health/recipes/pasta-with-garlic-spinach-and-white-beans/',
        'https://extension.umaine.edu/food-health/recipes/minestrone-soup/',
      ]),
    );
  });

  it('переносить exact audited compatibility matrix 27/27 Batch 11', () => {
    const expectedStatuses = [
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
      ],
    ];
    productionRecipes.slice(37, 40).forEach((recipe, index) => {
      expect(recipe.dietCompatibility.map(({ status }) => status)).toEqual(
        expectedStatuses[index],
      );
      expect(
        recipe.dietCompatibility.every(({ rationaleUk }) =>
          Boolean(rationaleUk.trim()),
        ),
      ).toBe(true);
    });
  });

  it('додає лише три недубльовані products і безпечно масштабує shopping Batch 11', () => {
    expect(productionProducts.slice(123, 126).map(({ id }) => id)).toEqual([
      'parsnip',
      'vegetable-oil',
      'potato-baking-large',
    ]);

    const batch11 = productionRecipes.slice(37, 40);
    for (const recipe of batch11) {
      for (const factor of [1, 2]) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              scaledAmount === originalAmount * factor &&
              Number.isFinite(scaledAmount) &&
              scaledAmount > 0,
          ),
        ).toBe(true);
      }
    }

    const result = calculateShoppingList({
      selectedRecipes: batch11.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-25T14:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.find(({ productId }) => productId === 'parsnip'),
    ).toMatchObject({ exactAmount: 340.1942775, exactUnit: 'g' });
    expect(
      result.items.find(({ productId }) => productId === 'carrot'),
    ).toMatchObject({ exactAmount: 340.1942775, exactUnit: 'g' });
    expect(
      result.items.find(({ productId }) => productId === 'vegetable-oil'),
    ).toMatchObject({ exactAmount: 12, exactUnit: 'tsp' });
    expect(
      result.items.find(({ productId }) => productId === 'potato-baking-large'),
    ).toMatchObject({ exactAmount: 3, exactUnit: 'piece' });
    expect(
      result.items.find(({ productId }) => productId === 'egg'),
    ).toMatchObject({ exactAmount: 1, exactUnit: 'piece' });
    expect(result.items.some(({ productId }) => productId === 'water')).toBe(
      false,
    );
    const hardCookedEgg = batch11[2];
    expect(
      hardCookedEgg.ingredients.some(({ productId }) => productId === 'water'),
    ).toBe(false);
    expect(hardCookedEgg.stepsUk.join(' ')).toMatch(
      /9 хвилин.*12 хвилин.*15 хвилин.*Негайно/i,
    );
    expect(hardCookedEgg.technologyNotesUk?.join(' ')).toMatch(
      /process material.*не входить до shopping/i,
    );
  });

  it('append-only імпортує лише B12-06 після незмінених 40 рецептів', () => {
    expect(productionRecipes.slice(37, 40).map(({ id }) => id)).toEqual([
      'recipe-roasted-parsnips-carrots-medlineplus',
      'recipe-potato-wedges-medlineplus',
      'recipe-perfect-hard-cooked-egg-medlineplus',
    ]);

    const batch12 = productionRecipes.slice(40, 41);
    expect(batch12).toHaveLength(1);
    expect(batch12[0]).toMatchObject({
      id: 'recipe-apple-sandwiches-medlineplus',
      slug: 'yabluchni-sendvichi',
      titleUk: 'Яблучні сендвічі',
      category: 'snack',
      baseServings: 2,
      yieldAmount: 2,
      yieldUnit: 'piece',
      yieldDescriptionUk: '2 порції; розмір порції — 1/2 яблука (110 г).',
      prepMinutes: 10,
      cookMinutes: 0,
      originStatus: 'original',
      adaptations: [],
      reviewStatus: 'medically_checked',
      sourceIds: ['medlineplus-apple-sandwiches'],
      allergens: ['арахіс'],
      lactoseStatus: 'lactose_free',
    });
    expect(batch12[0].ingredients).toEqual([
      expect.objectContaining({
        productId: 'apple',
        amount: 1,
        unit: 'piece',
        state: 'raw',
        optional: false,
      }),
      expect.objectContaining({
        productId: 'peanut-butter',
        amount: 2,
        unit: 'tbsp',
        optional: false,
      }),
      expect.objectContaining({
        productId: 'raisins',
        amount: 1,
        unit: 'tbsp',
        state: 'dry',
        optional: false,
      }),
    ]);
    expect(batch12[0].stepsUk.join(' ')).toMatch(
      /6 напівкруглих.*не очищаючи.*1\/2 teaspoon.*4–6 родзинок.*2 години/i,
    );
    expect(batch12[0].technologyNotesUk?.join(' ')).toMatch(
      /1 medium apple.*2 tablespoons peanut butter.*1 tablespoon raisins/i,
    );
  });

  it('додає одну canonical source entry Batch 12 і не імпортує 11 hold URL', () => {
    expect(
      productionRecipeSources
        .slice(40, 41)
        .map(({ id, title, publisher, author, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          author,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'medlineplus-apple-sandwiches',
        title: 'Apple Sandwiches',
        publisher: 'MedlinePlus, U.S. National Library of Medicine',
        author: 'Food Hero',
        url: 'https://medlineplus.gov/recipes/apple-sandwiches/',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://medlineplus.gov/recipes/indian-lentils-and-pasta/',
        'https://medlineplus.gov/recipes/lentil-taco-filling/',
        'https://medlineplus.gov/recipes/vegetarian-tofu-enchiladas/',
        'https://medlineplus.gov/recipes/black-bean-soup/',
        'https://medlineplus.gov/recipes/southwestern-stuffed-potatoes/',
        'https://medlineplus.gov/recipes/baked-cauliflower-tots/',
        'https://medlineplus.gov/recipes/summer-breeze-smoothie/',
        'https://www.kingarthurbaking.com/recipes/classic-sandwich-bread-recipe',
        'https://medlineplus.gov/recipes/stovetop-quinoa/',
        'https://medlineplus.gov/recipes/baked-tomatoes-with-cheese/',
        'https://medlineplus.gov/recipes/veggie-skillet-eggs/',
      ]),
    );
  });

  it('переносить compatibility 9/9 Batch 12 без adaptation', () => {
    const appleSandwiches = productionRecipes[40];
    expect(
      appleSandwiches.dietCompatibility.map(({ status }) => status),
    ).toEqual([
      'not_compatible',
      'individual_tolerance',
      'not_compatible',
      'individual_tolerance',
      'not_compatible',
      'compatible',
      'individual_tolerance',
      'not_compatible',
      'individual_tolerance',
    ]);
    expect(appleSandwiches.dietCompatibility).toHaveLength(9);
    expect(
      appleSandwiches.dietCompatibility.every(
        ({ rationaleUk, sourceIds }) =>
          Boolean(rationaleUk.trim()) && sourceIds.length > 0,
      ),
    ).toBe(true);
    expect(appleSandwiches.adaptations).toEqual([]);
    expect(
      productionRecipes
        .slice(0, 41)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(369);
  });

  it('reuses apple, додає два недубльовані products і масштабує Batch 12', () => {
    expect(productionProducts.find(({ id }) => id === 'apple')).toMatchObject({
      canonicalNameUk: 'яблуко',
      defaultPurchaseUnit: 'piece',
      allowedUnits: ['piece', 'g'],
    });
    expect(productionProducts.slice(126, 128)).toEqual([
      expect.objectContaining({
        id: 'peanut-butter',
        canonicalNameUk: 'арахісова паста',
        defaultPurchaseUnit: 'tbsp',
        allowedUnits: ['tbsp', 'tsp'],
      }),
      expect.objectContaining({
        id: 'raisins',
        canonicalNameUk: 'родзинки',
        defaultPurchaseUnit: 'tbsp',
        allowedUnits: ['tbsp', 'tsp'],
      }),
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'sultanas'),
    ).toMatchObject({
      canonicalNameUk: 'родзинки султана',
      defaultPurchaseUnit: 'g',
    });

    const appleSandwiches = productionRecipes[40];
    const scaled = scaleRecipe(appleSandwiches, 4);
    expect(
      scaled.ingredients.map(
        ({ ingredient, scaledAmount }) =>
          `${ingredient.productId}:${scaledAmount}:${ingredient.unit}`,
      ),
    ).toEqual(['apple:2:piece', 'peanut-butter:4:tbsp', 'raisins:2:tbsp']);

    const result = calculateShoppingList({
      selectedRecipes: [
        {
          recipeId: appleSandwiches.id,
          servings: appleSandwiches.baseServings,
          selectedAt: '2026-07-25T16:00:00.000Z',
        },
      ],
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.map(({ productId, exactAmount, exactUnit }) => ({
        productId,
        exactAmount,
        exactUnit,
      })),
    ).toEqual(
      expect.arrayContaining([
        { productId: 'apple', exactAmount: 1, exactUnit: 'piece' },
        { productId: 'peanut-butter', exactAmount: 6, exactUnit: 'tsp' },
        { productId: 'raisins', exactAmount: 3, exactUnit: 'tsp' },
      ]),
    );
  });

  it('append-only імпортує лише B13-02 після незміненого Batch 12', () => {
    expect(productionRecipes.slice(40, 41).map(({ id }) => id)).toEqual([
      'recipe-apple-sandwiches-medlineplus',
    ]);

    const batch13 = productionRecipes.slice(41, 42);
    expect(batch13).toHaveLength(1);
    expect(batch13[0]).toMatchObject({
      id: 'recipe-tofu-banana-pudding-medlineplus',
      slug: 'bananovyi-pudynh-iz-tofu',
      titleUk: 'Банановий пудинг із тофу',
      category: 'dessert',
      baseServings: 7,
      yieldAmount: 7,
      yieldUnit: 'piece',
      yieldDescriptionUk: '7 порцій; розмір порції — 1/2 cup (120 г).',
      prepMinutes: 15,
      cookMinutes: 0,
      originStatus: 'original',
      adaptations: [],
      reviewStatus: 'medically_checked',
      sourceIds: ['medlineplus-tofu-banana-pudding'],
      allergens: ['соя'],
      lactoseStatus: 'lactose_free',
    });
    expect(batch13[0].ingredients).toEqual([
      expect.objectContaining({
        productId: 'tofu-silken',
        amount: 453.59232,
        unit: 'g',
        optional: false,
      }),
      expect.objectContaining({
        productId: 'banana-ripe',
        amount: 3,
        unit: 'piece',
        state: 'peeled',
        optional: false,
      }),
      expect.objectContaining({
        productId: 'sugar-granulated',
        amount: 2,
        unit: 'tbsp',
        optional: false,
      }),
      expect.objectContaining({
        productId: 'vanilla-unspecified',
        amount: 1,
        unit: 'tsp',
        optional: false,
      }),
    ]);
    expect(batch13[0].stepsUk.join(' ')).toMatch(
      /два.*третій.*гладкої.*накрити.*охолодження.*2 години/i,
    );
    expect(batch13[0].technologyNotesUk?.join(' ')).toMatch(
      /16 oz silken tofu.*3 ripe bananas.*2 tablespoons sugar.*1 teaspoon vanilla/i,
    );
  });

  it('додає одну canonical source entry Batch 13 і не імпортує 11 hold URL', () => {
    expect(
      productionRecipeSources
        .slice(41, 42)
        .map(({ id, title, publisher, author, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          author,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'medlineplus-tofu-banana-pudding',
        title: 'Tofu Banana Pudding',
        publisher: 'MedlinePlus, U.S. National Library of Medicine',
        author: 'Food Hero',
        url: 'https://medlineplus.gov/recipes/tofu-banana-pudding/',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://foodhero.org/recipes/tofu-egg-salad',
        'https://medlineplus.gov/recipes/vegetarian-chili/',
        'https://medlineplus.gov/recipes/tortilla-casserole/',
        'https://medlineplus.gov/recipes/pumpkin-ricotta-stuffed-shells/',
        'https://medlineplus.gov/recipes/spinach-and-black-bean-enchiladas/',
        'https://foodhero.org/recipes/smashed-garbanzo-bean-salad',
        'https://foodhero.org/recipes/vegetable-and-rice-skillet-meal',
        'https://medlineplus.gov/recipes/kale-and-white-bean-soup/',
        'https://medlineplus.gov/recipes/autumn-squash-bisque-with-ginger/',
        'https://medlineplus.gov/recipes/mashed-parsnips-and-potatoes/',
        'https://medlineplus.gov/recipes/baked-zucchini-with-tomato-sauce/',
      ]),
    );
  });

  it('переносить compatibility 9/9 Batch 13 без adaptation', () => {
    const tofuBananaPudding = productionRecipes[41];
    expect(
      tofuBananaPudding.dietCompatibility.map(({ status }) => status),
    ).toEqual([
      'compatible',
      'compatible',
      'individual_tolerance',
      'compatible',
      'not_compatible',
      'compatible',
      'compatible',
      'individual_tolerance',
      'individual_tolerance',
    ]);
    expect(tofuBananaPudding.dietCompatibility).toHaveLength(9);
    expect(
      tofuBananaPudding.dietCompatibility.every(
        ({ rationaleUk, sourceIds }) =>
          Boolean(rationaleUk.trim()) && sourceIds.length > 0,
      ),
    ).toBe(true);
    expect(tofuBananaPudding.adaptations).toEqual([]);
    expect(
      productionRecipes
        .slice(0, 42)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(378);
  });

  it('reuses banana and sugar, додає два точні products і масштабує Batch 13', () => {
    expect(
      productionProducts.find(({ id }) => id === 'banana-ripe'),
    ).toMatchObject({
      canonicalNameUk: 'стиглий банан',
      defaultPurchaseUnit: 'piece',
      allowedUnits: ['piece'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'sugar-granulated'),
    ).toMatchObject({
      canonicalNameUk: 'цукор-пісок',
      defaultPurchaseUnit: 'tbsp',
      allowedUnits: ['tbsp', 'tsp'],
    });
    expect(productionProducts.slice(128, 130)).toEqual([
      expect.objectContaining({
        id: 'tofu-silken',
        canonicalNameUk: 'шовковий тофу',
        defaultPurchaseUnit: 'g',
        allowedUnits: ['g', 'kg'],
      }),
      expect.objectContaining({
        id: 'vanilla-unspecified',
        canonicalNameUk: 'ваніль (вид не уточнено)',
        defaultPurchaseUnit: 'tsp',
        allowedUnits: ['tsp'],
      }),
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'vanilla-extract'),
    ).toBeDefined();
    expect(
      productionProducts.find(({ id }) => id === 'vanilla-pod'),
    ).toBeDefined();

    const tofuBananaPudding = productionRecipes[41];
    const scaled = scaleRecipe(tofuBananaPudding, 14);
    expect(
      scaled.ingredients.map(
        ({ ingredient, scaledAmount }) =>
          `${ingredient.productId}:${scaledAmount}:${ingredient.unit}`,
      ),
    ).toEqual([
      'tofu-silken:907.18464:g',
      'banana-ripe:6:piece',
      'sugar-granulated:4:tbsp',
      'vanilla-unspecified:2:tsp',
    ]);

    const result = calculateShoppingList({
      selectedRecipes: [
        {
          recipeId: tofuBananaPudding.id,
          servings: tofuBananaPudding.baseServings,
          selectedAt: '2026-07-26T12:00:00.000Z',
        },
      ],
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.map(({ productId, exactAmount, exactUnit }) => ({
        productId,
        exactAmount,
        exactUnit,
      })),
    ).toEqual(
      expect.arrayContaining([
        { productId: 'tofu-silken', exactAmount: 453.59232, exactUnit: 'g' },
        { productId: 'banana-ripe', exactAmount: 3, exactUnit: 'piece' },
        { productId: 'sugar-granulated', exactAmount: 6, exactUnit: 'tsp' },
        { productId: 'vanilla-unspecified', exactAmount: 1, exactUnit: 'tsp' },
      ]),
    );
  });

  it('append-only імпортує лише B14-03 після незміненого Batch 13', () => {
    expect(productionRecipes.slice(41, 42).map(({ id }) => id)).toEqual([
      'recipe-tofu-banana-pudding-medlineplus',
    ]);

    const batch14 = productionRecipes.slice(42, 43);
    expect(batch14).toHaveLength(1);
    expect(batch14[0]).toMatchObject({
      id: 'recipe-egg-shakshuka-nhs',
      slug: 'shakshuka-z-nutom-shpynatom-i-yaitsiamy',
      titleUk: 'Шакшука з нутом, шпинатом і яйцями',
      category: 'main',
      baseServings: 4,
      yieldAmount: 4,
      yieldUnit: 'piece',
      prepMinutes: 15,
      cookMinutes: 30,
      originStatus: 'original',
      adaptations: [],
      reviewStatus: 'medically_checked',
      sourceIds: ['nhs-egg-shakshuka'],
      allergens: ['яйця'],
      lactoseStatus: 'lactose_free',
    });
    expect(batch14[0].ingredients).toHaveLength(15);
    expect(
      batch14[0].ingredients.map(
        ({ productId, amount, unit, optional }) =>
          `${productId}:${amount}:${unit}:${optional}`,
      ),
    ).toEqual([
      'vegetable-oil:1:tbsp:false',
      'onion-yellow:1:piece:false',
      'bell-pepper-red:0.5:piece:false',
      'bell-pepper-yellow:0.5:piece:false',
      'garlic-clove:6:piece:false',
      'aubergine:1:piece:false',
      'tomatoes-chopped-tinned:800:g:false',
      'tomato-puree:2:tbsp:false',
      'cumin-ground:2:tsp:false',
      'chickpeas-tinned-drained:400:g:false',
      'salt:0.5:tsp:true',
      'cayenne-pepper:0.5:tsp:false',
      'spinach:200:g:false',
      'egg:6:piece:false',
      'coriander-fresh:15:g:true',
    ]);
    expect(batch14[0].stepsUk.join(' ')).toMatch(
      /5 хвилин.*золотистого.*10 хвилин.*5–8 хвилин.*6–8 хвилин.*білки.*8–12 хвилин/i,
    );
  });

  it('додає одну canonical source entry Batch 14 і не імпортує 11 hold URL', () => {
    expect(
      productionRecipeSources
        .slice(42, 43)
        .map(({ id, title, publisher, author, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          author,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'nhs-egg-shakshuka',
        title: 'Egg shakshuka',
        publisher: 'NHS Healthier Families',
        author: 'NHS editorial team',
        url: 'https://www.nhs.uk/healthier-families/recipes/shakshuka/',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://www.nhs.uk/healthier-families/recipes/caribbean-tofu-and-sweet-potato-curry-with-rice-and-peas/',
        'https://www.nhs.uk/healthier-families/recipes/healthy-beans-on-toast/',
        'https://www.nhs.uk/healthier-families/recipes/vegetable-and-lentil-soup/',
        'https://www.nhs.uk/healthier-families/recipes/vegetable-and-lentil-cobbler/',
        'https://www.nhs.uk/healthier-families/recipes/pea-and-spinach-risotto/',
        'https://www.nhs.uk/healthier-families/recipes/veggie-spag-bol-recipe/',
        'https://www.nhs.uk/healthier-families/recipes/tasty-vegetarian-chilli/',
        'https://www.nhs.uk/healthier-families/recipes/falafels/',
        'https://www.nhs.uk/healthier-families/recipes/ewa-oloyin-with-plantain/',
        'https://www.nhs.uk/healthier-families/recipes/vegetarian-jamaican-rundown/',
        'https://www.nhs.uk/healthier-families/recipes/pigeon-peas-pilau-with-carrot-pickle/',
      ]),
    );
  });

  it('переносить compatibility 9/9 Batch 14 без adaptation', () => {
    const shakshuka = productionRecipes[42];
    expect(shakshuka.dietCompatibility.map(({ status }) => status)).toEqual([
      'not_compatible',
      'not_compatible',
      'not_compatible',
      'individual_tolerance',
      'individual_tolerance',
      'not_compatible',
      'not_compatible',
      'not_compatible',
      'individual_tolerance',
    ]);
    expect(shakshuka.dietCompatibility).toHaveLength(9);
    expect(
      shakshuka.dietCompatibility.every(
        ({ rationaleUk, sourceIds }) =>
          Boolean(rationaleUk.trim()) && sourceIds.length > 0,
      ),
    ).toBe(true);
    expect(shakshuka.adaptations).toEqual([]);
    expect(
      productionRecipes
        .slice(0, 43)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(387);
  });

  it('reuses 12 products, додає три точні products і масштабує Batch 14', () => {
    expect(productionProducts.slice(130, 133)).toEqual([
      expect.objectContaining({
        id: 'tomatoes-chopped-tinned',
        canonicalNameUk: 'нарізані консервовані помідори',
        allowedUnits: ['g', 'kg'],
      }),
      expect.objectContaining({
        id: 'chickpeas-tinned-drained',
        canonicalNameUk: 'консервований нут без рідини',
        allowedUnits: ['g', 'kg'],
      }),
      expect.objectContaining({
        id: 'spinach',
        canonicalNameUk: 'шпинат',
        allowedUnits: ['g', 'kg'],
      }),
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'coriander-fresh'),
    ).toMatchObject({ allowedUnits: ['bunch', 'tbsp', 'g'] });

    const scaled = scaleRecipe(productionRecipes[42], 8);
    expect(
      scaled.ingredients.map(
        ({ ingredient, scaledAmount }) =>
          `${ingredient.productId}:${scaledAmount}:${ingredient.unit}`,
      ),
    ).toEqual(
      expect.arrayContaining([
        'tomatoes-chopped-tinned:1600:g',
        'chickpeas-tinned-drained:800:g',
        'spinach:400:g',
        'egg:12:piece',
      ]),
    );
  });

  it('append-only імпортує лише B15-03 після незміненого Batch 14', () => {
    expect(productionRecipes.slice(42, 43).map(({ id }) => id)).toEqual([
      'recipe-egg-shakshuka-nhs',
    ]);

    const batch15 = productionRecipes.slice(43, 44);
    expect(batch15).toHaveLength(1);
    expect(batch15[0]).toMatchObject({
      id: 'recipe-uguisu-tofu-gbc',
      slug: 'parovyi-yaiechnyi-tofu-z-edamame',
      titleUk: 'Паровий яєчний тофу з едамаме',
      category: 'side',
      baseServings: 4,
      yieldAmount: 4,
      yieldUnit: 'piece',
      prepMinutes: 0,
      cookMinutes: 105,
      temperatureC: 85,
      originStatus: 'original',
      adaptations: [],
      reviewStatus: 'medically_checked',
      sourceIds: ['gbc-uguisu-tofu'],
      allergens: ['яйця', 'соя'],
      lactoseStatus: 'lactose_free',
    });
    expect(batch15[0].ingredients).toHaveLength(10);
    expect(
      batch15[0].ingredients.map(
        ({ productId, amount, unit, optional }) =>
          `${productId}:${amount}:${unit}:${optional}`,
      ),
    ).toEqual([
      'egg:4:piece:false',
      'soy-sauce-light:15:ml:false',
      'mirin:10:ml:false',
      'salt:1:pinch:false',
      'water:2:l:false',
      'kombu:20:g:false',
      'shiitake-dried:24:g:false',
      'edamame:100:g:false',
      'water:50:ml:false',
      'salt:1:pinch:false',
    ]);
    expect(batch15[0].stepsUk.join(' ')).toMatch(
      /65°C.*1 годину.*2 хвилини.*85°C.*160 мл.*50 г.*25 хвилин.*повністю приготується/i,
    );
  });

  it('додає одну canonical source entry Batch 15 і не імпортує 10 hold та 1 reject URL', () => {
    expect(
      productionRecipeSources
        .slice(43, 44)
        .map(({ id, title, publisher, author, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          author,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'gbc-uguisu-tofu',
        title: 'Uguisu tofu',
        publisher: 'Great British Chefs',
        author: 'Hideki Hiwatashi',
        url: 'https://www.greatbritishchefs.com/recipes/egg-tofu-recipe',
        verificationStatus: 'professional_verified',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toEqual(
      expect.arrayContaining([
        'https://medlineplus.gov/recipes/refried-beans/',
        'https://medlineplus.gov/recipes/garden-vegetable-cakes/',
        'https://www.greatbritishchefs.com/recipes/warm-tofu-garlic-sesame-sauce-recipe',
        'https://www.greatbritishchefs.com/recipes/tofu-fried-rice-recipe',
        'https://www.bbcgoodfood.com/recipes/veggie-tahini-lentils',
        'https://www.bbcgoodfood.com/recipes/vegetarian-casserole',
        'https://www.bbcgoodfood.com/recipes/lentil-lasagne',
        'https://www.bbcgoodfood.com/recipes/vegan-stuffed-peppers',
        'https://www.bbcgoodfood.com/recipes/falafel-burgers',
        'https://www.bbcgoodfood.com/recipes/creamy-tofu-curry-with-homemade-roti',
        'https://www.bbcgoodfood.com/recipes/tofu-curry',
      ]),
    );
  });

  it('переносить compatibility 9/9 Batch 15 без adaptation', () => {
    const uguisuTofu = productionRecipes[43];
    expect(uguisuTofu.dietCompatibility.map(({ status }) => status)).toEqual([
      'individual_tolerance',
      'compatible',
      'individual_tolerance',
      'compatible',
      'compatible',
      'not_compatible',
      'individual_tolerance',
      'individual_tolerance',
      'individual_tolerance',
    ]);
    expect(uguisuTofu.dietCompatibility).toHaveLength(9);
    expect(
      uguisuTofu.dietCompatibility.every(
        ({ rationaleUk, sourceIds }) =>
          Boolean(rationaleUk.trim()) && sourceIds.length > 0,
      ),
    ).toBe(true);
    expect(uguisuTofu.adaptations).toEqual([]);
    expect(
      productionRecipes
        .slice(0, 44)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(396);
  });

  it('reuses egg, water і salt, додає п’ять products та масштабує Batch 15', () => {
    expect(productionProducts.find(({ id }) => id === 'egg')).toBeDefined();
    expect(productionProducts.find(({ id }) => id === 'water')).toMatchObject({
      allowedUnits: ['ml', 'l', 'cup', 'tbsp'],
    });
    expect(productionProducts.find(({ id }) => id === 'salt')).toMatchObject({
      allowedUnits: ['tsp', 'pinch'],
    });
    expect(productionProducts.slice(133, 138)).toEqual([
      expect.objectContaining({
        id: 'soy-sauce-light',
        canonicalNameUk: 'світлий соєвий соус',
        allowedUnits: ['ml'],
      }),
      expect.objectContaining({
        id: 'mirin',
        canonicalNameUk: 'мірін',
        allowedUnits: ['ml'],
      }),
      expect.objectContaining({
        id: 'kombu',
        canonicalNameUk: 'комбу',
        allowedUnits: ['g', 'kg'],
      }),
      expect.objectContaining({
        id: 'shiitake-dried',
        canonicalNameUk: 'сушені гриби шіїтаке',
        allowedUnits: ['g', 'kg'],
      }),
      expect.objectContaining({
        id: 'edamame',
        canonicalNameUk: 'едамаме',
        allowedUnits: ['g', 'kg'],
      }),
    ]);

    const scaled = scaleRecipe(productionRecipes[43], 8);
    expect(
      scaled.ingredients.map(
        ({ ingredient, scaledAmount }) =>
          `${ingredient.productId}:${scaledAmount}:${ingredient.unit}`,
      ),
    ).toEqual([
      'egg:8:piece',
      'soy-sauce-light:30:ml',
      'mirin:20:ml',
      'salt:2:pinch',
      'water:4:l',
      'kombu:40:g',
      'shiitake-dried:48:g',
      'edamame:200:g',
      'water:100:ml',
      'salt:2:pinch',
    ]);
  });

  it('append-only імпортує п’ять accept Batch 16 у визначеному порядку', () => {
    const batch16 = productionRecipes.slice(44, 49);
    expect(batch16.map(({ id }) => id)).toEqual([
      'recipe-mango-banana-smoothie-uclh',
      'recipe-avocado-pineapple-smoothie-uclh',
      'recipe-beetroot-apple-ginger-smoothie-uclh',
      'recipe-spiced-peach-yoghurt-smoothie-uclh',
      'recipe-basic-polenta-food-network',
    ]);
    expect(batch16.map(({ slug }) => slug)).toEqual([
      'smuzi-z-manho-ta-bananom',
      'smuzi-z-avokado-ta-ananasom',
      'smuzi-z-buriakom-iablukom-ta-imbyrom',
      'persykovo-yohurtovyi-smuzi-z-korytseiu',
      'bazova-miaka-polenta',
    ]);
    expect(batch16.map(({ category }) => category)).toEqual([
      'drink',
      'drink',
      'drink',
      'drink',
      'side',
    ]);
    expect(batch16.map(({ baseServings }) => baseServings)).toEqual([
      1, 1, 1, 1, 6,
    ]);
    expect(
      batch16.every(
        ({ originStatus, adaptations }) =>
          originStatus === 'original' && adaptations.length === 0,
      ),
    ).toBe(true);
  });

  it('зберігає exact quantities, yields і endpoints Batch 16', () => {
    const batch16 = productionRecipes.slice(44, 49);
    expect(
      batch16.map((recipe) =>
        recipe.ingredients.map(
          ({ productId, amount, unit, optional }) =>
            `${productId}:${amount}:${unit}:${optional}`,
        ),
      ),
    ).toEqual([
      [
        'orange-juice:160:ml:false',
        'banana-small-ripe:80:g:false',
        'mango:80:g:false',
        'water:30:ml:false',
      ],
      [
        'avocado:70:g:false',
        'pineapple-fresh:40:g:false',
        'coconut-water:150:ml:false',
      ],
      [
        'beetroot-small-raw:80:g:false',
        'apple:75:g:false',
        'ginger-fresh:2:g:false',
        'water:200:ml:false',
      ],
      [
        'peach-canned-in-juice:120:g:false',
        'yoghurt-plain-unspecified-fat:125:g:false',
        'cinnamon-ground:0.5:tsp:false',
      ],
      [
        'water:1419.5292:ml:false',
        'salt:2:tsp:false',
        'cornmeal-yellow:414.02935:ml:false',
        'butter:3:tbsp:false',
      ],
    ]);
    expect(
      batch16
        .slice(0, 4)
        .map(({ prepMinutes, cookMinutes }) => [prepMinutes, cookMinutes]),
    ).toEqual([
      [1, 0],
      [1, 0],
      [1, 0],
      [1, 0],
    ]);
    expect(
      batch16
        .slice(0, 4)
        .every(({ stepsUk }) => /1 хвилин.*однорідн/i.test(stepsUk.join(' '))),
    ).toBe(true);
    expect(batch16[4]).toMatchObject({
      prepMinutes: 5,
      cookMinutes: 25,
      yieldAmount: 6,
      yieldUnit: 'piece',
      lactoseStatus: 'contains',
      allergens: ['молоко'],
    });
    expect(`${batch16[4].timeNotesUk} ${batch16[4].stepsUk.join(' ')}`).toMatch(
      /5 хвилин.*25 хвилин.*30 хвилин.*15 хвилин.*загусне.*м’якою/i,
    );
    expect(
      `${batch16[4].warningsUk?.join(' ')} ${batch16[4].dietCompatibility
        .map(({ rationaleUk }) => rationaleUk)
        .join(' ')}`,
    ).toMatch(/несолон.*вершков.*масл.*1\/2 tbsp.*молочн/i);
  });

  it('додає дві canonical source entries Batch 16 під трьома research URL', () => {
    expect(
      productionRecipeSources
        .slice(44, 46)
        .map(({ id, title, publisher, author, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          author,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'uclh-low-fibre-diet-smoothies',
        title: 'Low fibre diet',
        publisher: 'University College London Hospitals NHS Foundation Trust',
        author: 'UCLH Department of Nutrition and Dietetics',
        url: 'https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'food-network-basic-polenta',
        title: 'Basic Polenta',
        publisher: 'Food Network',
        author: 'Giada De Laurentiis',
        url: 'https://www.foodnetwork.com/recipes/giada-de-laurentiis/basic-polenta-recipe-1915185',
        verificationStatus: 'professional_verified',
      },
    ]);
    expect(productionRecipeSources.map(({ url }) => url)).not.toContain(
      'https://medicine.osu.edu/-/media/files/wexnermedical/patient-care/healthcare-services/weight-management/bariatric-surgery/bariatriccookbook.pdf?hash=FD48C7CD36340370B552F70C703BC2DFE9B892D4&la=en',
    );
  });

  it('reuses вісім identities, додає вісім products і дозволяє лише потрібні units Batch 16', () => {
    expect(productionProducts.slice(138, 146).map(({ id }) => id)).toEqual([
      'mango',
      'avocado',
      'pineapple-fresh',
      'coconut-water',
      'beetroot-small-raw',
      'peach-canned-in-juice',
      'yoghurt-plain-unspecified-fat',
      'cornmeal-yellow',
    ]);
    expect(productionProducts.find(({ id }) => id === 'apple')).toMatchObject({
      allowedUnits: ['piece', 'g'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'ginger-fresh'),
    ).toMatchObject({ allowedUnits: ['tsp', 'g'] });
    expect(
      productionProducts.find(({ id }) => id === 'banana-small-ripe'),
    ).toMatchObject({ allowedUnits: ['piece', 'g'] });
    expect(
      productionProducts.find(({ id }) => id === 'cornmeal-yellow'),
    ).toMatchObject({ allowedUnits: ['ml'] });
  });

  it('переносить 45 compatibility cells Batch 16 і створює перші C для №5п та НЯК-загострення', () => {
    const batch16 = productionRecipes.slice(44, 49);
    expect(
      batch16.map((recipe) =>
        recipe.dietCompatibility.map(({ status }) => status),
      ),
    ).toEqual([
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
      [
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'compatible',
        'compatible',
      ],
    ]);
    expect(
      productionRecipes
        .slice(0, 49)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(441);
    for (const dietId of ['table-5p-pancreatitis', 'uc-flare']) {
      expect(
        productionRecipes
          .slice(0, 59)
          .filter((recipe) =>
            recipe.dietCompatibility.some(
              (entry) =>
                entry.dietId === dietId && entry.status === 'compatible',
            ),
          )
          .map(({ id }) => id),
      ).toEqual(
        dietId === 'table-5p-pancreatitis'
          ? ['recipe-basic-polenta-food-network', 'recipe-rice-porridge-tamu']
          : ['recipe-basic-polenta-food-network'],
      );
    }
  });

  it('має очікувані profile та category totals після Batch 16', () => {
    const totals = Object.fromEntries(
      productionRecipes[0].dietCompatibility.map(({ dietId }) => [
        dietId,
        { compatible: 0, individual_tolerance: 0, not_compatible: 0 },
      ]),
    );
    for (const recipe of productionRecipes.slice(0, 49)) {
      for (const { dietId, status } of recipe.dietCompatibility) {
        if (status !== 'compatible_with_adaptation') totals[dietId]![status]++;
      }
    }
    expect(totals).toEqual({
      'classic-table-4': {
        compatible: 7,
        individual_tolerance: 14,
        not_compatible: 28,
      },
      'classic-table-5': {
        compatible: 13,
        individual_tolerance: 27,
        not_compatible: 9,
      },
      'table-5p-pancreatitis': {
        compatible: 1,
        individual_tolerance: 21,
        not_compatible: 27,
      },
      'classic-table-8': {
        compatible: 18,
        individual_tolerance: 26,
        not_compatible: 5,
      },
      'classic-table-9': {
        compatible: 12,
        individual_tolerance: 27,
        not_compatible: 10,
      },
      'classic-table-10': {
        compatible: 25,
        individual_tolerance: 10,
        not_compatible: 14,
      },
      'classic-table-12': {
        compatible: 10,
        individual_tolerance: 19,
        not_compatible: 20,
      },
      'uc-flare': {
        compatible: 1,
        individual_tolerance: 16,
        not_compatible: 32,
      },
      'uc-remission': {
        compatible: 4,
        individual_tolerance: 45,
        not_compatible: 0,
      },
    });
    expect(
      productionRecipes
        .slice(0, 49)
        .reduce<Record<string, number>>((counts, recipe) => {
          counts[recipe.category] = (counts[recipe.category] ?? 0) + 1;
          return counts;
        }, {}),
    ).toEqual({
      dessert: 6,
      main: 14,
      side: 7,
      breakfast: 8,
      soup: 6,
      drink: 5,
      snack: 2,
      bakery: 1,
    });
  });

  it('append-only імпортує лише B17-08 із точним source-original складом', () => {
    const recipe = productionRecipes[49];
    expect(recipe).toMatchObject({
      id: 'recipe-banana-bread-muffins-msk',
      slug: 'bananovi-mafiny-msk',
      titleUk: 'Бананові мафіни',
      category: 'bakery',
      baseServings: 12,
      yieldAmount: 12,
      yieldUnit: 'piece',
      prepMinutes: 0,
      cookMinutes: 25,
      temperatureC: 177,
      originStatus: 'original',
      adaptations: [],
      sourceIds: ['msk-low-fiber-diet'],
    });
    expect(recipe.ingredients).toHaveLength(12);
    expect(
      recipe.ingredients.map(
        ({ productId, amount, unit, optional }) =>
          `${productId}:${amount}:${unit}:${optional}`,
      ),
    ).toEqual([
      'butter:0.5:cup:false',
      'brown-sugar:0.75:cup:false',
      'greek-yoghurt-plain-unspecified-fat:0.5:cup:false',
      'egg:2:piece:false',
      'banana-overripe-mashed:0.5:cup:false',
      'vanilla-extract:1:tsp:false',
      'flour-unspecified:2:cup:false',
      'baking-powder:1:tsp:false',
      'cinnamon-ground:0.5:tsp:false',
      'salt:0.5:tsp:false',
      'baking-soda:0.25:tsp:false',
      'ginger-ground:0.25:tsp:false',
    ]);
    expect(recipe.stepsUk.join(' ')).toMatch(
      /350°F.*177°C.*окремій мисці.*12 комірками.*20–25 хвилин.*золотистими.*зубочистка.*чистою/i,
    );
  });

  it('reuses сім exact products, додає п’ять identities та лише потрібні cup units', () => {
    expect(productionProducts.slice(146, 151).map(({ id }) => id)).toEqual([
      'greek-yoghurt-plain-unspecified-fat',
      'flour-unspecified',
      'baking-soda',
      'ginger-ground',
      'banana-overripe-mashed',
    ]);
    expect(productionProducts.find(({ id }) => id === 'butter')).toMatchObject({
      allowedUnits: ['tbsp', 'tsp', 'cup'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'brown-sugar'),
    ).toMatchObject({ allowedUnits: ['tbsp', 'tsp', 'cup'] });
    for (const id of [
      'egg',
      'vanilla-extract',
      'baking-powder',
      'cinnamon-ground',
      'salt',
    ]) {
      expect(
        productionProducts.find((product) => product.id === id),
      ).toBeDefined();
    }
    expect(
      productionProducts.find(
        ({ id }) => id === 'greek-yoghurt-plain-unspecified-fat',
      ),
    ).toMatchObject({
      canonicalNameUk: 'натуральний грецький йогурт (жирність не визначена)',
      allowedUnits: ['cup'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'flour-unspecified'),
    ).toMatchObject({
      canonicalNameUk: 'борошно (тип не визначено)',
      allowedUnits: ['cup'],
    });
    expect(
      scaleRecipe(productionRecipes[49], 24).ingredients.map(
        ({ ingredient, scaledAmount }) =>
          `${ingredient.productId}:${scaledAmount}:${ingredient.unit}`,
      ),
    ).toEqual([
      'butter:1:cup',
      'brown-sugar:1.5:cup',
      'greek-yoghurt-plain-unspecified-fat:1:cup',
      'egg:4:piece',
      'banana-overripe-mashed:1:cup',
      'vanilla-extract:2:tsp',
      'flour-unspecified:4:cup',
      'baking-powder:2:tsp',
      'cinnamon-ground:1:tsp',
      'salt:1:tsp',
      'baking-soda:0.5:tsp',
      'ginger-ground:0.5:tsp',
    ]);
  });

  it('додає одну institutional MSK source і переносить compatibility 9/9', () => {
    expect(productionRecipeSources.slice(46, 47)).toEqual([
      expect.objectContaining({
        id: 'msk-low-fiber-diet',
        title: 'Low-Fiber Diet',
        publisher: 'Memorial Sloan Kettering Cancer Center',
        url: 'https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet',
        verificationStatus: 'institutional_verified',
      }),
    ]);
    expect(
      productionRecipes[49].dietCompatibility.map(({ status }) => status),
    ).toEqual([
      'individual_tolerance',
      'individual_tolerance',
      'not_compatible',
      'individual_tolerance',
      'not_compatible',
      'compatible',
      'individual_tolerance',
      'individual_tolerance',
      'individual_tolerance',
    ]);
    expect(productionRecipes[49].dietCompatibility).toHaveLength(9);
    expect(
      productionRecipes
        .slice(0, 50)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(450);
  });

  it('append-only імпортує рівно три accept Batch 18 у research-порядку', () => {
    expect(
      productionRecipes.slice(50, 53).map(({ id, slug }) => ({ id, slug })),
    ).toEqual([
      { id: 'recipe-rice-porridge-tamu', slug: 'rysova-kasha-tamu' },
      {
        id: 'recipe-scrambly-eggs-muffin-nhs',
        slug: 'yaiechnia-z-bilym-mafinom',
      },
      {
        id: 'recipe-lime-coconut-chicken-msk',
        slug: 'kuriache-file-laim-kokos',
      },
    ]);
    expect(
      productionRecipes
        .slice(50, 53)
        .every(
          ({ originStatus, adaptations }) =>
            originStatus === 'original' && adaptations.length === 0,
        ),
    ).toBe(true);
  });

  it('зберігає exact yields, quantities й endpoints Batch 18', () => {
    const [rice, eggs, chicken] = productionRecipes.slice(50, 53);
    expect(
      [rice, eggs, chicken].map((recipe) => ({
        servings: recipe.baseServings,
        category: recipe.category,
        sourceIds: recipe.sourceIds,
        ingredients: recipe.ingredients.map(
          ({ productId, amount, unit }) => `${productId}:${amount}:${unit}`,
        ),
      })),
    ).toEqual([
      {
        servings: 8,
        category: 'breakfast',
        sourceIds: ['tamu-better-living-basics-rice-porridge'],
        ingredients: [
          'white-rice-unspecified:2:cup',
          'salt:0.5:tsp',
          'water:8:cup',
          'milk-low-fat:0.5:cup',
        ],
      },
      {
        servings: 1,
        category: 'breakfast',
        sourceIds: ['nhs-scrambly-eggs-muffin'],
        ingredients: [
          'egg:1:piece',
          'milk-whole:1:tbsp',
          'cherry-tomato:2:piece',
          'mushroom-unspecified:2:piece',
          'vegetable-oil-spread:1:tsp',
          'yoghurt-plain-full-fat:0.5:tbsp',
          'english-muffin-white:0.333333333333:piece',
          'water:2:tbsp',
        ],
      },
      {
        servings: 4,
        category: 'main',
        sourceIds: ['msk-low-fiber-diet'],
        ingredients: [
          'chicken-breast-boneless-skinless:907.18474:g',
          'vegetable-oil:3:tbsp',
          'lime:1:piece',
          'cumin-ground:1:tsp',
          'coriander-ground:1.5:tsp',
          'soy-sauce-low-sodium:2:tbsp',
          'kosher-salt:1.5:tsp',
          'sugar-unspecified:2:tbsp',
          'curry-powder:2:tsp',
          'coconut-milk-unspecified-fat:0.5:cup',
          'coriander-fresh:4:tbsp',
        ],
      },
    ]);
    expect(rice.stepsUk.join(' ')).toMatch(
      /6 cups.*10 хвилин.*2 cups.*ще 10 хвилин/i,
    );
    expect(eggs.stepsUk.join(' ')).toMatch(
      /2–3 хвилини.*м’якими.*1–2 хвилини.*повністю/i,
    );
    expect(chicken.temperatureC).toBe(74);
    expect(chicken.stepsUk.join(' ')).toMatch(
      /1–2 години.*165°F.*74°C.*кипіння.*2 хвилини/i,
    );
  });

  it('додає 11 exact products, reuses 11 identities і розширює лише три allowedUnits', () => {
    expect(productionProducts.slice(151, 162).map(({ id }) => id)).toEqual([
      'white-rice-unspecified',
      'vegetable-oil-spread',
      'cherry-tomato',
      'mushroom-unspecified',
      'yoghurt-plain-full-fat',
      'english-muffin-white',
      'coriander-ground',
      'soy-sauce-low-sodium',
      'sugar-unspecified',
      'curry-powder',
      'coconut-milk-unspecified-fat',
    ]);
    for (const id of [
      'salt',
      'egg',
      'chicken-breast-boneless-skinless',
      'vegetable-oil',
      'lime',
      'cumin-ground',
      'kosher-salt',
      'coriander-fresh',
    ]) {
      expect(
        productionProducts.find((product) => product.id === id),
      ).toBeDefined();
    }
    expect(productionProducts.find(({ id }) => id === 'water')).toMatchObject({
      allowedUnits: ['ml', 'l', 'cup', 'tbsp'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'milk-whole'),
    ).toMatchObject({
      allowedUnits: ['ml', 'tbsp'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'milk-low-fat'),
    ).toMatchObject({
      allowedUnits: ['ml', 'cup'],
    });
  });

  it('додає дві institutional sources, reuses MSK і переносить exact 27/27 matrix', () => {
    expect(
      productionRecipeSources
        .slice(47, 49)
        .map(({ id, title, publisher, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'tamu-better-living-basics-rice-porridge',
        title: 'Rice Porridge',
        publisher: 'Texas A&M AgriLife Extension',
        url: 'https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/Better-Living-Basics-Newsletter-February-2025_Compress.pdf',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'nhs-scrambly-eggs-muffin',
        title: 'Scrambly eggs on muffins recipe',
        publisher: 'NHS Best Start in Life',
        url: 'https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/scrambly-egg-on-muffins/',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(
      productionRecipes
        .slice(50, 53)
        .map((recipe) => recipe.dietCompatibility.map(({ status }) => status)),
    ).toEqual([
      [
        'individual_tolerance',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
      ],
    ]);
    expect(
      productionRecipes
        .slice(0, 53)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(477);
    expect(
      productionRecipes
        .slice(0, 53)
        .filter(
          ({ category, dietCompatibility }) =>
            category === 'breakfast' &&
            dietCompatibility.some(
              ({ dietId, status }) =>
                dietId === 'table-5p-pancreatitis' && status === 'compatible',
            ),
        )
        .map(({ id }) => id),
    ).toEqual(['recipe-rice-porridge-tamu']);
  });

  it('має exact profile, category та dietary-direction totals після Batch 23', () => {
    const totals = Object.fromEntries(
      productionRecipes[0].dietCompatibility.map(({ dietId }) => [
        dietId,
        { compatible: 0, individual_tolerance: 0, not_compatible: 0 },
      ]),
    );
    for (const recipe of productionRecipes.slice(0, 69)) {
      for (const { dietId, status } of recipe.dietCompatibility) {
        if (status !== 'compatible_with_adaptation') totals[dietId]![status]++;
      }
    }
    expect(totals).toEqual({
      'classic-table-4': {
        compatible: 10,
        individual_tolerance: 28,
        not_compatible: 31,
      },
      'classic-table-5': {
        compatible: 23,
        individual_tolerance: 36,
        not_compatible: 10,
      },
      'table-5p-pancreatitis': {
        compatible: 7,
        individual_tolerance: 30,
        not_compatible: 32,
      },
      'classic-table-8': {
        compatible: 34,
        individual_tolerance: 29,
        not_compatible: 6,
      },
      'classic-table-9': {
        compatible: 19,
        individual_tolerance: 39,
        not_compatible: 11,
      },
      'classic-table-10': {
        compatible: 35,
        individual_tolerance: 17,
        not_compatible: 17,
      },
      'classic-table-12': {
        compatible: 16,
        individual_tolerance: 32,
        not_compatible: 21,
      },
      'uc-flare': {
        compatible: 9,
        individual_tolerance: 25,
        not_compatible: 35,
      },
      'uc-remission': {
        compatible: 14,
        individual_tolerance: 55,
        not_compatible: 0,
      },
    });
    expect(
      productionRecipes
        .slice(0, 69)
        .reduce<Record<string, number>>((counts, recipe) => {
          counts[recipe.category] = (counts[recipe.category] ?? 0) + 1;
          return counts;
        }, {}),
    ).toEqual({
      dessert: 6,
      main: 19,
      side: 10,
      breakfast: 12,
      soup: 10,
      drink: 7,
      snack: 2,
      bakery: 3,
    });
    const dietaryDirections = productionRecipes.slice(0, 69).reduce(
      (counts, recipe) => {
        const categories = new Set(
          recipe.ingredients.map(({ shoppingCategory }) => shoppingCategory),
        );
        if (categories.has('fish')) counts.fish++;
        else if (categories.has('poultry')) counts.chicken++;
        else counts.vegetarian++;
        return counts;
      },
      { vegetarian: 0, chicken: 0, fish: 0 },
    );
    expect(dietaryDirections).toEqual({
      vegetarian: 51,
      chicken: 9,
      fish: 9,
    });
  });

  it('оновлює marker до Batch 23 зі schema/storage v1', () => {
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
  });
});

describe('production recipe batch 19', () => {
  const recipe = productionRecipes[53];

  it('append-only імпортує лише accepted B19-02 з exact yield і formula', () => {
    expect(
      productionRecipes.slice(53, 54).map(({ id, slug, titleUk }) => ({
        id,
        slug,
        titleUk,
      })),
    ).toEqual([
      {
        id: 'recipe-easy-chicken-dumplings-myplate',
        slug: 'prostyi-kuriachyi-sup-z-kliotskamy',
        titleUk: 'Простий курячий суп із кльоцками',
      },
    ]);
    expect(recipe).toMatchObject({
      category: 'soup',
      baseServings: 2,
      yieldAmount: 2,
      yieldUnit: 'piece',
      cookMinutes: 15,
      originStatus: 'original',
      adaptations: [],
      sourceIds: ['myplate-easy-chicken-dumplings'],
    });
    expect(recipe.yieldDescriptionUk).toMatch(
      /приблизно по 257 г.*4 кльоцки загалом.*по 2/i,
    );
    expect(
      recipe.ingredients.map(
        ({ productId, amount, unit }) => `${productId}:${amount}:${unit}`,
      ),
    ).toEqual([
      'all-purpose-flour:2:tbsp',
      'water:2:tbsp',
      'chicken-broth-reduced-sodium:1:cup',
      'cooked-chicken-diced-unspecified:1:cup',
      'black-pepper-ground:0.0625:tsp',
      'all-purpose-flour:0.333333333333:cup',
      'baking-powder:0.5:tsp',
      'salt:0.25:tsp',
      'milk-fat-free:2:tbsp',
    ]);
    expect(recipe.ingredients.every(({ optional }) => !optional)).toBe(true);
    expect(
      recipe.ingredients.filter(({ productId }) => productId === 'salt'),
    ).toEqual([expect.objectContaining({ amount: 0.25, unit: 'tsp' })]);
    expect(recipe.stepsUk.join(' ')).toMatch(
      /чотири.*15 хвилин.*не піднімаючи.*по дві/i,
    );
  });

  it('додає exact MyPlate source, один product і два required cup units', () => {
    expect(productionRecipeSources.at(49)).toMatchObject({
      id: 'myplate-easy-chicken-dumplings',
      title: 'Easy Chicken and Dumplings',
      publisher: 'USDA MyPlate',
      url: 'https://www.myplate.gov/recipes/supplemental-nutrition-assistance-program-snap/easy-chicken-and-dumplings',
      verificationStatus: 'institutional_verified',
    });
    expect(productionProducts.at(162)).toMatchObject({
      id: 'cooked-chicken-diced-unspecified',
      shoppingCategory: 'poultry',
      allowedUnits: ['cup'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'all-purpose-flour'),
    ).toMatchObject({ allowedUnits: ['tbsp', 'cup', 'g'] });
    expect(
      productionProducts.find(
        ({ id }) => id === 'chicken-broth-reduced-sodium',
      ),
    ).toMatchObject({ allowedUnits: ['ml', 'cup'] });
    for (const id of [
      'all-purpose-flour',
      'water',
      'chicken-broth-reduced-sodium',
      'black-pepper-ground',
      'baking-powder',
      'salt',
      'milk-fat-free',
    ]) {
      expect(
        productionProducts.find((product) => product.id === id),
      ).toBeDefined();
    }
  });

  it('переносить exact audited vector у canonical profile order', () => {
    expect(
      recipe.dietCompatibility.map(({ dietId, status }) => ({
        dietId,
        status,
      })),
    ).toEqual([
      { dietId: 'classic-table-4', status: 'individual_tolerance' },
      { dietId: 'classic-table-5', status: 'compatible' },
      { dietId: 'table-5p-pancreatitis', status: 'individual_tolerance' },
      { dietId: 'classic-table-8', status: 'compatible' },
      { dietId: 'classic-table-9', status: 'compatible' },
      { dietId: 'classic-table-10', status: 'not_compatible' },
      { dietId: 'classic-table-12', status: 'individual_tolerance' },
      { dietId: 'uc-flare', status: 'individual_tolerance' },
      { dietId: 'uc-remission', status: 'individual_tolerance' },
    ]);
    expect(recipe.dietCompatibility).toHaveLength(9);
    expect(
      productionRecipes
        .slice(0, 54)
        .reduce((count, item) => count + item.dietCompatibility.length, 0),
    ).toBe(486);
    for (const dietId of ['table-5p-pancreatitis', 'uc-flare']) {
      expect(
        productionRecipes
          .slice(0, 54)
          .filter(
            ({ category, dietCompatibility }) =>
              category === 'soup' &&
              dietCompatibility.some(
                ({ dietId: id, status }) =>
                  id === dietId && status === 'compatible',
              ),
          ),
      ).toHaveLength(0);
    }
  });

  it('зберігає marker, schema і storage-key invariants', () => {
    expect(productionRecipes).toHaveLength(76);
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });
});

describe('production recipe batch 20', () => {
  const batch20 = productionRecipes.slice(54, 57);

  it('append-only імпортує рівно B21-01, B21-02 і B21-03 без hold candidates', () => {
    expect(
      batch20.map(({ id, slug, titleUk, category, baseServings }) => ({
        id,
        slug,
        titleUk,
        category,
        baseServings,
      })),
    ).toEqual([
      {
        id: 'recipe-baked-stuffed-chicken-spinach-goat-cheese-bwh',
        slug: 'zapechena-kuriacha-hrudka-zi-shpynatom-i-koziachym-syrom',
        titleUk: 'Запечена куряча грудка зі шпинатом і козячим сиром',
        category: 'main',
        baseServings: 2,
      },
      {
        id: 'recipe-creamy-mashed-potatoes-ahs',
        slug: 'vershkove-kartopliane-piure',
        titleUk: 'Вершкове картопляне пюре',
        category: 'side',
        baseServings: 3,
      },
      {
        id: 'recipe-sweet-potato-leek-soup-msk',
        slug: 'sup-piure-z-batatu-i-poreiu',
        titleUk: 'Суп-пюре з батату й порею',
        category: 'soup',
        baseServings: 6,
      },
    ]);
    expect(
      batch20.every(
        ({ originStatus, adaptations }) =>
          originStatus === 'original' && adaptations.length === 0,
      ),
    ).toBe(true);

    const holdUrls = [
      'https://www.mskcc.org/nutrition-cancer/recipes/creamy-banana-smoothie',
      'https://medlineplus.gov/recipes/oven-baked-salmon/',
      'https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-lemon-dill-fish.pdf',
      'https://www.brighamandwomens.org/patients-and-families/meals-and-nutrition/bwh-nutrition-and-wellness-hub/recipes/chicken-with-a-light-marinade',
      'https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-chicken-and-rice-soup.pdf',
      'https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-low-sodium-chicken-soup.pdf',
      'https://medlineplus.gov/recipes/mashed-potatoes/',
      'https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-maple-mashed-potatoes-with-turnips-and-parnsips.pdf',
      'https://www.mskcc.org/nutrition-cancer/recipes/overnight-oats',
    ];
    expect(
      productionRecipeSources.some(({ url }) => holdUrls.includes(url)),
    ).toBe(false);
  });

  it('зберігає exact source-original formulas і source-native units', () => {
    expect(
      batch20.map((recipe) =>
        recipe.ingredients.map(
          ({ productId, amount, unit }) => `${productId}:${amount}:${unit}`,
        ),
      ),
    ).toEqual([
      [
        'chicken-breast-boneless-skinless:340.19424:g',
        'goat-cheese:28.34952:g',
        'spinach:85.04856:g',
        'onion-yellow:0.125:cup',
        'mrs-dash-seasoning-unspecified:1:tsp',
        'olive-oil:2:tsp',
      ],
      [
        'skim-milk-powder:0.25:cup',
        'half-and-half-cream:1:cup',
        'potato-medium:3:piece',
        'salt:0.5:tsp',
        'black-pepper-ground:0.125:tsp',
        'cheddar-cheese-grated-unspecified:0.25:cup',
      ],
      [
        'olive-oil:2:tbsp',
        'garlic-clove:2:tbsp',
        'onion-yellow:0.333333333333:cup',
        'leek:3:tbsp',
        'water:5:cup',
        'vegetable-stock-unspecified:0.5:cup',
        'sweet-potato-medium-steamed:1:piece',
      ],
    ]);
    expect(batch20[0]).toMatchObject({
      yieldDescriptionUk: '2 порції, по одній курячій грудці масою 6 oz.',
      cookMinutes: 20,
      temperatureC: 74,
    });
    expect(batch20[1]).toMatchObject({
      yieldDescriptionUk: '3 порції по 1 cup (250 мл / 268 г).',
      cookMinutes: 40,
    });
    expect(batch20[2]?.technologyNotesUk?.join(' ')).toMatch(
      /pumpkin-flavoured oil.*не входить.*fresh medium steamed sweet potato/i,
    );
    expect(
      batch20
        .flatMap(({ ingredients }) => ingredients)
        .every(({ optional }) => !optional),
    ).toBe(true);
  });

  it('додає рівно три canonical sources, сім products і лише required unit extensions', () => {
    expect(
      productionRecipeSources
        .slice(50, 53)
        .map(({ id, title, publisher, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'bwh-baked-stuffed-chicken-spinach-goat-cheese',
        title: 'Baked Stuffed Chicken with Spinach and Goat Cheese',
        publisher: 'Brigham and Women’s Hospital',
        url: 'https://www.brighamandwomens.org/patients-and-families/meals-and-nutrition/bwh-nutrition-and-wellness-hub/recipes/baked-stuffed-chicken-with-spinach',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'ahs-creamy-mashed-potatoes',
        title: 'Creamy Mashed Potatoes',
        publisher: 'Alberta Health Services',
        url: 'https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-hcp-creamy-mashed-potatoes.pdf',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'msk-sweet-potato-leek-soup',
        title: 'Sweet Potato and Leek Soup',
        publisher: 'Memorial Sloan Kettering Cancer Center',
        url: 'https://www.mskcc.org/nutrition-cancer/recipes/sweet-potato-and-leek-soup',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(productionProducts.slice(163, 170).map(({ id }) => id)).toEqual([
      'goat-cheese',
      'mrs-dash-seasoning-unspecified',
      'skim-milk-powder',
      'half-and-half-cream',
      'cheddar-cheese-grated-unspecified',
      'sweet-potato-medium-steamed',
      'vegetable-stock-unspecified',
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'onion-yellow'),
    ).toMatchObject({
      allowedUnits: ['piece', 'cup'],
    });
    expect(productionProducts.find(({ id }) => id === 'leek')).toMatchObject({
      allowedUnits: ['piece', 'tbsp'],
    });
  });

  it('переносить audited vectors без жодної reclassification і дає 513 records', () => {
    expect(
      batch20.map((recipe) =>
        recipe.dietCompatibility.map(({ status }) => status),
      ),
    ).toEqual([
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'not_compatible',
        'not_compatible',
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
    ]);
    expect(
      batch20.every(({ dietCompatibility }) => dietCompatibility.length === 9),
    ).toBe(true);
    expect(
      productionRecipes
        .slice(0, 57)
        .reduce((count, recipe) => count + recipe.dietCompatibility.length, 0),
    ).toBe(513);
  });

  it('доводить виправлений №5п total як 2/23/29 + N + N + I = 2/24/31', () => {
    const count5p = (recipes: typeof productionRecipes) =>
      recipes
        .flatMap(({ dietCompatibility }) => dietCompatibility)
        .filter(({ dietId }) => dietId === 'table-5p-pancreatitis')
        .reduce(
          (counts, { status }) => {
            if (status !== 'compatible_with_adaptation') counts[status]++;
            return counts;
          },
          { compatible: 0, individual_tolerance: 0, not_compatible: 0 },
        );
    expect(count5p(productionRecipes.slice(0, 54))).toEqual({
      compatible: 2,
      individual_tolerance: 23,
      not_compatible: 29,
    });
    expect(
      batch20.map(({ dietCompatibility }) => dietCompatibility[2]?.status),
    ).toEqual(['not_compatible', 'not_compatible', 'individual_tolerance']);
    expect(count5p(productionRecipes.slice(0, 57))).toEqual({
      compatible: 2,
      individual_tolerance: 24,
      not_compatible: 31,
    });
  });

  it('масштабує всі три рецепти на підтримувані 0.5×/1×/2× і агрегує закупи', () => {
    for (const recipe of batch20) {
      const supportedFactors = [0.5, 1, 2].filter((factor) =>
        Number.isInteger(recipe.baseServings * factor),
      );
      for (const factor of supportedFactors) {
        const scaled = scaleRecipe(recipe, recipe.baseServings * factor);
        expect(
          scaled.ingredients.every(
            ({ originalAmount, scaledAmount }) =>
              Math.abs(scaledAmount - originalAmount * factor) < 1e-9,
          ),
        ).toBe(true);
      }
    }
    const result = calculateShoppingList({
      selectedRecipes: batch20.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-29T09:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(result.items).toHaveLength(17);
    expect(
      result.items.find(({ productId }) => productId === 'olive-oil'),
    ).toMatchObject({
      exactAmount: 8,
      exactUnit: 'tsp',
    });
    expect(
      result.items.some(({ productId }) => productId.includes('pumpkin')),
    ).toBe(false);
  });

  it('зберігає marker, schema v1 і storage key без migration', () => {
    expect(productionRecipes).toHaveLength(76);
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });
});

describe('production recipe batch 21', () => {
  const batch21 = productionRecipes.slice(57, 59);
  const [chicken, rice] = batch21;

  it('append-only імпортує рівно accepted B22-01 і B22-10 з унікальними identities', () => {
    expect(
      batch21.map(({ id, slug, titleUk, category, baseServings }) => ({
        id,
        slug,
        titleUk,
        category,
        baseServings,
      })),
    ).toEqual([
      {
        id: 'recipe-easy-perfectly-poached-chicken-breast-ada',
        slug: 'nizhno-prypushchena-kuriacha-hrudka',
        titleUk: 'Ніжно припущена куряча грудка',
        category: 'main',
        baseServings: 4,
      },
      {
        id: 'recipe-white-rice-vegetables-illinois-extension',
        slug: 'bilyi-rys-iz-tsybuleiu-ta-chasnykom',
        titleUk: 'Білий рис із цибулею та часником',
        category: 'side',
        baseServings: 6,
      },
    ]);
    expect(
      batch21.every(
        ({ originStatus, adaptations }) =>
          originStatus === 'original' && adaptations.length === 0,
      ),
    ).toBe(true);
    expect(productionRecipes.slice(0, 57)).toHaveLength(57);
  });

  it('зберігає exact canonical sources і не імпортує hold/reject candidates', () => {
    expect(
      productionRecipeSources
        .slice(53, 55)
        .map(({ id, title, publisher, url, verificationStatus }) => ({
          id,
          title,
          publisher,
          url,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'ada-easy-perfectly-poached-chicken-breast',
        title: 'Easy Perfectly Poached Chicken Breast',
        publisher: 'American Diabetes Association, Diabetes Food Hub',
        url: 'https://diabetesfoodhub.org/recipes/easy-perfectly-poached-chicken-breast',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'illinois-extension-white-rice-vegetables',
        title: 'White Rice with Vegetables',
        publisher: 'University of Illinois Extension',
        url: 'https://extension.illinois.edu/diabetes/recipes/white-rice-vegetables',
        verificationStatus: 'institutional_verified',
      },
    ]);
    const excludedUrls = [
      'https://www.uclahealth.org/simms-mann-center/recipes/creamy-chicken-rice-soup',
      'https://www.pbs.org/food/recipes/chinese-chicken-congee',
      'https://foodhero.org/recipes/mashed-carrots',
      'https://medlineplus.gov/recipes/glazed-squash/',
    ];
    expect(
      productionRecipeSources.some(({ url }) => excludedUrls.includes(url)),
    ).toBe(false);
  });

  it('зберігає B22-01 count-based chicken formula, повний poaching sequence і endpoint', () => {
    expect(chicken).toMatchObject({
      yieldDescriptionUk: '4 порції, по одній курячій грудці масою 4 oz.',
      prepMinutes: 5,
      cookMinutes: 20,
      temperatureC: 74,
      sourceIds: ['ada-easy-perfectly-poached-chicken-breast'],
    });
    expect(
      chicken.ingredients.map(
        ({ productId, amount, unit }) => `${productId}:${amount}:${unit}`,
      ),
    ).toEqual([
      'chicken-broth-reduced-sodium:4:cup',
      'onion-yellow:1:piece',
      'carrot:2:piece',
      'celery-stalk:2:piece',
      'garlic-clove:3:piece',
      'bay-leaf:1:piece',
      'kosher-salt:0.5:tsp',
      'black-pepper-ground:0.5:tsp',
      'chicken-breast-boneless-skinless:4:piece',
    ]);
    expect(
      chicken.ingredients.find(
        ({ productId }) => productId === 'chicken-breast-boneless-skinless',
      ),
    ).toMatchObject({ amount: 4, unit: 'piece', state: 'raw' });
    expect(chicken.ingredients.some(({ unit }) => unit === 'g')).toBe(false);
    expect(chicken.stepsUk.join(' ')).toMatch(
      /середньому.*слабкого кипіння.*повністю занурені.*слабкого.*накрити.*15–20.*165°F.*відпочити.*нарізати.*волокна/i,
    );
  });

  it('зберігає B22-10 fixed long-grain formula, optional branch поза закупами й dry-rest endpoint', () => {
    expect(rice).toMatchObject({
      yieldDescriptionUk: '6 порцій по 1/2 cup.',
      sourceIds: ['illinois-extension-white-rice-vegetables'],
    });
    expect(
      rice.ingredients.map(
        ({ productId, amount, unit, state }) =>
          `${productId}:${amount}:${unit}:${state}`,
      ),
    ).toEqual([
      'vegetable-oil:0.5:tbsp:unspecified',
      'onion-yellow:0.5:piece:raw',
      'garlic-clove:1:tsp:raw',
      'rice-long-grain-white-dry:1:cup:dry',
      'water:2:cup:unspecified',
      'salt:0.5:tsp:dry',
    ]);
    expect(rice.ingredients.every(({ optional }) => !optional)).toBe(true);
    expect(rice.technologyNotesUk?.join(' ')).toMatch(
      /optional 1\/2 cup.*corn, peas, carrots or peppers.*не входить.*Serving volume 1\/2 cup.*не є додатковою/i,
    );
    expect(rice.stepsUk.join(' ')).toMatch(
      /пасерувати.*повного кипіння.*15 хвилин.*не перемішуючи.*кукурудзи.*горошку.*моркви.*перцю.*5 хвилин.*перевернути.*вимкнути.*15 хвилин/i,
    );
  });

  it('додає лише два exact products, повторно використовує решту й дозволяє всі units', () => {
    expect(productionProducts).toHaveLength(212);
    expect(productionRecipeSources).toHaveLength(71);
    expect(productionProducts.slice(170, 172)).toEqual([
      expect.objectContaining({
        id: 'celery-stalk',
        allowedUnits: ['piece'],
      }),
      expect.objectContaining({
        id: 'rice-long-grain-white-dry',
        allowedUnits: ['cup'],
      }),
    ]);
    expect(
      productionProducts.find(
        ({ id }) => id === 'chicken-breast-boneless-skinless',
      ),
    ).toMatchObject({ allowedUnits: ['g', 'piece'] });
    for (const ingredient of batch21.flatMap(
      ({ ingredients }) => ingredients,
    )) {
      const product = productionProducts.find(
        ({ id }) => id === ingredient.productId,
      );
      expect(product).toBeDefined();
      expect(product?.allowedUnits).toContain(ingredient.unit);
    }
  });

  it('переносить рівно 18 audited compatibility records у canonical order', () => {
    expect(
      batch21.map(({ dietCompatibility }) =>
        dietCompatibility.map(({ status }) => status),
      ),
    ).toEqual([
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
    ]);
    expect(
      batch21.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(18);
    expect(
      productionRecipes.reduce(
        (count, recipe) => count + recipe.dietCompatibility.length,
        0,
      ),
    ).toBe(684);
  });

  it('не оголошує individual_tolerance закриттям критичних прогалин', () => {
    expect(
      productionRecipes
        .slice(0, 59)
        .filter(({ dietCompatibility }) =>
          dietCompatibility.some(
            ({ dietId, status }) =>
              dietId === 'table-5p-pancreatitis' && status === 'compatible',
          ),
        )
        .map(({ id }) => id),
    ).toEqual([
      'recipe-basic-polenta-food-network',
      'recipe-rice-porridge-tamu',
    ]);
    expect(
      productionRecipes
        .slice(0, 59)
        .filter(({ dietCompatibility }) =>
          dietCompatibility.some(
            ({ dietId, status }) =>
              dietId === 'uc-flare' && status === 'compatible',
          ),
        )
        .map(({ id }) => id),
    ).toEqual(['recipe-basic-polenta-food-network']);
    for (const dietId of ['table-5p-pancreatitis', 'uc-flare']) {
      expect(
        batch21.every(({ dietCompatibility }) =>
          dietCompatibility.some(
            ({ dietId: id, status }) =>
              id === dietId && status === 'individual_tolerance',
          ),
        ),
      ).toBe(true);
    }
  });

  it('детерміновано масштабує й агрегує Batch 21 без optional vegetables', () => {
    for (const recipe of batch21) {
      const scaled = scaleRecipe(recipe, recipe.baseServings * 2);
      expect(
        scaled.ingredients.every(
          ({ originalAmount, scaledAmount }) =>
            scaledAmount === originalAmount * 2,
        ),
      ).toBe(true);
    }
    const result = calculateShoppingList({
      selectedRecipes: batch21.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: `2026-07-29T12:0${index}:00.000Z`,
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(result.items).toHaveLength(14);
    expect(
      result.items.find(({ productId }) => productId === 'onion-yellow'),
    ).toMatchObject({ exactAmount: 1.5, exactUnit: 'piece' });
    expect(
      result.items
        .filter(({ productId }) => productId === 'garlic-clove')
        .map(({ exactAmount, exactUnit }) => ({ exactAmount, exactUnit })),
    ).toEqual([
      { exactAmount: 3, exactUnit: 'piece' },
      { exactAmount: 1, exactUnit: 'tsp' },
    ]);
    expect(
      result.items.some(({ productId }) =>
        /corn|pea|bell-pepper/.test(productId),
      ),
    ).toBe(false);
  });

  it('має historical slice і current marker Batch 22 без schema/storage migration', () => {
    expect(productionRecipes).toHaveLength(76);
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });
});

describe('production recipe batch 22', () => {
  const batch22 = productionRecipes.slice(59, 65);
  const [cod, arrowroot, oysterTea, quickGrits, oldGrits, potatoes] = batch22;

  it('append-only імпортує рівно шість evidence-resolved B23 candidates', () => {
    expect(
      batch22.map(
        ({
          id,
          slug,
          titleUk,
          category,
          baseServings,
          yieldDescriptionUk,
        }) => ({
          id,
          slug,
          titleUk,
          category,
          baseServings,
          yieldDescriptionUk,
        }),
      ),
    ).toEqual([
      {
        id: 'recipe-steamed-cod-nmfs',
        slug: 'triska-na-pari-pid-tyskom',
        titleUk: 'Тріска на парі під тиском',
        category: 'main',
        baseServings: 6,
        yieldDescriptionUk: '6 порцій із 2 lb філе тріски.',
      },
      {
        id: 'recipe-arrowroot-gruel-boland',
        slug: 'ridka-kasha-z-arorutu',
        titleUk: 'Рідка каша з ароруту',
        category: 'soup',
        baseServings: 1,
        yieldDescriptionUk: '1 невелика порція за one-person context джерела.',
      },
      {
        id: 'recipe-oyster-tea-no-1-boland',
        slug: 'protsidzhenyi-ustrychnyi-vidvar',
        titleUk: 'Проціджений устричний відвар',
        category: 'soup',
        baseServings: 1,
        yieldDescriptionUk: '1 невелика порція за one-person context джерела.',
      },
      {
        id: 'recipe-quick-grits-quaker',
        slug: 'shvydka-kasha-z-homini',
        titleUk: 'Швидка каша з гоміні',
        category: 'breakfast',
        baseServings: 4,
        yieldDescriptionUk: '4 порції.',
      },
      {
        id: 'recipe-old-fashioned-standard-grits-quaker',
        slug: 'klasychna-kasha-z-homini',
        titleUk: 'Класична каша з гоміні',
        category: 'breakfast',
        baseServings: 4,
        yieldDescriptionUk: '4 порції.',
      },
      {
        id: 'recipe-boiled-potatoes-act',
        slug: 'vidvarena-ochyshchena-kartoplia',
        titleUk: 'Відварена очищена картопля',
        category: 'side',
        baseServings: 2,
        yieldDescriptionUk: '2 порції з 3 середніх картоплин.',
      },
    ]);
    expect(
      batch22.every(
        ({ originStatus, adaptations }) =>
          originStatus === 'original' && adaptations.length === 0,
      ),
    ).toBe(true);
    expect(productionRecipes.slice(0, 59)).toHaveLength(59);
  });

  it('зберігає exact formulas, quantities, states, units і historical conversions', () => {
    expect(
      batch22.map((recipe) =>
        recipe.ingredients.map(
          ({ productId, amount, unit, state, optional }) =>
            `${productId}:${amount}:${unit}:${state}:${optional}`,
        ),
      ),
    ).toEqual([
      [
        'cod-fillet:907.18474:g:fillet:false',
        'salt:1:tsp:dry:false',
        'water:1:cup:unspecified:false',
      ],
      [
        'arrowroot-starch-dry:1:tbsp:dry:false',
        'salt:0.25:tsp:dry:false',
        'sugar-granulated:1:tsp:dry:false',
        'water:1:cup:unspecified:false',
        'milk-unspecified:1:cup:raw:false',
        'water:2:tbsp:unspecified:false',
      ],
      [
        'oyster-fresh:8:piece:raw:false',
        'water:1:cup:unspecified:false',
        'salt:0.125:tsp:dry:false',
      ],
      [
        'quaker-quick-grits-dry:1:cup:dry:false',
        'water:4:cup:unspecified:false',
      ],
      [
        'quaker-old-fashioned-standard-grits-dry:1:cup:dry:false',
        'water:4:cup:unspecified:false',
      ],
      ['potato-medium:3:piece:peeled:false', 'water:1:l:unspecified:false'],
    ]);
    expect(cod.technologyNotesUk?.join(' ')).toMatch(
      /2 lb.*907\.18474.*15 lb.*pressure/i,
    );
    expect(arrowroot.technologyNotesUk?.join(' ')).toMatch(
      /1 saltspoon.*0\.25 tsp.*не adaptation/i,
    );
    expect(oysterTea.technologyNotesUk?.join(' ')).toMatch(
      /1\/2 saltspoon.*0\.125 tsp.*не adaptation/i,
    );
  });

  it('зберігає pressure, bounded/approximate timing і всі physical endpoints', () => {
    expect(cod).toMatchObject({ prepMinutes: 0, cookMinutes: 8 });
    expect(cod.stepsUk.join(' ')).toMatch(/8 хвилин.*15 lb.*тиск.*нуля/i);
    expect(arrowroot).toMatchObject({ prepMinutes: 0, cookMinutes: 20 });
    expect(arrowroot.stepsUk.join(' ')).toMatch(
      /20 хвилин.*точки кипіння.*процідити/i,
    );
    expect(oysterTea).toMatchObject({ prepMinutes: 0, cookMinutes: 5 });
    expect(oysterTea.stepsUk.join(' ')).toMatch(
      /повільно.*кипіння.*5 хвилин.*повністю процідити/i,
    );
    expect(quickGrits).toMatchObject({ prepMinutes: 0, cookMinutes: 7 });
    expect(quickGrits.timeNotesUk).toMatch(
      /верхньою межею.*5–7.*до загустіння/i,
    );
    expect(quickGrits.stepsUk.join(' ')).toMatch(/5–7 хвилин.*до загустіння/i);
    expect(oldGrits).toMatchObject({ prepMinutes: 0, cookMinutes: 20 });
    expect(oldGrits.timeNotesUk).toMatch(
      /верхньою межею.*15–20.*до загустіння/i,
    );
    expect(oldGrits.stepsUk.join(' ')).toMatch(/15–20 хвилин.*до загустіння/i);
    expect(potatoes).toMatchObject({ prepMinutes: 0, cookMinutes: 15 });
    expect(potatoes.timeNotesUk).toMatch(
      /approximate summary.*around 15.*until soft through/i,
    );
    expect(potatoes.stepsUk.join(' ')).toMatch(
      /приблизно 15 хвилин.*м’якою наскрізь/i,
    );
  });

  it('додає п’ять canonical sources, чотири products і лише milk cup extension', () => {
    expect(
      productionRecipeSources
        .slice(55, 60)
        .map(({ id, verificationStatus }) => ({
          id,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'nmfs-fishery-leaflet-269-steamed-cod',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'boland-handbook-invalid-cooking',
        verificationStatus: 'professional_verified',
      },
      { id: 'quaker-quick-grits', verificationStatus: 'professional_verified' },
      {
        id: 'quaker-old-fashioned-standard-grits',
        verificationStatus: 'professional_verified',
      },
      {
        id: 'act-mixing-bowl-healthy-recipes',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(productionProducts.slice(172, 176).map(({ id }) => id)).toEqual([
      'arrowroot-starch-dry',
      'oyster-fresh',
      'quaker-quick-grits-dry',
      'quaker-old-fashioned-standard-grits-dry',
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'milk-unspecified'),
    ).toMatchObject({
      allowedUnits: ['ml', 'l', 'cup'],
    });
    expect(quickGrits.ingredients[0]?.productId).not.toBe(
      oldGrits.ingredients[0]?.productId,
    );
  });

  it('переносить рівно 54 audited compatibility records у canonical order', () => {
    expect(
      batch22.map(({ dietCompatibility }) =>
        dietCompatibility.map(({ status }) => status),
      ),
    ).toEqual([
      [
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
      ],
      [
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
      ],
      [
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'compatible',
        'compatible',
      ],
      [
        'compatible',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'compatible',
      ],
      [
        'compatible',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'compatible',
      ],
      [
        'compatible',
        'compatible',
        'compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
        'compatible',
        'compatible',
      ],
    ]);
    expect(
      batch22.flatMap(({ dietCompatibility }) => dietCompatibility),
    ).toHaveLength(54);
    expect(
      productionRecipes.flatMap(({ dietCompatibility }) => dietCompatibility),
    ).toHaveLength(684);
  });

  it('доводить critical category closure лише через compatible', () => {
    const compatibleByCategory = (dietId: string) =>
      Object.fromEntries(
        ['main', 'soup', 'breakfast', 'side'].map((category) => [
          category,
          batch22
            .filter(
              (recipe) =>
                recipe.category === category &&
                recipe.dietCompatibility.some(
                  (item) =>
                    item.dietId === dietId && item.status === 'compatible',
                ),
            )
            .map(({ id }) => id),
        ]),
      );
    expect(compatibleByCategory('table-5p-pancreatitis')).toEqual({
      main: ['recipe-steamed-cod-nmfs'],
      soup: ['recipe-arrowroot-gruel-boland'],
      breakfast: [
        'recipe-quick-grits-quaker',
        'recipe-old-fashioned-standard-grits-quaker',
      ],
      side: ['recipe-boiled-potatoes-act'],
    });
    expect(compatibleByCategory('uc-flare')).toEqual({
      main: ['recipe-steamed-cod-nmfs'],
      soup: ['recipe-oyster-tea-no-1-boland'],
      breakfast: [
        'recipe-quick-grits-quaker',
        'recipe-old-fashioned-standard-grits-quaker',
      ],
      side: ['recipe-boiled-potatoes-act'],
    });
  });

  it('масштабує й агрегує всі шість recipes без злиття grits identities', () => {
    for (const recipe of batch22) {
      const scaled = scaleRecipe(recipe, recipe.baseServings * 2);
      expect(
        scaled.ingredients.every(
          ({ originalAmount, scaledAmount }) =>
            scaledAmount === originalAmount * 2,
        ),
      ).toBe(true);
    }
    const result = calculateShoppingList({
      selectedRecipes: batch22.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: new Date(Date.UTC(2026, 6, 30, 9, 0, index)).toISOString(),
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.find(({ productId }) => productId === 'cod-fillet'),
    ).toMatchObject({
      exactAmount: 907.18474,
      exactUnit: 'g',
    });
    expect(
      result.items.find(({ productId }) => productId === 'oyster-fresh'),
    ).toMatchObject({
      exactAmount: 8,
      exactUnit: 'piece',
    });
    expect(
      result.items.filter(({ productId }) => productId.includes('grits')),
    ).toHaveLength(2);
    expect(
      new Set(
        result.items.flatMap(({ recipeContributions }) =>
          recipeContributions.map(({ recipeId }) => recipeId),
        ),
      ),
    ).toEqual(new Set(batch22.map(({ id }) => id)));
  });

  it('має final totals і Batch 22 marker без schema/storage migration', () => {
    expect(productionRecipes).toHaveLength(76);
    expect(productionProducts).toHaveLength(212);
    expect(productionRecipeSources).toHaveLength(71);
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });
});
describe('production recipe batch 23', () => {
  const batch23 = productionRecipes.slice(65, 69);
  const [burgers, cooler, muffins, aguaFresca] = batch23;

  it('append-only імпортує рівно чотири accepted Batch 24 mappings', () => {
    expect(
      batch23.map(
        ({
          id,
          slug,
          titleUk,
          category,
          baseServings,
          yieldDescriptionUk,
        }) => ({
          id,
          slug,
          titleUk,
          category,
          baseServings,
          yieldDescriptionUk,
        }),
      ),
    ).toEqual([
      {
        id: 'recipe-black-bean-burgers-chipotle-ketchup-mayo',
        slug: 'burhery-z-chornoi-kvasoli-z-ketchupom-chypotle',
        titleUk: 'Бургери з чорної квасолі з кетчупом чипотле',
        category: 'main',
        baseServings: 6,
        yieldDescriptionUk:
          '6 готових бургерів: по одній котлеті з булочкою, toppings і кетчупом.',
      },
      {
        id: 'recipe-watermelon-cooler-medlineplus',
        slug: 'kavunovyi-napii-z-apelsynovym-sokom',
        titleUk: 'Кавуновий напій з апельсиновим соком',
        category: 'drink',
        baseServings: 3,
        yieldDescriptionUk: '3 порції по 1 cup (194 г).',
      },
      {
        id: 'recipe-mini-apple-banana-muffins-nhs',
        slug: 'mini-mafiny-z-yablukom-i-bananom',
        titleUk: 'Мінімафіни з яблуком і бананом',
        category: 'bakery',
        baseServings: 12,
        yieldDescriptionUk: '12 мінімафінів.',
      },
      {
        id: 'recipe-watermelon-cranberry-agua-fresca-mayo',
        slug: 'kavunovo-zhuravlynna-agua-freska',
        titleUk: 'Кавуново-журавлинна аґуа-фреска',
        category: 'drink',
        baseServings: 6,
        yieldDescriptionUk: '6 порцій приблизно по 3/4 cup.',
      },
    ]);
    expect(
      batch23.every(
        ({ originStatus, adaptations }) =>
          originStatus === 'original' && adaptations.length === 0,
      ),
    ).toBe(true);
    expect(productionRecipes.slice(0, 65)).toHaveLength(65);
  });

  it('зберігає exact required/optional formulas, quantities, units і states', () => {
    expect(
      batch23.map((recipe) =>
        recipe.ingredients.map(
          ({ productId, amount, unit, state, optional }) =>
            `${productId}:${amount}:${unit}:${state}:${optional}`,
        ),
      ),
    ).toEqual([
      [
        'black-beans-dry:1.25:cup:drained:false',
        'water:3:cup:unspecified:false',
        'bay-leaf:1:piece:dry:false',
        'tomato-roma:2:piece:peeled:false',
        'onion-yellow:1:piece:raw:false',
        'garlic-clove:4:piece:raw:false',
        'tomato-paste:1:tbsp:unspecified:false',
        'wine-vinegar:1:tbsp:unspecified:false',
        'chipotle-chili-adobo:1:piece:unspecified:false',
        'cumin-ground:1.75:tsp:dry:false',
        'salt:0.5:tsp:dry:false',
        'canola-oil:1.5:tbsp:unspecified:false',
        'bell-pepper-red:0.5:piece:raw:false',
        'brown-rice-cooked:0.5:cup:cooked:false',
        'pecan:0.25:cup:raw:false',
        'green-onion-top:1:piece:raw:false',
        'egg:1:piece:raw:false',
        'whole-grain-breadcrumbs-fresh:0.75:cup:unspecified:false',
        'whole-grain-hamburger-bun:6:piece:unspecified:false',
        'tomato-slice:6:piece:raw:false',
        'red-onion-slice:6:piece:raw:false',
        'bibb-lettuce-leaf:3:piece:raw:false',
      ],
      [
        'watermelon-seedless-prepared:3:cup:raw:false',
        'orange-juice:0.5:cup:unspecified:false',
      ],
      [
        'all-purpose-flour:150:g:dry:false',
        'baking-powder:1.5:tsp:dry:false',
        'sugar-caster:50:g:dry:false',
        'milk-low-fat:100:ml:unspecified:false',
        'egg:1:piece:raw:false',
        'vanilla-extract:1:tsp:unspecified:true',
        'spread-lower-fat:40:g:unspecified:false',
        'apple:1:piece:peeled:false',
        'banana-medium:1:piece:mashed:false',
        'mixed-spice-or-cinnamon-ground:0.5:tsp:dry:true',
      ],
      [
        'watermelon-seedless-prepared:7:cup:raw:false',
        'cranberry-juice-fruit-sweetened:1:cup:unspecified:false',
        'lime-juice-fresh:0.25:cup:unspecified:false',
        'lime:1:piece:raw:false',
      ],
    ]);
    expect(
      muffins.ingredients
        .filter(({ optional }) => optional)
        .map(({ productId }) => productId),
    ).toEqual(['vanilla-extract', 'mixed-spice-or-cinnamon-ground']);
    expect(
      batch23
        .flatMap(({ ingredients }) => ingredients)
        .every(({ amount }) => amount > 0),
    ).toBe(true);
  });

  it('зберігає bounded/approximate time, temperature, sequence та yield wording', () => {
    expect(burgers).toMatchObject({ prepMinutes: 0, cookMinutes: 70 });
    expect(burgers.stepsUk.join(' ')).toMatch(
      /60–70 хвилин.*приблизно 5 хвилин.*приблизно 4 хвилини.*приблизно 3 хвилини.*7–9 хвилин/i,
    );
    expect(burgers.stepsUk.join(' ')).toMatch(
      /перевернувши один раз.*повністю прогріється/i,
    );
    expect(cooler).toMatchObject({ prepMinutes: 5, cookMinutes: 0 });
    expect(cooler.stepsUk.join(' ')).toMatch(
      /однорідної гладкої.*одразу.*2 години/i,
    );
    expect(muffins).toMatchObject({
      prepMinutes: 20,
      cookMinutes: 25,
      temperatureC: 200,
    });
    expect(muffins.stepsUk.join(' ')).toMatch(
      /200°C.*180°C.*20–25 хвилин.*піднімуться.*золотистими/i,
    );
    expect(aguaFresca).toMatchObject({ prepMinutes: 0, cookMinutes: 0 });
    expect(aguaFresca.yieldDescriptionUk).toMatch(/приблизно.*3\/4 cup/i);
    expect(aguaFresca.ingredients[0]?.noteUk).toMatch(
      /2 1\/2 lb.*about 7 cups.*не власну/i,
    );
    expect(aguaFresca.stepsUk.join(' ')).toMatch(
      /дрібне сито.*дуже холодного.*охолоджені/i,
    );
  });

  it('додає 4 recipe-specific sources, 17 exact products і лише 2 unit extensions', () => {
    expect(
      productionRecipeSources
        .slice(60, 64)
        .map(({ id, verificationStatus }) => ({
          id,
          verificationStatus,
        })),
    ).toEqual([
      {
        id: 'mayo-black-bean-burgers-chipotle-ketchup',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'medlineplus-watermelon-cooler',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'nhs-mini-apple-banana-muffins',
        verificationStatus: 'institutional_verified',
      },
      {
        id: 'mayo-watermelon-cranberry-agua-fresca',
        verificationStatus: 'institutional_verified',
      },
    ]);
    expect(productionProducts.slice(176, 193).map(({ id }) => id)).toEqual([
      'black-beans-dry',
      'tomato-paste',
      'wine-vinegar',
      'chipotle-chili-adobo',
      'canola-oil',
      'brown-rice-cooked',
      'pecan',
      'whole-grain-breadcrumbs-fresh',
      'whole-grain-hamburger-bun',
      'tomato-slice',
      'red-onion-slice',
      'bibb-lettuce-leaf',
      'watermelon-seedless-prepared',
      'banana-medium',
      'mixed-spice-or-cinnamon-ground',
      'cranberry-juice-fruit-sweetened',
      'lime-juice-fresh',
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'orange-juice'),
    ).toMatchObject({
      allowedUnits: ['ml', 'cup'],
    });
    expect(
      productionProducts.find(({ id }) => id === 'all-purpose-flour'),
    ).toMatchObject({
      allowedUnits: ['tbsp', 'cup', 'g'],
    });
  });

  it('переносить рівно 36 audited compatibility records у canonical order', () => {
    expect(
      batch23.map(({ dietCompatibility }) =>
        dietCompatibility.map(({ status }) => status),
      ),
    ).toEqual([
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
      ],
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
      ],
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'compatible',
      ],
    ]);
    expect(
      batch23.flatMap(({ dietCompatibility }) => dietCompatibility),
    ).toHaveLength(36);
    expect(
      productionRecipes.flatMap(({ dietCompatibility }) => dietCompatibility),
    ).toHaveLength(684);
  });

  it('додає flare-compatible drink і bakery, але не називає burger gap closure', () => {
    const flareCompatible = batch23
      .filter(({ dietCompatibility }) =>
        dietCompatibility.some(
          ({ dietId, status }) =>
            dietId === 'uc-flare' && status === 'compatible',
        ),
      )
      .map(({ id, category }) => ({ id, category }));
    expect(flareCompatible).toEqual([
      { id: 'recipe-watermelon-cooler-medlineplus', category: 'drink' },
      { id: 'recipe-mini-apple-banana-muffins-nhs', category: 'bakery' },
      { id: 'recipe-watermelon-cranberry-agua-fresca-mayo', category: 'drink' },
    ]);
    expect(
      burgers.dietCompatibility.some(({ status }) => status === 'compatible'),
    ).toBe(false);
  });

  it('має exact main subtype і final structural totals', () => {
    const mains = productionRecipes
      .slice(0, 69)
      .filter(({ category }) => category === 'main');
    const vegetarianMains = mains.filter(
      ({ ingredients }) =>
        !ingredients.some(({ shoppingCategory }) =>
          ['poultry', 'fish'].includes(shoppingCategory),
        ),
    );
    expect(mains).toHaveLength(19);
    expect(vegetarianMains).toHaveLength(3);
    expect(
      vegetarianMains.filter(({ id }) =>
        [
          'recipe-egg-shakshuka-nhs',
          'recipe-black-bean-burgers-chipotle-ketchup-mayo',
        ].includes(id),
      ),
    ).toHaveLength(2);
    expect(
      vegetarianMains.filter(({ ingredients }) =>
        ingredients.some(({ productId }) => /tofu|soy/.test(productId)),
      ),
    ).toHaveLength(0);
    expect(productionRecipes).toHaveLength(76);
    expect(productionProducts).toHaveLength(212);
    expect(productionRecipeSources).toHaveLength(71);
  });

  it('масштабує й агрегує recipes та за замовчуванням не додає optional flavours', () => {
    for (const recipe of batch23) {
      const scaled = scaleRecipe(recipe, recipe.baseServings * 2);
      expect(
        scaled.ingredients.every(
          ({ originalAmount, scaledAmount }) =>
            scaledAmount === originalAmount * 2,
        ),
      ).toBe(true);
    }
    const result = calculateShoppingList({
      selectedRecipes: batch23.map((recipe, index) => ({
        recipeId: recipe.id,
        servings: recipe.baseServings,
        selectedAt: new Date(Date.UTC(2026, 6, 30, 14, 0, index)).toISOString(),
      })),
      recipes: productionRecipes,
      products: productionProducts,
    });
    expect(
      result.items.find(
        ({ productId }) => productId === 'watermelon-seedless-prepared',
      ),
    ).toMatchObject({ exactAmount: 10, exactUnit: 'cup' });
    expect(
      result.items.find(({ productId }) => productId === 'all-purpose-flour'),
    ).toMatchObject({ exactAmount: 150, exactUnit: 'g' });
    expect(
      new Set(
        result.omittedOptionalIngredients.map(({ productId }) => productId),
      ),
    ).toEqual(new Set(['vanilla-extract', 'mixed-spice-or-cinnamon-ground']));
  });

  it('має Batch 23 marker без schema/storage migration', () => {
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(productionRecipeDataContainer.schemaVersion).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });
});

describe('production recipe batch 24', () => {
  const batch24 = productionRecipes.slice(69, 74);

  it('append-only імпортує рівно п’ять accepted Batch 25 mappings', () => {
    expect(
      batch24.map(({ id, slug, titleUk, category, baseServings }) => ({
        id,
        slug,
        titleUk,
        category,
        baseServings,
      })),
    ).toEqual([
      {
        id: 'recipe-tofu-bok-choy-mayo',
        slug: 'tofu-z-bok-choi',
        titleUk: 'Тофу з бок-чой',
        category: 'main',
        baseServings: 4,
      },
      {
        id: 'recipe-quinoa-risotto-arugula-parmesan-mayo',
        slug: 'rizoto-z-kinoa-rukoloiu-ta-parmezanom',
        titleUk: 'Ризото з кіноа, руколою та пармезаном',
        category: 'main',
        baseServings: 6,
      },
      {
        id: 'recipe-baked-apple-chips-medlineplus',
        slug: 'zapecheni-yabluchni-chypsy',
        titleUk: 'Запечені яблучні чипси',
        category: 'snack',
        baseServings: 2,
      },
      {
        id: 'recipe-baked-tortilla-chips-medlineplus',
        slug: 'zapecheni-chypsy-z-tortyli',
        titleUk: 'Запечені чипси з тортильї',
        category: 'snack',
        baseServings: 2,
      },
      {
        id: 'recipe-banana-boats-medlineplus',
        slug: 'bananovi-chovnyky',
        titleUk: 'Бананові човники',
        category: 'snack',
        baseServings: 1,
      },
    ]);
    expect(
      batch24.every(
        ({ originStatus, adaptations }) =>
          originStatus === 'original' && adaptations.length === 0,
      ),
    ).toBe(true);
  });

  it('зберігає exact formulas, optionality, ranges і endpoints', () => {
    expect(
      batch24.map(({ ingredients }) =>
        ingredients.map(
          ({ productId, amount, unit, optional }) =>
            `${productId}:${amount}:${unit}:${optional}`,
        ),
      ),
    ).toEqual([
      [
        'tofu-firm-drained:1:lb:false',
        'hoisin-sauce:2:tbsp:false',
        'rice-vinegar:2:tbsp:false',
        'brown-sugar:1:tbsp:false',
        'soy-sauce-low-sodium:1:tbsp:false',
        'dijon-mustard:1:tsp:false',
        'chili-garlic-sauce:0.5:tsp:false',
        'garlic-clove:1:piece:false',
        'baby-bok-choy-head:4:piece:false',
        'sesame-oil:1:tsp:false',
      ],
      [
        'olive-oil:1:tbsp:false',
        'onion-yellow:0.5:piece:false',
        'garlic-clove:1:piece:false',
        'quinoa-dry:1:cup:false',
        'vegetable-stock-reduced-salt:2.25:cup:false',
        'arugula-fresh:2:cup:false',
        'carrot:1:piece:false',
        'shiitake-fresh:0.5:cup:false',
        'parmesan-grated:0.25:cup:false',
        'salt:0.25:tsp:false',
        'black-pepper-ground:0.25:tsp:false',
      ],
      ['apple:2:piece:false'],
      [
        'whole-grain-corn-tortilla-6-to-8-inch:2:piece:false',
        'salt:0.125:tsp:true',
        'oil-unspecified:0.25:tsp:true',
        'tortilla-chip-seasoning-choice:0.125:tsp:true',
      ],
      [
        'banana-unspecified:1:piece:false',
        'pineapple-crushed-unspecified:1:tbsp:false',
        'coconut-flakes:1:tbsp:false',
      ],
    ]);
    expect(batch24[0]?.stepsUk.join(' ')).toMatch(
      /450°F.*10–15.*6–8.*м’якості/,
    );
    expect(batch24[1]?.stepsUk.join(' ')).toMatch(
      /4 хвилини.*1 хвилину.*12 хвилин.*2 хвилини.*прозорі/,
    );
    expect(batch24[2]?.stepsUk.join(' ')).toMatch(
      /200°F.*1 годину.*1 годину або довше.*без вологи/,
    );
    expect(batch24[3]?.stepsUk.join(' ')).toMatch(
      /375–450°F.*5–10 хвилин.*не згоріли/,
    );
    expect(batch24[4]?.stepsUk.join(' ')).toMatch(
      /medium-high.*5 хвилин.*2 години/,
    );
  });

  it('додає 5 canonical sources і не імпортує hold/reject URL', () => {
    expect(productionRecipeSources.slice(64, 69).map(({ id }) => id)).toEqual([
      'mayo-tofu-bok-choy',
      'mayo-quinoa-risotto-arugula-parmesan',
      'medlineplus-baked-apple-chips',
      'medlineplus-baked-tortilla-chips',
      'medlineplus-banana-boats',
    ]);
    const urls = productionRecipeSources.map(({ url }) => url);
    expect(urls).not.toEqual(
      expect.arrayContaining([
        'https://medlineplus.gov/recipes/dried-bananas/',
        'https://medlineplus.gov/recipes/baked-cinnamon-tortilla-chips/',
        'https://www.mayoclinic.org/healthy-lifestyle/recipes/stuffed-quinoa-peppers/rcp-20197761',
      ]),
    );
  });

  it('додає 16 exact products і лише 2 unit extensions', () => {
    expect(productionProducts.slice(193, 209).map(({ id }) => id)).toEqual([
      'tofu-firm-drained',
      'hoisin-sauce',
      'rice-vinegar',
      'dijon-mustard',
      'chili-garlic-sauce',
      'baby-bok-choy-head',
      'sesame-oil',
      'quinoa-dry',
      'arugula-fresh',
      'shiitake-fresh',
      'whole-grain-corn-tortilla-6-to-8-inch',
      'oil-unspecified',
      'tortilla-chip-seasoning-choice',
      'banana-unspecified',
      'pineapple-crushed-unspecified',
      'coconut-flakes',
    ]);
    expect(
      productionProducts.find(({ id }) => id === 'vegetable-stock-reduced-salt')
        ?.allowedUnits,
    ).toEqual(['ml', 'cup']);
    expect(
      productionProducts.find(({ id }) => id === 'parmesan-grated')
        ?.allowedUnits,
    ).toEqual(['tbsp', 'cup']);
  });

  it('переносить exact 45-record compatibility matrix', () => {
    expect(
      batch24.map(({ dietCompatibility }) =>
        dietCompatibility.map(({ status }) => status),
      ),
    ).toEqual([
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'compatible',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
      [
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'individual_tolerance',
        'individual_tolerance',
      ],
      [
        'not_compatible',
        'individual_tolerance',
        'not_compatible',
        'compatible',
        'individual_tolerance',
        'compatible',
        'individual_tolerance',
        'not_compatible',
        'individual_tolerance',
      ],
    ]);
    expect(
      batch24.flatMap(({ dietCompatibility }) => dietCompatibility),
    ).toHaveLength(45);
    expect(
      productionRecipes.flatMap(({ dietCompatibility }) => dietCompatibility),
    ).toHaveLength(684);
  });

  it('має final structural totals та persistence invariants', () => {
    const batch24Catalog = productionRecipes.slice(0, 74);
    const categories = batch24Catalog.reduce<Record<string, number>>(
      (counts, recipe) => {
        counts[recipe.category] = (counts[recipe.category] ?? 0) + 1;
        return counts;
      },
      {},
    );
    expect(categories).toEqual({
      dessert: 6,
      main: 21,
      side: 10,
      breakfast: 12,
      soup: 10,
      drink: 7,
      snack: 5,
      bakery: 3,
    });
    expect(batch24Catalog).toHaveLength(74);
    const typeTotals = batch24Catalog.reduce(
      (counts, recipe) => {
        const categories = new Set(
          recipe.ingredients.map(({ shoppingCategory }) => shoppingCategory),
        );
        if (categories.has('fish')) counts.fish++;
        else if (categories.has('poultry')) counts.chicken++;
        else counts.vegetarian++;
        return counts;
      },
      { vegetarian: 0, chicken: 0, fish: 0 },
    );
    expect(typeTotals).toEqual({ vegetarian: 56, chicken: 9, fish: 9 });
    const mains = batch24Catalog.filter(({ category }) => category === 'main');
    expect(
      mains.reduce(
        (counts, recipe) => {
          const categories = new Set(
            recipe.ingredients.map(({ shoppingCategory }) => shoppingCategory),
          );
          if (categories.has('fish')) counts.fish++;
          else if (categories.has('poultry')) counts.chicken++;
          else counts.vegetarian++;
          return counts;
        },
        { vegetarian: 0, chicken: 0, fish: 0 },
      ),
    ).toEqual({ vegetarian: 5, chicken: 8, fish: 8 });
    expect(
      mains
        .filter(({ id }) =>
          [
            'recipe-black-bean-burgers-chipotle-ketchup-mayo',
            'recipe-tofu-bok-choy-mayo',
            'recipe-egg-shakshuka-nhs',
            'recipe-quinoa-risotto-arugula-parmesan-mayo',
          ].includes(id),
        )
        .map(({ id }) => id),
    ).toHaveLength(4);
    const totals = Object.fromEntries(
      productionRecipes[0]!.dietCompatibility.map(({ dietId }) => [
        dietId,
        { compatible: 0, individual_tolerance: 0, not_compatible: 0 },
      ]),
    );
    for (const recipe of batch24Catalog)
      for (const { dietId, status } of recipe.dietCompatibility)
        if (status !== 'compatible_with_adaptation') totals[dietId]![status]++;
    expect(totals).toEqual({
      'classic-table-4': {
        compatible: 10,
        individual_tolerance: 29,
        not_compatible: 35,
      },
      'classic-table-5': {
        compatible: 25,
        individual_tolerance: 39,
        not_compatible: 10,
      },
      'table-5p-pancreatitis': {
        compatible: 7,
        individual_tolerance: 31,
        not_compatible: 36,
      },
      'classic-table-8': {
        compatible: 39,
        individual_tolerance: 29,
        not_compatible: 6,
      },
      'classic-table-9': {
        compatible: 19,
        individual_tolerance: 44,
        not_compatible: 11,
      },
      'classic-table-10': {
        compatible: 39,
        individual_tolerance: 18,
        not_compatible: 17,
      },
      'classic-table-12': {
        compatible: 16,
        individual_tolerance: 37,
        not_compatible: 21,
      },
      'uc-flare': {
        compatible: 9,
        individual_tolerance: 26,
        not_compatible: 39,
      },
      'uc-remission': {
        compatible: 14,
        individual_tolerance: 60,
        not_compatible: 0,
      },
    });
    expect(productionProducts).toHaveLength(212);
    expect(productionRecipeSources).toHaveLength(71);
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(CURRENT_SHOPPING_STORAGE_SCHEMA_VERSION).toBe(1);
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });
});

describe('production recipe batch 25', () => {
  const statusLetter = {
    compatible: 'C',
    individual_tolerance: 'I',
    not_compatible: 'N',
    compatible_with_adaptation: 'A',
  } as const;

  it('append-only додає рівно два deferred recipes B26-11 і B30-01', () => {
    expect(productionRecipes).toHaveLength(76);
    expect(productionRecipes.slice(74).map(({ id }) => id)).toEqual([
      'recipe-frozen-strawberry-yogurt-medlineplus',
      'recipe-sweet-potato-carrot-puree-spectrum',
    ]);
    expect(
      productionRecipeSources.slice(69).map(({ id, url }) => ({ id, url })),
    ).toEqual([
      {
        id: 'medlineplus-frozen-strawberry-yogurt',
        url: 'https://medlineplus.gov/recipes/frozen-strawberry-yogurt/',
      },
      {
        id: 'spectrum-sweet-potato-carrot-puree',
        url: 'https://assets.contentstack.io/v3/assets/blt7b132cfc09cf5e18/bltf6444cc5e24ef654/Sweet_Potato_and_Carrot_Puree.pdf',
      },
    ]);
    expect(productionProducts.slice(209).map(({ id }) => id)).toEqual([
      'strawberries-frozen-unsweetened',
      'yogurt-nonfat-plain',
      'sweet-potato-raw',
    ]);
    for (const recipe of productionRecipes.slice(74)) {
      expect(recipe.originStatus).toBe('original');
      expect(recipe.adaptations).toEqual([]);
      expect(recipe.dietCompatibility).toHaveLength(9);
    }
  });

  it('зберігає exact source formulas і yields', () => {
    const [yogurt, puree] = productionRecipes.slice(74);
    expect(yogurt!.baseServings).toBe(7);
    expect(
      yogurt!.ingredients.map(({ productId, amount, unit, optional }) => [
        productId,
        amount,
        unit,
        optional,
      ]),
    ).toEqual([
      ['strawberries-frozen-unsweetened', 4, 'cup', false],
      ['yogurt-nonfat-plain', 1, 'cup', false],
      ['sugar-unspecified', 3, 'tbsp', false],
    ]);
    expect(puree!.baseServings).toBe(8);
    expect(
      puree!.ingredients.map(({ productId, amount, unit, optional }) => [
        productId,
        amount,
        unit,
        optional,
      ]),
    ).toEqual([
      ['sweet-potato-raw', 1.5, 'lb', false],
      ['carrot', 1, 'cup', false],
      ['water', 0.25, 'cup', false],
    ]);
    expect(puree!.stepsUk.join(' ')).toMatch(/3 quarts/);
  });

  it('переносить audited vectors з Batch 26 і Batch 30', () => {
    expect(
      productionRecipes
        .slice(74)
        .map(({ dietCompatibility }) =>
          dietCompatibility.map(({ status }) => statusLetter[status]).join('/'),
        ),
    ).toEqual(['I/C/I/C/I/C/I/I/I', 'C/C/C/C/I/C/C/C/C']);
  });

  it('має combined deferred projection 76/684 з документів', () => {
    const categories = productionRecipes.reduce<Record<string, number>>(
      (counts, recipe) => {
        counts[recipe.category] = (counts[recipe.category] ?? 0) + 1;
        return counts;
      },
      {},
    );
    expect(categories).toEqual({
      dessert: 7,
      main: 21,
      side: 11,
      breakfast: 12,
      soup: 10,
      drink: 7,
      snack: 5,
      bakery: 3,
    });
    const totals: Record<string, string> = {};
    for (const profile of productionRecipes[0]!.dietCompatibility) {
      const counts = { C: 0, I: 0, N: 0 };
      for (const recipe of productionRecipes) {
        const status = recipe.dietCompatibility.find(
          ({ dietId }) => dietId === profile.dietId,
        )!.status;
        if (status === 'compatible') counts.C++;
        if (status === 'individual_tolerance') counts.I++;
        if (status === 'not_compatible') counts.N++;
      }
      totals[profile.dietId] = `${counts.C}/${counts.I}/${counts.N}`;
    }
    expect(totals).toEqual({
      'classic-table-4': '11/30/35',
      'classic-table-5': '27/39/10',
      'table-5p-pancreatitis': '8/32/36',
      'classic-table-8': '41/29/6',
      'classic-table-9': '19/46/11',
      'classic-table-10': '41/18/17',
      'classic-table-12': '17/38/21',
      'uc-flare': '10/27/39',
      'uc-remission': '15/61/0',
    });
    expect(CURRENT_CATALOG_VERSION).toBe(
      'production-catalog-2026-11-27-batch-25',
    );
    expect(SHOPPING_STORAGE_KEY).toBe('dieta26.shopping.v1');
  });

  it('масштабує пюре й агрегує закупи без конверсії lb і cup', () => {
    const puree = productionRecipes.find(
      ({ id }) => id === 'recipe-sweet-potato-carrot-puree-spectrum',
    )!;
    const scaled = scaleRecipe(puree, 4);
    expect(
      scaled.ingredients.map(({ ingredient, scaledAmount }) => [
        ingredient.productId,
        scaledAmount,
      ]),
    ).toEqual([
      ['sweet-potato-raw', 0.75],
      ['carrot', 0.5],
      ['water', 0.125],
    ]);
  });
});
