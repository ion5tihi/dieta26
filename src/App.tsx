import {
  BookOpenText,
  HeartPulse,
  House,
  Info,
  ShoppingBasket,
  Settings,
  type LucideIcon,
} from 'lucide-react';
import {
  Link,
  Navigate,
  NavLink,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';

import { PwaPrompt } from './components/PwaPrompt';
import { RecipeCatalogPage } from './components/recipes/RecipeCatalogPage';
import { RecipeDetailPage } from './components/recipes/RecipeDetailPage';
import { ShoppingPage } from './components/shopping/ShoppingPage';
import { PersistenceNotice } from './components/settings/PersistenceNotice';
import { SettingsPage } from './components/settings/SettingsPage';
import {
  dietProfileSources,
  dietProfiles,
  findDietProfileBySlug,
  getSourcesForDietProfile,
} from './data/production/dietProfiles';
import type { DietProfile, RecipeSource } from './domain/types';
import type { ShoppingStorageAdapter } from './domain/persistence';
import { ShoppingProvider, useShopping } from './shopping/ShoppingContext';

type NavigationItem = {
  label: string;
  path: string;
  icon: LucideIcon;
};

const navigationItems: NavigationItem[] = [
  { label: 'Головна', path: '/', icon: House },
  { label: 'Режими', path: '/profiles', icon: HeartPulse },
  { label: 'Рецепти', path: '/recipes', icon: BookOpenText },
  { label: 'Закупи', path: '/shopping', icon: ShoppingBasket },
  { label: 'Джерела', path: '/methodology', icon: Info },
  { label: 'Дані', path: '/settings', icon: Settings },
];

const pages = {
  home: {
    title: 'DIETA26',
    description:
      'Україномовний довідник режимів харчування з перевіреними джерелами й чітким розмежуванням історичних столів та сучасних клінічних режимів.',
  },
  methodology: {
    title: 'Джерела та методологія',
    description: 'Реєстр джерел для дієтичних профілів Етапу 4.',
  },
} as const;

const kindLabels: Record<DietProfile['kind'], string> = {
  classic_table: 'Класичний стіл',
  clinical_mode: 'Клінічний режим',
};

const historicalStatusLabels: Record<DietProfile['historicalStatus'], string> =
  {
    historical: 'історичний',
    contemporary: 'сучасний',
    mixed_reference: 'змішаний',
  };

function Page({ title, description }: { title: string; description: string }) {
  return (
    <section className="page" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function ProfilesPage() {
  return (
    <section className="page profiles-page" aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">9 профілів</p>
        <h1 id="page-title">Дієтичні режими</h1>
        <p>
          Короткий список профілів. Повні пояснення, попередження та джерела
          відкриваються на сторінці кожного режиму.
        </p>
      </div>

      <div className="profile-grid" aria-label="Список дієтичних профілів">
        {dietProfiles.map((profile) => (
          <Link
            key={profile.id}
            to={`/profiles/${profile.slug}`}
            className="profile-card"
          >
            <span className="profile-card-meta">
              {kindLabels[profile.kind]} ·{' '}
              {historicalStatusLabels[profile.historicalStatus]}
            </span>
            <h2>{profile.titleUk}</h2>
            <p>{profile.summaryUk}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProfileDetailPage() {
  const { slug } = useParams();
  const profile = slug ? findDietProfileBySlug(slug) : undefined;

  if (!profile) {
    return (
      <section className="page" aria-labelledby="page-title">
        <p className="eyebrow">Режими</p>
        <h1 id="page-title">Профіль не знайдено</h1>
        <p>Перевірте адресу або поверніться до списку дієтичних режимів.</p>
        <Link className="text-link" to="/profiles">
          Повернутися до профілів
        </Link>
      </section>
    );
  }

  const sources = getSourcesForDietProfile(profile);

  return (
    <article className="page profile-detail" aria-labelledby="page-title">
      <Link className="text-link" to="/profiles">
        Назад до профілів
      </Link>

      <header className="profile-detail-header">
        <span className="status-badge">{profile.statusLabelUk}</span>
        <h1 id="page-title">{profile.titleUk}</h1>
        <p>{profile.summaryUk}</p>
        <dl className="profile-facts">
          <div>
            <dt>Тип</dt>
            <dd>{kindLabels[profile.kind]}</dd>
          </div>
          <div>
            <dt>Статус</dt>
            <dd>{historicalStatusLabels[profile.historicalStatus]}</dd>
          </div>
          <div>
            <dt>Перевірено</dt>
            <dd>{profile.verifiedAt}</dd>
          </div>
        </dl>
      </header>

      <ProfileTextSection title="Що це за режим" text={profile.whatIsUk} />
      <ProfileTextSection
        title="Коли історично або клінічно застосовувався"
        text={profile.whenUsedUk}
      />
      <ProfileListSection title="Принципи" items={profile.principlesUk} />
      <ProfileListSection
        title="Технології приготування"
        items={profile.cookingMethodsUk}
      />
      <ProfileListSection title="Попередження" items={profile.warningsUk} />
      <SourcesSection sources={sources} />
    </article>
  );
}

function ProfileTextSection({ title, text }: { title: string; text: string }) {
  return (
    <section className="detail-section">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

function ProfileListSection({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  return (
    <section className="detail-section">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function SourcesSection({ sources }: { sources: readonly RecipeSource[] }) {
  return (
    <section className="detail-section">
      <h2>Джерела</h2>
      <ul className="source-list">
        {sources.map((source) => (
          <li key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer noopener">
              {source.title}
            </a>
            <span>
              {source.publisher} · {source.sourceType} · перевірено{' '}
              {source.accessedAt}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function MethodologyPage() {
  return (
    <section className="page methodology-page" aria-labelledby="page-title">
      <div className="page-heading">
        <p className="eyebrow">Джерела</p>
        <h1 id="page-title">{pages.methodology.title}</h1>
        <p>{pages.methodology.description}</p>
      </div>

      <ul className="source-list">
        {dietProfileSources.map((source) => (
          <li key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer noopener">
              {source.title}
            </a>
            <span>
              {source.publisher} · {source.sourceType} · перевірено{' '}
              {source.accessedAt}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function App({
  storageAdapter,
}: {
  storageAdapter?: ShoppingStorageAdapter;
} = {}) {
  return (
    <ShoppingProvider storageAdapter={storageAdapter}>
      <AppContent />
    </ShoppingProvider>
  );
}

function AppContent() {
  const { state } = useShopping();
  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        До основного вмісту
      </a>

      <header className="app-header">
        <span className="brand">DIETA26</span>
      </header>

      <main id="main-content" className="main-content" tabIndex={-1}>
        <PersistenceNotice />
        <Routes>
          <Route path="/" element={<Page {...pages.home} />} />
          <Route path="/profiles" element={<ProfilesPage />} />
          <Route path="/profiles/:slug" element={<ProfileDetailPage />} />
          <Route path="/recipes" element={<RecipeCatalogPage />} />
          <Route path="/recipes/:slug" element={<RecipeDetailPage />} />
          <Route path="/shopping" element={<ShoppingPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <nav className="primary-navigation" aria-label="Основна навігація">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              isActive ? 'navigation-link active' : 'navigation-link'
            }
          >
            <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
            <span>
              {label}
              {path === '/shopping' && state.selectedRecipes.length > 0 && (
                <span
                  className="navigation-count"
                  aria-label={`${state.selectedRecipes.length} вибраних рецептів`}
                >
                  {state.selectedRecipes.length}
                </span>
              )}
            </span>
          </NavLink>
        ))}
      </nav>

      <PwaPrompt />
    </div>
  );
}
