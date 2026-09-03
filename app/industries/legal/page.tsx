import Legal from '@/components/Legal';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legal eSignature & AI Contract Management',
  description:
    'SpaceSign eSignature platform for law firms. Sign client engagement letters, court filings, and contracts with AI-powered document review.',
  alternates: {
        canonical: '/industries/legal',
        languages: {
            'en': 'https://space-sign.ai/industries/legal',
            'de': 'https://space-sign.ai/de/industries/legal',
            'ja': 'https://space-sign.ai/ja-jp/industries/legal',
            'zh': 'https://space-sign.ai/chinese/industries/legal',
            'x-default': 'https://space-sign.ai/industries/legal',
        },
    },
};

export default function LegalPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Legal />
      </main>
    </EnglishWrapper>
  );
}