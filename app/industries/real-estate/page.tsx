import RealEstate from '@/components/RealEstate';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Real Estate eSignature & AI Document Signing',
  description:
    "SpaceSign eSignature platform for real estate agents and brokerages. Sign purchase agreements, leases, and disclosures online with AI contract review.",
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
