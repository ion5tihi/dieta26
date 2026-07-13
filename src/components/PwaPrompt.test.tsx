import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { PWA_MESSAGE_EVENT, type PwaMessage } from '../pwa/events';
import { PwaPrompt } from './PwaPrompt';

function announce(message: PwaMessage) {
  act(() => {
    window.dispatchEvent(
      new CustomEvent<PwaMessage>(PWA_MESSAGE_EVENT, { detail: message }),
    );
  });
}

describe('PwaPrompt', () => {
  it('shows and closes the offline-ready message', async () => {
    const user = userEvent.setup();
    render(<PwaPrompt />);

    announce({ kind: 'offline-ready' });

    expect(
      screen.getByText('Застосунок готовий до роботи офлайн.'),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Закрити повідомлення' }),
    );

    expect(
      screen.queryByText('Застосунок готовий до роботи офлайн.'),
    ).not.toBeInTheDocument();
  });

  it('runs the requested service worker update', async () => {
    const user = userEvent.setup();
    const update = vi.fn().mockResolvedValue(undefined);
    render(<PwaPrompt />);

    announce({ kind: 'update-available', update });
    await user.click(screen.getByRole('button', { name: 'Оновити' }));

    expect(update).toHaveBeenCalledOnce();
  });
});
