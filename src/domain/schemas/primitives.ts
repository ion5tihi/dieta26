import { z } from 'zod';

export const shoppingCategories = [
  'vegetables',
  'fruits',
  'grains',
  'poultry',
  'fish',
  'eggs',
  'dairy',
  'dairy_alternatives',
  'oils',
  'herbs',
  'spices',
  'bakery',
  'other',
] as const;

export const ingredientUnits = [
  'g',
  'kg',
  'lb',
  'ml',
  'l',
  'piece',
  'pinch',
  'bunch',
  'tsp',
  'tbsp',
  'cup',
] as const;

export const ingredientStates = [
  'dry',
  'cooked',
  'raw',
  'peeled',
  'fillet',
  'whole',
  'drained',
  'mashed',
  'unspecified',
] as const;

export const reviewStatuses = [
  'draft',
  'source_checked',
  'medically_checked',
  'approved',
] as const;

export const idSchema = z
  .string()
  .trim()
  .min(1, 'Ідентифікатор не може бути порожнім.');

export const nonEmptyTextSchema = z
  .string()
  .trim()
  .min(1, 'Текстове поле не може бути порожнім.');

export const slugSchema = z
  .string()
  .trim()
  .min(1, 'Slug не може бути порожнім.')
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Slug має містити лише малі латинські літери, цифри й дефіси.',
  );

export const positiveFiniteNumberSchema = z
  .number()
  .finite('Значення має бути скінченним числом.')
  .gt(0, 'Значення має бути більшим за нуль.');

export const positiveIntegerSchema = z
  .number()
  .int('Значення має бути цілим числом.')
  .gt(0, 'Значення має бути більшим за нуль.');

export const nonNegativeIntegerSchema = z
  .number()
  .int('Значення має бути цілим числом.')
  .min(0, 'Значення не може бути від’ємним.');

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Дата має бути у форматі YYYY-MM-DD.')
  .refine(
    (value) => isValidIsoDate(value),
    'Дата має бути календарно коректною.',
  );

export const isoDateTimeSchema = z.string().datetime({
  offset: true,
  message: 'Дата й час мають бути коректним ISO timestamp.',
});

export const httpsUrlSchema = z
  .string()
  .url('URL має бути коректною адресою.')
  .refine(
    (value) => value.startsWith('https://'),
    'URL має починатися з https://.',
  );

export const shoppingCategorySchema = z.enum(shoppingCategories);
export const ingredientUnitSchema = z.enum(ingredientUnits);
export const ingredientStateSchema = z.enum(ingredientStates);
export const reviewStatusSchema = z.enum(reviewStatuses);

export function addDuplicateStringIssues(
  values: readonly string[],
  addIssue: (index: number, value: string) => void,
) {
  const seen = new Map<string, number>();

  values.forEach((value, index) => {
    const firstIndex = seen.get(value);

    if (firstIndex !== undefined) {
      addIssue(index, value);
      return;
    }

    seen.set(value, index);
  });
}

function isValidIsoDate(value: string) {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}
