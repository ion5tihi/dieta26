import { z } from 'zod';

import {
  addDuplicateStringIssues,
  httpsUrlSchema,
  idSchema,
  isoDateSchema,
  nonEmptyTextSchema,
} from './primitives';

export const sourceTypes = ['medical', 'culinary', 'historical'] as const;
export const sourceVerificationStatuses = [
  'professional_verified',
  'institutional_verified',
] as const;

export const recipeSourceSchema = z
  .object({
    id: idSchema,
    title: nonEmptyTextSchema,
    publisher: nonEmptyTextSchema,
    author: nonEmptyTextSchema.optional(),
    url: httpsUrlSchema,
    sourceType: z.enum(sourceTypes),
    accessedAt: isoDateSchema,
    verificationStatus: z.enum(sourceVerificationStatuses).optional(),
    attribution: nonEmptyTextSchema.optional(),
    notesUk: nonEmptyTextSchema.optional(),
  })
  .strict();

export const recipeSourceCollectionSchema = z
  .array(recipeSourceSchema)
  .superRefine((sources, ctx) => {
    addDuplicateStringIssues(
      sources.map((source) => source.id),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'id'],
          message: 'ID джерела має бути унікальним у колекції.',
        });
      },
    );
  });
