import React, { useEffect, useState } from 'react';
import { DEFAULT_LOGO_DATA_URI, DEFAULT_NAV_CONFIG } from './defaults';
import { ChevronDownIcon, CloseIcon, MenuIcon } from './icons';
import { ThemeToggle } from './ThemeToggle';
import type { WedodareHeaderProps, WedodareLocale, WedodareNavItem } from './types';

function normalizeLocale(lang?: string): WedodareLocale {
  if (!lang) return 'ko';
  return lang.toLowerCase().startsWith('en') ? 'en' : 'ko';
}

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

function isPathActive(currentPath: string, targetHref: string): boolean {
  const current = normalizePath(currentPath);
  const target = normalizePath(targetHref);
  if (target === '/') {
    return current === '/';
  }
  return current === target || current.startsWith(`${target}/`);
}

function getLabel(item: WedodareNavItem, locale: WedodareLocale): string {
  return item.label[locale] || item.label.ko || item.label.en;
}

const UI_COPY: Record<
  WedodareLocale,
  {
    functionsTrigger: string;
    functionsHeading: string;
    functionsMobileHeading: string;
    platformHeading: string;
    openMenuAria: string;
    closeMenuAria: string;
    themeToggleAria: string;
  }
> = {
  ko: {
    functionsTrigger: '기능',
    functionsHeading: '웹 기능 (Functions)',
    functionsMobileHeading: '웹 기능',
    platformHeading: '플랫폼 (Platform)',
    openMenuAria: '메뉴 열기',
    closeMenuAria: '메뉴 닫기',
    themeToggleAria: '테마 변경',
  },
  en: {
    functionsTrigger: 'Functions',
    functionsHeading: 'Web Functions',
    functionsMobileHeading: 'Web Functions',
    platformHeading: 'Platform',
    openMenuAria: 'Open menu',
    closeMenuAria: 'Close menu',
    themeToggleAria: 'Toggle theme',
  },
};

