import { Link } from 'react-router-dom';

import { useShopping } from '../../shopping/ShoppingContext';

export function PersistenceNotice() {
  const { persistence } = useShopping();
  if (!persistence.message) return null;

  return (
    <aside
      className={`persistence-notice persistence-${persistence.messageKind}`}
      role={persistence.messageKind === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <span>{persistence.message}</span>
      {(persistence.blocked || persistence.messageKind === 'error') && (
        <Link to="/settings">Відкрити налаштування</Link>
      )}
    </aside>
  );
}
