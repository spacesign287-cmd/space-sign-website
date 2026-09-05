import ENotarization from "@/components/eNotarization";
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Online Notary Services & Remote Digital Notarization',
  description: 'Secure online notary services with AI-powered document analysis. Notarize documents remotely 24/7 — RON-compliant, licensed notaries ready. Free trial.',
  keywords: [
    // Primary RON keywords
    'online notary services',
    'remote online notarization',
    'e-notarization platform',
    'digital notary services', 
    'electronic notarization',
    // Feature-focused keywords
    '24/7 online notary',
    'secure online notarization',
    'mobile notary services',
    'video notary services',
    'instant online notarization',
    // Document-specific keywords
    'power of attorney notarization',
    'real estate document notarization',
    'affidavit notarization online',
    'legal document notarization',
    'notarize documents online',
    // Business & compliance
    'RON compliant notarization',
    'business document notarization',
    'online notary for businesses',
    'SpaceSign online notary',
    'AI notarization platform',
  ],
  openGraph: {
    title: 'Online Notary Services & Remote Digital Notarization',
    description: 'Secure online notary services with AI-powered document analysis. Get documents notarized remotely 24/7 with licensed notaries.',
    type: 'website',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/spacesign-notary-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign Online Notary Services Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Notary Services & Remote Digital Notarization',
    description: 'Secure online notary services with AI document analysis. Licensed notaries available 24/7.',
    images: ['/images/spacesign-notary-twitter.jpg'],
    creator: '@spacesign',
  },
  alternates: {
        canonical: '/online-notary-services',
        languages: {
            'en': 'https://space-sign.ai/online-notary-services',
            'de': 'https://space-sign.ai/de/online-notar-dienste',
            'ja': 'https://space-sign.ai/ja-jp/products/e-notarization',
            'zh': 'https://space-sign.ai/chinese/products/e-notarization',
            'x-default': 'https://space-sign.ai/online-notary-services',
        },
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
  category: 'Online Notary Services',
  classification: 'Remote Online Notarization (RON) Platform with AI Document Analysis',
  other: {
    'product:availability': 'in_stock',
    'service:type': 'remote_online_notarization',
    'service:hours': '24/7',
  },
};

// Enhanced JSON-LD structured data for online notary services
const structuredData = {
  '@context': 'https://schema.org',
  '@type': ['Service', 'ProfessionalService', 'LocalBusiness'],
  name: 'SpaceSign Online Notary Services',
  alternateName: 'SpaceSign Remote Online Notarization (RON)',
  description: 'AI-powered online notary services with remote digital notarization, document analysis, and 24/7 licensed notary availability.',
  serviceType: 'Online Notarization',
  url: 'https://space-sign.ai/online-notary-services',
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
    '@type': 'Country',
    name: 'United States',
  },
  availableChannel: {
    '@type': 'ServiceChannel',
    serviceUrl: 'https://space-sign.ai/online-notary-services',
    serviceName: 'Online Notary Platform',
    availableLanguage: 'English',
  },
  hoursAvailable: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday', 
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  serviceOutput: [
    'Notarized Legal Documents',
    'Electronic Notary Certificates',
    'Digital Audit Trails',
    'RON Compliant Documentation',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Online Notary Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Single Document Notarization',
          description: 'Get any single document notarized online with a licensed notary',
        },
        price: '25',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Business Document Notarization',
          description: 'Bulk notarization services for business and legal documents',
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: 'Contact for pricing',
        },
        availability: 'https://schema.org/InStock',
      },
    ],
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '127',
    reviewCount: '98',
  },
  review: [
    {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
      author: {
        '@type': 'Person',
        name: 'Michael Chen',
      },
      reviewBody: 'The AI document analysis helped catch potential issues before notarization. Much faster than traditional notary services.',
    },
  ],
  mainEntity: {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is remote online notarization (RON)?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Remote online notarization (RON) allows you to get documents notarized online through video chat with a licensed notary, eliminating the need for in-person meetings.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are online notarizations legally binding?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, online notarizations are legally binding and accepted in all 50 states. SpaceSign RON services comply with state regulations and provide tamper-evident digital records.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does SpaceSign AI enhance the notarization process?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'SpaceSign AI analyzes documents before notarization to detect potential issues, extract key information, and ensure all required elements are present, reducing errors and delays.',
        },
      },
    ],
  },
};

export default function OnlineNotaryServicesPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        {/* Enhanced structured data for online notary services */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BreadcrumbSchema items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Online Notary Services', url: 'https://space-sign.ai/online-notary-services' },
        ]} />
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-6 pt-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <a href="/" className="hover:text-purple-600 transition-colors">
                Home
              </a>
            </li>
            <li>
              <span className="mx-2">/</span>
            </li>
            <li>
              <span className="text-purple-600 font-medium">Online Notary Services</span>
            </li>
          </ol>
        </nav>

        {/* Main Content */}
        <article role="main" aria-label="Online Notary Services with AI Document Analysis">
          <ENotarization />
        </article>
      </main>
    </EnglishWrapper>
  );
}