export type WedodareLocale = 'ko' | 'en';

export interface WedodareLocalizedText {
  ko: string;
  en: string;
}

export type WedodareSectionKey = 'function' | 'apps' | 'play' | (string & {});

export interface WedodareSectionMeta extends WedodareLocalizedText {
  basePath?: string;
}

export interface WedodareNavItem {
  href: string;
  label: WedodareLocalizedText;
  external?: boolean;
  /** Tier-1 directory section ("function" | "apps" | "play") */
  section?: WedodareSectionKey;
  /** Tier-2 optional finer category slug (reserved for future filtering) */
  category?: string;
}

export interface WedodareNavConfig {
  version?: number;
  sections?: Record<string, WedodareSectionMeta>;
  categories?: Record<string, WedodareLocalizedText>;
  navItems: WedodareNavItem[];
  functionItems: WedodareNavItem[];
  platformItems: WedodareNavItem[];
}

export interface WedodareHeaderProps {
  /**
   * Full canonical path of the current page on www.wedodare.com
   * e.g. "/" | "/function/G2Thumbnail" | "/apps/ShhTimer" | "/play/Wordle"
   * If omitted, falls back to window.location.pathname on the client.
   */
  activePath?: string;
  /**
   * Language code matching the page's <html lang="..."> (e.g. "ko", "en", "ko-KR", "en-US").
   * Passing this from layout.tsx guarantees zero SSR/hydration mismatch.
   * If omitted, automatically detects document.documentElement.lang on the client.
   */
  lang?: string;
  /**
   * Navigation config fetched on the server via getWedodareNavConfig()
   * or imported directly in the root project. Falls back to DEFAULT_NAV_CONFIG.
   */
  navConfig?: WedodareNavConfig;
  /**
   * Optional override for the logo image URL.
   * Defaults to the bundled WeDoDare logo Data URI so it works regardless of basePath.
   */
  logoSrc?: string;
  /**
   * Brand label displayed next to the logo. Defaults to "WeDoDare".
   */
  brandName?: string;
  /**
   * Whether to show the built-in next-themes ThemeToggle. Defaults to true.
   */
  showThemeToggle?: boolean;
}

export interface GetWedodareNavConfigOptions {
  /**
   * URL to fetch nav-config.json from.
   * Defaults to "https://www.wedodare.com/nav-config.json".
   */
  url?: string;
  /**
   * Next.js ISR revalidation interval in seconds (or false for indefinite cache).
   * Defaults to 3600 (1 hour).
   */
  revalidate?: number | false;
  /**
   * Abort timeout in milliseconds to prevent slow/stalled builds or requests.
   * Defaults to 1500.
   */
  timeoutMs?: number;
}
