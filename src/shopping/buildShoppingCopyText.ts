import type { ShoppingCalculationWarning } from '../domain/shopping';
import type { ShoppingItem } from '../domain/types';
import type { ItemMark } from './shoppingState';
import { getShoppingItemKey } from './shoppingState';

const shoppingCategoryLabels: Record<ShoppingItem['shoppingCategory'], string> =
  {
    vegetables: 'Овочі',
    fruits: 'Фрукти',
    grains: 'Крупи та борошно',
    poultry: 'Птиця',
    fish: 'Риба',
    eggs: 'Яйця',
    dairy: 'Молочні продукти',
    dairy_alternatives: 'Альтернативи молочним продуктам',
    oils: 'Олії',
    herbs: 'Зелень',
    spices: 'Спеції',
    bakery: 'Випічка',
    other: 'Інше',
  };

const stateLabels: Record<ShoppingItem['state'], string> = {
  dry: 'сухий стан',
  cooked: 'приготований стан',
  raw: 'сирий стан',
  peeled: 'очищено',
  fillet: 'філе',
  whole: 'цілий продукт',
  drained: 'без рідини',
  mashed: 'пюре',
  unspecified: '',
};

export function getShoppingCategoryLabel(
  category: ShoppingItem['shoppingCategory'],
) {
  return shoppingCategoryLabels[category];
}

export function buildShoppingCopyText({
  items,
  itemMarks,
  warnings,
}: {
  items: readonly ShoppingItem[];
  itemMarks: Readonly<Record<string, ItemMark>>;
  warnings: readonly ShoppingCalculationWarning[];
}) {
  const remaining = items.filter((item) => {
    const mark = itemMarks[getShoppingItemKey(item)];
    return !mark?.pantryExcluded && !mark?.purchased;
  });

  if (remaining.length === 0) return 'Список покупок\n\nКупувати нічого';

  const lines = ['Список покупок'];
  let previousCategory = '';
  for (const item of remaining) {
    if (item.shoppingCategory !== previousCategory) {
      lines.push('', getShoppingCategoryLabel(item.shoppingCategory));
      previousCategory = item.shoppingCategory;
    }
    const state = stateLabels[item.state];
    lines.push(
      `• ${item.displayNameUk} — ${formatNumber(item.suggestedPurchaseAmount)} ${formatUnit(item.suggestedPurchaseUnit)}${state ? ` (${state})` : ''}`,
    );
  }

  const remainingIds = new Set(remaining.map(({ productId }) => productId));
  const fractionalWarnings = warnings.filter(
    ({ code, productId }) =>
      code === 'fractional_piece' && productId && remainingIds.has(productId),
  );
  if (fractionalWarnings.length) {
    lines.push('', 'Примітки');
    for (const warning of fractionalWarnings)
      lines.push(`• ${warning.message}`);
  }

  return lines.join('\n');
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('uk-UA', { maximumFractionDigits: 12 }).format(
    value,
  );
}

export function formatUnit(unit: ShoppingItem['suggestedPurchaseUnit']) {
  const labels: Record<ShoppingItem['suggestedPurchaseUnit'], string> = {
    g: 'г',
    kg: 'кг',
    ml: 'мл',
    lb: 'lb',
    l: 'л',
    piece: 'шт.',
    pinch: 'щіпка',
    bunch: 'пучок',
    tsp: 'ч. л.',
    tbsp: 'ст. л.',
    cup: 'скл.',
  };
  return labels[unit];
}
