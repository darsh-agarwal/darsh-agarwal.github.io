import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getTheme, toggleTheme } from '../utils/theme';
import './SiteButton.css';
import './Header.css';

// The first three scroll to a section of the single home page; the last is
// its own page.
const NAV_ITEMS = [
  { to: '/', label: 'About Me' },
  { to: '/experience', label: 'Experience' },
  { to: '/work', label: 'My Work' },
  // Blog hidden until the first post; the /blog route still works.
  { to: '/creative', label: 'Creative' },
];

const Header = () => {
  const location = useLocation();
  const [theme, setTheme] = useState(getTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navLink = (to, label, className = 'header-link') => (
    <li key={to}>
      <Link
        to={to}
        className={location.pathname === to ? `${className} active` : className}
        onClick={() => setMenuOpen(false)}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <>
      <nav className="header">
        <div className="header-inner">
          <button
            type="button"
            className="header-menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <ul className="header-nav header-nav--desktop">
            {NAV_ITEMS.map(({ to, label }) => navLink(to, label))}
            <li>
              <button
                type="button"
                className="header-theme-toggle"
                onClick={() => setTheme(toggleTheme())}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                {theme === 'dark' ? '☀' : '☾'}
              </button>
            </li>
          </ul>

          <div className="header-actions">
            <button
              type="button"
              className="header-theme-toggle"
              onClick={() => setTheme(toggleTheme())}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <button
          type="button"
          className="header-backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`header-drawer${menuOpen ? ' header-drawer--open' : ''}`} aria-hidden={!menuOpen}>
        <div className="header-drawer-header">
          <span className="header-drawer-title">Navigate</span>
          <button
            type="button"
            className="header-drawer-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>
        <ul className="header-drawer-nav">
          {NAV_ITEMS.map(({ to, label }) => navLink(to, label, 'header-drawer-link'))}
        </ul>
      </aside>
    </>
  );
};

export default Header;
