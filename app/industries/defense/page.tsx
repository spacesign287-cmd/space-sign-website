import Defense from '@/components/Defense';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Defense eSignature & Secure Document Signing',
  description:
    "SpaceSign eSignature platform for defense contractors. Sign FAR/DFARS-compliant documents, classified agreements, and vendor contracts securely.",
  alternates: {
        canonical: '/industries/defense',
        languages: {
            'en': 'https://space-sign.ai/industries/defense',
            'de': 'https://space-sign.ai/de/industries/defense',
            'ja': 'https://space-sign.ai/ja-jp/industries/defense',
            'zh': 'https://space-sign.ai/chinese/industries/defense',
            'x-default': 'https://space-sign.ai/industries/defense',
        },
    },
};

export default function DefensePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Defense />
      </main>
    </EnglishWrapper>
  );
}
