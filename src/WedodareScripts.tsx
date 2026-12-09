import React, { useEffect, useState } from 'react';
import { resolveWedodareScripts } from './scripts-resolver';
import type { WedodareScriptsProps } from './types';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function WedodareScripts({
  activePath,
  navConfig,
  adsense,
  gtm,
}: WedodareScriptsProps) {
  const [detectedPath, setDetectedPath] = useState<string>(activePath ?? '');

  useEffect(() => {
    if (activePath !== undefined) {
      setDetectedPath(activePath);
    } else if (typeof window !== 'undefined') {
      setDetectedPath(window.location.pathname);
    }
  }, [activePath]);

  const currentPath = activePath !== undefined ? activePath : detectedPath;
  const resolved = resolveWedodareScripts(navConfig, currentPath, {
    adsense,
    gtm,
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;

    // 1. Google Tag Manager
    if (resolved.gtmEnabled && resolved.gtmContainerId) {
      const containerId = resolved.gtmContainerId;
      const existingGtm = document.querySelector(
        `script[data-wdd-gtm="${containerId}"], script[src*="googletagmanager.com/gtm.js?id=${containerId}"]`
      );
      if (!existingGtm) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          'gtm.start': new Date().getTime(),
          event: 'gtm.js',
        });

        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
        script.dataset.wddGtm = containerId;
        document.head.appendChild(script);
      }
    }

    // 2. Google AdSense
    if (resolved.adsenseEnabled && resolved.adsenseClientId) {
      const clientId = resolved.adsenseClientId;
      const existingAdsense = document.querySelector(
        'script[data-wdd-adsense], script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
      );
      if (!existingAdsense) {
        const script = document.createElement('script');
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
        script.dataset.wddAdsense = clientId;
        document.head.appendChild(script);
      }
    }
  }, [
    resolved.gtmEnabled,
    resolved.gtmContainerId,
    resolved.adsenseEnabled,
    resolved.adsenseClientId,
  ]);

  if (!resolved.gtmEnabled || !resolved.gtmContainerId) {
    return null;
  }

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(resolved.gtmContainerId)}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
