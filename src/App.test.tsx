import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App navigation', () => {
  it('opens a section from the primary navigation', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'DIETA26' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /рецепти/i }));

    expect(
      screen.getByRole('heading', { name: 'Рецепти' }),
    ).toBeInTheDocument();
  });
});
