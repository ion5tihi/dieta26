import type {
  DietCompatibility,
  Ingredient,
  ProductDefinition,
  Recipe,
  RecipeSource,
} from '../../domain/types';
import {
  parseProductDefinitionCollection,
  parseRecipeCollection,
  parseRecipeSourceCollection,
} from '../../domain/validation';
import { dietProfiles } from '../production/dietProfiles';

const sourceId = 'demo-kitchen-fixtures';

export const demoRecipeSources = parseRecipeSourceCollection([
  {
    id: sourceId,
    title: 'DIETA26 — демонстраційна кухня інтерфейсу',
    publisher: 'DIETA26 demo fixtures',
    url: 'https://example.com/dieta26/demo-recipes',
    sourceType: 'culinary',
    accessedAt: '2026-07-13',
    notesUk: 'Вигадані тестові дані для перевірки UI, не рецептурне джерело.',
  },
] satisfies RecipeSource[]);

const rawProducts = [
  product('rice', 'рис', 'grains', 'g'),
  product('oats', 'вівсяні пластівці', 'grains', 'g'),
  product('potato', 'картопля', 'vegetables', 'g', ['g', 'kg']),
  product('carrot', 'морква', 'vegetables', 'g', ['g', 'piece']),
  product('pumpkin', 'гарбуз', 'vegetables', 'g'),
  product('zucchini', 'кабачок', 'vegetables', 'g'),
  product('apple', 'яблуко', 'fruits', 'piece'),
  product('banana', 'банан', 'fruits', 'piece'),
  product('chicken', 'куряче філе', 'poultry', 'g'),
  product('hake', 'філе хека', 'fish', 'g'),
  product('egg', 'яйце', 'eggs', 'piece'),
  product('milk', 'молоко', 'dairy', 'ml'),
  product('yogurt', 'йогурт', 'dairy', 'ml'),
  product('oil', 'олія', 'oils', 'tbsp'),
  product('flour', 'борошно', 'grains', 'g'),
  product('bread', 'хліб', 'bakery', 'g'),
  product('water', 'вода', 'other', 'ml'),
  product('dill', 'кріп', 'herbs', 'tsp'),
] satisfies ProductDefinition[];

export const demoProducts = parseProductDefinitionCollection(rawProducts);

const profiles = {
  table4: 'classic-table-4',
  table5: 'classic-table-5',
  table5p: 'table-5p-pancreatitis',
  table8: 'classic-table-8',
  table9: 'classic-table-9',
  table10: 'classic-table-10',
  table12: 'classic-table-12',
  ucFlare: 'uc-flare',
  ucRemission: 'uc-remission',
} as const;

function product(
  id: string,
  canonicalNameUk: string,
  shoppingCategory: ProductDefinition['shoppingCategory'],
  unit: ProductDefinition['defaultPurchaseUnit'],
  allowedUnits: ProductDefinition['allowedUnits'] = [unit],
): ProductDefinition {
  return {
    id,
    canonicalNameUk,
    shoppingCategory,
    defaultPurchaseUnit: unit,
    allowedUnits,
    aliasesUk: [],
  };
}

function ingredient(
  productId: string,
  displayNameUk: string,
  amount: number,
  unit: Ingredient['unit'],
  shoppingCategory: Ingredient['shoppingCategory'],
  options: Partial<Pick<Ingredient, 'state' | 'optional' | 'noteUk'>> = {},
): Ingredient {
  return {
    productId,
    displayNameUk,
    amount,
    unit,
    shoppingCategory,
    state: options.state ?? 'unspecified',
    optional: options.optional ?? false,
    ...(options.noteUk ? { noteUk: options.noteUk } : {}),
  };
}

function compatibility(
  dietId: string,
  status: DietCompatibility['status'],
  rationaleUk: string,
): DietCompatibility {
  return { dietId, status, rationaleUk, sourceIds: [] };
}

type FixtureInput = Omit<
  Recipe,
  | 'summaryUk'
  | 'yieldAmount'
  | 'yieldUnit'
  | 'sourceIds'
  | 'reviewStatus'
  | 'stepsUk'
  | 'adaptations'
> & {
  summaryUk?: string;
  stepsUk?: string[];
  adaptations?: Recipe['adaptations'];
};

function fixture(input: FixtureInput): Recipe {
  return {
    summaryUk:
      input.summaryUk ??
      'Умовна страва для перевірки каталогу. Не використовуйте як кулінарну або медичну рекомендацію.',
    yieldAmount: input.baseServings,
    yieldUnit: 'piece',
    sourceIds: [sourceId],
    reviewStatus: 'draft',
    stepsUk: input.stepsUk ?? [
      'Підготувати умовні інгредієнти для демонстрації.',
      'Виконати тестову термообробку та подати як макет.',
    ],
    adaptations: input.adaptations ?? [],
    ...input,
  };
}

