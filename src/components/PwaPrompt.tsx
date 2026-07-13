import { RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { PWA_MESSAGE_EVENT, type PwaMessage } from '../pwa/events';

export function PwaPrompt() {
  const [message, setMessage] = useState<PwaMessage | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const handleMessage = (event: Event) => {
      setMessage((event as CustomEvent<PwaMessage>).detail);
      setIsUpdating(false);
    };

    window.addEventListener(PWA_MESSAGE_EVENT, handleMessage);
    return () => window.removeEventListener(PWA_MESSAGE_EVENT, handleMessage);
  }, []);

  if (!message) {
    return null;
  }

  const isUpdateAvailable = message.kind === 'update-available';

  const update = async () => {
    if (!isUpdateAvailable) {
      return;
    }

    setIsUpdating(true);
    try {
      await message.update();
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <aside
      className="pwa-notice"
      aria-live="polite"
      aria-atomic="true"
      role={isUpdateAvailable ? 'alert' : 'status'}
    >
      <p>
        {isUpdateAvailable
          ? 'Доступна нова версія застосунку.'
          : 'Застосунок готовий до роботи офлайн.'}
      </p>

      <div className="pwa-notice-actions">
        {isUpdateAvailable && (
          <button
            className="pwa-update-button"
            type="button"
            disabled={isUpdating}
            onClick={() => void update()}
          >
            <RefreshCw aria-hidden="true" size={18} />
            {isUpdating ? 'Оновлення…' : 'Оновити'}
          </button>
        )}

        <button
          className="pwa-close-button"
          type="button"
          aria-label="Закрити повідомлення"
          title="Закрити"
          onClick={() => setMessage(null)}
        >
          <X aria-hidden="true" size={20} />
        </button>
      </div>
    </aside>
  );
}
