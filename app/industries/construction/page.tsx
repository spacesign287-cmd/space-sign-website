import Construction from '@/components/ConstructionSection';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Construction eSignature & AI Document Signing',
  description:
    'SpaceSign eSignature software for construction and AEC firms. Sign contracts, change orders, and bid documents with AI-powered review.',
  alternates: {
        canonical: '/industries/construction',
        languages: {
            'en': 'https://space-sign.ai/industries/construction',
            'de': 'https://space-sign.ai/de/industries/construction',
            'ja': 'https://space-sign.ai/ja-jp/industries/construction',
            'zh': 'https://space-sign.ai/chinese/industries/construction',
            'x-default': 'https://space-sign.ai/industries/construction',
        },
    },
};

export default function ConstructionPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            { name: 'Construction', url: 'https://space-sign.ai/industries/construction' }
          ]}
        />
        <Construction />
      </main>
    </EnglishWrapper>
  );
}
