import PandaDocAlternative from '@/components/PandaDocAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PandaDoc Alternative 2026: Save 50-77% with AI-Powered SpaceSign',
  description: 'Looking for a PandaDoc alternative? SpaceSign offers AI contract intelligence, transparent pricing from $7/mo, and no hidden fees. Save 50-77% vs PandaDoc. Free plan available.',
  keywords: [
    'pandadoc alternative',
    'pandadoc vs',
    'switch from pandadoc',
    'pandadoc alternative free',
    'cheaper than pandadoc',
    'pandadoc competitor',
    'better than pandadoc',
    'pandadoc pricing comparison',
    'pandadoc replacement',
  ],
  openGraph: {
    title: 'PandaDoc Alternative 2026: Save 50-77% with AI-Powered SpaceSign',
    description: 'Looking for a PandaDoc alternative? SpaceSign offers AI contract intelligence, transparent pricing from $7/mo, and no hidden fees.',
    type: 'article',
    url: '/alternatives/pandadoc',
  },
  alternates: {
    canonical: '/alternatives/pandadoc',
    languages: {
      'en': 'https://space-sign.ai/alternatives/pandadoc',
      'de': 'https://space-sign.ai/de/alternatives/pandadoc',
      'ja': 'https://space-sign.ai/ja-jp/alternatives/pandadoc',
      'zh': 'https://space-sign.ai/chinese/alternatives/pandadoc',
      'x-default': 'https://space-sign.ai/alternatives/pandadoc',
    },
  },
};

const pandadocAlternativeFaqs = [
  { question: 'Why switch from PandaDoc to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) on every plan at a fraction of PandaDoc pricing. No 46% monthly billing markup, no CRM integrations locked behind expensive tiers, and a generous free plan.' },
  { question: 'How much can I save by switching from PandaDoc?', answer: 'Teams typically save 50-77% when switching. PandaDoc Starter costs $19/user/mo (annual) or $35/mo (monthly). SpaceSign Pro costs $15/mo with unlimited documents, no per-user fees, and no hidden costs.' },
  { question: 'Can I migrate my PandaDoc templates to SpaceSign?', answer: 'Yes. Download your templates as PDFs from PandaDoc and upload them to SpaceSign. AI auto-detects signature fields. Most teams complete migration in under an hour.' },
  { question: 'Does SpaceSign have the same CRM integrations as PandaDoc?', answer: 'SpaceSign provides API access, webhook support, and integration-ready features on all paid plans. PandaDoc locks basic CRM integrations (HubSpot, Salesforce) behind their $49/user/mo Business plan.' },
  { question: 'Is SpaceSign as secure as PandaDoc?', answer: 'Yes. SpaceSign maintains eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II compliance. Both platforms offer enterprise-grade security, but SpaceSign also provides self-hosting options for data sovereignty.' },
  { question: 'Can I try SpaceSign before canceling PandaDoc?', answer: 'Yes. SpaceSign offers a free plan with 5 documents per month — no credit card required. Test all features including AI contract analysis before making the switch.' },
];

export default function PandaDocAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="PandaDoc"
        competitorUrl="https://www.pandadoc.com"
        pageUrl="/alternatives/pandadoc"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Individual plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '19', priceCurrency: 'USD', description: 'Starter plan - Annual billing per user' },
          { price: '35', priceCurrency: 'USD', description: 'Starter plan - Monthly billing per user' },
          { price: '49', priceCurrency: 'USD', description: 'Business plan - Annual billing per user' },
        ]}
        faqs={pandadocAlternativeFaqs}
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
        ]}
      />
      <Script
        id="pandadoc-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: pandadocAlternativeFaqs.map((faq) => ({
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
          <PandaDocAlternative />
        </div>
      </main>
    </EnglishWrapper>
  );
}
