import Pricing from '@/components/PricingSection'
import EnglishWrapper from '@/components/EnglishWrapper'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Compare Space Sign e-signature pricing — Individual, Lite, and Pro plans. Transparent costs, no hidden fees, and a free trial to start signing today.',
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

export default function PricingPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingStructuredData) }}
        />
        <Pricing />
      </main>
    </EnglishWrapper>
  )
}