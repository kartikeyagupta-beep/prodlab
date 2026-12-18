import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter-tight';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif';
import './globals.css';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { RevealOnScroll } from '@/components/Reveal';
import { JsonLd } from '@/components/JsonLd';
import { AccountProvider } from '@/lib/account';
import { SITE_NAME, SITE_TAGLINE, SITE_URL, organizationLd } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: product management practice, free to start`, template: `%s | ${SITE_NAME}` },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME
};

export const viewport: Viewport = { themeColor: '#F7F7F3', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <AccountProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </AccountProvider>
        <RevealOnScroll />
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
