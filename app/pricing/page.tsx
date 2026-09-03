import Pricing from '@/components/PricingSection'
import EnglishWrapper from '@/components/EnglishWrapper'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'SpaceSign e-signature pricing: Individual ($7/mo), Lite ($10/mo), and Pro ($15/mo) plans. Compare features, document limits, and AI tools.',
  alternates: {
        canonical: '/pricing',
        languages: {
            'en': 'https://space-sign.ai/pricing',
            'de': 'https://space-sign.ai/de/pricing',
            'ja': 'https://space-sign.ai/ja-jp/pricing',
            'zh': 'https://space-sign.ai/chinese/pricing',
            'x-default': 'https://space-sign.ai/pricing',
        },
    },
}

const pricingStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'SpaceSign E-Signature Plans',
  description: 'Transparent e-signature pricing that scales with your business. No hidden fees.',
  url: 'https://space-sign.ai/pricing',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: 7,
    highPrice: 15,
    offerCount: 3,
    offers: [
      {
        '@type': 'Offer',
        name: 'Individual',
        description: 'For solo users and small projects with basic e-signature needs.',
        price: 7,
        priceCurrency: 'USD',
        priceValidUntil: '2026-12-31',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 7,
          priceCurrency: 'USD',
          unitText: 'MONTH',
          billingDuration: 1,
          billingStartMonth: 1,
        },
        availability: 'https://schema.org/InStock',
        url: 'https://space-sign.ai/pricing',
      },
      {
        '@type': 'Offer',
        name: 'Lite',
        description: 'Ideal for small teams needing to sign, collaborate, and manage documents.',
        price: 10,
        priceCurrency: 'USD',
        priceValidUntil: '2026-12-31',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 10,
          priceCurrency: 'USD',
          unitText: 'MONTH',
          billingDuration: 1,
          billingStartMonth: 1,
        },
        availability: 'https://schema.org/InStock',
        url: 'https://space-sign.ai/pricing',
      },
      {
        '@type': 'Offer',
        name: 'Pro',
        description: 'Best for growing businesses with advanced integration and automation needs.',
        price: 15,
        priceCurrency: 'USD',
        priceValidUntil: '2026-12-31',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 15,
          priceCurrency: 'USD',
          unitText: 'MONTH',
          billingDuration: 1,
          billingStartMonth: 1,
        },
        availability: 'https://schema.org/InStock',
        url: 'https://space-sign.ai/pricing',
      },
    ],
  },
}

const pricingFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does SpaceSign cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'SpaceSign offers three pricing tiers: Individual at $7/month for solo users, Lite at $10/month for small teams, and Pro at $15/month for growing businesses. All plans include a free trial with no hidden fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there a free trial for SpaceSign?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, SpaceSign offers a free trial for all plans. You can test the platform features including AI contract analysis, electronic signatures, and document management before committing to a subscription.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is included in the SpaceSign Pro plan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Pro plan at $15/month includes all Individual and Lite features plus advanced integrations, API access, webhook support, priority customer support, and dedicated account management for growing businesses.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I upgrade or downgrade my SpaceSign plan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, you can change your plan at any time. Upgrades take effect immediately with prorated billing, while downgrades apply at the start of your next billing cycle.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does SpaceSign charge per signature or per document?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No, SpaceSign does not charge per signature or per document. All plans include unlimited electronic signatures and document uploads, so you only pay a flat monthly fee based on your chosen plan.',
      },
    },
    {
      '@type': 'Question',
      name: 'What payment methods does SpaceSign accept?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'SpaceSign accepts all major credit cards including Visa, Mastercard, and American Express. Enterprise customers can also pay via invoice with NET-30 terms.',
      },
    },
  ],
}

export default function PricingPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingStructuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingFaqSchema) }}
        />
        <Pricing />
      </main>
    </EnglishWrapper>
  )
}