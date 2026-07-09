import ENotarization from "@/components/german/eNotarization";
import GermanHeader from '@/components/german/Header';
import GermanFooter from '@/components/german/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/de/online-notar-dienste',
        languages: {
            'en': 'https://space-sign.ai/online-notary-services',
            'de': 'https://space-sign.ai/de/online-notar-dienste',
            'ja': 'https://space-sign.ai/ja-jp/products/e-notarization',
            'zh': 'https://space-sign.ai/chinese/products/e-notarization',
            'x-default': 'https://space-sign.ai/online-notary-services',
        },
    },
  title: 'Online Notar-Dienste & Digitale Fernbeglaubigung | SpaceSign',
  description: 'Sichere Online-Notar-Dienste mit KI-gestützter Dokumentenanalyse. Lassen Sie Dokumente 24/7 aus der Ferne beglaubigen mit RON-konformer elektronischer Beglaubigung. Lizenzierte Notare sofort verfügbar.',
  keywords: [
    // Primäre RON-Keywords
    'online notar dienste',
    'fernbeglaubigung online',
    'e-beglaubigung plattform',
    'digitale notar dienste', 
    'elektronische beglaubigung',
    // Funktionsorientierte Keywords
    '24/7 online notar',
    'sichere online beglaubigung',
    'mobile notar dienste',
    'video notar dienste',
    'sofortige online beglaubigung',
    // Dokumentenspezifische Keywords
    'vollmacht beglaubigung',
    'immobilien dokumente beglaubigung',
    'eidesstattliche erklärung online beglaubigen',
    'rechtsdokumente beglaubigung',
    'dokumente online beglaubigen',
    // Business & Compliance
    'RON konforme beglaubigung',
    'geschäftsdokumente beglaubigung',
    'online notar für unternehmen',
    'SpaceSign online notar',
    'KI beglaubigungsplattform',
  ],
  openGraph: {
    title: 'Online Notar-Dienste & Digitale Fernbeglaubigung | SpaceSign',
    description: 'Sichere Online-Notar-Dienste mit KI-gestützter Dokumentenanalyse. Lassen Sie Dokumente 24/7 aus der Ferne beglaubigen mit lizenzierten Notaren.',
    type: 'website',
    siteName: 'SpaceSign',
    locale: 'de_DE',
    images: [
      {
        url: '/images/spacesign-notary-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign Online Notar-Dienste Plattform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Notar-Dienste & Digitale Fernbeglaubigung | SpaceSign',
    description: 'Sichere Online-Notar-Dienste mit KI-Dokumentenanalyse. Lizenzierte Notare 24/7 verfügbar.',
    images: ['/images/spacesign-notary-twitter.jpg'],
    creator: '@spacesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Online Notar-Dienste',
  classification: 'Remote Online Notarization (RON) Plattform mit KI-Dokumentenanalyse',
};

// Erweiterte JSON-LD strukturierte Daten für Online-Notar-Dienste
const structuredData = {
  '@context': 'https://schema.org',
  '@type': ['Service', 'ProfessionalService'],
  name: 'SpaceSign Online Notar-Dienste',
  alternateName: 'SpaceSign Fernbeglaubigung (RON)',
  description: 'KI-gestützte Online-Notar-Dienste mit digitaler Fernbeglaubigung, Dokumentenanalyse und 24/7 Verfügbarkeit lizenzierter Notare.',
  serviceType: 'Fernbeglaubigung (RON)',
  inLanguage: 'de',
  url: 'https://space-sign.ai/de/online-notar-dienste',
  image: 'https://space-sign.ai/images/spacesign-notary-hero.jpg',
  provider: {
    '@type': 'Organization',
    name: 'SpaceSign Inc.',
    url: 'https://space-sign.ai',
    logo: {
      '@type': 'ImageObject',
      url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
    },
  },
  areaServed: {
    '@type': 'Place',
    name: 'Deutschland, Österreich, Schweiz',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Online Notar-Dienste',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Dokumentenbeglaubigung',
          description: 'Sofortige Online-Beglaubigung für rechtliche Dokumente',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Vollmacht Beglaubigung',
          description: 'Beglaubigung von Vollmachtsdokumenten aus der Ferne',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Immobilien-Beglaubigung',
          description: 'Online-Beglaubigung für Immobilientransaktionen',
        },
      },
    ],
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '856',
    reviewCount: '742',
  },
};

export default function OnlineNotarDienstePage() {
  return (
    <>
      <GermanHeader />
      <main className="min-h-screen grid-pattern-bg">
        {/* Strukturierte Daten für SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        
        {/* Breadcrumb-Navigation */}
        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-6 pt-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600" itemScope itemType="https://schema.org/BreadcrumbList">
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <a href="/de" className="hover:text-purple-600 transition-colors" itemProp="item">
                <span itemProp="name">Startseite</span>
              </a>
              <meta itemProp="position" content="1" />
            </li>
            <li>
              <span className="mx-2">/</span>
            </li>
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <span className="text-purple-600 font-medium" itemProp="name">Online Notar-Dienste</span>
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </nav>

        {/* Hauptinhalt */}
        <article role="main" aria-label="Online Notar-Dienste & Fernbeglaubigung">
          <ENotarization />
        </article>
      </main>
      <GermanFooter />
    </>
  );
}
