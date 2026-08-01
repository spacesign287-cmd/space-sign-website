import PandaDocComparison from "@/components/PandaDocComparison";
import ComparisonSchema from "@/components/ComparisonSchema";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs PandaDoc 2026: Better, Cheaper Alternative with AI | Full Comparison',
  description: 'Compare Space Sign vs PandaDoc on pricing, AI capabilities, and ease of use. Discover a more affordable alternative with built-in AI. Free trial available.',
  keywords: 'space sign vs pandadoc, pandadoc alternative, pandadoc competitor, better than pandadoc, cheaper than pandadoc, pandadoc pricing comparison, switch from pandadoc, pandadoc vs space sign, ai esignature alternative, pandadoc replacement',
  openGraph: {
    title: 'Space Sign vs PandaDoc: Complete 2026 Comparison',
    description: 'Compare Space Sign vs PandaDoc on pricing, AI capabilities, and ease of use. Discover a more affordable alternative. Free trial available.',
    type: 'article',
    url: '/vs/pandadoc',
  },
  alternates: {
        canonical: '/vs/pandadoc',
        languages: {
            'en': 'https://space-sign.ai/vs/pandadoc',
            'de': 'https://space-sign.ai/de/vs/pandadoc',
            'ja': 'https://space-sign.ai/ja-jp/vs/pandadoc',
            'zh': 'https://space-sign.ai/chinese/vs/pandadoc',
            'x-default': 'https://space-sign.ai/vs/pandadoc',
        },
    },
};

const pandadocFaqs = [
  {
    question: 'How does SpaceSign compare to PandaDoc pricing?',
    answer: 'SpaceSign starts at $7/mo for individuals and $15/mo for the Pro plan with unlimited documents. PandaDoc charges $19/user/mo annually ($35/mo monthly) for Starter and $49/user/mo for Business — with a 46% markup for monthly billing.',
  },
  {
    question: 'What AI features does SpaceSign have that PandaDoc lacks?',
    answer: 'SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan. PandaDoc offers limited AI blocks only on premium plans, with basic AI capabilities locked behind higher tiers.',
  },
  {
    question: 'Does PandaDoc lock CRM integrations behind higher tiers?',
    answer: 'Yes. PandaDoc restricts basic CRM integrations to their Business plan ($49/user/mo). SpaceSign provides API access, webhook support, and integration-ready features on standard plans.',
  },
  {
    question: 'Is SpaceSign compliant with the same standards as PandaDoc?',
    answer: 'Yes. Both platforms support SOC 2 Type II and eIDAS compliance. SpaceSign also includes HIPAA compliance on all plans, while PandaDoc restricts HIPAA to Enterprise contracts only.',
  },
  {
    question: 'How do I migrate from PandaDoc to SpaceSign?',
    answer: 'Upload your existing PDF templates and contracts directly to SpaceSign. The process takes minutes. Contact our support team for guidance on large volume migrations.',
  },
  {
    question: 'Can I try SpaceSign before switching from PandaDoc?',
    answer: 'Yes. SpaceSign offers a free plan with 5 documents per month and no credit card required. Test all core features including AI contract analysis before committing.',
  },
];

export default function PandaDocVsPage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="PandaDoc"
        competitorUrl="https://www.pandadoc.com"
        pageUrl="/vs/pandadoc"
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
        faqs={pandadocFaqs}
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
      <main className="min-h-screen grid-pattern-bg">
        <PandaDocComparison />
      </main>
    </EnglishWrapper>
  );
}