export function WedodareHeader({
  activePath,
  lang,
  navConfig,
  logoSrc = DEFAULT_LOGO_DATA_URI,
  brandName = 'WeDoDare',
  showThemeToggle = true,
}: WedodareHeaderProps) {
  const [detectedPath, setDetectedPath] = useState<string>(activePath ?? '');
  const [detectedLocale, setDetectedLocale] = useState<WedodareLocale>(() =>
    normalizeLocale(lang)
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  // Sync explicit props when provided; otherwise auto-detect from browser DOM on mount.
  useEffect(() => {
    if (activePath !== undefined) {
      setDetectedPath(activePath);
    } else if (typeof window !== 'undefined') {
      setDetectedPath(window.location.pathname || '/');
    }
  }, [activePath]);

  useEffect(() => {
    if (lang !== undefined) {
      setDetectedLocale(normalizeLocale(lang));
    } else if (typeof document !== 'undefined') {
      const htmlLang = document.documentElement.lang;
      if (htmlLang) {
        setDetectedLocale(normalizeLocale(htmlLang));
      }
    }
  }, [lang]);

  // Lock background page scroll and support Escape key while mobile menu is open.
  useEffect(() => {
    if (!mobileMenuOpen || typeof document === 'undefined') return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const currentPath = activePath !== undefined ? activePath : detectedPath;
  const locale = lang !== undefined ? normalizeLocale(lang) : detectedLocale;
  const copy = UI_COPY[locale];

  const config = navConfig ?? DEFAULT_NAV_CONFIG;
  const navItems = config.navItems ?? DEFAULT_NAV_CONFIG.navItems;
  const functionItems = config.functionItems ?? DEFAULT_NAV_CONFIG.functionItems;
  const platformItems = config.platformItems ?? DEFAULT_NAV_CONFIG.platformItems;

  const normalizedCurrent = normalizePath(currentPath);
  const isFunctionActive =
    normalizedCurrent === '/function' ||
    normalizedCurrent.startsWith('/function/');

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header className="wdd-header">
      <div className="wdd-header-inner">
        {/* Brand / Logo */}
        <a
          href="/"
          className="wdd-brand"
          onClick={closeMobileMenu}
        >
          <img
            src={logoSrc}
            alt={`${brandName} Logo`}
            width={24}
            height={24}
            className="wdd-brand-logo"
          />
          <span className="wdd-brand-name">{brandName}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="wdd-desktop-nav" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = currentPath ? isPathActive(currentPath, item.href) : false;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`wdd-nav-link${active ? ' wdd-is-active' : ''}`}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
              >
                {getLabel(item, locale)}
              </a>
            );
          })}

          {/* Nike-style full-width dropdown */}
          <div className="wdd-dropdown">
            <button
              type="button"
              className={`wdd-dropdown-trigger${isFunctionActive ? ' wdd-is-active' : ''}`}
              aria-haspopup="true"
            >
              <span>{copy.functionsTrigger}</span>
              <ChevronDownIcon className="wdd-chevron" />
            </button>

            <div className="wdd-backdrop" aria-hidden="true" />

            <div className="wdd-dropdown-panel">
              <div className="wdd-dropdown-grid">
                {/* Column 1: Web Functions */}
                <div className="wdd-dropdown-col">
                  <h4 className="wdd-dropdown-heading">{copy.functionsHeading}</h4>
                  <ul className="wdd-dropdown-list">
                    {functionItems.map((subItem) => {
                      const subActive = currentPath
                        ? isPathActive(currentPath, subItem.href)
                        : false;
                      return (
                        <li key={subItem.href}>
                          <a
                            href={subItem.href}
                            className={`wdd-dropdown-link${subActive ? ' wdd-is-active' : ''}`}
                            target={subItem.external ? '_blank' : undefined}
                            rel={subItem.external ? 'noopener noreferrer' : undefined}
                          >
                            {getLabel(subItem, locale)}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Column 2: Platform */}
                <div className="wdd-dropdown-col">
                  <h4 className="wdd-dropdown-heading">{copy.platformHeading}</h4>
                  <ul className="wdd-dropdown-list">
                    {platformItems.map((platformItem) => (
                      <li key={`${platformItem.href}-${platformItem.label.en}`}>
                        <a
                          href={platformItem.href}
                          className="wdd-dropdown-link"
                          target={platformItem.external ? '_blank' : undefined}
                          rel={platformItem.external ? 'noopener noreferrer' : undefined}
                        >
                          {getLabel(platformItem, locale)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </nav>

        {/* Desktop Utilities */}
        <div className="wdd-desktop-utils">
          {showThemeToggle && <ThemeToggle ariaLabel={copy.themeToggleAria} />}
        </div>

        {/* Mobile Controls */}
        <div className="wdd-mobile-controls">
          {showThemeToggle && <ThemeToggle ariaLabel={copy.themeToggleAria} />}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="wdd-mobile-menu-btn"
            aria-label={mobileMenuOpen ? copy.closeMenuAria : copy.openMenuAria}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <CloseIcon className="wdd-mobile-menu-icon" />
            ) : (
              <MenuIcon className="wdd-mobile-menu-icon" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Menu Overlay (rendered outside <header> so sticky/height/backdrop-filter never clip it) */}
      {mobileMenuOpen && (
        <div className="wdd-mobile-overlay">
          <nav className="wdd-mobile-nav" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const active = currentPath ? isPathActive(currentPath, item.href) : false;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={`wdd-mobile-link${active ? ' wdd-is-active' : ''}`}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  {getLabel(item, locale)}
                </a>
              );
            })}

            {/* Mobile Functions Accordion */}
            <div className="wdd-mobile-accordion">
              <button
                type="button"
                onClick={() => setMobileDropdownOpen((prev) => !prev)}
                className={`wdd-mobile-accordion-trigger${isFunctionActive ? ' wdd-is-active' : ''}`}
                aria-expanded={mobileDropdownOpen}
              >
                <span>{copy.functionsTrigger}</span>
                <ChevronDownIcon
                  className={`wdd-mobile-chevron${mobileDropdownOpen ? ' wdd-is-open' : ''}`}
                />
              </button>

              {mobileDropdownOpen && (
                <div className="wdd-mobile-submenu">
                  <div className="wdd-mobile-submenu-heading">
                    {copy.functionsMobileHeading}
                  </div>
                  {functionItems.map((subItem) => {
                    const subActive = currentPath
                      ? isPathActive(currentPath, subItem.href)
                      : false;
                    return (
                      <a
                        key={subItem.href}
                        href={subItem.href}
                        onClick={closeMobileMenu}
                        className={`wdd-mobile-sublink${subActive ? ' wdd-is-active' : ''}`}
                        target={subItem.external ? '_blank' : undefined}
                        rel={subItem.external ? 'noopener noreferrer' : undefined}
                      >
                        {getLabel(subItem, locale)}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
