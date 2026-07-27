import { describe, expect, it } from 'vitest';

import { testShoppingItem } from '../data/fixtures/domainTestFixtures';
import { buildShoppingCopyText, formatUnit } from './buildShoppingCopyText';
import { getShoppingItemKey } from './shoppingState';

describe('buildShoppingCopyText', () => {
  it('форматує source-native cup без перетворення на масу або мілілітри', () => {
    expect(formatUnit('cup')).toBe('скл.');
  });

  it('groups remaining products and includes useful fractional warnings', () => {
    const text = buildShoppingCopyText({
      items: [testShoppingItem],
      itemMarks: {},
      warnings: [
        {
          code: 'fractional_piece',
          productId: testShoppingItem.productId,
          message: 'Потрібно округлити кількість.',
        },
      ],
    });
    expect(text).toContain('Крупи та борошно');
    expect(text).toContain('Тестові вівсяні пластівці — 80 г');
    expect(text).toContain('Потрібно округлити кількість.');
    expect(text).not.toContain(testShoppingItem.productId);
    expect(text).not.toContain('example.com');
  });

  it('excludes pantry and purchased products', () => {
    const key = getShoppingItemKey(testShoppingItem);
    for (const mark of [
      { pantryExcluded: true, purchased: false },
      { pantryExcluded: false, purchased: true },
    ]) {
      expect(
        buildShoppingCopyText({
          items: [testShoppingItem],
          itemMarks: { [key]: mark },
          warnings: [],
        }),
      ).toContain('Купувати нічого');
    }
  });
});
