import ESignature from "@/components/eSignature";
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Electronic Signature Software with AI Contract Analysis',
  description: 'Leading electronic signature software with AI contract intelligence. Secure, legally binding e-signatures with document chat and risk detection. Try free.',
  keywords: [
    // Primary e-signature keywords
    'electronic signature software',
    'digital signature solution', 
    'e-signature platform',
    'online document signing',
    'electronic document signing',
    // Feature-focused keywords
    'secure electronic signatures',
    'legally binding e-signatures',
    'electronic signature API',
    'bulk electronic signature',
    'mobile electronic signature',
    // Business keywords
    'electronic signature for business',
    'enterprise e-signature solution',
    'electronic signature compliance',
    'electronic signature workflow',
    'electronic signature integration',
    // AI competitive advantage
    'AI-powered electronic signature',
    'contract analysis with e-signature',
    'intelligent document signing',
    'electronic signature with document chat',
    'SpaceSign electronic signature',
  ],
  openGraph: {
    title: 'Electronic Signature Software with AI Contract Analysis',
    description: 'Leading electronic signature software with AI-powered contract intelligence. Secure, legally binding e-signatures with document chat and risk detection.',
    type: 'website',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/spacesign-esignature-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign Electronic Signature Software with AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Electronic Signature Software with AI Contract Analysis',
    description: 'Leading electronic signature software with AI-powered contract intelligence. Secure, legally binding e-signatures.',
    images: ['/images/spacesign-esignature-twitter.jpg'],
    creator: '@spacesign',
  },
  alternates: {
        canonical: '/electronic-signature-software',
        languages: {
            'en': 'https://space-sign.ai/electronic-signature-software',
            'de': 'https://space-sign.ai/de/elektronische-signatur-software',
            'ja': 'https://space-sign.ai/ja-jp/products/e-signature',
            'zh': 'https://space-sign.ai/chinese/products/e-signature',
            'x-default': 'https://space-sign.ai/electronic-signature-software',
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
  category: 'Electronic Signature Software',
  classification: 'AI-Powered Electronic Signature and Contract Analysis Platform',
  other: {
    'product:price:amount': '0',
    'product:price:currency': 'USD',
    'product:availability': 'in_stock',
  },
};

// Enhanced JSON-LD structured data for e-signature software
const structuredData = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'Product'],
  name: 'SpaceSign Electronic Signature Software',
  alternateName: 'SpaceSign E-Signature Platform',
  description: 'AI-powered electronic signature software with contract analysis, document chat, and secure digital signing capabilities.',
  applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
  operatingSystem: 'Web-based',
  softwareVersion: '2025.12',
  url: 'https://space-sign.ai/electronic-signature-software',
  image: 'https://space-sign.ai/images/spacesign-esignature-hero.jpg',
  screenshot: 'https://space-sign.ai/images/spacesign-esignature-interface.jpg',
  author: {
    '@type': 'Organization',
    name: 'SpaceSign Inc.',
    url: 'https://space-sign.ai',
  },
  publisher: {
    '@type': 'Organization',
    name: 'SpaceSign Inc.',
    logo: {
      '@type': 'ImageObject',
      url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
    },
  },
  featureList: [
    'AI-Powered Contract Analysis',
    'Secure Electronic Signatures',
    'Document Chat & Intelligence',
    'Real-time Risk Detection',
    'Clause Extraction & Insights',
    'Mobile-Friendly Signing',
    'Bulk Document Signing',
    'API Integration',
    'HIPAA & SOC 2 Compliance',
    'Multi-language Support',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    priceValidUntil: '2025-12-31',
    availability: 'https://schema.org/InStock',
    url: 'https://space-sign.ai/pricing',
    description: 'Free trial with premium plans available',
    seller: {
      '@type': 'Organization',
      name: 'SpaceSign Inc.',
    },
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '185',
    reviewCount: '156',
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
        name: 'Sarah Johnson',
      },
      reviewBody: 'The AI contract analysis feature saved us hours of manual review. Best e-signature platform we\'ve used.',
    },
  ],
  mainEntity: {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What makes SpaceSign different from other electronic signature software?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'SpaceSign combines AI-powered contract analysis with electronic signatures, offering document chat, risk detection, and clause extraction in addition to secure digital signing.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are SpaceSign electronic signatures legally binding?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, SpaceSign electronic signatures are legally binding and compliant with eIDAS, ESIGN Act, and UETA regulations worldwide.',
        },
      },
      {
        '@type': 'Question', 
        name: 'Can I integrate SpaceSign with my existing business tools?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, SpaceSign offers API integration and connects with popular CRM, document management, and business workflow tools.',
        },
      },
    ],
  },
};

export default function ElectronicSignatureSoftwarePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        {/* Enhanced structured data for e-signature software */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BreadcrumbSchema items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Electronic Signature Software', url: 'https://space-sign.ai/electronic-signature-software' },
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
              <span className="text-purple-600 font-medium">Electronic Signature Software</span>
            </li>
          </ol>
        </nav>

        {/* Main Content */}
        <article role="main" aria-label="Electronic Signature Software with AI">
          <ESignature />
        </article>
      </main>
    </EnglishWrapper>
  );
}