import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CircuitBoard, Menu, X } from 'lucide-react';
import { company } from '../site';

const navigation = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О компании' },
  { to: '/contacts', label: 'Контакты' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <a href="#main-content" className="sr-only z-[60] rounded bg-white p-3 focus:not-sr-only focus:absolute">
        Перейти к содержимому
      </a>
      <Header key={pathname} />
      <main id="main-content" tabIndex={-1} className="flex-grow scroll-mt-24">
        {children}
      </main>
      <footer className="bg-gray-900 py-12 text-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <CircuitBoard aria-hidden="true" className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">{company.name}</span>
              </div>
              <p className="text-gray-400">Производство микроконтроллеров и электронных компонентов.</p>
            </div>
            <nav aria-label="Навигация в подвале">
              <ul className="space-y-2">
                {navigation.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="text-gray-400 hover:text-blue-400">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-3">
              <h2 className="text-lg font-semibold">Контакты</h2>
              {company.demoContacts ? (
                <Link to="/contacts" className="text-gray-400 hover:text-blue-400">Открыть страницу контактов</Link>
              ) : (
                <ul className="space-y-2 text-gray-400">
                  <li>{company.address}</li>
                  {company.phones.map(({ display, value }) => (
                    <li key={value}><a href={'tel:' + value} className="hover:text-blue-400">{display}</a></li>
                  ))}
                  {company.emails.map(email => (
                    <li key={email}><a href={'mailto:' + email} className="hover:text-blue-400">{email}</a></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {company.name}. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-sm"
      onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <div className="rounded-lg bg-blue-600 p-2 group-hover:bg-blue-700">
            <CircuitBoard aria-hidden="true" className="h-8 w-8 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-gray-900">{company.name}</span>
        </Link>
        <button
          id="menu-toggle"
          type="button"
          className="p-2 text-gray-700 md:hidden"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="primary-nav"
          aria-label="Основная навигация"
          className={(menuOpen ? 'flex ' : 'hidden ') +
            'absolute inset-x-0 top-full flex-col gap-2 border-t border-gray-100 bg-white px-4 py-2 ' +
            'md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0'}
        >
          {navigation.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => 'rounded px-2 py-2 font-medium hover:text-blue-700 ' +
                (isActive ? 'text-blue-700' : 'text-gray-600')}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
