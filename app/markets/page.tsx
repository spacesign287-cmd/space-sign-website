import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import MarketingMarkets from '@/components/MarketingMarkets';
import { marketingMarketFaqs } from '@/data/marketing-market-faqs';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const PAGE_URL = 'https://space-sign.ai/markets';
const TITLE = 'Marketing e-Signature Software | SpaceSign';
const DESCRIPTION =
  'SpaceSign helps marketing teams sign influencer, agency, media, talent release, sponsorship, and vendor agreements faster with AI review, mobile signing, and audit-ready records.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'marketing e-signature software',
    'e-signature for marketing teams',
    'influencer contract e-signature',
    'creator agreement software',
    'agency SOW e-signature',
    'media insertion order signing',
    'talent release e-signature',
    'sponsorship agreement e-signature',
    'marketing contract automation',
    'digital signature for marketing',
  ],
  openGraph: {
    title: TITLE,
    description:
      'Execute creator, agency, media, sponsorship, and vendor agreements in minutes with AI review, mobile signing, and audit-ready records.',
    type: 'website',
    url: '/markets',
  },
  alternates: {
    canonical: '/markets',
    languages: {
      en: 'https://space-sign.ai/markets',
      'x-default': 'https://space-sign.ai/markets',
    },
  },
};

export default function MarketsPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'SpaceSign Marketing e-Signature Software',
    serviceType: 'Electronic signature software for marketing teams',
    provider: {
      '@type': 'Organization',
      name: 'SpaceSign',
      url: 'https://space-sign.ai',
    },
    areaServed: 'Worldwide',
    description:
      'Secure e-signatures for influencer and creator agreements, agency statements of work, media insertion orders, talent releases, sponsorship contracts, and campaign vendor terms.',
    url: PAGE_URL,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: marketingMarketFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Industries', url: 'https://space-sign.ai/industries' },
          { name: 'Marketing', url: PAGE_URL },
        ]}
      />
      <JsonLd id="markets-service-schema" data={serviceSchema} />
      <JsonLd id="markets-faq-schema" data={faqSchema} />
      <main className="min-h-screen bg-white">
        <MarketingMarkets />
      </main>
    </EnglishWrapper>
  );
}
