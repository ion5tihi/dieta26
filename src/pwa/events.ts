export const PWA_MESSAGE_EVENT = 'dieta26:pwa-message';

export type PwaMessage =
  | { kind: 'offline-ready' }
  | { kind: 'update-available'; update: () => Promise<void> };

export function announcePwaMessage(message: PwaMessage) {
  window.dispatchEvent(
    new CustomEvent<PwaMessage>(PWA_MESSAGE_EVENT, { detail: message }),
  );
}
