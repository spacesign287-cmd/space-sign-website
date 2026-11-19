import IroncladAlternative from '@/components/IroncladAlternative';
import ComparisonSchema from '@/components/ComparisonSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ironclad Alternative 2026: AI-Powered E-Signatures | SpaceSign',
  description: 'Looking for an Ironclad alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and transparent pricing. Enterprise AI without six-figure contracts.',
  keywords: [
    'ironclad alternative',
    'ironclad vs',
    'switch from ironclad',
    'ironclad alternative free',
    'cheaper than ironclad',
    'ironclad competitor',
    'better than ironclad',
    'ironclad pricing comparison',
  ],
  openGraph: {
    title: 'Ironclad Alternative 2026: AI-Powered E-Signatures | SpaceSign',
    description: 'Looking for an Ironclad alternative? SpaceSign offers AI contract intelligence, HIPAA/SOC 2 compliance, self-hosting, and transparent pricing.',
    type: 'article',
    url: '/alternatives/ironclad',
  },
  alternates: {
    canonical: '/alternatives/ironclad',
    languages: {
      'en': 'https://space-sign.ai/alternatives/ironclad',
      'x-default': 'https://space-sign.ai/alternatives/ironclad',
    },
  },
};

const ironcladAlternativeFaqs = [
  { question: 'Why switch from Ironclad to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that Ironclad restricts to expensive enterprise tiers. You get the same AI capabilities at a fraction of the cost, with HIPAA/SOC 2 compliance included on all plans.' },
  { question: 'Does Ironclad have AI features?', answer: 'Ironclad offers AI capabilities but only on enterprise tiers costing $50k+/year. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan starting at $7/mo.' },
  { question: 'How much does SpaceSign cost vs Ironclad?', answer: 'SpaceSign Starter is $7/mo and Pro is $15/mo with transparent pricing. Ironclad requires custom enterprise contracts typically starting at $50,000/year. SpaceSign saves teams 95%+ while delivering comparable AI features.' },
  { question: 'Is Ironclad better for contract lifecycle management?', answer: 'Ironclad is a dedicated CLM platform for complex enterprise workflows. SpaceSign is a signing platform with built-in AI contract intelligence. For teams that need signing + AI analysis without full CLM complexity, SpaceSign is the better choice.' },
  { question: 'Can I migrate my Ironclad documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from Ironclad and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour — compared to Ironclad\'s weeks-long implementation.' },
  { question: 'Is SpaceSign suitable for legal teams?', answer: 'Yes. SpaceSign includes AI contract analysis, clause extraction, and risk detection that legal teams need — all at transparent pricing. No six-figure commitments or months of implementation required.' },
];

export default function IroncladAlternativePage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="Ironclad"
        competitorUrl="https://www.ironcladapp.com"
        pageUrl="/alternatives/ironclad"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Starter plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '0', priceCurrency: 'USD', description: 'No free plan' },
          { price: '50000', priceCurrency: 'USD', description: 'Enterprise contract (estimated minimum)' },
          { price: '100000', priceCurrency: 'USD', description: 'Enterprise Plus (estimated)' },
        ]}
        faqs={ironcladAlternativeFaqs}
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
        id="ironclad-alternative-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: ironcladAlternativeFaqs.map((faq) => ({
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
          <IroncladAlternative />
          <div className="mt-12 rounded-2xl border border-purple-200/60 bg-white/80 p-6 text-center shadow-sm">
            <p className="text-gray-700">
              Want a feature-level breakdown? See the{' '}
              <a
                href="/vs/ironclad"
                className="font-semibold text-purple-700 underline underline-offset-2 hover:text-purple-800"
              >
                SpaceSign vs Ironclad contract analysis comparison
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </EnglishWrapper>
  );
}
