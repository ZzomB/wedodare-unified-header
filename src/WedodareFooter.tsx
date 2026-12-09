import React, { useEffect, useState } from 'react';
import { DEFAULT_GITHUB_URL } from './defaults';
import type { WedodareFooterProps, WedodareLocale } from './types';

function normalizeLocale(lang?: string): WedodareLocale {
  if (!lang) return 'ko';
  return lang.toLowerCase().startsWith('en') ? 'en' : 'ko';
}

const FOOTER_COPY: Record<
  WedodareLocale,
  {
    navLabel: string;
    about: string;
    privacy: string;
    contact: string;
    github: string;
  }
> = {
  ko: {
    navLabel: '푸터 메뉴',
    about: '소개',
    privacy: '개인정보처리방침',
    contact: '문의',
    github: 'GitHub',
  },
  en: {
    navLabel: 'Footer navigation',
    about: 'About',
    privacy: 'Privacy',
    contact: 'Contact',
    github: 'GitHub',
  },
};

export function WedodareFooter({
  lang,
  brandName = 'WeDoDare',
  githubUrl = DEFAULT_GITHUB_URL,
  note,
  className,
}: WedodareFooterProps) {
  const [detectedLocale, setDetectedLocale] = useState<WedodareLocale>(() =>
    normalizeLocale(lang)
  );

  useEffect(() => {
    if (lang !== undefined) {
      setDetectedLocale(normalizeLocale(lang));
    } else if (typeof document !== 'undefined' && document.documentElement.lang) {
      setDetectedLocale(normalizeLocale(document.documentElement.lang));
    }
  }, [lang]);

  const locale = lang !== undefined ? normalizeLocale(lang) : detectedLocale;
  const copy = FOOTER_COPY[locale];
  const langQuery = locale === 'en' ? '?lang=en' : '';
  const year = new Date().getFullYear();

  const links: Array<{ label: string; href: string; external?: boolean }> = [
    { label: copy.about, href: `/about${langQuery}` },
    { label: copy.privacy, href: `/privacy${langQuery}` },
    { label: copy.contact, href: `/about${langQuery}#contact` },
    { label: copy.github, href: githubUrl, external: true },
  ];

  return (
    <footer className={`wdd-footer${className ? ` ${className}` : ''}`}>
      <div className="wdd-footer-inner">
        <nav className="wdd-footer-nav" aria-label={copy.navLabel}>
          {links.map((item, idx) => (
            <React.Fragment key={item.href}>
              {idx > 0 && (
                <span className="wdd-footer-sep" aria-hidden="true">
                  ·
                </span>
              )}
              <a
                href={item.href}
                className="wdd-footer-link"
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
              >
                {item.label}
              </a>
            </React.Fragment>
          ))}
        </nav>

        <p className="wdd-footer-copy">
          © <span suppressHydrationWarning>{year}</span> {brandName}. All rights reserved.
        </p>

        {note && <p className="wdd-footer-note">{note}</p>}
      </div>
    </footer>
  );
}