const rawRecipes = [
  fixture({
    id: 'demo-rice-breakfast',
    slug: 'testovyi-rysovyi-snidanok',
    titleUk: 'Тестовий рисовий сніданок',
    category: 'breakfast',
    baseServings: 2,
    prepMinutes: 5,
    cookMinutes: 20,
    ingredients: [
      ingredient('rice', 'Рис', 160, 'g', 'grains', { state: 'dry' }),
      ingredient('banana', 'Банан', 1, 'piece', 'fruits', { optional: true }),
      ingredient('water', 'Вода', 400, 'ml', 'other'),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table5,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.ucFlare,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
    ],
    allergens: [],
    lactoseStatus: 'lactose_free',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-pumpkin-soup',
    slug: 'harbuzovyi-sup-testovyi',
    titleUk: 'Гарбузовий суп тестовий',
    category: 'soup',
    baseServings: 4,
    prepMinutes: 15,
    cookMinutes: 25,
    ingredients: [
      ingredient('pumpkin', 'Гарбуз', 600, 'g', 'vegetables', {
        state: 'peeled',
      }),
      ingredient('carrot', 'Морква', 1, 'piece', 'vegetables', {
        state: 'peeled',
      }),
      ingredient('milk', 'Молоко', 100, 'ml', 'dairy', { optional: true }),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table5,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table5p,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table10,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'optional',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-chicken-bake',
    slug: 'testova-kuriacha-zapikanka',
    titleUk: 'Тестова куряча запіканка',
    category: 'main',
    baseServings: 3,
    prepMinutes: 20,
    cookMinutes: 35,
    temperatureC: 180,
    ingredients: [
      ingredient('chicken', 'Куряче філе', 450, 'g', 'poultry', {
        state: 'fillet',
      }),
      ingredient('zucchini', 'Кабачок', 300, 'g', 'vegetables', {
        state: 'peeled',
      }),
      ingredient('egg', 'Яйце', 1, 'piece', 'eggs', { state: 'whole' }),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table5,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table5p,
        'compatible_with_adaptation',
        'Потрібна тестова адаптація текстури.',
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
    ],
    allergens: ['яйця'],
    lactoseStatus: 'lactose_free',
    originStatus: 'adapted',
    adaptations: [
      {
        id: 'demo-soft-texture',
        descriptionUk:
          'Подрібнити складники до одноріднішої тестової текстури.',
        reasonUk: 'Демонстрація статусу сумісності з адаптацією.',
        relatedDietIds: [profiles.table5p],
      },
    ],
  }),
  fixture({
    id: 'demo-potato-side',
    slug: 'kartopliane-piure-testove',
    titleUk: 'Картопляне пюре тестове',
    category: 'side',
    baseServings: 5,
    prepMinutes: 10,
    cookMinutes: 25,
    ingredients: [
      ingredient('potato', 'Картопля', 1, 'kg', 'vegetables', {
        state: 'peeled',
      }),
      ingredient('milk', 'Молоко', 200, 'ml', 'dairy'),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table5,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Перевіряється лише особиста переносимість.',
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-apple-snack',
    slug: 'testova-yabluchna-zakuska',
    titleUk: 'Тестова яблучна закуска',
    category: 'snack',
    baseServings: 1,
    prepMinutes: 8,
    cookMinutes: 0,
    ingredients: [
      ingredient('apple', 'Яблуко', 1, 'piece', 'fruits', { state: 'peeled' }),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table8,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.ucRemission,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Тестова негативна сумісність.',
      ),
    ],
    allergens: [],
    lactoseStatus: 'unknown',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-baked-apple',
    slug: 'zapechene-yabluko-testove',
    titleUk: 'Запечене яблуко тестове',
    category: 'dessert',
    baseServings: 2,
    prepMinutes: 5,
    cookMinutes: 20,
    temperatureC: 175,
    ingredients: [
      ingredient('apple', 'Яблуко', 2, 'piece', 'fruits', { state: 'whole' }),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table5,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table10,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
    ],
    allergens: [],
    lactoseStatus: 'lactose_free',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-oat-drink',
    slug: 'testovyi-vivsianyi-napii',
    titleUk: 'Тестовий вівсяний напій',
    category: 'drink',
    baseServings: 2,
    prepMinutes: 5,
    cookMinutes: 10,
    ingredients: [
      ingredient('oats', 'Вівсяні пластівці', 40, 'g', 'grains', {
        state: 'dry',
      }),
      ingredient('water', 'Вода', 500, 'ml', 'other'),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table12,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Перевіряється лише особиста переносимість.',
      ),
    ],
    allergens: ['глютен'],
    lactoseStatus: 'lactose_free',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-carrot-bread',
    slug: 'morkvianyi-khlib-testovyi',
    titleUk: 'Морквяний хліб тестовий',
    category: 'bakery',
    baseServings: 6,
    prepMinutes: 25,
    cookMinutes: 40,
    temperatureC: 185,
    ingredients: [
      ingredient('flour', 'Борошно', 300, 'g', 'grains', { state: 'dry' }),
      ingredient('carrot', 'Морква', 150, 'g', 'vegetables', { state: 'raw' }),
      ingredient('egg', 'Яйце', 2, 'piece', 'eggs', { state: 'whole' }),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table12,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Тестова негативна сумісність.',
      ),
    ],
    allergens: ['глютен', 'яйця'],
    lactoseStatus: 'unknown',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-hake-main',
    slug: 'testovyi-khek-z-kropom',
    titleUk: 'Тестовий хек із кропом',
    category: 'main',
    baseServings: 4,
    prepMinutes: 12,
    cookMinutes: 18,
    temperatureC: 170,
    ingredients: [
      ingredient('hake', 'Філе хека', 600, 'g', 'fish', { state: 'fillet' }),
      ingredient('dill', 'Кріп', 2, 'tsp', 'herbs', { optional: true }),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table5,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table5p,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
      compatibility(
        profiles.table10,
        'compatible',
        'Тестова позитивна сумісність.',
      ),
    ],
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    originStatus: 'original',
  }),
  fixture({
    id: 'demo-yogurt-breakfast',
    slug: 'yohurtovyi-snidanok-testovyi',
    titleUk: 'Йогуртовий сніданок тестовий',
    category: 'breakfast',
    baseServings: 1,
    prepMinutes: 4,
    cookMinutes: 0,
    ingredients: [
      ingredient('yogurt', 'Йогурт', 200, 'ml', 'dairy'),
      ingredient('banana', 'Банан', 1, 'piece', 'fruits'),
    ],
    dietCompatibility: [
      compatibility(
        profiles.table5,
        'individual_tolerance',
        'Перевіряється лише особиста переносимість.',
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Перевіряється лише особиста переносимість.',
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    originStatus: 'original',
  }),
] satisfies Recipe[];

export const demoRecipeFixtures = parseRecipeCollection(rawRecipes);

assertDemoRecipeIntegrity();

export function assertDemoRecipeIntegrity() {
  const dietIds = new Set(dietProfiles.map(({ id }) => id));
  const sourceIds = new Set(demoRecipeSources.map(({ id }) => id));
  const products = new Map(demoProducts.map((item) => [item.id, item]));

  for (const recipe of demoRecipeFixtures) {
    if (recipe.reviewStatus !== 'draft') {
      throw new Error(`Demo-рецепт ${recipe.id} може мати лише статус draft.`);
    }
    if (
      !/^(Тестов|Тестова|Тестове|Тестовий)|тестов(ий|а|е)$/iu.test(
        recipe.titleUk,
      )
    ) {
      throw new Error(`Demo-рецепт ${recipe.id} не має тестової позначки.`);
    }
    for (const id of recipe.sourceIds) {
      if (!sourceIds.has(id)) throw new Error(`Невідоме demo-джерело ${id}.`);
    }
    for (const item of recipe.dietCompatibility) {
      if (!dietIds.has(item.dietId))
        throw new Error(`Невідомий dietId ${item.dietId}.`);
    }
    for (const item of recipe.ingredients) {
      const definition = products.get(item.productId);
      if (!definition || !definition.allowedUnits.includes(item.unit)) {
        throw new Error(`Неузгоджений demo-продукт ${item.productId}.`);
      }
    }
  }

  for (const source of demoRecipeSources) {
    if (new URL(source.url).hostname !== 'example.com') {
      throw new Error(`Demo-джерело ${source.id} має бути на example.com.`);
    }
  }
}

export function findDemoRecipeBySlug(slug: string) {
  return demoRecipeFixtures.find((recipe) => recipe.slug === slug);
}

export function getDemoSourcesForRecipe(recipe: Recipe) {
  return demoRecipeSources.filter((source) =>
    recipe.sourceIds.includes(source.id),
  );
}
