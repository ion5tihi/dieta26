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
  it('показує рівно 69 production-рецептів без demo fixtures', () => {
    renderRoute();
    expect(
      screen.getAllByRole('link', { name: 'Відкрити рецепт' }),
    ).toHaveLength(76);
    expect(screen.getAllByText('Джерело перевірено')).toHaveLength(76);
    expect(screen.getByText('76 перевірених рецептів')).toBeInTheDocument();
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
  }, 30_000);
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
    expect(screen.getByText('Морква').closest('li')).toHaveTextContent('8 шт.');
    expect(screen.getByText('Морква').closest('li')).toHaveTextContent(
      'приблизно 500 г',
    );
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

  it('показує три detail pages Batch 05, exact quantities, sources і safety endpoints', () => {
    const mash = renderRoute('/recipes/piure-z-tsvitnoi-kapusty');
    expect(
      screen.getByText('Головка цвітної капусти').closest('li'),
    ).toHaveTextContent('1 шт.');
    expect(screen.queryByText(/^Вода$/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: "Cauliflower mashed 'potatoes'" }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/cauliflower-mashed-potatoes/rcp-20049924',
    );
    mash.unmount();

    const chicken = renderRoute(
      '/recipes/zapechena-kurka-z-apelsynom-i-rozmarynom',
    );
    expect(
      screen.getByText(/Курячі грудки без шкіри/).closest('li'),
    ).toHaveTextContent('680.38872 г');
    expect(screen.getAllByText(/165°F/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'Orange-rosemary roasted chicken' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-rosemary-roasted-chicken/rcp-20049687',
    );
    chicken.unmount();

    renderRoute('/recipes/tako-z-biloiu-ryboiu-i-tomatilio');
    expect(
      screen.getByText('Головка пекінської капусти Napa').closest('li'),
    ).toHaveTextContent('0.25 шт.');
    expect(screen.getAllByText(/145°F/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'Fish tacos with tomatillo sauce' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-tacos-with-tomatillo-sauce/rcp-20049956',
    );
    expect(
      screen.getByRole('table', { name: 'Таблиця сумісності' }),
    ).toBeInTheDocument();
  });

  it('показує чотири detail pages Batch 06, sources, endpoints і authored spice display', () => {
    const porridge = renderRoute(
      '/recipes/vivsiana-kasha-z-bananom-i-malynoiu',
    );
    expect(
      screen.getByText('Великі стиглі банани').closest('li'),
    ).toHaveTextContent('2 шт.');
    expect(
      screen.getByText(/750 мл води.*process material/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: 'Creamy banana porridge with mish-mash raspberries',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.nhs.uk/healthier-families/recipes/banana-and-raspberry-porridge/',
    );
    porridge.unmount();

    const soup = renderRoute('/recipes/kholodnyi-kartopliano-poreievyi-sup');
    expect(
      screen.getByText('Несолоний курячий бульйон').closest('li'),
    ).toHaveTextContent('946.3528 мл');
    expect(screen.getAllByText(/охолод/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', {
        name: 'Cold potato-leek soup (vichyssoise)',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/cold-potatoleek-soup-vichyssoise/rcp-20049767',
    );
    soup.unmount();

    const chicken = renderRoute(
      '/recipes/zapechena-kuriacha-hrudka-z-balzamikom-i-fetoiu',
    );
    expect(
      screen.getByText(/Курячі грудки без кістки та шкіри/).closest('li'),
    ).toHaveTextContent('680.38848 г');
    expect(screen.getAllByText(/165°F.*74°C/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'Balsamic feta chicken' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-feta-chicken/rcp-20197661',
    );
    chicken.unmount();

    renderRoute('/recipes/priana-kambala-na-patelni');
    expect(screen.getByText(/повного authored spice batch/i)).toHaveTextContent(
      'разом 16 ч. л.',
    );
    expect(screen.getAllByText(/145°F.*63°C/).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/сума десяти позицій дорівнює 2 tsp/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Blackened sole' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/blackened-sole/rcp-20197679',
    );
    expect(
      screen.getByRole('table', { name: 'Таблиця сумісності' }),
    ).toBeInTheDocument();
  });

  it('показує три detail pages Batch 08, exact quantities, optional і source links', () => {
    const hen = renderRoute('/recipes/zapechena-kornishska-kurka');
    expect(
      screen.getByText('Ціла корнішська курка (2 lb)').closest('li'),
    ).toHaveTextContent('907.18464 г');
    expect(screen.getAllByText(/160°F/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/165°F/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: 'Roasted Cornish hen' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-cornish-hen/rcp-20197741',
    );
    hen.unmount();

    const beets = renderRoute('/recipes/zapekanyi-buriak-z-chebretsem');
    expect(
      screen.getByText('Середні золотисті або червоні буряки').closest('li'),
    ).toHaveTextContent('2 шт.');
    expect(screen.getByText(/golden or red/i)).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Thyme roasted beets' }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/thyme-roasted-beets/rcp-20197766',
    );
    beets.unmount();

    renderRoute('/recipes/apelsynovi-skibochky-z-tsytrusovym-syropom');
    expect(
      screen.getByText('Свіжий апельсиновий сік').closest('li'),
    ).toHaveTextContent('354.882 мл');
    expect(
      screen.getByText('Апельсиновий лікер').closest('li'),
    ).toHaveTextContent('2 ст. л. (необов’язковий гарнір)');
    expect(screen.queryByText(/^Вода$/)).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', {
        name: 'Orange slices with citrus syrup',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-slices-with-citrus-syrup/rcp-20049616',
    );
    expect(
      screen.getByRole('table', { name: 'Таблиця сумісності' }),
    ).toBeInTheDocument();
  });

  it('знаходить Batch 09 за назвами й ключовими інгредієнтами', async () => {
    const user = userEvent.setup();
    renderRoute();
    const search = screen.getByRole('searchbox', { name: /Пошук за назвою/i });

    await user.type(search, 'чорничний смузі');
    expect(
      screen.getByRole('heading', { name: 'Чорничний смузі з бананом' }),
    ).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, 'крампети');
    expect(
      screen.getByRole('heading', { name: 'Крампети з томатами та сиром' }),
    ).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, 'грецький йогурт');
    expect(
      screen.getByRole('heading', { name: 'Теплі банани з йогуртом' }),
    ).toBeInTheDocument();

    await user.clear(search);
    await user.type(search, 'самопідіймальне борошно');
    expect(
      screen.getByRole('heading', { name: 'Морквяно-кабачкові мафіни' }),
    ).toBeInTheDocument();
  });

  it('показує чотири detail pages Batch 09, exact quantities, optional і sources', () => {
    const smoothie = renderRoute('/recipes/chornychnyi-smuzi-z-bananom');
    expect(
      screen.getByText('Свіжа або заморожена чорниця').closest('li'),
    ).toHaveTextContent('75 г');
    expect(
      screen.getByText('Ванільний екстракт').closest('li'),
    ).toHaveTextContent('0.5 ч. л. (необов’язковий гарнір)');
    expect(
      screen.getByRole('link', {
        name: 'Blueberry and banana smoothie recipe',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-smoothie/',
    );
    smoothie.unmount();

    const crumpets = renderRoute('/recipes/krampety-z-tomatamy-i-syrom');
    expect(screen.getByText('Крампети').closest('li')).toHaveTextContent(
      '4 шт.',
    );
    expect(
      screen.getByRole('link', { name: 'Pizza crumpets recipe' }),
    ).toHaveAttribute(
      'href',
      'https://www.nhs.uk/healthier-families/recipes/pizza-crumpets/',
    );
    crumpets.unmount();

    const bananas = renderRoute('/recipes/tepli-banany-z-yohurtom');
    expect(
      screen
        .getByText('Натуральний грецький йогурт зі зниженим вмістом жиру')
        .closest('li'),
    ).toHaveTextContent('4 ст. л.');
    expect(
      screen.getByRole('link', { name: 'Warm bananas and yoghurt recipe' }),
    ).toHaveAttribute(
      'href',
      'https://www.nhs.uk/healthier-families/recipes/warm-bananas-and-yoghurt/',
    );
    bananas.unmount();

    renderRoute('/recipes/morkviano-kabachkovi-mafiny');
    expect(screen.getByText('Терта морква').closest('li')).toHaveTextContent(
      '100 г',
    );
    expect(screen.getByText('Тертий кабачок').closest('li')).toHaveTextContent(
      '100 г',
    );
    expect(screen.getAllByText(/25–30 хвилин/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', {
        name: 'Carrot and courgette muffins recipe',
      }),
    ).toHaveAttribute(
      'href',
      'https://www.nhs.uk/healthier-families/recipes/carrot-and-courgette-muffins/',
    );
    expect(
      screen.getByRole('table', { name: 'Таблиця сумісності' }),
    ).toBeInTheDocument();
  });
});

describe('production recipe Batch 21 UI', () => {
  it('показує source-faithful B22-01 ingredients, count і endpoint', () => {
    renderRoute('/recipes/nizhno-prypushchena-kuriacha-hrudka');
    expect(
      screen.getByRole('heading', { name: 'Ніжно припущена куряча грудка' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Курячі грудки без кістки та шкіри').closest('li'),
    ).toHaveTextContent('4 шт.');
    expect(screen.getByText('Стебла селери').closest('li')).toHaveTextContent(
      '2 шт.',
    );
    expect(screen.getAllByText(/165°F.*74°C/).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', {
        name: 'Easy Perfectly Poached Chicken Breast',
      }),
    ).toHaveAttribute(
      'href',
      'https://diabetesfoodhub.org/recipes/easy-perfectly-poached-chicken-breast',
    );
  });

  it('показує fixed B22-10 formula, serving yield, optional note і source', () => {
    renderRoute('/recipes/bilyi-rys-iz-tsybuleiu-ta-chasnykom');
    expect(
      screen.getByRole('heading', {
        name: 'Білий рис із цибулею та часником',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Довгозернистий білий рис').closest('li'),
    ).toHaveTextContent('1 скл.');
    expect(screen.getByText('Гаряча вода').closest('li')).toHaveTextContent(
      '2 скл.',
    );
    expect(
      screen.getByText(/optional 1\/2 cup.*corn, peas, carrots or peppers/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'White Rice with Vegetables' }),
    ).toHaveAttribute(
      'href',
      'https://extension.illinois.edu/diabetes/recipes/white-rice-vegetables',
    );
  });
});

describe('production recipe Batch 22 UI', () => {
  const pages = [
    ['triska-na-pari-pid-tyskom', 'Тріска на парі під тиском', 'Steamed Cod'],
    [
      'ridka-kasha-z-arorutu',
      'Рідка каша з ароруту',
      'A Handbook of Invalid Cooking',
    ],
    [
      'protsidzhenyi-ustrychnyi-vidvar',
      'Проціджений устричний відвар',
      'A Handbook of Invalid Cooking',
    ],
    ['shvydka-kasha-z-homini', 'Швидка каша з гоміні', 'Quick Grits: Original'],
    [
      'klasychna-kasha-z-homini',
      'Класична каша з гоміні',
      'Old Fashioned: Standard Grits',
    ],
    [
      'vidvarena-ochyshchena-kartoplia',
      'Відварена очищена картопля',
      'The Mixing Bowl — Healthy Recipes for One or Two',
    ],
  ] as const;

  it('відкриває всі шість detail pages із yield, ingredients, steps, source і compatibility', () => {
    for (const [slug, title, sourceTitle] of pages) {
      const rendered = renderRoute(`/recipes/${slug}`);
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
      expect(screen.getByText('Інгредієнти')).toBeInTheDocument();
      expect(screen.getByText('Приготування')).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: sourceTitle }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('table', { name: 'Таблиця сумісності' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Додати в закупи' }),
      ).toBeInTheDocument();
      rendered.unmount();
    }
  });

  it('показує exact conversion і pressure endpoint для B23-01', () => {
    renderRoute('/recipes/triska-na-pari-pid-tyskom');
    expect(screen.getByText('Філе тріски').closest('li')).toHaveTextContent(
      '907.18474 г',
    );
    expect(screen.getAllByText(/2 lb.*907\.18474 г/i).length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText(/8 хвилин.*15 lb/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/тиск.*нуля/i).length).toBeGreaterThan(0);
  });

  it('показує saltspoon traceability, full ranges і distinct grits names без raw enum', () => {
    const arrowroot = renderRoute('/recipes/ridka-kasha-z-arorutu');
    expect(screen.getByText('Сіль').closest('li')).toHaveTextContent(
      '0.25 ч. л.',
    );
    expect(
      screen.getAllByText(/1 saltspoon.*0\.25 tsp/i).length,
    ).toBeGreaterThan(0);
    arrowroot.unmount();

    const oyster = renderRoute('/recipes/protsidzhenyi-ustrychnyi-vidvar');
    expect(screen.getByText('Свіжі устриці').closest('li')).toHaveTextContent(
      '8 шт.',
    );
    expect(
      screen.getAllByText(/1\/2 saltspoon.*0\.125 tsp/i).length,
    ).toBeGreaterThan(0);
    oyster.unmount();

    const quick = renderRoute('/recipes/shvydka-kasha-z-homini');
    expect(
      screen.getByText('Суха крупа Quaker Quick Grits').closest('li'),
    ).toHaveTextContent('1 скл.');
    expect(
      screen.getAllByText(/5–7 хвилин.*загустіння/i).length,
    ).toBeGreaterThan(0);
    expect(screen.queryByText('individual_tolerance')).not.toBeInTheDocument();
    quick.unmount();

    renderRoute('/recipes/klasychna-kasha-z-homini');
    expect(
      screen
        .getByText('Суха крупа Quaker Old Fashioned Standard Grits')
        .closest('li'),
    ).toHaveTextContent('1 скл.');
    expect(
      screen.getAllByText(/15–20 хвилин.*загустіння/i).length,
    ).toBeGreaterThan(0);
  });

  it('показує approximate B23-11 wording і soft-through endpoint', () => {
    renderRoute('/recipes/vidvarena-ochyshchena-kartoplia');
    expect(
      screen.getByText('Середні картоплини').closest('li'),
    ).toHaveTextContent('3 шт.');
    expect(screen.getByText('Холодна вода').closest('li')).toHaveTextContent(
      '1 л',
    );
    expect(
      screen.getAllByText(/приблизно 15 хвилин.*м’якою наскрізь/i).length,
    ).toBeGreaterThan(0);
  });
});
describe('production recipe Batch 23 UI', () => {
  const pages = [
    [
      'burhery-z-chornoi-kvasoli-z-ketchupom-chypotle',
      'Бургери з чорної квасолі з кетчупом чипотле',
      'Black bean burgers with chipotle ketchup',
    ],
    [
      'kavunovyi-napii-z-apelsynovym-sokom',
      'Кавуновий напій з апельсиновим соком',
      'Watermelon Cooler',
    ],
    [
      'mini-mafiny-z-yablukom-i-bananom',
      'Мінімафіни з яблуком і бананом',
      'Mini apple and banana muffins recipe',
    ],
    [
      'kavunovo-zhuravlynna-agua-freska',
      'Кавуново-журавлинна аґуа-фреска',
      'Watermelon-cranberry agua fresca',
    ],
  ] as const;

  it('знаходить нові recipes пошуком і category filters', async () => {
    const user = userEvent.setup();
    const searchView = renderRoute();
    await user.type(
      screen.getByRole('searchbox', { name: /Пошук за назвою/i }),
      'журавлинна',
    );
    expect(
      screen.getByRole('heading', { name: 'Кавуново-журавлинна аґуа-фреска' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Мінімафіни з яблуком і бананом' }),
    ).not.toBeInTheDocument();
    searchView.unmount();

    const filterView = renderRoute();
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Категорія' }),
      'drink',
    );
    expect(
      screen.getByRole('heading', {
        name: 'Кавуновий напій з апельсиновим соком',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Кавуново-журавлинна аґуа-фреска' }),
    ).toBeInTheDocument();
    filterView.unmount();
  });
  it('відкриває всі чотири detail routes із yield, source і compatibility', () => {
    for (const [slug, title, sourceTitle] of pages) {
      const rendered = renderRoute(`/recipes/${slug}`);
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
      expect(screen.getByText('Інгредієнти')).toBeInTheDocument();
      expect(screen.getByText('Приготування')).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: sourceTitle }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('table', { name: 'Таблиця сумісності' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'Додати в закупи' }),
      ).toBeInTheDocument();
      expect(
        screen.queryByText('individual_tolerance'),
      ).not.toBeInTheDocument();
      rendered.unmount();
    }
  });

  it('показує повну burger/sauce formula і bounded endpoints', () => {
    renderRoute('/recipes/burhery-z-chornoi-kvasoli-z-ketchupom-chypotle');
    expect(
      screen.getByText('Суха чорна квасоля').closest('li'),
    ).toHaveTextContent('1.25 скл.');
    expect(
      screen.getByText('Перець чипотле в соусі адобо').closest('li'),
    ).toHaveTextContent('1 шт.');
    expect(
      screen.getByText('Цільнозернові булочки для бургерів').closest('li'),
    ).toHaveTextContent('6 шт.');
    expect(screen.getAllByText(/60–70 хвилин/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/7–9 хвилин/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/кетчуп/i).length).toBeGreaterThan(0);
  });

  it('показує exact two-component cooler formula без вигаданих additions', () => {
    renderRoute('/recipes/kavunovyi-napii-z-apelsynovym-sokom');
    expect(
      screen.getByText('Кавун кубиками без насіння').closest('li'),
    ).toHaveTextContent('3 скл.');
    expect(
      screen.getByText('Апельсиновий сік').closest('li'),
    ).toHaveTextContent('0.5 скл.');
    expect(screen.getByText(/3 порції по 1 cup/i)).toBeInTheDocument();
    expect(screen.queryByText(/^Цукор$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/^Лід$/)).not.toBeInTheDocument();
  });

  it('показує optional muffin flavours, temperature, range і golden endpoint', () => {
    renderRoute('/recipes/mini-mafiny-z-yablukom-i-bananom');
    expect(
      screen.getByText('Ванільний екстракт').closest('li'),
    ).toHaveTextContent('1 ч. л. (необов’язковий гарнір)');
    expect(
      screen.getByText('Мелена суміш спецій або мелена кориця').closest('li'),
    ).toHaveTextContent('0.5 ч. л. (необов’язковий гарнір)');
    expect(screen.getAllByText(/200°C.*180°C/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/20–25 хвилин/i).length).toBeGreaterThan(0);
    expect(
      screen.getAllByText(/піднімуться.*золотистими/i).length,
    ).toBeGreaterThan(0);
  });

  it('показує source-authored watermelon equivalent і approximate serving wording', () => {
    renderRoute('/recipes/kavunovo-zhuravlynna-agua-freska');
    expect(
      screen.getByText('Кавун без насіння, без шкірки, кубиками').closest('li'),
    ).toHaveTextContent('7 скл.');
    expect(
      screen
        .getByText('Підсолоджений фруктами журавлинний сік або нектар')
        .closest('li'),
    ).toHaveTextContent('1 скл.');
    expect(
      screen.getByText('Свіжий сік лайма').closest('li'),
    ).toHaveTextContent('0.25 скл.');
    expect(
      screen.getAllByText(/2 1\/2 lb.*about 7 cups/i).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText(/6 порцій приблизно по 3\/4 cup/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/дрібне сито/i).length).toBeGreaterThan(0);
  });
});
