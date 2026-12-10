import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LeadDialogProvider } from '@/components/forms/LeadDialog';
import { Toaster } from '@/components/ui/toaster';
import { JsonLd } from '@/components/seo/JsonLd';
import { pagesMeta, company, siteUrl } from '@/content/site';
import { asset } from '@/lib/paths';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pagesMeta.home.title,
    template: '%s | Строят Крымчане',
  },
  description: pagesMeta.home.description,
  keywords: [
    'строительство домов Крым',
    'СИП-панельные дома',
    'каркасные дома Крым',
    'модульные дома',
    'дом под ключ Крым',
    'Строят Крымчане',
  ],
  authors: [{ name: company.name }],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: company.name,
    title: pagesMeta.home.title,
    description: pagesMeta.home.description,
    images: [{ url: asset('/images/hero-aframe.jpg'), width: 1440, height: 720, alt: company.tagline }],
  },
  twitter: {
    card: 'summary_large_image',
    title: company.name,
    description: pagesMeta.home.description,
    images: [asset('/images/hero-aframe.jpg')],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#292d2a',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col antialiased">
        {/* Критичные ресурсы первого экрана: постер героя и основные начертания шрифтов */}
        <link rel="preload" as="image" href={asset('/images/hero-poster.jpg')} fetchPriority="high" />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={asset('/fonts/manrope-normal-cyrillic.woff2')}
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={asset('/fonts/cormorant-normal-cyrillic.woff2')}
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href={asset('/fonts/cormorant-italic-cyrillic.woff2')}
          crossOrigin="anonymous"
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-ember focus:px-4 focus:py-2 focus:text-[#f2ede2]"
        >
          Перейти к содержимому
        </a>
        <LeadDialogProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Toaster />
          {/* Structured data: организация и сайт — невидимый SEO-слой */}
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: company.nameFull,
              url: siteUrl,
              telephone: company.phone,
              email: company.email,
              logo: asset('/logo.svg'),
              image: asset('/images/hero-aframe.jpg'),
              address: {
                '@type': 'PostalAddress',
                addressCountry: 'RU',
                addressRegion: 'Республика Крым',
              },
              areaServed: { '@type': 'Place', name: company.region },
              sameAs: company.socials.map((s) => s.href),
            }}
          />
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: company.name,
              url: siteUrl,
              inLanguage: 'ru-RU',
            }}
          />
        </LeadDialogProvider>
      </body>
    </html>
  );
}
