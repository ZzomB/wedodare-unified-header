# @mrjbk77/wedodare-header

Shared global navigation header, minimal footer, theme toggle, and per-app AdSense/GTM script switches for WeDoDare (`www.wedodare.com`), blog (`/blog`), and web apps (`/function/*`, `/apps/*`, `/play/*`).

## Features

- Self-contained scoped CSS (`@mrjbk77/wedodare-header/style.css`) synced with WeDoDare CSS custom properties (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--ring`).
- `WedodareHeader`: Global navigation bar with section-grouped mega menu, mobile drawer, and built-in `ThemeToggle` (`next-themes`).
- `WedodareFooter`: Minimal centered 2-line footer (`About · Privacy · Contact · GitHub` + copyright + optional per-app `note` disclaimer).
- `WedodareScripts`: Reads `integrations` and per-app `adsense` / `gtm` flags from `nav-config.json` to toggle Google AdSense and Google Tag Manager per app without redeploying sub-apps.
- Bilingual (`ko` / `en`) support synced with each page's `lang` prop or `<html lang="...">`.
- Server-side ISR helper (`@mrjbk77/wedodare-header/server`) that loads `https://www.wedodare.com/nav-config.json` with automatic timeout & fallback to bundled defaults.

## Installation

```bash
npm install @mrjbk77/wedodare-header@^1.2.0
```

## Usage (Next.js App Router)

```tsx
// app/layout.tsx
import '@mrjbk77/wedodare-header/style.css';
import {
  WedodareHeader,
  WedodareFooter,
  WedodareScripts,
} from '@mrjbk77/wedodare-header';
import { getWedodareNavConfig } from '@mrjbk77/wedodare-header/server';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const navConfig = await getWedodareNavConfig();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <WedodareScripts activePath="/function/G2Thumbnail" navConfig={navConfig} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <WedodareHeader
            activePath="/function/G2Thumbnail"
            lang="en"
            navConfig={navConfig}
          />
          <main className="flex-grow flex flex-col">{children}</main>
          <WedodareFooter lang="en" />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## Publishing Updates

```bash
npm version minor
npm publish --access public
```
