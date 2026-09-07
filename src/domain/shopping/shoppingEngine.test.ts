import { describe, expect, it } from 'vitest';

import { validTestRecipe } from '../../data/fixtures/domainTestFixtures';
import { shoppingItemSchema } from '../schemas';
import type {
  Ingredient,
  ProductDefinition,
  Recipe,
  SelectedRecipe,
} from '../types';
import {
  calculateShoppingList,
  createAggregationKey,
  formatQuantity,
  normalizeUnit,
  removeSelectedRecipe,
  scaleRecipe,
  ShoppingCalculationError,
} from './index';

const selectedAt = '2026-07-13T09:00:00.000Z';

function product(
  id: string,
  allowedUnits: ProductDefinition['allowedUnits'],
  shoppingCategory: ProductDefinition['shoppingCategory'] = 'grains',
  canonicalNameUk = `Продукт ${id}`,
): ProductDefinition {
  return {
    id,
    canonicalNameUk,
    shoppingCategory,
    defaultPurchaseUnit: allowedUnits[0],
    allowedUnits,
    aliasesUk: [],
  };
}

function ingredient(
  productId: string,
  amount: number,
  unit: Ingredient['unit'],
  options: Partial<Ingredient> = {},
): Ingredient {
  return {
    productId,
    displayNameUk: `Інгредієнт ${productId}`,
    amount,
    unit,
    state: 'dry',
    shoppingCategory: 'grains',
    optional: false,
    ...options,
  };
}

function recipe(
  id: string,
  ingredients: Ingredient[],
  baseServings = 2,
): Recipe {
  return {
    ...validTestRecipe,
    id,
    slug: id,
    titleUk: `Рецепт ${id}`,
    baseServings,
    ingredients,
  };
}

function selection(recipeId: string, servings = 2): SelectedRecipe {
  return { recipeId, servings, selectedAt };
}

function calculate(
  selectedRecipes: readonly unknown[],
  recipes: readonly unknown[],
  products: readonly unknown[],
  includeOptionalIngredients = false,
) {
  return calculateShoppingList({
    selectedRecipes,
    recipes,
    products,
    options: { includeOptionalIngredients },
  });
}

function expectCalculationError(
  action: () => unknown,
  code: ShoppingCalculationError['code'],
) {
  try {
    action();
    throw new Error('Очікувалася ShoppingCalculationError.');
  } catch (error) {
    expect(error).toBeInstanceOf(ShoppingCalculationError);
    expect((error as ShoppingCalculationError).code).toBe(code);
    expect((error as ShoppingCalculationError).message.length).toBeGreaterThan(
      0,
    );
    return error as ShoppingCalculationError;
  }
}

describe('масштабування й точність', () => {
  const rice = product('rice', ['g', 'kg']);
  const riceRecipe = recipe('rice-recipe', [ingredient('rice', 500, 'g')]);

  it('1. порожній selection повертає порожній список', () => {
    expect(calculate([], [riceRecipe], [rice])).toMatchObject({
      items: [],
      omittedOptionalIngredients: [],
      warnings: [],
    });
  });

  it('2. базова кількість порцій не змінює amounts', () => {
    expect(
      calculate([selection(riceRecipe.id)], [riceRecipe], [rice]).items[0]
        .exactAmount,
    ).toBe(500);
  });

  it('3. рецепт на 2 порції при виборі 6 масштабується утричі', () => {
    const result = scaleRecipe(riceRecipe, 6);
    expect(result.scaleFactor).toBe(3);
    expect(result.ingredients[0].scaledAmount).toBe(1500);
  });

  it('пряма формула не накопичує похибку округленого scaleFactor', () => {
    const thirds = recipe('thirds', [ingredient('rice', 3, 'g')], 3);
    expect(scaleRecipe(thirds, 1).ingredients[0].scaledAmount).toBe(1);
  });

  it('23. прибирає floating-point артефакт 0.30000000000000004', () => {
    const tiny = recipe('tiny', [ingredient('rice', 0.1, 'g')], 1);
    const result = calculate([selection('tiny', 3)], [tiny], [rice]);
    expect(result.items[0].exactAmount).toBe(0.3);
  });

  it('31. не мутує recipes', () => {
    const snapshot = structuredClone(riceRecipe);
    calculate([selection(riceRecipe.id, 6)], [riceRecipe], [rice]);
    expect(riceRecipe).toEqual(snapshot);
  });

  it('32. не мутує products', () => {
    const snapshot = structuredClone(rice);
    calculate([selection(riceRecipe.id)], [riceRecipe], [rice]);
    expect(rice).toEqual(snapshot);
  });

  it('33. не мутує selection', () => {
    const selected = [selection(riceRecipe.id)];
    const snapshot = structuredClone(selected);
    calculate(selected, [riceRecipe], [rice]);
    expect(selected).toEqual(snapshot);
  });

  it('34. повторний виклик дає тотожний результат', () => {
    const input = [[selection(riceRecipe.id)], [riceRecipe], [rice]] as const;
    expect(calculate(...input)).toEqual(calculate(...input));
  });
});

