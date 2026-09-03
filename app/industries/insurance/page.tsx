import Insurance from '@/components/Insurance';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insurance eSignature & AI Document Signing',
  description:
    'SpaceSign eSignature software for insurance companies. Sign policy documents, claims forms, and client agreements with AI-powered review.',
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