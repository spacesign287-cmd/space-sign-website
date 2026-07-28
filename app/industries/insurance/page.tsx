import Insurance from '@/components/Insurance';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insurance eSignature & AI Document Signing',
  description:
    'Transform insurance workflows with AI-powered agreements. Automate policies, claims, and compliance for faster and more secure operations. Try it free.',
  alternates: {
        canonical: '/industries/insurance',
        languages: {
            'en': 'https://space-sign.ai/industries/insurance',
            'de': 'https://space-sign.ai/de/industries/insurance',
            'ja': 'https://space-sign.ai/ja-jp/industries/insurance',
            'zh': 'https://space-sign.ai/chinese/industries/insurance',
            'x-default': 'https://space-sign.ai/industries/insurance',
        },
    },
};

export default function InsurancePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Insurance />
      </main>
    </EnglishWrapper>
  );
}