import { describe, expect, it } from 'vitest';

import {
  assertDietProfileProductionIntegrity,
  forbiddenDietProfilePhrases,
  parseDietProfileCollection,
  parseRecipeSourceCollection,
} from '../../domain/validation';
import { dietProfiles, dietProfileSources } from './dietProfiles';

describe('production diet profiles', () => {
  it('contains exactly nine profiles and validates at runtime', () => {
    expect(dietProfiles).toHaveLength(9);
    expect(parseDietProfileCollection(dietProfiles)).toEqual(dietProfiles);
    expect(parseRecipeSourceCollection(dietProfileSources)).toEqual(
      dietProfileSources,
    );
  });

  it('has existing source IDs for every profile', () => {
    const sourceIds = new Set(dietProfileSources.map((source) => source.id));

    for (const profile of dietProfiles) {
      expect(profile.sourceIds.length).toBeGreaterThan(0);
      for (const sourceId of profile.sourceIds) {
        expect(sourceIds.has(sourceId)).toBe(true);
      }
    }
  });

  it('does not contain duplicated profile IDs or slugs', () => {
    expect(new Set(dietProfiles.map((profile) => profile.id)).size).toBe(
      dietProfiles.length,
    );
    expect(new Set(dietProfiles.map((profile) => profile.slug)).size).toBe(
      dietProfiles.length,
    );
  });

  it('keeps classic tables historical or mixed and UC profiles contemporary', () => {
    const classicProfiles = dietProfiles.filter(
      (profile) => profile.kind === 'classic_table',
    );
    const ucProfiles = dietProfiles.filter((profile) =>
      profile.slug.startsWith('uc-'),
    );

    expect(classicProfiles).toHaveLength(6);
    expect(
      classicProfiles.every((profile) =>
        ['historical', 'mixed_reference'].includes(profile.historicalStatus),
      ),
    ).toBe(true);
    expect(ucProfiles).toHaveLength(2);
    expect(
      ucProfiles.every(
        (profile) => profile.historicalStatus === 'contemporary',
      ),
    ).toBe(true);
  });

  it('keeps table number profiles distinct from similar clinical modes', () => {
    const table5 = dietProfiles.find(
      (profile) => profile.slug === 'classic-table-5',
    );
    const table5p = dietProfiles.find(
      (profile) => profile.slug === 'table-5p-pancreatitis',
    );
    const table4 = dietProfiles.find(
      (profile) => profile.slug === 'classic-table-4',
    );
    const ucFlare = dietProfiles.find((profile) => profile.slug === 'uc-flare');

    expect(table5?.id).toBe('classic-table-5');
    expect(table5p?.id).toBe('table-5p-pancreatitis');
    expect(table5?.id).not.toBe(table5p?.id);
    expect(table4?.id).toBe('classic-table-4');
    expect(ucFlare?.id).toBe('uc-flare');
    expect(table4?.id).not.toBe(ucFlare?.id);
  });

  it('requires warnings for every historical profile', () => {
    const historicalProfiles = dietProfiles.filter(
      (profile) => profile.historicalStatus === 'historical',
    );

    expect(historicalProfiles.length).toBeGreaterThan(0);
    expect(
      historicalProfiles.every((profile) => profile.warningsUk.length > 0),
    ).toBe(true);
  });

  it('passes production integrity and forbidden phrase checks', () => {
    expect(() =>
      assertDietProfileProductionIntegrity(dietProfiles, dietProfileSources),
    ).not.toThrow();

    const content = JSON.stringify(dietProfiles).toLocaleLowerCase('uk-UA');
    for (const phrase of forbiddenDietProfilePhrases) {
      expect(content).not.toContain(phrase);
    }
  });
});
