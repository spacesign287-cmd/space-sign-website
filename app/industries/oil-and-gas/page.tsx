
import OilAndGas from '@/components/OilandGas';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Oil & Gas eSignature & AI Document Signing',
  description:
    "SpaceSign eSignature platform for oil and gas companies. Sign field contracts, safety compliance docs, and joint venture agreements digitally.",
  alternates: {
        canonical: '/industries/oil-and-gas',
        languages: {
            'en': 'https://space-sign.ai/industries/oil-and-gas',
            'de': 'https://space-sign.ai/de/industries/oil-and-gas',
            'ja': 'https://space-sign.ai/ja-jp/industries/oil-and-gas',
            'zh': 'https://space-sign.ai/chinese/industries/oil-and-gas',
            'x-default': 'https://space-sign.ai/industries/oil-and-gas',
        },
    },
};

export default function OilAndGasPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <OilAndGas />
      </main>
    </EnglishWrapper>
  );
}
