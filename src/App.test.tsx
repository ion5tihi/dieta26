import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HashRouter, MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { App } from './App';
import { dietProfiles } from './data/production/dietProfiles';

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
      screen.getByRole('heading', { name: 'Каталог рецептів' }),
    ).toBeInTheDocument();
  });

  it('shows all production diet profiles in the list', () => {
    render(
      <MemoryRouter initialEntries={['/profiles']}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Дієтичні режими' }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole('link', { name: /Класичний стіл|НЯК|Стіл №5п/ }),
    ).toHaveLength(dietProfiles.length);
  });

  it('opens a profile detail page from the list', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/profiles']}>
        <App />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('link', { name: /Стіл №5п/i }));

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Стіл №5п / після гострого панкреатиту',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Історична назва + сучасні рекомендації'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Джерела' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /ESPEN practical guideline/i }),
    ).toBeInTheDocument();
  });

  it('shows a clear not-found state for an unknown profile slug', () => {
    render(
      <MemoryRouter initialEntries={['/profiles/unknown-profile']}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Профіль не знайдено' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Повернутися до профілів' }),
    ).toHaveAttribute('href', '/profiles');
  });

  it('uses safe attributes for external source links', () => {
    render(
      <MemoryRouter initialEntries={['/profiles/uc-flare']}>
        <App />
      </MemoryRouter>,
    );

    const sourcesSection = screen
      .getByRole('heading', { name: 'Джерела' })
      .closest('section');

    expect(sourcesSection).not.toBeNull();

    const externalLinks = within(sourcesSection!).getAllByRole('link');
    expect(externalLinks.length).toBeGreaterThan(0);

    for (const link of externalLinks) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer noopener');
    }
  });
});

it('skip link focuses main without changing a hash route', async () => {
  window.location.hash = '#/recipes';
  const user = userEvent.setup();
  const view = render(
    <HashRouter>
      <App />
    </HashRouter>,
  );
  await user.click(screen.getByRole('link', { name: 'До основного вмісту' }));
  expect(screen.getByRole('main')).toHaveFocus();
  expect(window.location.hash).toBe('#/recipes');
  expect(
    screen.getByRole('heading', { name: 'Каталог рецептів' }),
  ).toBeInTheDocument();
  view.unmount();
  window.location.hash = '';
});
