import type { DietProfile, RecipeSource } from '../types';

export const forbiddenDietProfilePhrases = [
  'гарантовано лікує',
  'замінює медикаментозне лікування',
  'підходить усім',
  'можна самостійно скасувати ліки',
] as const;

export function assertDietProfileProductionIntegrity(
  profiles: readonly DietProfile[],
  sources: readonly RecipeSource[],
) {
  const sourceById = new Map(sources.map((source) => [source.id, source]));

  for (const profile of profiles) {
    assertExistingSourceIds(profile, sourceById);
    assertMedicalSourceCoverage(profile, sourceById);
    assertNoForbiddenDietProfilePhrases(profile);
  }
}

function assertExistingSourceIds(
  profile: DietProfile,
  sourceById: ReadonlyMap<string, RecipeSource>,
) {
  for (const sourceId of profile.sourceIds) {
    if (!sourceById.has(sourceId)) {
      throw new Error(
        `Профіль ${profile.id} посилається на невідоме джерело ${sourceId}.`,
      );
    }
  }
}

function assertMedicalSourceCoverage(
  profile: DietProfile,
  sourceById: ReadonlyMap<string, RecipeSource>,
) {
  if (profile.historicalStatus === 'historical') {
    return;
  }

  const hasMedicalSource = profile.sourceIds.some(
    (sourceId) => sourceById.get(sourceId)?.sourceType === 'medical',
  );

  if (!hasMedicalSource) {
    throw new Error(
      `Профіль ${profile.id} потребує принаймні одного сучасного медичного джерела.`,
    );
  }
}

function assertNoForbiddenDietProfilePhrases(profile: DietProfile) {
  const searchableText = [
    profile.titleUk,
    profile.summaryUk,
    profile.whatIsUk,
    profile.whenUsedUk,
    ...profile.principlesUk,
    ...profile.cookingMethodsUk,
    ...profile.warningsUk,
  ]
    .join('\n')
    .toLocaleLowerCase('uk-UA');

  const forbiddenPhrase = forbiddenDietProfilePhrases.find((phrase) =>
    searchableText.includes(phrase),
  );

  if (forbiddenPhrase) {
    throw new Error(
      `Профіль ${profile.id} містить заборонену фразу: ${forbiddenPhrase}.`,
    );
  }
}
