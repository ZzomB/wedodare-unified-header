import { DEFAULT_NAV_CONFIG, DEFAULT_NAV_CONFIG_URL } from './defaults';
import type { GetWedodareNavConfigOptions, WedodareNavConfig } from './types';

function isValidNavConfig(data: unknown): data is WedodareNavConfig {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Partial<WedodareNavConfig>;
  return (
    Array.isArray(candidate.navItems) &&
    Array.isArray(candidate.functionItems) &&
    Array.isArray(candidate.platformItems)
  );
}

/**
 * Fetches WeDoDare's shared navigation menu config on the server (Next.js App Router).
 * Uses Next.js ISR cache (`next: { revalidate }`) with a short timeout and safe fallback
 * to `DEFAULT_NAV_CONFIG` so builds and pages never fail if the remote JSON is unreachable.
 */
export async function getWedodareNavConfig(
  options: GetWedodareNavConfigOptions = {}
): Promise<WedodareNavConfig> {
  const {
    url = DEFAULT_NAV_CONFIG_URL,
    revalidate = 3600,
    timeoutMs = 1500,
  } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const fetchOptions: RequestInit & { next?: { revalidate?: number | false } } = {
      signal: controller.signal,
      next: { revalidate },
    };

    const res = await fetch(url, fetchOptions);
    if (!res.ok) {
      return DEFAULT_NAV_CONFIG;
    }

    const parsed: unknown = await res.json();
    if (!isValidNavConfig(parsed)) {
      return DEFAULT_NAV_CONFIG;
    }

    return parsed;
  } catch {
    return DEFAULT_NAV_CONFIG;
  } finally {
    clearTimeout(timer);
  }
}

export {
  DEFAULT_ADSENSE_CLIENT_ID,
  DEFAULT_GITHUB_URL,
  DEFAULT_GTM_CONTAINER_ID,
  DEFAULT_NAV_CONFIG,
  DEFAULT_NAV_CONFIG_URL,
} from './defaults';
export { resolveWedodareScripts } from './scripts-resolver';
export type {
  GetWedodareNavConfigOptions,
  ResolvedWedodareScripts,
  WedodareIntegrationsConfig,
  WedodareLocale,
  WedodareLocalizedText,
  WedodareNavConfig,
  WedodareNavItem,
  WedodareSectionKey,
  WedodareSectionMeta,
} from './types';
