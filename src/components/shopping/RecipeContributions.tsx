import type { RecipeContribution } from '../../domain/types';
import { formatNumber, formatUnit } from '../../shopping/buildShoppingCopyText';

export function RecipeContributions({
  contributions,
}: {
  contributions: readonly RecipeContribution[];
}) {
  return (
    <details className="recipe-contributions">
      <summary>З яких рецептів</summary>
      <ul>
        {contributions.map((contribution, index) => (
          <li key={`${contribution.recipeId}-${index}`}>
            <strong>{contribution.recipeTitleUk}</strong> —{' '}
            {formatNumber(contribution.normalizedAmount)}{' '}
            {formatUnit(contribution.normalizedUnit)} на{' '}
            {contribution.selectedServings} порц.
          </li>
        ))}
      </ul>
    </details>
  );
}
