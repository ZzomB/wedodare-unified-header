import {
  DEFAULT_ADSENSE_CLIENT_ID,
  DEFAULT_GTM_CONTAINER_ID,
  DEFAULT_NAV_CONFIG,
} from './defaults';
import type {
  ResolvedWedodareScripts,
  WedodareNavConfig,
  WedodareNavItem,
} from './types';

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const withoutQuery = path.split('?')[0]?.split('#')[0] ?? '/';
  if (!withoutQuery || withoutQuery === '/') return '/';
  return withoutQuery.endsWith('/') ? withoutQuery.slice(0, -1) : withoutQuery;
}

function findMatchingItem(
  items: WedodareNavItem[],
  activePath?: string
): WedodareNavItem | undefined {
  if (!activePath) return undefined;
  const current = normalizePath(activePath);

  // Match the longest matching non-external path prefix (exact match for "/")
  let bestMatch: WedodareNavItem | undefined;
  let bestLength = -1;

  for (const item of items) {
    if (item.external || !item.href.startsWith('/')) continue;
    const target = normalizePath(item.href);
    const matched =
      target === '/'
        ? current === '/'
        : current === target || current.startsWith(`${target}/`);

    if (matched && target.length > bestLength) {
      bestMatch = item;
      bestLength = target.length;
    }
  }

  return bestMatch;
}

export function resolveWedodareScripts(
  navConfig?: WedodareNavConfig,
  activePath?: string,
  overrides?: { adsense?: boolean; gtm?: boolean }
): ResolvedWedodareScripts {
  const config = navConfig ?? DEFAULT_NAV_CONFIG;
  const integrations = config.integrations ?? DEFAULT_NAV_CONFIG.integrations;

  const adsenseClientId =
    integrations?.adsense?.clientId ?? DEFAULT_ADSENSE_CLIENT_ID;
  const gtmContainerId =
    integrations?.gtm?.containerId ?? DEFAULT_GTM_CONTAINER_ID;

  const defaultAdsense = integrations?.adsense?.enabledByDefault ?? true;
  const defaultGtm = integrations?.gtm?.enabledByDefault ?? true;

  const matchedItem = findMatchingItem(
    [...(config.functionItems ?? []), ...(config.navItems ?? [])],
    activePath
  );

  const adsenseEnabled =
    overrides?.adsense !== undefined
      ? overrides.adsense
      : matchedItem?.adsense !== undefined
        ? matchedItem.adsense
        : defaultAdsense;

  const gtmEnabled =
    overrides?.gtm !== undefined
      ? overrides.gtm
      : matchedItem?.gtm !== undefined
        ? matchedItem.gtm
        : defaultGtm;

  return {
    adsenseEnabled: Boolean(adsenseEnabled && adsenseClientId),
    adsenseClientId: adsenseEnabled ? adsenseClientId : null,
    gtmEnabled: Boolean(gtmEnabled && gtmContainerId),
    gtmContainerId: gtmEnabled ? gtmContainerId : null,
  };
}
