import type { Metadata } from 'next';
import DigitalSignatureOnline from '@/components/DigitalSignatureOnline';
import EnglishWrapper from '@/components/EnglishWrapper';

export const metadata: Metadata = {
  title: 'Digital Signature Online — Create Free Digital Signatures | SpaceSign',
  description: 'Create digital signatures online for free. AI-powered signing, legally binding in 50+ countries, enterprise security. Start your free trial today.',
  keywords: [
    // primary
    'digital signature online',
    'create digital signature online',
    'digital signature online free',
    'digital sign online',
    // supporting
    'digital signature maker online',
    'electronic signature online',
    'sign documents online',
    'online digital signature tool',
    // long-tail
    'free digital signature online no credit card',
    'create digital signature online free no signup',
    'how to digital signature online',
    'legally binding digital signature online',
    // competitive
    'docusign alternative free',
    'best digital signature online platform 2026',
  ],
  openGraph: {
    title: 'Digital Signature Online — Create Free Digital Signatures | SpaceSign',
    description: 'Create digital signatures online for free. AI-powered signing, legally binding in 50+ countries, enterprise security.',
    type: 'website',
    url: '/digital-signature-online',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Signature Online — Create Free Digital Signatures | SpaceSign',
    description: 'Create digital signatures online for free. AI-powered signing, legally binding in 50+ countries.',
  },
  alternates: {
        canonical: '/digital-signature-online',
        languages: {
            'en': 'https://space-sign.ai/digital-signature-online',
            'de': 'https://space-sign.aiundefined',
            'ja': 'https://space-sign.aiundefined',
            'zh': 'https://space-sign.aiundefined',
            'x-default': 'https://space-sign.ai/digital-signature-online',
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
      'max-snippet': -1,
    },
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://space-sign.ai',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Digital Signature Online',
      item: 'https://space-sign.ai/digital-signature-online',
    },
  ],
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SpaceSign — Digital Signature Online',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'AI-powered digital signature online platform. Create legally binding signatures, detect contract risks, and integrate with 500+ apps.',
  url: 'https://space-sign.ai/digital-signature-online',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: 'Free plan available',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '1250',
  },
};

export default function DigitalSignatureOnlinePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <EnglishWrapper>
        <main className="min-h-screen grid-pattern-bg">
          {/* Breadcrumb */}
          <div className="container mx-auto max-w-7xl px-6 pt-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-sm text-gray-500">
                <li>
                  <a href="/" className="hover:text-purple-600 transition-colors">Home</a>
                </li>
                <li>
                  <span className="mx-2">/</span>
                </li>
                <li>
                  <span className="text-gray-900 font-medium">Digital Signature Online</span>
                </li>
              </ol>
            </nav>
          </div>
          <DigitalSignatureOnline />
        </main>
      </EnglishWrapper>
    </>
  );
}
