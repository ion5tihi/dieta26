import {
  BookOpenText,
  HeartPulse,
  House,
  Info,
  ShoppingBasket,
  type LucideIcon,
} from 'lucide-react';
import { Navigate, NavLink, Route, Routes } from 'react-router-dom';

import { PwaPrompt } from './components/PwaPrompt';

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
];

const pages = {
  home: {
    title: 'DIETA26',
    description: 'Довідник лікувальних режимів харчування',
  },
  profiles: {
    title: 'Дієтичні режими',
    description: 'Профілі режимів буде додано на окремому етапі.',
  },
  recipes: {
    title: 'Рецепти',
    description: 'Каталог рецептів буде додано на окремому етапі.',
  },
  shopping: {
    title: 'Закупи',
    description: 'Розрахунок продуктів буде додано на окремому етапі.',
  },
  methodology: {
    title: 'Джерела та методологія',
    description:
      'Перевірені джерела з’являться разом із профілями й рецептами.',
  },
} as const;

function Page({ title, description }: { title: string; description: string }) {
  return (
    <section className="page" aria-labelledby="page-title">
      <h1 id="page-title">{title}</h1>
      <p>{description}</p>
    </section>
  );
}

export function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        До основного вмісту
      </a>

      <header className="app-header">
        <span className="brand">DIETA26</span>
      </header>

      <main id="main-content" className="main-content">
        <Routes>
          <Route path="/" element={<Page {...pages.home} />} />
          <Route path="/profiles" element={<Page {...pages.profiles} />} />
          <Route path="/recipes" element={<Page {...pages.recipes} />} />
          <Route path="/shopping" element={<Page {...pages.shopping} />} />
          <Route
            path="/methodology"
            element={<Page {...pages.methodology} />}
          />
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
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <PwaPrompt />
    </div>
  );
}
