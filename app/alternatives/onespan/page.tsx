import OneSpanAlternative from '@/components/OneSpanAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OneSpan Alternative 2026: AI-Powered E-Signatures | SpaceSign',
  description: 'Looking for a OneSpan alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and transparent pricing. Enterprise features without enterprise complexity.',
  keywords: [
    'onespan alternative',
    'onespan vs',
    'switch from onespan',
    'onespan alternative free',
    'cheaper than onespan',
    'onespan competitor',
    'better than onespan',
    'onespan pricing comparison',
  ],
  openGraph: {
    title: 'OneSpan Alternative 2026: AI-Powered E-Signatures | SpaceSign',
    description: 'Looking for a OneSpan alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and transparent pricing.',
    type: 'article',
    url: '/alternatives/onespan',
  },
  alternates: {
    canonical: '/alternatives/onespan',
    languages: {
      'en': 'https://space-sign.ai/alternatives/onespan',
      'de': 'https://space-sign.ai/de/alternatives/onespan',
      'ja': 'https://space-sign.ai/ja-jp/alternatives/onespan',
      'zh': 'https://space-sign.ai/chinese/alternatives/onespan',
      'x-default': 'https://space-sign.ai/alternatives/onespan',
    },
  },
};

const oneSpanAlternativeFaqs = [
  { question: 'Why switch from OneSpan to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that OneSpan either lacks or charges enterprise add-on prices for. You also get HIPAA and SOC 2 compliance, self-hosting options, and enterprise features at a fraction of OneSpan\'s cost.' },
  { question: 'Does OneSpan have AI features?', answer: 'OneSpan offers limited AI as an enterprise add-on at significant extra cost. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'How much does SpaceSign cost vs OneSpan?', answer: 'SpaceSign Starter is $7/mo and Pro is $15/mo with transparent pricing. OneSpan requires custom enterprise quotes that typically cost 5-10x more. SpaceSign includes AI features and compliance that OneSpan charges extra for.' },
  { question: 'Is OneSpan more secure than SpaceSign?', answer: 'Both platforms maintain SOC 2 Type II and eIDAS compliance. SpaceSign also offers HIPAA compliance on all plans and self-hosting for data sovereignty — features OneSpan restricts to expensive enterprise tiers.' },
  { question: 'Can I migrate my OneSpan documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from OneSpan and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour — compared to OneSpan\'s weeks-long implementation.' },
  { question: 'Is SpaceSign suitable for enterprise use?', answer: 'Yes. SpaceSign offers enterprise-grade features including self-hosting, HIPAA/SOC 2 compliance, role-based permissions, and API access — all at transparent, affordable pricing without the complexity of OneSpan.' },
];

export default function OneSpanAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="OneSpan"
        competitorUrl="https://www.onespan.com"
        pageUrl="/alternatives/onespan"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Starter plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '0', priceCurrency: 'USD', description: 'No free plan' },
          { price: '50', priceCurrency: 'USD', description: 'Custom enterprise quote (estimated)' },
          { price: '100', priceCurrency: 'USD', description: 'Enterprise Plus (estimated)' },
        ]}
        faqs={oneSpanAlternativeFaqs}
        features={[
          'AI Document Chat',
          'AI Risk Detection',
          'AI Contract Analysis',
          'Conversational AI Assistant',
          'E-Signature',
          'E-Notarization',
          'Templates',
          'Bulk Send',
          'Custom Branding',
          'HIPAA Compliance',
          'SOC 2 Type II',
          'eIDAS Compliance',
          'Free Plan',
          'Transparent Pricing',
          'No Hidden Fees',
          'Self-Hosting',
        ]}
      />
      <Script
        id="onespan-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: oneSpanAlternativeFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />
      <main className="min-h-screen grid-pattern-bg pt-24 pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <OneSpanAlternative />
        </div>
      </main>
    </EnglishWrapper>
  );
}
