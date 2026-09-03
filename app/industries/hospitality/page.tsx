import Hospitality from '@/components/Hospitality';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hospitality eSignature & AI Document Signing',
  description:
    "SpaceSign eSignature software for hotels and hospitality. Sign vendor contracts, guest agreements, and compliance documents digitally.",
  alternates: {
        canonical: '/industries/hospitality',
        languages: {
            'en': 'https://space-sign.ai/industries/hospitality',
            'de': 'https://space-sign.ai/de/industries/hospitality',
            'ja': 'https://space-sign.ai/ja-jp/industries/hospitality',
            'zh': 'https://space-sign.ai/chinese/industries/hospitality',
            'x-default': 'https://space-sign.ai/industries/hospitality',
        },
    },
};

export default function HospitalityPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Hospitality />
      </main>
    </EnglishWrapper>
  );
}