describe('нормалізація та aggregation key', () => {
  it('4. 500 g + 1 kg = 1500 g', () => {
    const rice = product('rice', ['g', 'kg']);
    const first = recipe('rice-a', [ingredient('rice', 500, 'g')]);
    const second = recipe('rice-b', [ingredient('rice', 1, 'kg')]);
    const result = calculate(
      [selection('rice-a'), selection('rice-b')],
      [first, second],
      [rice],
    );
    expect(result.items[0]).toMatchObject({
      normalizedAmount: 1500,
      normalizedUnit: 'g',
    });
  });

  it('5. 750 ml + 0,5 l = 1250 ml', () => {
    const water = product('water', ['ml', 'l']);
    const first = recipe('water-a', [ingredient('water', 750, 'ml')]);
    const second = recipe('water-b', [ingredient('water', 0.5, 'l')]);
    expect(
      calculate(
        [selection('water-a'), selection('water-b')],
        [first, second],
        [water],
      ).items[0],
    ).toMatchObject({ normalizedAmount: 1250, normalizedUnit: 'ml' });
  });

  it('6. 1 tbsp + 2 tsp = 5 tsp', () => {
    const spice = product('spice', ['tsp', 'tbsp']);
    const first = recipe('spice-a', [ingredient('spice', 1, 'tbsp')]);
    const second = recipe('spice-b', [ingredient('spice', 2, 'tsp')]);
    expect(
      calculate(
        [selection('spice-a'), selection('spice-b')],
        [first, second],
        [spice],
      ).items[0],
    ).toMatchObject({ normalizedAmount: 5, normalizedUnit: 'tsp' });
  });

  it('7. 2 piece + 3 piece = 5 piece', () => {
    const eggs = product('eggs', ['piece']);
    const first = recipe('eggs-a', [ingredient('eggs', 2, 'piece')]);
    const second = recipe('eggs-b', [ingredient('eggs', 3, 'piece')]);
    expect(
      calculate(
        [selection('eggs-a'), selection('eggs-b')],
        [first, second],
        [eggs],
      ).items[0],
    ).toMatchObject({ exactAmount: 5, exactUnit: 'piece' });
  });

  it('8. dry і cooked не об’єднуються', () => {
    const rice = product('rice', ['g']);
    const mixed = recipe('states', [
      ingredient('rice', 500, 'g', { state: 'dry' }),
      ingredient('rice', 500, 'g', { state: 'cooked' }),
    ]);
    expect(
      calculate([selection('states')], [mixed], [rice]).items,
    ).toHaveLength(2);
  });

  it('9. fillet і whole не об’єднуються', () => {
    const fish = product('fish', ['g'], 'fish');
    const mixed = recipe('fish-states', [
      ingredient('fish', 300, 'g', {
        state: 'fillet',
        shoppingCategory: 'fish',
      }),
      ingredient('fish', 300, 'g', {
        state: 'whole',
        shoppingCategory: 'fish',
      }),
    ]);
    expect(
      calculate([selection('fish-states')], [mixed], [fish]).items,
    ).toHaveLength(2);
  });

  it('10. mass і volume не об’єднуються', () => {
    const food = product('food', ['g', 'ml']);
    const mixed = recipe('mass-volume', [
      ingredient('food', 500, 'g'),
      ingredient('food', 500, 'ml'),
    ]);
    expect(
      calculate([selection('mass-volume')], [mixed], [food]).items,
    ).toHaveLength(2);
  });

  it('11. spoon і volume не об’єднуються', () => {
    const liquid = product('liquid', ['tsp', 'ml']);
    const mixed = recipe('spoon-volume', [
      ingredient('liquid', 2, 'tsp'),
      ingredient('liquid', 10, 'ml'),
    ]);
    expect(
      calculate([selection('spoon-volume')], [mixed], [liquid]).items,
    ).toHaveLength(2);
  });

  it('38. tsp/tbsp не перетворюються на g', () => {
    expect(normalizeUnit(1, 'tbsp')).toEqual({
      amount: 3,
      unit: 'tsp',
      family: 'spoon',
    });
  });

  it('source-native cup лишається окремою unit family без конвертації', () => {
    expect(normalizeUnit(0.75, 'cup')).toEqual({
      amount: 0.75,
      unit: 'cup',
      family: 'cup',
    });
  });

  it('39. ml не перетворюється на g', () => {
    expect(normalizeUnit(10, 'ml')).toEqual({
      amount: 10,
      unit: 'ml',
      family: 'volume',
    });
  });

  it('40. piece не перетворюється на g', () => {
    expect(normalizeUnit(2, 'piece')).toEqual({
      amount: 2,
      unit: 'piece',
      family: 'piece',
    });
  });

  it('aggregation key враховує product, state і family', () => {
    expect(createAggregationKey('rice', 'dry', 'mass')).not.toBe(
      createAggregationKey('rice', 'cooked', 'mass'),
    );
    expect(createAggregationKey('rice', 'dry', 'mass')).not.toBe(
      createAggregationKey('rice', 'dry', 'volume'),
    );
  });
});

