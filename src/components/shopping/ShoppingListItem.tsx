import type { ShoppingItem } from '../../domain/types';
import { formatNumber, formatUnit } from '../../shopping/buildShoppingCopyText';
import type { ItemMark } from '../../shopping/shoppingState';
import { RecipeContributions } from './RecipeContributions';

export function ShoppingListItem({
  item,
  mark,
  onToggle,
}: {
  item: ShoppingItem;
  mark: ItemMark;
  onToggle: (mark: 'pantryExcluded' | 'purchased') => void;
}) {
  const suggestionDiffers =
    item.suggestedPurchaseAmount !== item.displayAmount ||
    item.suggestedPurchaseUnit !== item.displayUnit;

  return (
    <li className="shopping-list-item">
      <div className="shopping-item-heading">
        <strong>{item.displayNameUk}</strong>
        <span>
          Точна потреба: {formatNumber(item.displayAmount)}{' '}
          {formatUnit(item.displayUnit)}
        </span>
        {suggestionDiffers && (
          <span className="purchase-suggestion">
            Придбати: {formatNumber(item.suggestedPurchaseAmount)}{' '}
            {formatUnit(item.suggestedPurchaseUnit)}
          </span>
        )}
      </div>
      <div className="shopping-item-marks">
        <label>
          <input
            type="checkbox"
            checked={mark.pantryExcluded}
            onChange={() => onToggle('pantryExcluded')}
          />
          Уже є вдома
        </label>
        <label>
          <input
            type="checkbox"
            checked={mark.purchased}
            onChange={() => onToggle('purchased')}
          />
          Куплено
        </label>
      </div>
      <RecipeContributions contributions={item.recipeContributions} />
    </li>
  );
}
