export type WedodareLocale = 'ko' | 'en';

export interface WedodareLocalizedText {
  ko: string;
  en: string;
}

export type WedodareSectionKey = 'function' | 'apps' | 'play' | (string & {});

export interface WedodareSectionMeta extends WedodareLocalizedText {
  basePath?: string;
}

export interface WedodareIntegrationsConfig {
  adsense?: {
    clientId: string;
    enabledByDefault?: boolean;
  };
  gtm?: {
    containerId: string;
    enabledByDefault?: boolean;
  };
}

export interface WedodareNavItem {
  href: string;
  label: WedodareLocalizedText;
  external?: boolean;
  /** Tier-1 directory section ("function" | "apps" | "play") */
  section?: WedodareSectionKey;
  /** Tier-2 optional finer category slug (reserved for future filtering) */
  category?: string;
  /** Per-app override for Google AdSense script (inherits integrations.adsense.enabledByDefault if omitted) */
  adsense?: boolean;
  /** Per-app override for Google Tag Manager script (inherits integrations.gtm.enabledByDefault if omitted) */
  gtm?: boolean;
}

export interface WedodareNavConfig {
  version?: number;
  integrations?: WedodareIntegrationsConfig;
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

export interface WedodareFooterProps {
  /**
   * Language code matching the page's <html lang="..."> (e.g. "ko", "en").
   * Controls footer link labels and passes ?lang=en to /about and /privacy for English apps.
   */
  lang?: string;
  /**
   * Brand name displayed in copyright text. Defaults to "WeDoDare".
   */
  brandName?: string;
  /**
   * Optional GitHub profile/repository URL. Defaults to "https://github.com/ZzomB".
   */
  githubUrl?: string;
  /**
   * Optional short per-app disclaimer note displayed subtly below the copyright line.
   * e.g. "G2Thumbnail is not affiliated with Google."
   */
  note?: string;
  /**
   * Optional extra className for the outer <footer> element.
   */
  className?: string;
}

export interface WedodareScriptsProps {
  /**
   * Full canonical path of the current app on www.wedodare.com
   * e.g. "/", "/blog", "/function/G2Thumbnail", "/apps/ShhTimer"
   * Used to look up per-app adsense/gtm switches in navConfig.
   */
  activePath?: string;
  /**
   * Navigation & integrations config from getWedodareNavConfig() or root nav-config.json.
   */
  navConfig?: WedodareNavConfig;
  /**
   * Optional explicit override for AdSense (bypasses navConfig switch when defined).
   */
  adsense?: boolean;
  /**
   * Optional explicit override for GTM (bypasses navConfig switch when defined).
   */
  gtm?: boolean;
}

export interface ResolvedWedodareScripts {
  adsenseEnabled: boolean;
  adsenseClientId: string | null;
  gtmEnabled: boolean;
  gtmContainerId: string | null;
}
