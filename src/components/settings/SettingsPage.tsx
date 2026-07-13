import { useState } from 'react';

import { useShopping } from '../../shopping/ShoppingContext';

export function SettingsPage() {
  const { persistence, resetLocalData } = useShopping();
  const [confirming, setConfirming] = useState(false);

  function confirmReset() {
    if (resetLocalData()) setConfirming(false);
  }

  return (
    <section className="page settings-page" aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">Налаштування</p>
        <h1 id="page-title">Дані на цьому пристрої</h1>
        <p>
          Вибрані рецепти, порції та позначки списку покупок зберігаються лише у
          браузері на цьому пристрої й не надсилаються на сервер.
        </p>
      </div>

      <section className="settings-panel" aria-labelledby="local-data-title">
        <h2 id="local-data-title">Локальне збереження</h2>
        <ul>
          <li>Застосунок не має облікового запису або синхронізації.</li>
          <li>Очищення даних браузера також видалить ці відомості.</li>
          <li>
            Видалення встановленого PWA може видалити локальні дані залежно від
            операційної системи та браузера.
          </li>
        </ul>
        <p>
          <strong>Останнє успішне збереження:</strong>{' '}
          {persistence.lastSavedAt
            ? formatSavedAt(persistence.lastSavedAt)
            : 'ще не було'}
        </p>

        {!confirming ? (
          <button
            className="danger-button"
            type="button"
            onClick={() => setConfirming(true)}
          >
            Очистити локальні дані
          </button>
        ) : (
          <div
            className="reset-confirmation"
            role="group"
            aria-label="Підтвердження очищення"
          >
            <p>
              Буде видалено вибрані рецепти, розрахунок і позначки закупів. Інші
              дані браузера не зміняться.
            </p>
            <button
              className="danger-button"
              type="button"
              onClick={confirmReset}
            >
              Так, очистити
            </button>
            <button
              className="secondary-button"
              type="button"
              onClick={() => setConfirming(false)}
            >
              Скасувати
            </button>
          </div>
        )}
      </section>
    </section>
  );
}

function formatSavedAt(value: string) {
  return new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}
