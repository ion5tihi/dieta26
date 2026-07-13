import type { ShoppingItem } from '../../domain/types';
import { getShoppingCategoryLabel } from '../../shopping/buildShoppingCopyText';
import type { ItemMark } from '../../shopping/shoppingState';
import { getShoppingItemKey } from '../../shopping/shoppingState';
import { ShoppingListItem } from './ShoppingListItem';

export function ShoppingCategoryGroup({
  category,
  idPrefix,
  items,
  marks,
  onToggle,
}: {
  category: ShoppingItem['shoppingCategory'];
  idPrefix: string;
  items: readonly ShoppingItem[];
  marks: Readonly<Record<string, ItemMark>>;
  onToggle: (key: string, mark: 'pantryExcluded' | 'purchased') => void;
}) {
  return (
    <section
      className="shopping-category"
      aria-labelledby={`${idPrefix}-category-${category}`}
    >
      <h3 id={`${idPrefix}-category-${category}`}>
        {getShoppingCategoryLabel(category)}
      </h3>
      <ul className="shopping-item-list">
        {items.map((item) => {
          const key = getShoppingItemKey(item);
          return (
            <ShoppingListItem
              key={key}
              item={item}
              mark={marks[key] ?? { pantryExcluded: false, purchased: false }}
              onToggle={(mark) => onToggle(key, mark)}
            />
          );
        })}
      </ul>
    </section>
  );
}