describe('contributions та optional ingredients', () => {
  const oats = product('oats', ['g']);
  const first = recipe('oats-a', [ingredient('oats', 80, 'g')]);
  const second = recipe('oats-b', [ingredient('oats', 20, 'g')]);

  it('12. однаковий продукт із двох рецептів має два contributions', () => {
    const item = calculate(
      [selection('oats-a'), selection('oats-b')],
      [first, second],
      [oats],
    ).items[0];
    expect(item.recipeContributions.map(({ recipeId }) => recipeId)).toEqual([
      'oats-a',
      'oats-b',
    ]);
  });

  it('13. сума contributions дорівнює ShoppingItem', () => {
    const item = calculate(
      [selection('oats-a'), selection('oats-b')],
      [first, second],
      [oats],
    ).items[0];
    expect(
      item.recipeContributions.reduce(
        (sum, item) => sum + item.normalizedAmount,
        0,
      ),
    ).toBe(item.normalizedAmount);
  });

  it('14. optional виключений за замовчуванням', () => {
    const optional = recipe('optional', [
      ingredient('oats', 20, 'g', { optional: true }),
    ]);
    expect(
      calculate([selection('optional')], [optional], [oats]).items,
    ).toEqual([]);
  });

  it('15. optional включається явною опцією та зберігає ознаку', () => {
    const optional = recipe('optional', [
      ingredient('oats', 20, 'g', { optional: true }),
    ]);
    const result = calculate([selection('optional')], [optional], [oats], true);
    expect(result.items[0].recipeContributions[0].optional).toBe(true);
  });

  it('16. пропущений optional повертається окремо з warning', () => {
    const optional = recipe('optional', [
      ingredient('oats', 20, 'g', { optional: true }),
    ]);
    const result = calculate([selection('optional')], [optional], [oats]);
    expect(result.omittedOptionalIngredients).toHaveLength(1);
    expect(result.warnings[0].code).toBe('optional_ingredient_omitted');
  });

  it('37. два інгредієнти продукту в одному рецепті лишаються окремими contributions', () => {
    const repeated = recipe('repeated', [
      ingredient('oats', 30, 'g'),
      ingredient('oats', 50, 'g'),
    ]);
    const item = calculate([selection('repeated')], [repeated], [oats])
      .items[0];
    expect(item.exactAmount).toBe(80);
    expect(item.recipeContributions).toHaveLength(2);
  });
});

describe('source-native optional units', () => {
  it('зберігає pinch і bunch без вигаданої spoon/piece конверсії', () => {
    expect(normalizeUnit(1, 'pinch')).toEqual({
      amount: 1,
      unit: 'pinch',
      family: 'pinch',
    });
    expect(normalizeUnit(1, 'bunch')).toEqual({
      amount: 1,
      unit: 'bunch',
      family: 'bunch',
    });
    expect(formatQuantity(1, 'pinch', 'pinch')).toMatchObject({
      displayAmount: 1,
      displayUnit: 'pinch',
      purchaseSuggestionKind: 'exact_only',
    });
  });
});

