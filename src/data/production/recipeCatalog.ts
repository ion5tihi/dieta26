import type {
  DietCompatibility,
  Ingredient,
  ProductDefinition,
  Recipe,
  RecipeSource,
} from '../../domain/types';
import {
  parseAppDataContainer,
  parseProductDefinitionCollection,
  parseRecipeCollection,
  parseRecipeSourceCollection,
} from '../../domain/validation';
import { dietProfiles, dietProfileSources } from './dietProfiles';

const accessedAt = '2026-07-13';

export const productionRecipeSources = parseRecipeSourceCollection([
  {
    id: 'gbc-how-to-make-rice-pudding',
    title: 'How to make rice pudding',
    publisher: 'Great British Chefs',
    author: 'Great British Chefs editorial team',
    url: 'https://www.greatbritishchefs.com/how-to-cook/how-to-make-rice-pudding',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'professional_verified',
    attribution: 'Оригінальний рецепт і кількості: Great British Chefs.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'mayo-seasoned-baked-cod',
    title: 'Seasoned baked cod',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/seasoned-baked-cod/rcp-20049818',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'umass-golden-applesauce',
    title: 'Golden Applesauce',
    publisher: 'UMass Chan Medical School, Center for Applied Nutrition',
    author: 'Rene Maserati',
    url: 'https://www.umassmed.edu/nutrition/ibd-aid/desserts/golden-applesauce/',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution:
      'Recipe & image credit: Rene Maserati; опубліковано UMass Chan Center for Applied Nutrition.',
    notesUk:
      'Оригінальний IBD-AID рецепт; джерело позначає Phase II/III та as tolerated.',
  },
  {
    id: 'mayo-pumpkin-soup',
    title: 'Pumpkin soup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/pumpkin-soup/rcp-20049697',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'mayo-garlic-mashed-potatoes',
    title: 'Garlic mashed potatoes',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-mashed-potatoes/rcp-20049783',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
] satisfies RecipeSource[]);

function product(
  id: string,
  canonicalNameUk: string,
  shoppingCategory: ProductDefinition['shoppingCategory'],
  defaultPurchaseUnit: ProductDefinition['defaultPurchaseUnit'],
  allowedUnits: ProductDefinition['allowedUnits'] = [defaultPurchaseUnit],
  notesUk?: string,
): ProductDefinition {
  return {
    id,
    canonicalNameUk,
    shoppingCategory,
    defaultPurchaseUnit,
    allowedUnits,
    aliasesUk: [],
    ...(notesUk ? { notesUk } : {}),
  };
}

export const productionProducts = parseProductDefinitionCollection([
  product('rice-pudding-dry', 'рис для пудингу', 'grains', 'g'),
  product('milk-whole', 'незбиране молоко', 'dairy', 'ml'),
  product('sugar-caster', 'дрібний цукор', 'other', 'g'),
  product('vanilla-pod', 'стручок ванілі', 'spices', 'piece'),
  product(
    'cod-fillet',
    'філе тріски',
    'fish',
    'piece',
    ['piece'],
    'Одне філе важить приблизно 4–5 oz (113–142 г); діапазон не перетворюється на одну масу.',
  ),
  product('lemon', 'лимон', 'fruits', 'piece'),
  product('seafood-seasoning-blend', 'суміш приправ Old Bay', 'spices', 'tsp'),
  product('apple', 'яблуко', 'fruits', 'piece'),
  product('cinnamon-ground', 'мелена кориця', 'spices', 'tsp'),
  product('turmeric-ground', 'мелена куркума', 'spices', 'tsp'),
  product('nutmeg-ground', 'мелений мускатний горіх', 'spices', 'tsp'),
  product('ginger-fresh', 'свіжий імбир', 'spices', 'tsp'),
  product('water', 'вода', 'other', 'ml'),
  product('onion-yellow', 'ріпчаста цибуля', 'vegetables', 'piece'),
  product('pumpkin-puree', 'гарбузове пюре', 'vegetables', 'g'),
  product(
    'vegetable-broth-unsalted',
    'несолоний овочевий бульйон',
    'other',
    'ml',
  ),
  product('milk-fat-free', 'знежирене молоко', 'dairy', 'ml'),
  product('green-onion-top', 'зелена цибуля', 'herbs', 'piece'),
  product('potato-russet', 'картопля Russet', 'vegetables', 'g', ['g', 'kg']),
  product('garlic-clove', 'зубчик часнику', 'vegetables', 'piece'),
  product(
    'margarine-trans-fat-free',
    'маргарин без трансжирів',
    'oils',
    'tbsp',
  ),
  product('parsley-fresh', 'свіжа петрушка', 'herbs', 'tbsp'),
] satisfies ProductDefinition[]);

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

const historicalSources = [
  'mnau-dietology-2023',
  'nuph-therapeutical-nutrition',
];
const table5Sources = [...historicalSources, 'moz-order-931'];
const pancreatitisSources = [
  'espen-pancreatitis-2024',
  'moz-instruction-931',
  'mnau-dietology-2023',
];
const flareSources = [
  'ecco-ibd-diet-consensus-2025',
  'ccf-what-should-i-eat-ibd',
  'stanford-low-fiber-diet',
];
const remissionSources = [
  'ecco-ibd-diet-consensus-2025',
  'ccf-what-should-i-eat-ibd',
];

function compatibility(
  dietId: string,
  status: DietCompatibility['status'],
  rationaleUk: string,
  sourceIds: string[],
): DietCompatibility {
  return { dietId, status, rationaleUk, sourceIds };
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

const rawRecipes = [
  {
    id: 'recipe-rice-pudding-gbc',
    slug: 'rysovyi-pudynh',
    titleUk: 'Рисовий пудинг',
    summaryUk:
      'Оригінальний рисовий пудинг Great British Chefs на незбираному молоці з ваніллю.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '4 порції (миски); точний масовий або об’ємний вихід джерелом не визначено.',
    prepMinutes: 0,
    cookMinutes: 30,
    timeNotesUk:
      'Джерело не публікує окремий час підготовки; приготування триває приблизно 30 хвилин.',
    ingredients: [
      ingredient('rice-pudding-dry', 'Рис для пудингу', 100, 'g', 'grains', {
        state: 'dry',
      }),
      ingredient('milk-whole', 'Незбиране молоко', 400, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient('sugar-caster', 'Дрібний цукор', 50, 'g', 'other', {
        state: 'dry',
      }),
      ingredient('vanilla-pod', 'Стручок ванілі', 1, 'piece', 'spices', {
        state: 'whole',
        noteUk: 'Використати насіння.',
      }),
    ],
    stepsUk: [
      'З’єднати рис, молоко, цукор і насіння ванілі та довести до слабкого кипіння.',
      'Готувати на малому вогні, регулярно перемішуючи, доки рис повністю не розм’якне.',
    ],
    technologyNotesUk: [
      'Якщо рис іще твердий, за потреби додати трохи молока. Джерело не визначає кількість; примітка не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить незбиране молоко й доданий цукор; сумісність залежить від конкретного профілю та переносимості.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'М’яка текстура, але переносимість молока й цукру різниться.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Оригінал містить незбиране молоко; погодженої нежирної адаптації немає.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'М’яка текстура можлива лише за дозволом фахівця; молоко й цукор не універсальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Оригінал містить незбиране молоко та 50 г цукру.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Оригінал містить доданий цукор.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Для позитивного статусу потрібна непогоджена нежирна адаптація.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'compatible',
        'М’яка варена страва без смаження та гострих добавок.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Грубої клітковини мало, але переносимість лактози й солодкого різниться.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Молочні продукти й солодкість потребують індивідуальної оцінки.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['gbc-how-to-make-rice-pudding'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-seasoned-baked-cod-mayo',
    slug: 'zapechena-triska',
    titleUk: 'Запечена тріска',
    summaryUk:
      'Оригінальне філе тріски Mayo Clinic, запечене у фользі з лимоном і сумішшю Old Bay.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції: по одному філе на порцію.',
    prepMinutes: 0,
    cookMinutes: 10,
    timeNotesUk:
      'Джерело не публікує окремий час підготовки; запікання триває приблизно 10 хвилин.',
    temperatureC: 176.666666667,
    ingredients: [
      ingredient('cod-fillet', 'Філе тріски', 4, 'piece', 'fish', {
        state: 'fillet',
        noteUk:
          'Кожне приблизно 4–5 oz (113–142 г); діапазон не замінено вигаданою загальною масою.',
      }),
      ingredient('lemon', 'Лимон', 1, 'piece', 'fruits', {
        state: 'whole',
        noteUk: 'Розрізати на 4 часточки.',
      }),
      ingredient(
        'seafood-seasoning-blend',
        'Суміш приправ Old Bay',
        1,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'Підготувати чотири шматки фольги кулінарним спреєм або так само підготувати форму.',
      'Покласти на кожен шматок філе, додати лимон і рівномірно розподілити суміш приправ.',
      'Закрити пакети й запікати до готовності риби приблизно 10 хвилин.',
    ],
    technologyNotesUk: [
      'Кулінарний спрей не має числової кількості в джерелі, тому не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Old Bay та лимон не прийнятні для частини суворих профілів; версію без них у цьому batch не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'not_compatible',
        'Для оригіналу треба було б прибрати Old Bay і лимон, але адаптації немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Для позитивного статусу потрібна непогоджена зміна суміші приправ.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'not_compatible',
        'Оригінальна суміш спецій і лимон не дають універсального позитивного статусу.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Склад і натрій готової суміші приправ не визначені.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Позитивний статус вимагав би зміни суміші приправ.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Потрібен контроль натрію та приправ через адаптацію, якої немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Для позитивного статусу треба прибрати стимулювальну суміш приправ.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Для загострення потрібне вилучення приправи й лимона; адаптації немає.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Риба може входити до різноманітного раціону, але переносимість приправи й лимона індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-seasoned-baked-cod'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-golden-applesauce-umass',
    slug: 'yabluchne-piure',
    titleUk: 'Яблучне пюре',
    summaryUk:
      'Оригінальне Golden Applesauce UMass Chan з очищених яблук, кориці, куркуми, мускатного горіха й імбиру.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      'Джерело дає приблизно 2 cups; редакційно нормалізовано як 4 порції приблизно по 1/2 cup.',
    prepMinutes: 10,
    cookMinutes: 15,
    timeNotesUk:
      'Джерело вказує 15–20 хвилин приготування; поле часу зберігає нижню межу, а повний діапазон показано тут.',
    ingredients: [
      ingredient('apple', 'Яблука середні', 3, 'piece', 'fruits', {
        state: 'peeled',
        noteUk: 'Очищені, без серцевини, нарізані.',
      }),
      ingredient('cinnamon-ground', 'Мелена кориця', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('turmeric-ground', 'Мелена куркума', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'nutmeg-ground',
        'Мелений мускатний горіх',
        0.5,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('ginger-fresh', 'Свіжий тертий імбир', 1, 'tsp', 'spices', {
        state: 'raw',
      }),
    ],
    stepsUk: [
      'Покласти підготовлені яблука в каструлю, додати приблизно 3/4 cup води як технологічний орієнтир і довести до кипіння.',
      'Варити під кришкою 15–20 хвилин до м’якості; за потреби злити частину води.',
      'Додати спеції та збити яблука з потрібною частиною рідини до пюре.',
    ],
    technologyNotesUk: [
      'Приблизно 3/4 cup води є process water: її немає у вихідному списку інгредієнтів, кількість приблизна, частину можна злити; до закупівель вона не входить.',
    ],
    warningsUk: [
      'Джерело IBD-AID позначає рецепт для Phase II/III та as tolerated; це не безумовна сумісність під час загострення.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'not_compatible',
        'Оригінал містить активні спеції; погодженої спрощеної версії немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Позитивний статус вимагав би вилучення спецій.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'not_compatible',
        'Оригінальні імбир, мускатний горіх і куркума не дають універсального позитивного статусу.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Для позитивного статусу потрібне непогоджене спрощення спецій.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Відсутність цукру не скасовує потребу змінити спеції.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Позитивний статус вимагав би вилучення активних спецій.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Оригінал містить активні спеції без погодженої адаптації.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Джерело обмежує рецепт Phase II/III та as tolerated; для загострення безумовний статус не обґрунтований.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Переносимість фруктів і спецій індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['umass-golden-applesauce'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-pumpkin-soup-mayo',
    slug: 'harbuzovyi-sup',
    titleUk: 'Гарбузовий суп',
    summaryUk:
      'Оригінальний гарбузовий суп Mayo Clinic із цибулею, несолоним бульйоном, корицею, мускатним горіхом і знежиреним молоком.',
    category: 'soup',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 8,
    timeNotesUk:
      'Джерело дає 3 хвилини для цибулі й 5 хвилин кипіння основи; фінальне нагрівання після молока не має окремої тривалості.',
    ingredients: [
      ingredient('water', 'Вода', 177.44115, 'ml', 'other'),
      ingredient(
        'onion-yellow',
        'Мала ріпчаста цибуля',
        1,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Нарізана.' },
      ),
      ingredient(
        'pumpkin-puree',
        'Гарбузове пюре',
        425.2428,
        'g',
        'vegetables',
      ),
      ingredient(
        'vegetable-broth-unsalted',
        'Несолоний овочевий бульйон',
        473.1764,
        'ml',
        'other',
      ),
      ingredient('cinnamon-ground', 'Мелена кориця', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'nutmeg-ground',
        'Мелений мускатний горіх',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('milk-fat-free', 'Знежирене молоко', 236.5882, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient('green-onion-top', 'Зелена цибуля', 1, 'piece', 'herbs', {
        state: 'raw',
        optional: true,
        noteUk: 'Точний необов’язковий гарнір.',
      }),
    ],
    stepsUk: [
      'Розм’якшити нарізану цибулю в частині води приблизно 3 хвилини, не обсмажуючи.',
      'Додати гарбузове пюре, решту води, бульйон і спеції; проварити приблизно 5 хвилин.',
      'Додати молоко й нагріти суп до гарячого стану, але не кип’ятити.',
    ],
    technologyNotesUk: [
      'Чорний перець за смаком є необов’язковою приміткою для подачі без визначеної кількості; він не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить цибулю, спеції й молоко; onion-free версію в цьому batch не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'Пюреподібна текстура м’яка, але переносимість цибулі, гарбуза й молока різниться.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Позитивний статус вимагав би вилучення гарніру; окремої адаптації немає.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Знежирена основа можлива, але цибуля й молоко не універсальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Оригінал нежирний, із несолоним бульйоном і визначеною порцією.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'Доданого цукру немає; визначена порція не є персональною вуглеводною ціллю.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Для позитивного статусу треба прибрати перцевий гарнір, але адаптації немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Позитивний статус вимагав би вилучення гарніру.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Текстура пюре м’яка, але переносимість цибулі, клітковини гарбуза й молока різниться.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Переносимість овочів і молочних продуктів індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-pumpkin-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-garlic-mashed-potatoes-mayo',
    slug: 'kartopliane-piure-z-chasnykom',
    titleUk: 'Картопляне пюре з часником',
    summaryUk:
      'Оригінальне картопляне пюре Mayo Clinic з окремо відвареним часником, знежиреним молоком і маргарином.',
    category: 'side',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 порцій приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 15,
    timeNotesUk:
      'Картопля вариться приблизно 15 хвилин, часник — приблизно 10 хвилин; процеси можуть іти паралельно й не складаються в 25 хвилин.',
    ingredients: [
      ingredient(
        'potato-russet',
        'Картопля Russet',
        1360.7772,
        'g',
        'vegetables',
        { state: 'peeled', noteUk: 'Очищена й нарізана кубиками.' },
      ),
      ingredient('garlic-clove', 'Зубчики часнику', 6, 'piece', 'vegetables', {
        state: 'peeled',
      }),
      ingredient('milk-fat-free', 'Знежирене молоко', 118.2941, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient(
        'margarine-trans-fat-free',
        'Маргарин без трансжирів',
        1,
        'tbsp',
        'oils',
      ),
      ingredient('parsley-fresh', 'Свіжа петрушка', 2, 'tbsp', 'herbs', {
        state: 'raw',
        optional: true,
        noteUk: 'Нарізаний необов’язковий гарнір.',
      }),
    ],
    stepsUk: [
      'Відварити картоплю до м’якості приблизно 15 хвилин і злити воду.',
      'Окремо відварити часник до м’якості приблизно 10 хвилин; це можна робити паралельно з картоплею.',
      'З’єднати картоплю й часник із молоком та маргарином і розім’яти до бажаної однорідності.',
    ],
    technologyNotesUk: [
      'Вода для варіння картоплі й часнику є невиміряним process water, зливається та не входить до закупівель.',
      'Чорний перець за смаком — необов’язкова примітка для подачі без кількості; він не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить шість зубчиків часнику й молоко; garlic-free версію в цьому batch не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'Очищене пюре м’яке, але шість зубчиків часнику й молоко можуть не переноситися.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Позитивний статус вимагав би зміни часнику й перцю; адаптації немає.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Пюре м’яке й нежирне, але часник і молоко не універсальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Оригінал нежирний і без доданої солі; персональної цілі порцій не створено.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'individual_tolerance',
        'Тег джерела не доводить універсальної сумісності картопляної порції.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Для позитивного статусу треба прибрати перець; окремої адаптації немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Позитивний статус вимагав би спрощення часнику й перцю.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Очищене пюре має мало грубої клітковини, але переносимість часнику й молока різниться.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Переносимість часнику й молочних продуктів індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-garlic-mashed-potatoes'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
] satisfies Recipe[];

export const productionRecipes = parseRecipeCollection(rawRecipes);

export const productionRecipeDataContainer = parseAppDataContainer({
  schemaVersion: 1,
  exportedAt: '2026-07-13T00:00:00.000Z',
  payload: {
    productDefinitions: productionProducts,
    sources: [...dietProfileSources, ...productionRecipeSources],
    dietProfiles,
    recipes: productionRecipes,
    selectedRecipes: [],
    shoppingItems: [],
  },
});

assertProductionRecipeIntegrity();

export function assertProductionRecipeIntegrity() {
  if (productionRecipes.length !== 5) {
    throw new Error(
      'Production-каталог batch 01 має містити рівно 5 рецептів.',
    );
  }

  const dietIds = new Set(dietProfiles.map(({ id }) => id));
  const medicalSourceIds = new Set(dietProfileSources.map(({ id }) => id));
  const recipeSourceIds = new Set(productionRecipeSources.map(({ id }) => id));
  const productById = new Map(
    productionProducts.map((item) => [item.id, item]),
  );

  for (const source of productionRecipeSources) {
    if (new URL(source.url).hostname === 'example.com')
      throw new Error(
        `Production-джерело ${source.id} не може використовувати example.com.`,
      );
    if (!source.verificationStatus || !source.attribution)
      throw new Error(
        `Production-джерело ${source.id} не має verification або attribution.`,
      );
  }

  for (const recipe of productionRecipes) {
    if (recipe.reviewStatus === 'draft' || recipe.id.startsWith('demo-'))
      throw new Error(`Production-рецепт ${recipe.id} має demo/draft статус.`);
    if (recipe.originStatus !== 'original' || recipe.adaptations.length)
      throw new Error(
        `Batch 01 містить лише оригінальні рецепти без адаптацій: ${recipe.id}.`,
      );
    if (recipe.dietCompatibility.length !== dietProfiles.length)
      throw new Error(`Рецепт ${recipe.id} не має повної матриці сумісності.`);

    for (const sourceId of recipe.sourceIds) {
      if (!recipeSourceIds.has(sourceId))
        throw new Error(
          `Рецепт ${recipe.id} має невідоме кулінарне джерело ${sourceId}.`,
        );
    }
    for (const item of recipe.dietCompatibility) {
      if (
        !dietIds.has(item.dietId) ||
        item.status === 'compatible_with_adaptation'
      )
        throw new Error(
          `Рецепт ${recipe.id} має некоректну клітинку сумісності ${item.dietId}.`,
        );
      if (
        !item.sourceIds.length ||
        item.sourceIds.some((id) => !medicalSourceIds.has(id))
      )
        throw new Error(
          `Сумісність ${recipe.id}/${item.dietId} не має чинних медичних джерел.`,
        );
    }
    for (const item of recipe.ingredients) {
      const definition = productById.get(item.productId);
      if (
        !definition ||
        definition.shoppingCategory !== item.shoppingCategory ||
        !definition.allowedUnits.includes(item.unit)
      )
        throw new Error(
          `Рецепт ${recipe.id} має неузгоджений продукт ${item.productId}.`,
        );
    }
  }
}

export function findProductionRecipeBySlug(slug: string) {
  return productionRecipes.find((recipe) => recipe.slug === slug);
}

export function getProductionSourcesForRecipe(recipe: Recipe) {
  return productionRecipeSources.filter((source) =>
    recipe.sourceIds.includes(source.id),
  );
}
