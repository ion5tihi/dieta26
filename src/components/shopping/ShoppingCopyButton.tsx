import { buildShoppingCopyText } from '../../shopping/buildShoppingCopyText';
import { useShopping } from '../../shopping/ShoppingContext';

export function ShoppingCopyButton() {
  const { state, setCopyError, setCopySuccess } = useShopping();
  const result = state.calculationResult;
  if (!result) return null;

  async function copy() {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error('clipboard unavailable');
      const text = buildShoppingCopyText({
        items: result!.items,
        itemMarks: state.itemMarks,
        warnings: result!.warnings,
      });
      await navigator.clipboard.writeText(text);
      setCopySuccess('Список скопійовано.');
    } catch {
      setCopyError('Не вдалося скопіювати список. Спробуйте ще раз.');
    }
  }

  return (
    <div className="copy-actions">
      <button className="primary-button" type="button" onClick={copy}>
        Копіювати список
      </button>
      <p
        className={
          state.copyStatus === 'error' ? 'form-error' : 'status-message'
        }
        role={state.copyStatus === 'error' ? 'alert' : 'status'}
        aria-live="polite"
      >
        {state.copyMessage}
      </p>
    </div>
  );
}