describe('exact, display і suggested purchase amounts', () => {
  it('17. дробова piece зберігає exactAmount', () => {
    const eggs = product('eggs', ['piece']);
    const omelet = recipe('omelet', [ingredient('eggs', 1, 'piece')], 2);
    expect(
      calculate([selection('omelet', 3)], [omelet], [eggs]).items[0]
        .exactAmount,
    ).toBe(1.5);
  });

  it('18. дробова piece округлює лише suggestedPurchaseAmount вгору', () => {
    const formatted = formatQuantity(1.5, 'piece', 'piece');
    expect(formatted).toMatchObject({
      suggestedPurchaseAmount: 2,
      purchaseSuggestionKind: 'rounded_up_piece',
    });
  });

  it('19. дробова piece створює warning', () => {
    const eggs = product('eggs', ['piece']);
    const omelet = recipe('omelet', [ingredient('eggs', 1, 'piece')], 2);
    expect(
      calculate([selection('omelet', 3)], [omelet], [eggs]).warnings[0].code,
    ).toBe('fractional_piece');
  });

  it('20. 1500 g форматується як 1,5 kg без зміни exact', () => {
    expect(formatQuantity(1500, 'g', 'mass')).toEqual({
      displayAmount: 1.5,
      displayUnit: 'kg',
      suggestedPurchaseAmount: 1.5,
      suggestedPurchaseUnit: 'kg',
      purchaseSuggestionKind: 'exact',
    });
  });

  it('21. 1250 ml форматується як 1,25 l', () => {
    expect(formatQuantity(1250, 'ml', 'volume')).toMatchObject({
      displayAmount: 1.25,
      displayUnit: 'l',
    });
  });

  it('22. малі значення лишаються в канонічній зручній одиниці', () => {
    expect(formatQuantity(930, 'g', 'mass')).toMatchObject({
      displayAmount: 930,
      displayUnit: 'g',
      suggestedPurchaseAmount: 930,
    });
  });

  it('spoon має exact_only без вигаданого пакування', () => {
    expect(formatQuantity(5, 'tsp', 'spoon').purchaseSuggestionKind).toBe(
      'exact_only',
    );
  });
});

describe('контрольовані помилки та runtime-валідація', () => {
  const rice = product('rice', ['g']);
  const riceRecipe = recipe('rice-recipe', [ingredient('rice', 100, 'g')]);

  it('24. невідомий recipeId дає контрольовану помилку з context', () => {
    const error = expectCalculationError(
      () => calculate([selection('missing')], [riceRecipe], [rice]),
      'unknown_recipe',
    );
    expect(error.recipeId).toBe('missing');
    expect(error.path).toBeTruthy();
  });

  it('25. невідомий productId дає контрольовану помилку', () => {
    const unknown = recipe('unknown-product', [
      ingredient('missing-product', 1, 'g'),
    ]);
    const error = expectCalculationError(
      () => calculate([selection(unknown.id)], [unknown], [rice]),
      'unknown_product',
    );
    expect(error.productId).toBe('missing-product');
  });

  it('26. дубльований selected recipe відхиляється', () => {
    expectCalculationError(
      () =>
        calculate(
          [selection(riceRecipe.id), selection(riceRecipe.id)],
          [riceRecipe],
          [rice],
        ),
      'duplicate_selection',
    );
  });

  it('дубльований selection відхиляється після trim ID', () => {
    expectCalculationError(
      () =>
        calculate(
          [selection(riceRecipe.id), selection(` ${riceRecipe.id} `)],
          [riceRecipe],
          [rice],
        ),
      'duplicate_selection',
    );
  });

  it('27. нульові servings відхиляються', () => {
    expectCalculationError(
      () =>
        calculate(
          [{ ...selection(riceRecipe.id), servings: 0 }],
          [riceRecipe],
          [rice],
        ),
      'invalid_servings',
    );
  });

  it('28. від’ємні servings відхиляються', () => {
    expectCalculationError(
      () =>
        calculate(
          [{ ...selection(riceRecipe.id), servings: -1 }],
          [riceRecipe],
          [rice],
        ),
      'invalid_servings',
    );
  });

  it('29. недозволена одиниця продукту відхиляється', () => {
    const kilograms = recipe('kg-recipe', [ingredient('rice', 1, 'kg')]);
    expectCalculationError(
      () => calculate([selection(kilograms.id)], [kilograms], [rice]),
      'disallowed_unit',
    );
  });

  it('30. результат проходить ShoppingItem runtime-схему', () => {
    const item = calculate([selection(riceRecipe.id)], [riceRecipe], [rice])
      .items[0];
    expect(shoppingItemSchema.safeParse(item).success).toBe(true);
  });

  it('дубльований ProductDefinition id відхиляється', () => {
    expectCalculationError(
      () => calculate([], [riceRecipe], [rice, rice]),
      'duplicate_product',
    );
  });

  it('невалідний amount відхиляється окремим кодом', () => {
    const invalid = {
      ...riceRecipe,
      ingredients: [{ ...riceRecipe.ingredients[0], amount: 0 }],
    };
    expectCalculationError(
      () => calculate([selection(riceRecipe.id)], [invalid], [rice]),
      'invalid_amount',
    );
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, -1])(
    'не допускає невалідну кількість %s',
    (amount) => {
      const invalid = {
        ...riceRecipe,
        ingredients: [{ ...riceRecipe.ingredients[0], amount }],
      };
      expectCalculationError(
        () => calculate([selection(riceRecipe.id)], [invalid], [rice]),
        'invalid_amount',
      );
    },
  );

  it('дробові servings відхиляються', () => {
    expectCalculationError(
      () =>
        calculate(
          [{ ...selection(riceRecipe.id), servings: 1.5 }],
          [riceRecipe],
          [rice],
        ),
      'invalid_servings',
    );
  });

  it('рецепт, який не проходить runtime-валідацію, відхиляється', () => {
    const invalid = { ...riceRecipe, titleUk: '' };
    expectCalculationError(
      () => calculate([selection(riceRecipe.id)], [invalid], [rice]),
      'invalid_recipe',
    );
  });

  it('несумісна shoppingCategory відхиляється', () => {
    const invalid = recipe('category-mismatch', [
      ingredient('rice', 10, 'g', { shoppingCategory: 'fish' }),
    ]);
    expectCalculationError(
      () => calculate([selection(invalid.id)], [invalid], [rice]),
      'incompatible_data',
    );
  });

  it('структурно невалідна option відхиляється', () => {
    expectCalculationError(
      () =>
        calculateShoppingList({
          selectedRecipes: [],
          recipes: [riceRecipe],
          products: [rice],
          options: { includeOptionalIngredients: 'так' } as never,
        }),
      'incompatible_data',
    );
  });
});

