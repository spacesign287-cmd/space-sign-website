import AddoSignAlternative from '@/components/AddoSignAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AddoSign Alternative 2026: AI-Powered E-Signatures | SpaceSign',
  description: 'Looking for an AddoSign alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and lower pricing. No Dropbox subscription required.',
  keywords: [
    'addosign alternative',
    'addosign vs',
    'switch from addosign',
    'addosign alternative free',
    'cheaper than addosign',
    'addosign competitor',
    'better than addosign',
    'addosign pricing comparison',
  ],
  openGraph: {
    title: 'AddoSign Alternative 2026: AI-Powered E-Signatures | SpaceSign',
    description: 'Looking for an AddoSign alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and lower pricing.',
    type: 'article',
    url: '/alternatives/addosign',
  },
  alternates: {
    canonical: '/alternatives/addosign',
    languages: {
      'en': 'https://space-sign.ai/alternatives/addosign',
      'de': 'https://space-sign.ai/de/alternatives/addosign',
      'ja': 'https://space-sign.ai/ja-jp/alternatives/addosign',
      'zh': 'https://space-sign.ai/chinese/alternatives/addosign',
      'x-default': 'https://space-sign.ai/alternatives/addosign',
    },
  },
};

const addoSignAlternativeFaqs = [
  { question: 'Why switch from AddoSign to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that AddoSign lacks entirely. You also get HIPAA and SOC 2 compliance, self-hosting options, and enterprise features at a significantly lower price — no Dropbox subscription required.' },
  { question: 'Does AddoSign have AI features?', answer: 'No. AddoSign is a basic e-signature platform without AI capabilities. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'Do I need a Dropbox account to use AddoSign?', answer: 'Yes, AddoSign is part of the Dropbox ecosystem. SpaceSign works independently — no bundled storage fees or platform lock-in required.' },
  { question: 'How much does SpaceSign cost vs AddoSign?', answer: 'SpaceSign Starter is $7/mo with full features. AddoSign requires a Dropbox Business subscription at significantly higher cost. SpaceSign includes AI features and enterprise compliance that AddoSign does not offer.' },
  { question: 'Is SpaceSign compliant with the same regulations as AddoSign?', answer: 'SpaceSign exceeds AddoSign compliance. We maintain eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II. AddoSign only supports basic ESIGN/UETA/eIDAS compliance.' },
  { question: 'Can I migrate my AddoSign documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from AddoSign/Dropbox and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour.' },
];

export default function AddoSignAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="AddoSign"
        competitorUrl="https://addosign.com"
        pageUrl="/alternatives/addosign"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Starter plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Limited trial' },
          { price: '15', priceCurrency: 'USD', description: 'Dropbox Business Standard - Annual billing' },
          { price: '24', priceCurrency: 'USD', description: 'Dropbox Business Advanced - Annual billing' },
        ]}
        faqs={addoSignAlternativeFaqs}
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
        id="addosign-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: addoSignAlternativeFaqs.map((faq) => ({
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
          <AddoSignAlternative />
        </div>
      </main>
    </EnglishWrapper>
  );
}
