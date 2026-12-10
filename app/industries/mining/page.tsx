import Mining from '@/components/Mining';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mining & Metals eSignature & AI Document Automation | SpaceSign',
  description:
    'SpaceSign eSignature software for mining and metals. Digitize drill reports, haulage documents, supplier contracts, safety records, and environmental compliance with AI-assisted review and audit trails.',
  alternates: {
    canonical: '/industries/mining',
    languages: {
      'en': 'https://space-sign.ai/industries/mining',
      'x-default': 'https://space-sign.ai/industries/mining',
    },
  },
};

export default function MiningPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            { name: 'Mining & Metals', url: 'https://space-sign.ai/industries/mining' },
          ]}
        />
        <Mining />
      </main>
    </EnglishWrapper>
  );
}
