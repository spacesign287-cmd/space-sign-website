import BoldSignAlternative from '@/components/BoldSignAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BoldSign Alternative 2026: AI-Powered E-Signatures | SpaceSign',
  description: 'Looking for a BoldSign alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and lower pricing. Free plan with 5 docs/mo.',
  keywords: [
    'boldsign alternative',
    'boldsign vs',
    'switch from boldsign',
    'boldsign alternative free',
    'cheaper than boldsign',
    'boldsign competitor',
    'better than boldsign',
    'boldsign pricing comparison',
  ],
  openGraph: {
    title: 'BoldSign Alternative 2026: AI-Powered E-Signatures | SpaceSign',
    description: 'Looking for a BoldSign alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and lower pricing.',
    type: 'article',
    url: '/alternatives/boldsign',
  },
  alternates: {
    canonical: '/alternatives/boldsign',
    languages: {
      'en': 'https://space-sign.ai/alternatives/boldsign',
      'de': 'https://space-sign.ai/de/alternatives/boldsign',
      'ja': 'https://space-sign.ai/ja-jp/alternatives/boldsign',
      'zh': 'https://space-sign.ai/chinese/alternatives/boldsign',
      'x-default': 'https://space-sign.ai/alternatives/boldsign',
    },
  },
};

const boldsignAlternativeFaqs = [
  { question: 'Why switch from BoldSign to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that BoldSign lacks entirely. You also get HIPAA and SOC 2 compliance, self-hosting options, and enterprise features at a competitive price.' },
  { question: 'Does BoldSign have AI features?', answer: 'No. BoldSign is a basic e-signature platform without AI capabilities. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'BoldSign has a free unlimited plan — is SpaceSign better?', answer: 'BoldSign free offers unlimited sends but no AI, no HIPAA, no SOC 2, and limited features. SpaceSign free includes 5 docs/mo with AI features and full compliance. For most teams, SpaceSign paid plans offer better value.' },
  { question: 'How much does SpaceSign cost vs BoldSign?', answer: 'SpaceSign Starter is $7/mo vs BoldSign $10/mo. SpaceSign Pro is $15/mo vs BoldSign $20/mo. SpaceSign includes AI features and enterprise compliance that BoldSign charges extra for or does not offer.' },
  { question: 'Is SpaceSign compliant with the same regulations as BoldSign?', answer: 'SpaceSign exceeds BoldSign compliance. We maintain eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II. BoldSign only supports basic ESIGN/UETA/eIDAS compliance.' },
  { question: 'Can I migrate my BoldSign documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from BoldSign and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour.' },
];

export default function BoldSignAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="BoldSign"
        competitorUrl="https://www.boldsign.com"
        pageUrl="/alternatives/boldsign"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Starter plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - Unlimited sends' },
          { price: '10', priceCurrency: 'USD', description: 'Professional plan - Annual billing' },
          { price: '20', priceCurrency: 'USD', description: 'Business plan - Annual billing' },
        ]}
        faqs={boldsignAlternativeFaqs}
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
        id="boldsign-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: boldsignAlternativeFaqs.map((faq) => ({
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
          <BoldSignAlternative />
        </div>
      </main>
    </EnglishWrapper>
  );
}
