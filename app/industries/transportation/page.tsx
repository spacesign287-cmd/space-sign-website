import Transportation from '@/components/Transportation';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transportation eSignature Tool | SpaceSign',
  description:
    "SpaceSign eSignature software for transportation and logistics. Automate delivery approvals, compliance docs, and carrier contracts digitally.",
  alternates: {
        canonical: '/industries/transportation',
        languages: {
            'en': 'https://space-sign.ai/industries/transportation',
            'de': 'https://space-sign.ai/de/industries/transportation',
            'ja': 'https://space-sign.ai/ja-jp/industries/transportation',
            'zh': 'https://space-sign.ai/chinese/industries/transportation',
            'x-default': 'https://space-sign.ai/industries/transportation',
        },
    },
};

export default function TransportationPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Transportation />
      </main>
    </EnglishWrapper>
  );
}
