import Marine from '@/components/Marine';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marine eSignature & Document Signing',
  description:
    "SpaceSign eSignature platform for marine and shipping. Sign vessel documentation, port clearances, and cargo contracts with AI review.",
  alternates: {
        canonical: '/industries/marine',
        languages: {
            'en': 'https://space-sign.ai/industries/marine',
            'de': 'https://space-sign.ai/de/industries/marine',
            'ja': 'https://space-sign.ai/ja-jp/industries/marine',
            'zh': 'https://space-sign.ai/chinese/industries/marine',
            'x-default': 'https://space-sign.ai/industries/marine',
        },
    },
};

export default function MarinePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Marine />
      </main>
    </EnglishWrapper>
  );
}
