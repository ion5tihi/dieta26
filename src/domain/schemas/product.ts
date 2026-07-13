import { z } from 'zod';

import {
  addDuplicateStringIssues,
  idSchema,
  ingredientUnitSchema,
  nonEmptyTextSchema,
  shoppingCategorySchema,
} from './primitives';

export const productDefinitionSchema = z
  .object({
    id: idSchema,
    canonicalNameUk: nonEmptyTextSchema,
    shoppingCategory: shoppingCategorySchema,
    defaultPurchaseUnit: ingredientUnitSchema,
    allowedUnits: z
      .array(ingredientUnitSchema)
      .nonempty('Потрібна хоча б одна дозволена одиниця.'),
    aliasesUk: z.array(nonEmptyTextSchema),
    notesUk: nonEmptyTextSchema.optional(),
  })
  .strict()
  .superRefine((product, ctx) => {
    if (!product.allowedUnits.includes(product.defaultPurchaseUnit)) {
      ctx.addIssue({
        code: 'custom',
        path: ['defaultPurchaseUnit'],
        message: 'Основна закупівельна одиниця має входити до allowedUnits.',
      });
    }

    addDuplicateStringIssues(product.allowedUnits, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['allowedUnits', index],
        message: 'Одиниці в allowedUnits не мають дублюватися.',
      });
    });

    addDuplicateStringIssues(product.aliasesUk, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['aliasesUk', index],
        message: 'Аліаси продукту не мають дублюватися.',
      });
    });
  });

export const productDefinitionCollectionSchema = z
  .array(productDefinitionSchema)
  .superRefine((products, ctx) => {
    addDuplicateStringIssues(
      products.map((product) => product.id),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'id'],
          message: 'ID продукту має бути унікальним у колекції.',
        });
      },
    );
  });
