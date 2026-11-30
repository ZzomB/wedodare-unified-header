# @mrjbk77/wedodare-header

Shared global navigation header and theme toggle package for WeDoDare root domain (`www.wedodare.com`) and web function apps (`/function/*`).

## Features

- Self-contained scoped CSS (`@mrjbk77/wedodare-header/style.css`) synced with WeDoDare CSS custom properties (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--ring`).
- Built-in `ThemeToggle` powered by `next-themes` (`resolvedTheme` aware).
- Bundled WeDoDare logo Data URI & inline SVG icons (zero `next/image` or `lucide-react` runtime dependency).
- Bilingual (`ko` / `en`) support synced with each page's `lang` prop or `<html lang="...">`.
- Server-side ISR helper (`@mrjbk77/wedodare-header/server`) that loads `https://www.wedodare.com/nav-config.json` with automatic timeout & fallback to bundled defaults for 100% SSR HTML crawler visibility.

## Installation

```bash
npm install @mrjbk77/wedodare-header
```

## Usage (Next.js App Router)

```tsx
// app/layout.tsx
import '@mrjbk77/wedodare-header/style.css';
import { WedodareHeader } from '@mrjbk77/wedodare-header';
import { getWedodareNavConfig } from '@mrjbk77/wedodare-header/server';

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const navConfig = await getWedodareNavConfig();

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <WedodareHeader
            activePath="/function/G2Thumbnail"
            lang="en"
            navConfig={navConfig}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## Publishing Updates

```bash
npm version patch
npm publish --access public
```
