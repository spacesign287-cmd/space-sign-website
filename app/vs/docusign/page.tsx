import DocuSignComparison from "@/components/DocuSignComparison";
import ComparisonSchema from "@/components/ComparisonSchema";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs DocuSign 2026: Better, Cheaper Alternative with AI | Full Comparison',
  description: 'Compare Space Sign vs DocuSign on pricing, AI features, and security. See why teams are switching to our smarter, more affordable alternative. Free trial available.',
  keywords: 'space sign vs docusign, docusign alternative, docusign competitor, better than docusign, cheaper than docusign, docusign pricing comparison, switch from docusign, docusign vs space sign, ai esignature alternative, docusign replacement',
  openGraph: {
    title: 'Space Sign vs DocuSign: Complete 2026 Comparison',
    description: 'Compare Space Sign vs DocuSign on pricing, AI features, and security. See why teams are switching. Free trial available.',
    type: 'article',
    url: '/vs/docusign',
  },
  alternates: {
        canonical: '/vs/docusign',
        languages: {
            'en': 'https://space-sign.ai/vs/docusign',
            'de': 'https://space-sign.ai/de/vs/docusign',
            'ja': 'https://space-sign.ai/ja-jp/vs/docusign',
            'zh': 'https://space-sign.ai/chinese/vs/docusign',
            'x-default': 'https://space-sign.ai/vs/docusign',
        },
    },
};

const docusignFaqs = [
  {
    question: 'How does SpaceSign compare to DocuSign pricing?',
    answer: 'SpaceSign offers a free tier with 5 documents per month, an Individual plan at $7/mo, and a Pro plan at $15/mo with unlimited documents. DocuSign charges $10-$15/mo for single users with only 5 documents, scaling to $25-$65/user/mo for teams with overage fees of $3-$8 per envelope.',
  },
  {
    question: 'What AI features does SpaceSign have that DocuSign lacks?',
    answer: 'SpaceSign includes AI document chat, clause extraction, risk detection, contract analysis, and smart search on every plan at no extra cost. DocuSign locks AI features behind premium enterprise contracts or charges add-on fees.',
  },
  {
    question: 'Is SpaceSign as secure as DocuSign?',
    answer: 'Yes. SpaceSign maintains eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II compliance. Both platforms offer enterprise-grade security, but SpaceSign also provides self-hosting options for data sovereignty.',
  },
  {
    question: 'How do I migrate from DocuSign to SpaceSign?',
    answer: 'You can upload your existing PDF templates and contracts directly to SpaceSign. The process takes minutes — no complex migration project required. Contact our support team for guidance on large volume migrations.',
  },
  {
    question: 'Does SpaceSign charge overage fees like DocuSign?',
    answer: 'No. SpaceSign offers unlimited document sends on paid plans with zero overage fees. DocuSign charges $3-$8 per envelope over your plan limit, which can significantly increase costs for growing teams.',
  },
  {
    question: 'Can I try SpaceSign before switching from DocuSign?',
    answer: 'Yes. SpaceSign offers a free plan with 5 documents per month — no credit card required. You can test all core features including AI contract analysis before committing to a paid plan.',
  },
];

export default function DocuSignVsPage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="DocuSign"
        competitorUrl="https://www.docusign.com"
        pageUrl="/vs/docusign"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Individual plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '10', priceCurrency: 'USD', description: 'Personal plan - 5 documents/month' },
          { price: '25', priceCurrency: 'USD', description: 'Standard plan - Per user' },
          { price: '40', priceCurrency: 'USD', description: 'Business Pro plan - Per user' },
        ]}
        faqs={docusignFaqs}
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
        <DocuSignComparison />
      </main>
    </EnglishWrapper>
  );
}
