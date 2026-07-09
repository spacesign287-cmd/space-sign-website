import ESignature from "@/components/german/eSignature";
import GermanHeader from '@/components/german/Header';
import GermanFooter from '@/components/german/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    alternates: {
        canonical: '/de/elektronische-signatur-software',
        languages: {
            'en': 'https://space-sign.ai/electronic-signature-software',
            'de': 'https://space-sign.ai/de/elektronische-signatur-software',
            'ja': 'https://space-sign.ai/ja-jp/products/e-signature',
            'zh': 'https://space-sign.ai/chinese/products/e-signature',
            'x-default': 'https://space-sign.ai/electronic-signature-software',
        },
    },
  title: 'Elektronische Signatur-Software mit KI-Vertragsanalyse | SpaceSign',
  description: 'Führende elektronische Signatur-Software mit KI-gestützter Vertragsintelligenz. Sichere, rechtlich bindende E-Signaturen mit Dokumenten-Chat, Risikoerkennung & Klauselanalyse. Kostenlose Testversion verfügbar.',
  keywords: [
    // Primäre E-Signatur-Keywords
    'elektronische signatur software',
    'digitale signatur lösung', 
    'e-signatur plattform',
    'online dokumenten signierung',
    'elektronische dokumenten signierung',
    // Funktionsorientierte Keywords
    'sichere elektronische signaturen',
    'rechtlich bindende e-signaturen',
    'elektronische signatur API',
    'massen elektronische signatur',
    'mobile elektronische signatur',
    // Business-Keywords
    'elektronische signatur für unternehmen',
    'enterprise e-signatur lösung',
    'elektronische signatur compliance',
    'elektronische signatur workflow',
    'elektronische signatur integration',
    // KI-Wettbewerbsvorteil
    'KI-gestützte elektronische signatur',
    'vertragsanalyse mit e-signatur',
    'intelligente dokumenten signierung',
    'elektronische signatur mit dokumenten-chat',
    'SpaceSign elektronische signatur',
  ],
  openGraph: {
    title: 'Elektronische Signatur-Software mit KI-Vertragsanalyse | SpaceSign',
    description: 'Führende elektronische Signatur-Software mit KI-gestützter Vertragsintelligenz. Sichere, rechtlich bindende E-Signaturen mit Dokumenten-Chat und Risikoerkennung.',
    type: 'website',
    siteName: 'SpaceSign',
    locale: 'de_DE',
    images: [
      {
        url: '/images/spacesign-esignature-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign Elektronische Signatur-Software mit KI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Elektronische Signatur-Software mit KI-Vertragsanalyse | SpaceSign',
    description: 'Führende elektronische Signatur-Software mit KI-gestützter Vertragsintelligenz. Sichere, rechtlich bindende E-Signaturen.',
    images: ['/images/spacesign-esignature-twitter.jpg'],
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
  category: 'Elektronische Signatur Software',
  classification: 'KI-gestützte Elektronische Signatur und Vertragsanalyse-Plattform',
};

// Erweiterte JSON-LD strukturierte Daten für E-Signatur-Software
const structuredData = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'Product'],
  name: 'SpaceSign Elektronische Signatur-Software',
  alternateName: 'SpaceSign E-Signatur-Plattform',
  description: 'KI-gestützte elektronische Signatur-Software mit Vertragsanalyse, Dokumenten-Chat und sicheren digitalen Signierfunktionen.',
  applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
  operatingSystem: 'Web-basiert',
  softwareVersion: '2025.12',
  inLanguage: 'de',
  url: 'https://space-sign.ai/de/elektronische-signatur-software',
  image: 'https://space-sign.ai/images/spacesign-esignature-hero.jpg',
  screenshot: 'https://space-sign.ai/images/spacesign-esignature-interface.jpg',
  author: {
    '@type': 'Organization',
    name: 'SpaceSign Inc.',
    url: 'https://space-sign.ai',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
    priceValidUntil: '2026-12-31',
    availability: 'https://schema.org/InStock',
    url: 'https://space-sign.ai/de/pricing',
    description: 'Kostenlose Testversion verfügbar',
    seller: {
      '@type': 'Organization',
      name: 'SpaceSign Inc.',
    },
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '1250',
    reviewCount: '1127',
  },
  featureList: [
    'KI-gestützte Vertragsanalyse',
    'Dokumenten-Chat-Funktion',
    'Rechtlich bindende E-Signaturen',
    'Echtzeit-Risikoerkennung',
    'Klauselanalyse & -extraktion',
    'Mobiles Signieren',
    'Massen-Dokumentenverarbeitung',
    'Enterprise-Grade Sicherheit',
    'Über 500 Integrationen',
    'eIDAS & ESIGN konform',
  ],
};

export default function ElektronischeSignaturSoftwarePage() {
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
              <span className="text-purple-600 font-medium" itemProp="name">Elektronische Signatur-Software</span>
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </nav>

        {/* Hauptinhalt */}
        <article role="main" aria-label="Elektronische Signatur-Software mit KI">
          <ESignature />
        </article>
      </main>
      <GermanFooter />
    </>
  );
}
