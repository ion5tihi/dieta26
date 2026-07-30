import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { App } from '../../App';
import { productionRecipes } from '../../data/production/recipeCatalog';
import { testShoppingItem } from '../../data/fixtures/domainTestFixtures';
import { ShoppingCalculationError } from '../../domain/shopping';
import { ShoppingProvider } from '../../shopping/ShoppingContext';
import {
  createTestCalculationResult,
  initialShoppingState,
} from '../../shopping/shoppingState';
import { ShoppingPage } from './ShoppingPage';

function renderApp(route = '/recipes') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('shopping workflow', () => {
  it('shows an empty state and a route back to recipes', () => {
    renderApp('/shopping');
    expect(
      screen.getByText('Ще немає рецептів для розрахунку.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Перейти до рецептів' }),
    ).toHaveAttribute('href', '/recipes');
    expect(
      screen.queryByRole('button', { name: /Розрахувати/ }),
    ).not.toBeInTheDocument();
  });

  it('adds and removes a recipe from the catalog with a visible count', async () => {
    const user = userEvent.setup();
    renderApp();
    const title = productionRecipes[0].titleUk;
    await user.click(
      screen.getByRole('button', { name: `Додати «${title}» в закупи` }),
    );
    expect(screen.getByText(/У закупах ·/)).toBeInTheDocument();
    expect(screen.getByLabelText('1 вибраних рецептів')).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: `Прибрати «${title}» із закупів` }),
    );
    expect(
      screen.queryByLabelText('1 вибраних рецептів'),
    ).not.toBeInTheDocument();
  });

  it('validates custom servings and adds from recipe details', async () => {
    const user = userEvent.setup();
    renderApp(`/recipes/${productionRecipes[0].slug}`);
    const input = screen.getByRole('spinbutton', { name: 'Кількість порцій' });
    await user.clear(input);
    await user.type(input, '0');
    await user.click(screen.getByRole('button', { name: 'Додати в закупи' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'цілу кількість порцій',
    );
    await user.clear(input);
    await user.type(input, '3');
    await user.click(screen.getByRole('button', { name: 'Додати в закупи' }));
    expect(
      screen.getByRole('button', { name: 'Оновити порції' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Прибрати із закупів' }),
    ).toBeInTheDocument();
  });

  it('calculates all production recipes, exposes details, stale state and marks', async () => {
    const user = userEvent.setup();
    renderApp();
    const addButtons = screen.getAllByRole('button', {
      name: /Додати .* в закупи/,
    });
    expect(addButtons).toHaveLength(productionRecipes.length);
    for (const button of addButtons) await user.click(button);

    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    expect(
      screen.getByText(String(productionRecipes.length), {
        selector: '.count-badge',
      }),
    ).toBeInTheDocument();
    const appleServings = screen.getByRole('spinbutton', {
      name: /Порції для «Яблучне пюре»/,
    });
    await user.clear(appleServings);
    await user.type(appleServings, '3');
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );

    expect(
      screen.getByRole('heading', { name: 'Потрібно придбати' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Точна потреба:/).length).toBeGreaterThan(0);
    expect(screen.getAllByText('З яких рецептів').length).toBeGreaterThan(0);
    expect(
      screen.getByText(/Не включено необов’язкових інгредієнтів:/),
    ).toBeInTheDocument();
    const servings = screen.getAllByRole('spinbutton', {
      name: /Порції для/,
    })[0];
    await user.clear(servings);
    await user.type(servings, '5');
    expect(screen.getByText('Неактуальний')).toBeInTheDocument();
    expect(
      screen.getByText(/відповідає попередньому розрахунку/),
    ).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: 'Перерахувати продукти' }),
    );
    expect(screen.queryByText('Неактуальний')).not.toBeInTheDocument();

    const needed = screen
      .getByRole('heading', { name: 'Потрібно придбати' })
      .closest('section');
    const firstItem = within(needed!).getAllByRole('listitem')[0];
    const itemName = firstItem.querySelector(
      '.shopping-item-heading strong',
    )?.textContent;
    await user.click(
      within(firstItem).getByRole('checkbox', { name: 'Уже є вдома' }),
    );
    const pantrySection = screen
      .getByRole('heading', { name: 'Уже є вдома' })
      .closest('section');
    expect(pantrySection).toHaveTextContent(itemName ?? '');
    const movedItem = within(pantrySection!)
      .getByText(itemName ?? '', {
        selector: '.shopping-item-heading strong',
      })
      .closest('li');
    await user.click(
      within(movedItem!).getByRole('checkbox', { name: 'Куплено' }),
    );
    const purchasedSection = screen
      .getByRole('heading', { name: 'Куплено' })
      .closest('section');
    const purchasedItem = within(purchasedSection!)
      .getByText(itemName ?? '', {
        selector: '.shopping-item-heading strong',
      })
      .closest('li');
    expect(
      within(purchasedItem!).getByRole('checkbox', { name: 'Уже є вдома' }),
    ).not.toBeChecked();
    expect(
      within(purchasedItem!).getByRole('checkbox', { name: 'Куплено' }),
    ).toBeChecked();
  }, 20_000);

  it('copies only remaining products and reports success and failure', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    renderApp();
    await user.click(
      screen.getAllByRole('button', { name: /Додати .* в закупи/ })[0],
    );
    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    await user.click(screen.getByRole('button', { name: 'Копіювати список' }));
    expect(writeText).toHaveBeenCalledOnce();
    expect(writeText.mock.calls[0][0]).toContain('Список покупок');
    expect(writeText.mock.calls[0][0]).not.toContain('example.com');
    expect(screen.getByRole('status')).toHaveTextContent('Список скопійовано');

    writeText.mockRejectedValueOnce(new Error('denied'));
    await user.click(screen.getByRole('button', { name: 'Копіювати список' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Не вдалося скопіювати',
    );
  });

  it('shows a safe calculation error', async () => {
    const user = userEvent.setup();
    const recipe = productionRecipes[0];
    render(
      <MemoryRouter>
        <ShoppingProvider
          initialState={{
            ...initialShoppingState,
            selectedRecipes: [
              {
                recipeId: recipe.id,
                servings: recipe.baseServings,
                selectedAt: '2026-07-13T10:00:00.000Z',
              },
            ],
          }}
          calculateFn={() => {
            throw new ShoppingCalculationError({
              code: 'invalid_result',
              message: 'Тестова помилка.',
            });
          }}
        >
          <ShoppingPage />
        </ShoppingProvider>
      </MemoryRouter>,
    );
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Список не вдалося розрахувати. Тестова помилка.',
    );
  });

  it('додає всі чотири recipes Batch 09 і розраховує їхні продукти', async () => {
    const user = userEvent.setup();
    renderApp();
    for (const title of [
      'Чорничний смузі з бананом',
      'Крампети з томатами та сиром',
      'Теплі банани з йогуртом',
      'Морквяно-кабачкові мафіни',
    ]) {
      const card = screen
        .getByRole('heading', { name: title })
        .closest('article');
      await user.click(
        within(card!).getByRole('button', {
          name: new RegExp(`Додати «${title}» в закупи`),
        }),
      );
    }
    expect(screen.getByLabelText('4 вибраних рецептів')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    for (const title of [
      'Чорничний смузі з бананом',
      'Крампети з томатами та сиром',
      'Теплі банани з йогуртом',
      'Морквяно-кабачкові мафіни',
    ]) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    expect(screen.getByText('Список продуктів')).toBeInTheDocument();
    expect(
      screen.getByText('спред зі зниженим вмістом жиру').closest('li'),
    ).toHaveTextContent('145 г');
  });

  it('додає всі шість Batch 22 recipes і розраховує distinct source-native products', async () => {
    const user = userEvent.setup();
    renderApp();
    const titles = [
      'Тріска на парі під тиском',
      'Рідка каша з ароруту',
      'Проціджений устричний відвар',
      'Швидка каша з гоміні',
      'Класична каша з гоміні',
      'Відварена очищена картопля',
    ];
    for (const title of titles) {
      const card = screen
        .getByRole('heading', { name: title })
        .closest('article');
      await user.click(
        within(card!).getByRole('button', {
          name: `Додати «${title}» в закупи`,
        }),
      );
    }
    expect(screen.getByLabelText('6 вибраних рецептів')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    for (const title of titles)
      expect(screen.getByText(title)).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    expect(screen.getByText('Список продуктів')).toBeInTheDocument();
    expect(
      screen.getByText('суха крупа Quaker Quick Grits').closest('li'),
    ).toHaveTextContent('1 скл.');
    expect(
      screen
        .getByText('суха крупа Quaker Old Fashioned Standard Grits')
        .closest('li'),
    ).toHaveTextContent('1 скл.');
    expect(screen.getByText('свіжа устриця').closest('li')).toHaveTextContent(
      '8 шт.',
    );
    expect(screen.getByText('філе тріски').closest('li')).toHaveTextContent(
      '907,18474 г',
    );
  });
  it('distinguishes exact need from a rounded suggestion and shows its warning', () => {
    const roundedItem = {
      ...testShoppingItem,
      displayAmount: 1.5,
      displayUnit: 'piece' as const,
      normalizedAmount: 1.5,
      normalizedUnit: 'piece' as const,
      exactAmount: 1.5,
      exactUnit: 'piece' as const,
      suggestedPurchaseAmount: 2,
      suggestedPurchaseUnit: 'piece' as const,
      purchaseSuggestionKind: 'rounded_up_piece' as const,
    };
    const result = createTestCalculationResult(
      [roundedItem],
      [
        {
          code: 'fractional_piece',
          productId: roundedItem.productId,
          message: 'Точна потреба — 1,5 шт.; придбати щонайменше 2 шт.',
        },
      ],
    );
    render(
      <MemoryRouter>
        <ShoppingProvider
          initialState={{
            ...initialShoppingState,
            calculationResult: result,
          }}
        >
          <ShoppingPage />
        </ShoppingProvider>
      </MemoryRouter>,
    );
    expect(screen.getByText(/Точна потреба: 1,5 шт./)).toBeInTheDocument();
    expect(screen.getByText(/Придбати: 2 шт./)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Зверніть увагу' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/придбати щонайменше 2 шт./)).toBeInTheDocument();
  });
});
describe('production Batch 23 shopping UI', () => {
  it('додає рівно чотири recipes, агрегує кавун і не включає optional flavours', async () => {
    const user = userEvent.setup();
    renderApp();
    const titles = [
      'Бургери з чорної квасолі з кетчупом чипотле',
      'Кавуновий напій з апельсиновим соком',
      'Мінімафіни з яблуком і бананом',
      'Кавуново-журавлинна аґуа-фреска',
    ];
    for (const title of titles) {
      const card = screen
        .getByRole('heading', { name: title })
        .closest('article');
      await user.click(
        within(card!).getByRole('button', {
          name: `Додати «${title}» в закупи`,
        }),
      );
    }
    expect(screen.getByLabelText('4 вибраних рецептів')).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Закупи/ }));
    for (const title of titles)
      expect(screen.getByText(title)).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: 'Розрахувати продукти' }),
    );
    expect(screen.getByText('Список продуктів')).toBeInTheDocument();
    expect(
      screen.getByText('підготовлений кавун без насіння').closest('li'),
    ).toHaveTextContent('10 скл.');
    expect(
      screen.getByText('пшеничне борошно загального призначення').closest('li'),
    ).toHaveTextContent('150 г');
    expect(screen.queryByText('ванільний екстракт')).not.toBeInTheDocument();
    expect(
      screen.queryByText('мелена суміш спецій або мелена кориця'),
    ).not.toBeInTheDocument();
  }, 20_000);
});
