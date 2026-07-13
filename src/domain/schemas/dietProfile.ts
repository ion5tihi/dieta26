import { z } from 'zod';

import {
  addDuplicateStringIssues,
  idSchema,
  isoDateSchema,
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

export const dietProfileStatusLabels = [
  'Класична історична система',
  'Сучасний клінічний режим',
  'Історична назва + сучасні рекомендації',
] as const;

export const dietProfileSchema = z
  .object({
    id: idSchema,
    slug: slugSchema,
    titleUk: nonEmptyTextSchema,
    kind: z.enum(dietProfileKinds),
    historicalStatus: z.enum(historicalStatuses),
    statusLabelUk: z.enum(dietProfileStatusLabels),
    summaryUk: nonEmptyTextSchema,
    whatIsUk: nonEmptyTextSchema,
    whenUsedUk: nonEmptyTextSchema,
    principlesUk: z.array(nonEmptyTextSchema).min(1),
    cookingMethodsUk: z.array(nonEmptyTextSchema).min(1),
    sourceIds: z.array(idSchema).min(1),
    warningsUk: z.array(nonEmptyTextSchema).min(1),
    verifiedAt: isoDateSchema,
    reviewStatus: reviewStatusSchema,
  })
  .strict()
  .superRefine((profile, ctx) => {
    addDuplicateStringIssues(profile.sourceIds, (index) => {
      ctx.addIssue({
        code: 'custom',
        path: ['sourceIds', index],
        message: 'ID джерел не мають дублюватися.',
      });
    });

    const expectedLabelByStatus = {
      historical: 'Класична історична система',
      contemporary: 'Сучасний клінічний режим',
      mixed_reference: 'Історична назва + сучасні рекомендації',
    } as const;

    if (
      profile.statusLabelUk !== expectedLabelByStatus[profile.historicalStatus]
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['statusLabelUk'],
        message: 'Позначка профілю має відповідати історичному статусу.',
      });
    }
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
