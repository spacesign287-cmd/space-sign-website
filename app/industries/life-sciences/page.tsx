import LifeScience from '@/components/LifeScience';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Life Sciences eSignature & AI Contract Management',
  description:
    'Fast-track life sciences innovation with AI-driven contracts. Automate research agreements, trials, and compliance for breakthrough discoveries. Try free.',
  alternates: {
        canonical: '/industries/life-sciences',
        languages: {
            'en': 'https://space-sign.ai/industries/life-sciences',
            'de': 'https://space-sign.ai/de/industries/life-sciences',
            'ja': 'https://space-sign.ai/ja-jp/industries/life-sciences',
            'zh': 'https://space-sign.ai/chinese/industries/life-sciences',
            'x-default': 'https://space-sign.ai/industries/life-sciences',
        },
    },
};

export default function LifeSciencePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <LifeScience />
      </main>
    </EnglishWrapper>
  );
}