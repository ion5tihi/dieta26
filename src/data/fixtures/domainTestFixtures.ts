import { CURRENT_SCHEMA_VERSION } from '../../domain/schemas';
import type {
  AppDataContainer,
  DietProfile,
  ProductDefinition,
  Recipe,
  RecipeSource,
  SelectedRecipe,
  ShoppingItem,
} from '../../domain/types';

export const testProductDefinition: ProductDefinition = {
  id: 'test-oat-flakes',
  canonicalNameUk: 'Тестові вівсяні пластівці',
  shoppingCategory: 'grains',
  defaultPurchaseUnit: 'g',
  allowedUnits: ['g', 'kg'],
  aliasesUk: ['тестова вівсянка'],
  notesUk: 'Тестовий продукт для перевірки схеми, не production-довідник.',
};

export const testRecipeSource: RecipeSource = {
  id: 'test-culinary-source',
  title: 'Тестове кулінарне джерело',
  publisher: 'Example Test Kitchen',
  author: 'Тестова редакція',
  url: 'https://example.com/test-culinary-source',
  sourceType: 'culinary',
  accessedAt: '2026-07-13',
  notesUk: 'Штучне джерело на example.com лише для unit-тестів.',
};

export const testDietProfile: DietProfile = {
  id: 'test-diet-profile',
  slug: 'test-diet-profile',
  titleUk: 'Тестовий дієтичний профіль',
  kind: 'clinical_mode',
  historicalStatus: 'contemporary',
  statusLabelUk: 'Сучасний клінічний режим',
  summaryUk: 'Тестовий опис без медичних тверджень.',
  whatIsUk: 'Тестовий опис режиму без production-змісту.',
  whenUsedUk: 'Тестовий сценарій застосування без медичної поради.',
  principlesUk: ['Тестовий принцип без production-змісту.'],
  cookingMethodsUk: ['Тестовий спосіб приготування.'],
  sourceIds: ['test-culinary-source'],
  warningsUk: ['Тестове попередження без медичної поради.'],
  verifiedAt: '2026-07-13',
  reviewStatus: 'draft',
};

export const validTestRecipe: Recipe = {
  id: 'test-oat-porridge',
  slug: 'test-oat-porridge',
  titleUk: 'Тестова вівсяна каша',
  summaryUk: 'Тестовий рецепт для перевірки runtime-схеми.',
  category: 'breakfast',
  baseServings: 2,
  yieldAmount: 500,
  yieldUnit: 'g',
  prepMinutes: 5,
  cookMinutes: 12,
  ingredients: [
    {
      productId: 'test-oat-flakes',
      displayNameUk: 'Тестові вівсяні пластівці',
      amount: 80,
      unit: 'g',
      state: 'dry',
      shoppingCategory: 'grains',
      optional: false,
    },
  ],
  stepsUk: ['З’єднати тестові інгредієнти й перевірити схему.'],
  dietCompatibility: [
    {
      dietId: 'test-diet-profile',
      status: 'compatible',
      rationaleUk: 'Тестова сумісність без медичного твердження.',
      sourceIds: ['test-culinary-source'],
    },
  ],
  allergens: ['gluten'],
  lactoseStatus: 'lactose_free',
  sourceIds: ['test-culinary-source'],
  originStatus: 'original',
  adaptations: [],
  reviewStatus: 'draft',
};

export const validAdaptedTestRecipe: Recipe = {
  ...validTestRecipe,
  id: 'test-adapted-oat-porridge',
  slug: 'test-adapted-oat-porridge',
  originStatus: 'adapted',
  adaptations: [
    {
      id: 'test-adaptation',
      descriptionUk: 'Тестова адаптація інгредієнта.',
      reasonUk: 'Потрібно перевірити зв’язок адаптації з режимом.',
      relatedDietIds: ['test-diet-profile'],
      sourceId: 'test-culinary-source',
    },
  ],
  dietCompatibility: [
    {
      dietId: 'test-diet-profile',
      status: 'compatible_with_adaptation',
      rationaleUk: 'Тестова сумісність через адаптацію.',
      sourceIds: ['test-culinary-source'],
    },
  ],
};

export const testSelectedRecipe: SelectedRecipe = {
  recipeId: 'test-oat-porridge',
  servings: 2,
  selectedAt: '2026-07-13T09:00:00.000Z',
};

export const testShoppingItem: ShoppingItem = {
  productId: 'test-oat-flakes',
  displayNameUk: 'Тестові вівсяні пластівці',
  normalizedAmount: 80,
  normalizedUnit: 'g',
  exactAmount: 80,
  exactUnit: 'g',
  displayAmount: 80,
  displayUnit: 'g',
  suggestedPurchaseAmount: 80,
  suggestedPurchaseUnit: 'g',
  purchaseSuggestionKind: 'exact',
  state: 'dry',
  shoppingCategory: 'grains',
  recipeContributions: [
    {
      recipeId: 'test-oat-porridge',
      recipeTitleUk: 'Тестова вівсяна каша',
      selectedServings: 2,
      originalAmount: 80,
      originalUnit: 'g',
      scaledAmount: 80,
      normalizedAmount: 80,
      normalizedUnit: 'g',
      optional: false,
    },
  ],
  pantryExcluded: false,
  purchased: false,
};

export const validAppDataContainer: AppDataContainer = {
  schemaVersion: CURRENT_SCHEMA_VERSION,
  exportedAt: '2026-07-13T09:00:00.000Z',
  payload: {
    productDefinitions: [testProductDefinition],
    sources: [testRecipeSource],
    dietProfiles: [testDietProfile],
    recipes: [validTestRecipe],
    selectedRecipes: [testSelectedRecipe],
    shoppingItems: [testShoppingItem],
  },
};
