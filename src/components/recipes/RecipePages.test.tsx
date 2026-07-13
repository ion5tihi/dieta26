import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { App } from '../../App';
import { demoRecipeFixtures } from '../../data/demo/recipeFixtures';

function renderRoute(route = '/recipes') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

function getCount() {
  return screen.getByRole('status').textContent;
}

describe('recipe catalog UI', () => {
  it('показує demo-попередження, усі fixtures і дії закупівель', () => {
    renderRoute();
    expect(
      screen.getByRole('note', { name: 'Попередження про дані' }),
    ).toHaveTextContent(
      'Демонстраційні дані. Це ще не перевірена рецептурна база',
    );
    expect(
      screen.getAllByRole('link', { name: 'Відкрити рецепт' }),
    ).toHaveLength(demoRecipeFixtures.length);
    expect(
      screen.getAllByRole('button', { name: /Додати .* в закупи/i }),
    ).toHaveLength(demoRecipeFixtures.length);
  });

  it('фільтрує пошуком і категорією та показує порожній стан', async () => {
    const user = userEvent.setup();
    renderRoute();
    await user.type(
      screen.getByRole('searchbox', { name: /Пошук за назвою/i }),
      'філе хека',
    );
    expect(getCount()).toContain('1');
    expect(
      screen.getByRole('heading', { name: 'Тестовий хек із кропом' }),
    ).toBeInTheDocument();

    await user.clear(screen.getByRole('searchbox'));
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Категорія' }),
      'soup',
    );
    expect(getCount()).toContain('1');
    expect(
      screen.getByRole('heading', { name: 'Гарбузовий суп тестовий' }),
    ).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox'), 'неможливий запит');
    expect(
      screen.getByRole('heading', {
        name: 'Рецептів за цими умовами не знайдено',
      }),
    ).toBeInTheDocument();
  });

  it('застосовує AND, individual tolerance та очищення', async () => {
    const user = userEvent.setup();
    renderRoute();
    await user.click(
      screen.getByRole('checkbox', { name: 'Класичний стіл №5' }),
    );
    await user.click(
      screen.getByRole('checkbox', {
        name: 'Стіл №5п / після гострого панкреатиту',
      }),
    );
    expect(getCount()).toContain('3');

    await user.click(screen.getByRole('button', { name: 'Очистити фільтри' }));
    expect(getCount()).toContain(String(demoRecipeFixtures.length));

    await user.click(screen.getByRole('checkbox', { name: 'НЯК — ремісія' }));
    expect(getCount()).toContain('1');
    await user.click(
      screen.getByRole('checkbox', {
        name: 'Включити рецепти з індивідуальною переносимістю',
      }),
    );
    expect(getCount()).toContain('4');
  });

  it('відкриває правильний рецепт із картки', async () => {
    const user = userEvent.setup();
    renderRoute();
    const card = screen
      .getByRole('heading', { name: 'Тестова куряча запіканка' })
      .closest('article');
    expect(card).not.toBeNull();
    await user.click(
      within(card!).getByRole('link', { name: 'Відкрити рецепт' }),
    );
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Тестова куряча запіканка',
      }),
    ).toBeInTheDocument();
  });
});

describe('recipe detail UI', () => {
  it('показує інгредієнти, кроки, сумісність, джерело й адаптації', () => {
    renderRoute('/recipes/testova-kuriacha-zapikanka');
    expect(
      screen.getByRole('heading', { name: 'Інгредієнти' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Куряче філе', { exact: false }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Послідовність приготування' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('table', { name: 'Таблиця сумісності' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Подрібнити складники/)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /демонстраційна кухня/i }),
    ).toHaveAttribute('href', 'https://example.com/dieta26/demo-recipes');
  });

  it('показує original fixture без вигаданої адаптації', () => {
    renderRoute('/recipes/testovyi-rysovyi-snidanok');
    expect(screen.getByText('Оригінальний')).toBeInTheDocument();
    expect(screen.getByText(/адаптацій немає/i)).toBeInTheDocument();
  });

  it('показує RecipeNotFoundState для невідомого slug', () => {
    renderRoute('/recipes/unknown-recipe');
    expect(
      screen.getByRole('heading', { name: 'Рецепт не знайдено' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Повернутися до каталогу' }),
    ).toHaveAttribute('href', '/recipes');
  });
});
