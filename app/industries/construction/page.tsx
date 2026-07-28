import Construction from '@/components/ConstructionSection';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Construction eSignature & AI Document Signing',
  description:
    'AI-powered agreement platform for construction and AEC. Digitize contracts, speed approvals, manage change orders, and ensure compliance from bid to closeout.',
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
