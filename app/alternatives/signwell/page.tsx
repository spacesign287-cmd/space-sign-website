import SignWellAlternative from '@/components/SignWellAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SignWell Alternative 2026: AI-Powered E-Signatures | SpaceSign',
  description: 'Looking for a SignWell alternative? SpaceSign offers AI contract analysis, HIPAA/SOC 2 compliance, self-hosting, and lower pricing. Free plan with 5 docs/mo.',
  keywords: [
    'signwell alternative',
    'signwell vs',
    'switch from signwell',
    'signwell alternative free',
    'cheaper than signwell',
    'signwell competitor',
    'better than signwell',
    'signwell pricing comparison',
  ],
  openGraph: {
    title: 'SignWell Alternative 2026: AI-Powered E-Signatures | SpaceSign',
    description: 'Looking for a SignWell alternative? SpaceSign offers AI contract analysis, HIPAA/SOC 2 compliance, self-hosting, and lower pricing.',
    type: 'article',
    url: '/alternatives/signwell',
  },
  alternates: {
    canonical: '/alternatives/signwell',
    languages: {
      'en': 'https://space-sign.ai/alternatives/signwell',
      'de': 'https://space-sign.ai/de/alternatives/signwell',
      'ja': 'https://space-sign.ai/ja-jp/alternatives/signwell',
      'zh': 'https://space-sign.ai/chinese/alternatives/signwell',
      'x-default': 'https://space-sign.ai/alternatives/signwell',
    },
  },
};

const signwellAlternativeFaqs = [
  { question: 'Why switch from SignWell to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that SignWell lacks entirely. You also get HIPAA and SOC 2 compliance, self-hosting options, and transparent pricing with no per-envelope fees.' },
  { question: 'Does SignWell have AI features?', answer: 'No. SignWell is a basic e-signature platform without AI capabilities. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'How much can I save by switching from SignWell?', answer: 'SpaceSign Starter costs $7/mo vs SignWell at $10/mo. SpaceSign Pro costs $15/mo with unlimited docs vs SignWell at $24/mo. Plus, SpaceSign has no per-envelope overage fees.' },
  { question: 'Is SpaceSign compliant with the same regulations as SignWell?', answer: 'SpaceSign exceeds SignWell compliance. We maintain eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II. SignWell only supports basic ESIGN/UETA compliance.' },
  { question: 'Can I migrate my SignWell documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from SignWell and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour.' },
  { question: 'Does SpaceSign offer a free plan like SignWell?', answer: 'Yes. SpaceSign offers a free plan with 5 documents per month (vs SignWell 3), full audit trails, AI features, and legal compliance. No credit card required.' },
];

export default function SignWellAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="SignWell"
        competitorUrl="https://www.signwell.com"
        pageUrl="/alternatives/signwell"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Starter plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 3 documents/month' },
          { price: '10', priceCurrency: 'USD', description: 'Essentials plan - Annual billing' },
          { price: '24', priceCurrency: 'USD', description: 'Business plan - Annual billing' },
        ]}
        faqs={signwellAlternativeFaqs}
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
        id="signwell-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: signwellAlternativeFaqs.map((faq) => ({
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
          <SignWellAlternative />
        </div>
      </main>
    </EnglishWrapper>
  );
}
