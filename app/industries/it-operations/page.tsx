import ITOperations from '@/components/ITOperations';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IT Operations eSignature & AI Contract Management',
  description:
    'SpaceSign eSignature software for IT operations. Sign vendor agreements, SLAs, and service contracts with AI-powered document review.',
  alternates: {
        canonical: '/industries/it-operations',
        languages: {
            'en': 'https://space-sign.ai/industries/it-operations',
            'de': 'https://space-sign.ai/de/industries/it-operations',
            'ja': 'https://space-sign.ai/ja-jp/industries/it-operations',
            'zh': 'https://space-sign.ai/chinese/industries/it-operations',
            'x-default': 'https://space-sign.ai/industries/it-operations',
        },
    },
};

export default function ITOperationsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <ITOperations />
      </main>
    </EnglishWrapper>
  );
}