import type { WedodareNavConfig } from './types';

export const DEFAULT_NAV_CONFIG_URL = 'https://www.wedodare.com/nav-config.json';
export const DEFAULT_GITHUB_URL = 'https://github.com/ZzomB';
export const DEFAULT_ADSENSE_CLIENT_ID = 'ca-pub-9849199172217987';
export const DEFAULT_GTM_CONTAINER_ID = 'GTM-5LT2PH5R';

export const DEFAULT_LOGO_DATA_URI =
  'data:image/png;base64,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';

export const DEFAULT_NAV_CONFIG: WedodareNavConfig = {
  version: 1,
  integrations: {
    adsense: {
      clientId: DEFAULT_ADSENSE_CLIENT_ID,
      enabledByDefault: true,
    },
    gtm: {
      containerId: DEFAULT_GTM_CONTAINER_ID,
      enabledByDefault: true,
    },
  },
  sections: {
    function: {
      ko: '웹 기능 (Functions)',
      en: 'Web Functions',
      basePath: '/function',
    },
    apps: {
      ko: '웹 앱 (Apps)',
      en: 'Web Apps',
      basePath: '/apps',
    },
    play: {
      ko: '플레이 (Play)',
      en: 'Play',
      basePath: '/play',
    },
  },
  categories: {},
  navItems: [
    {
      href: '/',
      label: { ko: '홈', en: 'Home' },
    },
    {
      href: '/blog',
      label: { ko: '블로그', en: 'Blog' },
    },
  ],
  functionItems: [
    {
      href: '/function/G2Thumbnail',
      label: {
        ko: '구글드라이브 썸네일 변환 (G2Thumbnail)',
        en: 'G2Thumbnail (GDrive Thumbnail)',
      },
      section: 'function',
    },
    {
      href: '/function/PromptArchive',
      label: {
        ko: '프롬프트 저장소 (PromptArchive)',
        en: 'PromptArchive',
      },
      section: 'function',
    },
    {
      href: '/function/MarkdownWithFormulaRenderer',
      label: {
        ko: '수식 마크다운 렌더러 (MarkdownWithFormulaRenderer)',
        en: 'Markdown with Formula Renderer',
      },
      section: 'function',
    },
    {
      href: '/apps/ImageRandomPresentation',
      label: {
        ko: '이미지 랜덤 제시 (ImageRandomPresentation)',
        en: 'ImageRandomPresentation',
      },
      section: 'apps',
    },
    {
      href: '/apps/ShhTimer',
      label: {
        ko: '이어폰 쪽잠 알람 (ShhTimer)',
        en: 'Earphone Nap Alarm (ShhTimer)',
      },
      section: 'apps',
    },
    {
      href: '/apps/SlowPin',
      label: {
        ko: '구간 반복 배속 플레이어 (SlowPin)',
        en: 'SlowPin (A-B Loop & Speed Player)',
      },
      section: 'apps',
    },
  ],
  platformItems: [
    {
      href: '/',
      label: { ko: 'WeDoDare 홈', en: 'WeDoDare Home' },
    },
    {
      href: '/blog',
      label: { ko: 'WeDoDare 기술 블로그', en: 'WeDoDare Blog' },
    },
    {
      href: 'https://github.com/ZzomB',
      label: { ko: 'GitHub 저장소', en: 'GitHub Repository' },
      external: true,
    },
  ],
};
