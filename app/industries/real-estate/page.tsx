import RealEstate from '@/components/RealEstate';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Real Estate | SpaceSign',
  description:
    "Automate property deals, contracts, and compliance with SpaceSign's AI-powered document signing and workflow automation platform for real estate professionals.",
  alternates: {
        canonical: '/industries/real-estate',
        languages: {
            'en': 'https://space-sign.ai/industries/real-estate',
            'de': 'https://space-sign.ai/de/industries/real-estate',
            'ja': 'https://space-sign.ai/ja-jp/industries/real-estate',
            'zh': 'https://space-sign.ai/chinese/industries/real-estate',
            'x-default': 'https://space-sign.ai/industries/real-estate',
        },
    },
};

export default function RealEstatePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <RealEstate />
      </main>
    </EnglishWrapper>
  );
}
