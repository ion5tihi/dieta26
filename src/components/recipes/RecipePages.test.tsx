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
  it('показує рівно шістнадцять production-рецептів без demo fixtures', () => {
    renderRoute();
    expect(
      screen.getAllByRole('link', { name: 'Відкрити рецепт' }),
    ).toHaveLength(16);
    expect(screen.getAllByText('Джерело перевірено')).toHaveLength(16);
    expect(screen.getByText('16 перевірених рецептів')).toBeInTheDocument();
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
  it('скидає базову кількість порцій під час переходу між рецептами', async () => {
    const user = userEvent.setup();
    renderRoute('/recipes/prosta-vivsyana-kasha');
    expect(
      screen.getByRole('spinbutton', { name: 'Кількість порцій' }),
    ).toHaveValue(1);

    await user.click(screen.getByRole('link', { name: 'Назад до каталогу' }));
    const codCard = screen
      .getByRole('heading', {
        name: 'Пашотована тріска в нежирному молоці',
      })
      .closest('article');
    await user.click(
      within(codCard!).getByRole('link', { name: 'Відкрити рецепт' }),
    );

    expect(
      screen.getByRole('spinbutton', { name: 'Кількість порцій' }),
    ).toHaveValue(2);
  });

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

  it('показує повне редакційне disclosure adapted cod без технічних ID', () => {
    renderRoute('/recipes/pashotovana-triska-v-nezhyrnomu-molotsi');
    expect(screen.getByText('Адаптований')).toBeInTheDocument();
    expect(
      screen.getByText(/Оригінальний інгредієнт: незбиране молоко/),
    ).toHaveTextContent(/Заміна DIETA26: нежирне молоко/);
    expect(screen.getByText(/Рівень адаптації: minor/)).toHaveTextContent(
      /не схвалення автора джерела/,
    );
    expect(
      screen.getByText(/Great British Chefs не схвалювали заміну/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'How to poach cod' }),
    ).toHaveAttribute(
      'href',
      'https://www.greatbritishchefs.com/how-to-cook/how-to-poach-cod',
    );
    expect(
      screen.queryByText(/recipe-poached|dieta26-low-fat|gbc-how-to-poach/i),
    ).not.toBeInTheDocument();
  });

  it('показує точні batch 02 ingredients, optional policy і source links', () => {
    const porridge = renderRoute('/recipes/prosta-vivsyana-kasha');
    expect(
      screen.getByText('Вівсяні пластівці').closest('li'),
    ).toHaveTextContent('40 г');
    expect(screen.queryByText(/дрібні пластівці/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Simple Recipes: Porridge' }),
    ).toHaveAttribute('href', expect.stringContaining('WPR48070-Porridge.pdf'));
    porridge.unmount();

    renderRoute('/recipes/morkvyanyi-krem-sup');
    expect(screen.getByText('Морква').closest('li')).toHaveTextContent('500 г');
    expect(
      screen.getByText('Мелений чорний перець').closest('li'),
    ).toHaveTextContent('1 щіпка (необов’язковий гарнір)');
    expect(screen.getByText('Свіжий коріандр').closest('li')).toHaveTextContent(
      '1 пучок (необов’язковий гарнір)',
    );
    expect(
      screen.getByRole('link', { name: 'Easy carrot soup' }),
    ).toHaveAttribute(
      'href',
      'https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/',
    );
  });

  it('показує чотири detail pages batch 03, джерела й редакційну примітку custard', () => {
    const semolina = renderRoute('/recipes/manna-kasha');
    expect(
      screen.getByText('Манна крупа з твердої пшениці').closest('li'),
    ).toHaveTextContent('120 г');
    expect(
      screen.getByRole('link', { name: 'Semolina Porridge (Semulegrynsgrøt)' }),
    ).toHaveAttribute(
      'href',
      'https://northwildkitchen.com/semolina-porridge/',
    );
    semolina.unmount();

    const custard = renderRoute('/recipes/parovyi-yaiechnyi-kastard');
    expect(
      screen.getByRole('spinbutton', { name: 'Кількість порцій' }),
    ).toHaveValue(2);
    expect(screen.getByText('Куряче яйце').closest('li')).toHaveTextContent(
      '2 шт.',
    );
    expect(
      screen.getByRole('heading', { name: 'Варіанти подачі' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/редакційна нормалізація.*1–4/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Steamed “Water Egg” Custard' }),
    ).toHaveAttribute(
      'href',
      'https://food52.com/recipes/85413-steamed-egg-custard-recipe',
    );
    custard.unmount();

    const summerSoup = renderRoute('/recipes/litnii-ovochevyi-sup');
    expect(screen.getByText('Кабачок цукіні').closest('li')).toHaveTextContent(
      '1 шт.',
    );
    expect(
      screen.getByRole('link', { name: 'Summer vegetable soup' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/summer-vegetable-soup/rcp-20049896',
    );
    summerSoup.unmount();

    renderRoute('/recipes/kartopliano-fenkhelevyi-sup');
    expect(
      screen.getByText('Велика цибулина фенхелю').closest('li'),
    ).toHaveTextContent('1 шт.');
    expect(
      screen.getByRole('link', { name: 'Potato-fennel soup' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/potatofennel-soup/rcp-20049814',
    );
    expect(
      screen.queryByText(/B03-|recipe-|mayo-potato/i),
    ).not.toBeInTheDocument();
  });
});
