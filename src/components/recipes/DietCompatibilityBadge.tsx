import type { DietCompatibility } from '../../domain/types';
import { compatibilityLabels } from './recipeLabels';

export function DietCompatibilityBadge({
  compatibility,
  dietTitle,
}: {
  compatibility: DietCompatibility;
  dietTitle: string;
}) {
  return (
    <span className={`compatibility-badge status-${compatibility.status}`}>
      <span>{dietTitle}</span>
      <strong>{compatibilityLabels[compatibility.status]}</strong>
    </span>
  );
}
