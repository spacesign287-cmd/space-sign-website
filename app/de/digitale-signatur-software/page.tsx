import { Metadata } from 'next';
import GermanHeader from '@/components/german/Header';
import GermanFooter from '@/components/german/Footer';
import DigitalSignatureSoftware from '@/components/german/DigitalSignatureSoftware';

export const metadata: Metadata = {
    alternates: {
        canonical: '/de/digitale-signatur-software',
        languages: {
            'en': 'https://space-sign.ai/electronic-signature-software',
            'de': 'https://space-sign.ai/de/digitale-signatur-software',
            'ja': 'https://space-sign.ai/ja-jp/products/e-signature',
            'zh': 'https://space-sign.ai/chinese/products/e-signature',
            'x-default': 'https://space-sign.ai/electronic-signature-software',
        },
    },
  title: 'Beste Digitale Signatur-Software 2026 | KI-gestützt',
  description: 'Preisgekrönte digitale Signatur-Software mit KI-Vertragsanalyse. Signieren Sie rechtsgültig, erkennen Sie Risiken, integrieren Sie über 500 Apps. Kostenlose Testversion für Unternehmen aller Größen.',
  keywords: [
    // Primäres Keyword
    'digitale signatur software',
    'beste digitale signatur software',
    'digitale signatur software 2026',
    // Unterstützende Keywords
    'digitale signatur lösung',
    'digitale dokumenten signatur software',
    'elektronische signatur plattform',
    'KI-gestützte digitale signaturen',
    'business digitale signatur software',
    'sichere digitale signatur tools',
    'cloud-basierte digitale signaturen',
    // Long-tail Variationen
    'digitale signatur software für kleine unternehmen',
    'digitale signatur software bewertungen',
    'digitale signatur software vergleich',
    'rechtsgültige digitale signatur software',
    'enterprise digitale signatur software',
  ],
  openGraph: {
    title: 'Beste Digitale Signatur-Software 2026 | KI-gestützt',
    description: 'Preisgekrönte digitale Signatur-Software mit KI-Vertragsanalyse. Signieren Sie rechtsgültig, erkennen Sie Risiken, integrieren Sie über 500 Apps.',
    type: 'website',
    siteName: 'SpaceSign',
    locale: 'de_DE',
    images: [
      {
        url: '/images/digital-signature-software-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign Digitale Signatur-Software Plattform 2026',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Beste Digitale Signatur-Software 2026 | KI-gestützt',
    description: 'Preisgekrönte digitale Signatur-Software mit KI-Vertragsanalyse. Signieren Sie rechtsgültig, erkennen Sie Risiken, integrieren Sie über 500 Apps.',
    images: ['/images/digital-signature-software-twitter.jpg'],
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
      'max-snippet': 160,
    },
  },
  category: 'Digitale Signatur Software',
  classification: 'KI-gestützte Digitale Signatur und Dokumentenanalyse-Plattform',
};

// Erweiterte Schema-Auszeichnung für Digitale Signatur-Software
const digitalSignatureSchema = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'Product'],
  name: 'SpaceSign Digitale Signatur-Software',
  alternateName: 'SpaceSign KI Digitale Signaturen',
  description: 'Erstklassige digitale Signatur-Software mit KI-Vertragsanalyse, rechtlich bindenden elektronischen Signaturen und fortschrittlicher Dokumentenintelligenz für Unternehmen weltweit.',
  applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
  operatingSystem: 'Web-basiert, iOS, Android',
  softwareVersion: '2026.1',
  inLanguage: 'de',
  url: 'https://space-sign.ai/de/digitale-signatur-software',
  image: 'https://space-sign.ai/images/digital-signature-software-hero.jpg',
  screenshot: 'https://space-sign.ai/images/digital-signature-interface.png',
  downloadUrl: 'https://space-sign.ai/de/digitale-signatur-software',
  installUrl: 'https://sign.spaceaiapp.com/signup',
  author: {
    '@type': 'Organization',
    name: 'SpaceSign Inc.',
    url: 'https://space-sign.ai',
    logo: {
      '@type': 'ImageObject',
      url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
    },
  },
  featureList: [
    'KI-gestützte Vertragsanalyse',
    'Rechtlich bindende digitale Signaturen',
    'Fortschrittliche Dokumentenintelligenz',
    'Echtzeit-Risikoerkennung',
    'Klauselextraktion & -analyse',
    'Mobiles digitales Signieren',
    'Massenverarbeitung von Dokumenten',
    'Über 500 App-Integrationen',
    'Enterprise-Grade Sicherheit',
    'Compliance-Management',
    'Individuelle Branding-Optionen',
    'Fortschrittliches Analyse-Dashboard',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'EUR',
    priceValidUntil: '2026-12-31',
    availability: 'https://schema.org/InStock',
    url: 'https://space-sign.ai/de/pricing',
    description: 'Kostenlose Testversion mit Premium-Plänen zu wettbewerbsfähigen Preisen',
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
    name: 'SpaceSign Digitale Signatur-Software Bewertungen',
  },
};

export default function DigitalSignatureSoftwarePage() {
  return (
    <>
      <GermanHeader />
      <main className="min-h-screen grid-pattern-bg">
        {/* Erweiterte strukturierte Daten für digitale Signatur-Software */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(digitalSignatureSchema) }}
        />
        
        {/* Breadcrumb-Navigation für SEO */}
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
              <span className="text-purple-600 font-medium" itemProp="name">Digitale Signatur-Software</span>
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </nav>

        {/* Hauptinhalt */}
        <article role="main" aria-label="Beste Digitale Signatur-Software 2026">
          <DigitalSignatureSoftware />
        </article>
      </main>
      <GermanFooter />
    </>
  );
}
