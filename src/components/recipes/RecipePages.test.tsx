import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { App } from '../../App';
import { productionRecipes } from '../../data/production/recipeCatalog';

function renderRoute(route = '/recipes') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe('production recipe catalog UI', () => {
  it('показує рівно п’ять production-рецептів без demo fixtures', () => {
    renderRoute();
    expect(
      screen.getAllByRole('link', { name: 'Відкрити рецепт' }),
    ).toHaveLength(5);
    expect(screen.getAllByText('Джерело перевірено')).toHaveLength(5);
    expect(screen.queryByText(/демонстраційн/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/тестов/i)).not.toBeInTheDocument();
    expect(
      screen.getAllByRole('button', { name: /Додати .* в закупи/i }),
    ).toHaveLength(productionRecipes.length);
  });

  it('фільтрує production-каталог пошуком і категорією', async () => {
    const user = userEvent.setup();
    renderRoute();
    await user.type(
      screen.getByRole('searchbox', { name: /Пошук за назвою/i }),
      'тріска',
    );
    expect(
      screen.getByRole('heading', { name: 'Запечена тріска' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Рисовий пудинг' }),
    ).not.toBeInTheDocument();

    await user.clear(screen.getByRole('searchbox'));
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Категорія' }),
      'soup',
    );
    expect(
      screen.getByRole('heading', { name: 'Гарбузовий суп' }),
    ).toBeInTheDocument();
  });

  it('відкриває кожний production-рецепт із картки', async () => {
    for (const recipe of productionRecipes) {
      const user = userEvent.setup();
      const view = renderRoute();
      const card = screen
        .getByRole('heading', { name: recipe.titleUk })
        .closest('article');
      await user.click(
        within(card!).getByRole('link', { name: 'Відкрити рецепт' }),
      );
      expect(
        screen.getByRole('heading', { level: 1, name: recipe.titleUk }),
      ).toBeInTheDocument();
      view.unmount();
    }
  });
});

describe('production recipe detail UI', () => {
  it('показує масштабовані кількості, технологічні примітки, сумісність і пряме джерело', async () => {
    const user = userEvent.setup();
    renderRoute('/recipes/rysovyi-pudynh');
    const input = screen.getByRole('spinbutton', { name: 'Кількість порцій' });
    await user.clear(input);
    await user.type(input, '8');
    expect(screen.getByText('Рис для пудингу').closest('li')).toHaveTextContent(
      '200 г',
    );
    expect(
      screen.getByRole('heading', { name: 'Технологічні примітки' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('table', { name: 'Таблиця сумісності' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'How to make rice pudding' }),
    ).toHaveAttribute(
      'href',
      'https://www.greatbritishchefs.com/how-to-cook/how-to-make-rice-pudding',
    );
    expect(
      screen.getByText(/Оригінальний рецепт і кількості/),
    ).toBeInTheDocument();
    expect(screen.queryByText(/recipe-rice|gbc-how/i)).not.toBeInTheDocument();
  });

  it('показує not-found route для невідомого slug', () => {
    renderRoute('/recipes/unknown-recipe');
    expect(
      screen.getByRole('heading', { name: 'Рецепт не знайдено' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Повернутися до каталогу' }),
    ).toHaveAttribute('href', '/recipes');
  });
});
