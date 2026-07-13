import { z } from 'zod';

import {
  addDuplicateStringIssues,
  idSchema,
  nonEmptyTextSchema,
  reviewStatusSchema,
  slugSchema,
} from './primitives';

export const dietProfileKinds = ['classic_table', 'clinical_mode'] as const;

export const historicalStatuses = [
  'historical',
  'contemporary',
  'mixed_reference',
] as const;

export const dietProfileSchema = z
  .object({
    id: idSchema,
    slug: slugSchema,
    titleUk: nonEmptyTextSchema,
    kind: z.enum(dietProfileKinds),
    historicalStatus: z.enum(historicalStatuses),
    summaryUk: nonEmptyTextSchema,
    principlesUk: z.array(nonEmptyTextSchema),
    cookingMethodsUk: z.array(nonEmptyTextSchema),
    medicalSourceIds: z.array(idSchema),
    warningsUk: z.array(nonEmptyTextSchema),
    reviewStatus: reviewStatusSchema,
  })
  .strict()
  .superRefine((profile, ctx) => {
    addDuplicateStringIssues(profile.medicalSourceIds, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['medicalSourceIds', index],
        message: 'ID медичних джерел не мають дублюватися.',
      });
    });
  });

export const dietProfileCollectionSchema = z
  .array(dietProfileSchema)
  .superRefine((profiles, ctx) => {
    addDuplicateStringIssues(
      profiles.map((profile) => profile.id),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'id'],
          message: 'ID дієтичного профілю має бути унікальним у колекції.',
        });
      },
    );

    addDuplicateStringIssues(
      profiles.map((profile) => profile.slug),
      (index) => {
        ctx.addIssue({
          code: 'custom',
          path: [index, 'slug'],
          message: 'Slug дієтичного профілю має бути унікальним у колекції.',
        });
      },
    );
  });
