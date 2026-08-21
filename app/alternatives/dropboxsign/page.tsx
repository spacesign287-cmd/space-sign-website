import DropboxSignAlternative from '@/components/DropboxSignAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dropbox Sign Alternative 2026: AI-Powered E-Signatures | SpaceSign',
  description: 'Looking for a Dropbox Sign alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and lower pricing. No Dropbox subscription required.',
  keywords: [
    'dropbox sign alternative',
    'dropbox sign vs',
    'switch from dropbox sign',
    'dropbox sign alternative free',
    'cheaper than dropbox sign',
    'dropbox sign competitor',
    'better than dropbox sign',
    'dropbox sign pricing comparison',
  ],
  openGraph: {
    title: 'Dropbox Sign Alternative 2026: AI-Powered E-Signatures | SpaceSign',
    description: 'Looking for a Dropbox Sign alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and lower pricing.',
    type: 'article',
    url: '/alternatives/dropboxsign',
  },
  alternates: {
    canonical: '/alternatives/dropboxsign',
    languages: {
      'en': 'https://space-sign.ai/alternatives/dropboxsign',
      'de': 'https://space-sign.ai/de/alternatives/dropboxsign',
      'ja': 'https://space-sign.ai/ja-jp/alternatives/dropboxsign',
      'zh': 'https://space-sign.ai/chinese/alternatives/dropboxsign',
      'x-default': 'https://space-sign.ai/alternatives/dropboxsign',
    },
  },
};

const dropboxSignAlternativeFaqs = [
  { question: 'Why switch from Dropbox Sign to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that Dropbox Sign lacks entirely. You also get HIPAA and SOC 2 compliance, self-hosting options, and enterprise features at a significantly lower price — no Dropbox subscription required.' },
  { question: 'Does Dropbox Sign have AI features?', answer: 'No. Dropbox Sign is a basic e-signature platform without AI capabilities. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'Do I need a Dropbox account to use Dropbox Sign?', answer: 'Yes, Dropbox Sign is part of the Dropbox ecosystem. SpaceSign works independently — no bundled storage fees or platform lock-in required.' },
  { question: 'How much does SpaceSign cost vs Dropbox Sign?', answer: 'SpaceSign Starter is $7/mo vs Dropbox Sign $20/mo. SpaceSign Pro is $15/mo vs Dropbox Sign $30/mo. SpaceSign includes AI features and enterprise compliance that Dropbox Sign charges extra for or does not offer.' },
  { question: 'Is SpaceSign compliant with the same regulations as Dropbox Sign?', answer: 'SpaceSign exceeds Dropbox Sign compliance. We maintain eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II. Dropbox Sign only supports basic ESIGN/UETA/eIDAS compliance.' },
  { question: 'Can I migrate my Dropbox Sign documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from Dropbox Sign and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour.' },
];

export default function DropboxSignAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="Dropbox Sign"
        competitorUrl="https://sign.dropbox.com"
        pageUrl="/alternatives/dropboxsign"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Starter plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 3 documents/month' },
          { price: '20', priceCurrency: 'USD', description: 'Essentials plan - Annual billing' },
          { price: '30', priceCurrency: 'USD', description: 'Business plan - Annual billing' },
        ]}
        faqs={dropboxSignAlternativeFaqs}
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
        id="dropboxsign-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: dropboxSignAlternativeFaqs.map((faq) => ({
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
          <DropboxSignAlternative />
        </div>
      </main>
    </EnglishWrapper>
  );
}
