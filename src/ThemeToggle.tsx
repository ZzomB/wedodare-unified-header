import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { MoonIcon, SunIcon } from './icons';

export interface ThemeToggleProps {
  ariaLabel?: string;
}

export function ThemeToggle({ ariaLabel = '테마 변경' }: ThemeToggleProps) {
  const { resolvedTheme, theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="wdd-theme-skeleton" aria-hidden="true" />;
  }

  const currentTheme = resolvedTheme ?? theme;

  const toggleTheme = () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="wdd-theme-btn"
      aria-label={ariaLabel}
    >
      <span className="wdd-theme-thumb">
        <SunIcon className="wdd-theme-icon wdd-theme-sun" />
        <MoonIcon className="wdd-theme-icon wdd-theme-moon" />
      </span>
    </button>
  );
}
