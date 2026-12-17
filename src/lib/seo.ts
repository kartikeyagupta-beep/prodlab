import type { Metadata } from 'next';

/**
 * The canonical address comes from NEXT_PUBLIC_CANONICAL_URL. Until the domain
 * is confirmed it is unset, and every page says noindex (see next.config.mjs
 * and robots.ts), so a preview address never gets into search results.
 */
export const CANONICAL_SET = !!process.env.NEXT_PUBLIC_CANONICAL_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_CANONICAL_URL || 'http://localhost:3000').replace(/\/$/, '');
export const SITE_NAME = 'Prodlab';
export const SITE_TAGLINE = 'Learn product management, solve real cases, build a portfolio and practise interviews, free to start';

export const abs = (path: string) => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export function pageMeta(opts: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: abs(opts.path) },
    openGraph: { title: opts.title, description: opts.description, url: abs(opts.path), siteName: SITE_NAME, type: 'website', locale: 'en_IN' },
    twitter: { card: 'summary', title: opts.title, description: opts.description },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {})
  };
}

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': abs('/#organization'),
    name: SITE_NAME,
    url: SITE_URL,
    logo: abs('/brand/icon-512.png'),
    description:
      'Prodlab is a product management practice platform: a free curated library, product cases set at real Indian startups, an AI interviewer for PM rounds, and tools to build a portfolio.',
    areaServed: { '@type': 'Country', name: 'India' }
  };
}

export function breadcrumbLd(items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) }))
  };
}

