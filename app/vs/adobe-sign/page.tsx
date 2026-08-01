import AdobeSignComparison from "@/components/AdobeSignComparison";
import ComparisonSchema from "@/components/ComparisonSchema";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs Adobe Sign 2026: Better, Cheaper Alternative with AI | Full Comparison',
  description: 'Compare Space Sign vs Adobe Sign on pricing, AI, and security features. See why teams are choosing our smarter, more affordable alternative. Free trial available.',
  keywords: 'space sign vs adobe sign, adobe sign alternative, adobe acrobat sign competitor, better than adobe sign, cheaper than adobe sign, adobe sign pricing comparison, switch from adobe sign, adobe sign vs space sign, ai esignature alternative, adobe sign replacement',
  openGraph: {
    title: 'Space Sign vs Adobe Sign: Complete 2026 Comparison',
    description: 'Compare Space Sign vs Adobe Sign on pricing, AI, and security features. See why teams are choosing a smarter alternative. Free trial available.',
    type: 'article',
    url: '/vs/adobe-sign',
  },
  alternates: {
        canonical: '/vs/adobe-sign',
        languages: {
            'en': 'https://space-sign.ai/vs/adobe-sign',
            'de': 'https://space-sign.ai/de/vs/adobe-sign',
            'ja': 'https://space-sign.ai/ja-jp/vs/adobe-sign',
            'zh': 'https://space-sign.ai/chinese/vs/adobe-sign',
            'x-default': 'https://space-sign.ai/vs/adobe-sign',
        },
    },
};

const adobeSignFaqs = [
  {
    question: 'How does SpaceSign compare to Adobe Acrobat Sign pricing?',
    answer: 'SpaceSign starts at $7/mo for individuals and $15/mo for Pro with unlimited documents. Adobe Sign requires a 2-license minimum starting at $14.99-$16.99/user/mo, with Pro plans at $19.99-$23.99/user/mo. Adobe also charges $4.99/mo per user for AI features.',
  },
  {
    question: 'What AI features does SpaceSign have that Adobe Sign lacks?',
    answer: 'SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost. Adobe Sign charges a separate $4.99/mo per user add-on for their AI Assistant, and advanced AI features are limited.',
  },
  {
    question: 'Does Adobe Sign require a 2-license minimum?',
    answer: 'Yes. Adobe Acrobat Sign standard team plans require a minimum of 2 licenses. SpaceSign has no minimum — you can start with a single user on any plan.',
  },
  {
    question: 'Is SpaceSign compliant with the same standards as Adobe Sign?',
    answer: 'Yes. Both platforms support eIDAS, HIPAA, SOC 2 Type II, and ESIGN Act compliance. SpaceSign also offers self-hosting options for data sovereignty that Adobe does not provide.',
  },
  {
    question: 'How do I migrate from Adobe Sign to SpaceSign?',
    answer: 'Upload your existing PDF templates and contracts directly to SpaceSign. The process takes minutes. Contact our support team for guidance on large volume migrations.',
  },
  {
    question: 'Can I try SpaceSign before switching from Adobe Sign?',
    answer: 'Yes. SpaceSign offers a free plan with 5 documents per month and no credit card required. Test all core features including AI contract analysis before committing.',
  },
];

export default function AdobeSignVsPage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="Adobe Acrobat Sign"
        competitorUrl="https://www.adobe.com/acrobat/online/sign-pdf.html"
        pageUrl="/vs/adobe-sign"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Individual plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '14.99', priceCurrency: 'USD', description: 'Standard plan - Per user (2-license minimum)' },
          { price: '19.99', priceCurrency: 'USD', description: 'Pro plan - Per user' },
          { price: '23.99', priceCurrency: 'USD', description: 'Studio plan - Per user' },
        ]}
        faqs={adobeSignFaqs}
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
        <AdobeSignComparison />
      </main>
    </EnglishWrapper>
  );
}