describe('видалення і стабільний порядок', () => {
  const apple = product('apple', ['piece'], 'fruits', 'Яблуко');
  const banana = product('banana', ['piece'], 'fruits', 'Банан');
  const appleRecipe = recipe('apple-recipe', [
    ingredient('apple', 2, 'piece', { shoppingCategory: 'fruits' }),
  ]);
  const bananaRecipe = recipe('banana-recipe', [
    ingredient('banana', 3, 'piece', { shoppingCategory: 'fruits' }),
  ]);

  it('35. видалення рецепта прибирає лише його contributions після перерахунку', () => {
    const selected = [selection(appleRecipe.id), selection(bananaRecipe.id)];
    const reduced = removeSelectedRecipe(selected, appleRecipe.id);
    const result = calculate(
      reduced,
      [appleRecipe, bananaRecipe],
      [apple, banana],
    );
    expect(result.items.map(({ productId }) => productId)).toEqual(['banana']);
    expect(selected).toHaveLength(2);
  });

  it('36. стабільне сортування не залежить від порядку input', () => {
    const forward = calculate(
      [selection(appleRecipe.id), selection(bananaRecipe.id)],
      [appleRecipe, bananaRecipe],
      [apple, banana],
    );
    const reversed = calculate(
      [selection(bananaRecipe.id), selection(appleRecipe.id)],
      [bananaRecipe, appleRecipe],
      [banana, apple],
    );
    expect(forward.items).toEqual(reversed.items);
    expect(forward.items.map(({ displayNameUk }) => displayNameUk)).toEqual([
      'Банан',
      'Яблуко',
    ]);
  });

  it('сортує спочатку за shoppingCategory', () => {
    const grain = product('grain', ['g'], 'grains', 'А крупа');
    const fruit = product('fruit', ['g'], 'fruits', 'А фрукт');
    const mixed = recipe('sort-category', [
      ingredient('fruit', 10, 'g', { shoppingCategory: 'fruits' }),
      ingredient('grain', 10, 'g', { shoppingCategory: 'grains' }),
    ]);
    expect(
      calculate([selection(mixed.id)], [mixed], [fruit, grain]).items.map(
        ({ productId }) => productId,
      ),
    ).toEqual(['fruit', 'grain']);
  });
});

it('keeps large pound quantities in pounds without invented metric conversion', () => {
  expect(formatQuantity(1000, 'lb', 'mass')).toMatchObject({
    displayAmount: 1000,
    displayUnit: 'lb',
    suggestedPurchaseAmount: 1000,
    suggestedPurchaseUnit: 'lb',
  });
});
