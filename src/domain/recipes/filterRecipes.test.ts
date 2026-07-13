import { describe, expect, it } from 'vitest';

import { demoRecipeFixtures } from '../../data/demo/recipeFixtures';
import {
  filterRecipes,
  initialRecipeFilters,
  type RecipeFiltersState,
} from './filterRecipes';

const withFilters = (patch: Partial<RecipeFiltersState>) =>
  filterRecipes(demoRecipeFixtures, { ...initialRecipeFilters, ...patch });

describe('filterRecipes', () => {
  it('повертає всі fixtures без фільтрів у стабільному українському сортуванні', () => {
    const result = withFilters({});
    expect(result).toHaveLength(demoRecipeFixtures.length);
    expect(result.map(({ titleUk }) => titleUk)).toEqual(
      [...result.map(({ titleUk }) => titleUk)].sort((a, b) =>
        a.localeCompare(b, 'uk'),
      ),
    );
  });

  it.each([
    ['назвою', '  КУРЯЧА  ', 'demo-chicken-bake'],
    ['інгредієнтом', 'філе хека', 'demo-hake-main'],
    ['описом', 'умовна страва', 'demo-rice-breakfast'],
  ])('шукає за %s нечутливо до регістру', (_label, query, id) => {
    expect(withFilters({ query }).map((recipe) => recipe.id)).toContain(id);
  });

  it('не фільтрує за порожнім запитом', () => {
    expect(withFilters({ query: '   ' })).toHaveLength(
      demoRecipeFixtures.length,
    );
  });

  it('фільтрує за категорією', () => {
    expect(withFilters({ category: 'soup' }).map(({ id }) => id)).toEqual([
      'demo-pumpkin-soup',
    ]);
  });

  it('пропускає compatible та compatible_with_adaptation', () => {
    expect(withFilters({ dietIds: ['classic-table-5'] })).toHaveLength(6);
    expect(
      withFilters({ dietIds: ['table-5p-pancreatitis'] }).map(({ id }) => id),
    ).toContain('demo-chicken-bake');
  });

  it('застосовує AND для двох профілів', () => {
    expect(
      withFilters({
        dietIds: ['classic-table-5', 'table-5p-pancreatitis'],
      }).map(({ id }) => id),
    ).toEqual(['demo-pumpkin-soup', 'demo-chicken-bake', 'demo-hake-main']);
  });

  it('виключає individual_tolerance за замовчуванням і включає перемикачем', () => {
    expect(
      withFilters({ dietIds: ['uc-remission'] }).map(({ id }) => id),
    ).not.toContain('demo-potato-side');
    expect(
      withFilters({
        dietIds: ['uc-remission'],
        includeIndividualTolerance: true,
      }).map(({ id }) => id),
    ).toContain('demo-potato-side');
  });

  it('ніколи не пропускає not_compatible або відсутню сумісність', () => {
    const result = withFilters({
      dietIds: ['uc-flare'],
      includeIndividualTolerance: true,
    });
    expect(result.map(({ id }) => id)).not.toContain('demo-apple-snack');
    expect(result.map(({ id }) => id)).not.toContain('demo-hake-main');
  });

  it('комбінує пошук, категорію та профілі', () => {
    expect(
      withFilters({
        query: 'філе',
        category: 'main',
        dietIds: ['classic-table-5', 'table-5p-pancreatitis'],
      }).map(({ id }) => id),
    ).toEqual(['demo-chicken-bake', 'demo-hake-main']);
  });

  it('початковий стан після очищення повертає всі fixtures', () => {
    const changed = withFilters({ query: 'немає', category: 'drink' });
    expect(changed).toHaveLength(0);
    expect(
      filterRecipes(demoRecipeFixtures, initialRecipeFilters),
    ).toHaveLength(demoRecipeFixtures.length);
  });
});
