import { registerSW } from 'virtual:pwa-register';

import { announcePwaMessage } from './events';

let updateServiceWorker: (reloadPage?: boolean) => Promise<void> = async () =>
  undefined;

updateServiceWorker = registerSW({
  immediate: true,
  onOfflineReady() {
    announcePwaMessage({ kind: 'offline-ready' });
  },
  onNeedRefresh() {
    announcePwaMessage({
      kind: 'update-available',
      update: () => updateServiceWorker(true),
    });
  },
  onRegisterError(error) {
    console.error('Не вдалося зареєструвати service worker.', error);
  },
});
