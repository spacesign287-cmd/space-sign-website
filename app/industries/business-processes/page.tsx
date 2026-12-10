import BusinessProcesses from '@/components/BusinessProcesses';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Business Process Automation & eSignature | SpaceSign',
  description:
    'SpaceSign automates business processes with AI document intake, approval routing, eSignatures, and tamper-evident audit trails across HR, sales, procurement, finance, and legal.',
  alternates: {
    canonical: '/industries/business-processes',
    languages: {
      'en': 'https://space-sign.ai/industries/business-processes',
      'x-default': 'https://space-sign.ai/industries/business-processes',
    },
  },
};

export default function BusinessProcessesPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            {
              name: 'Business Processes',
              url: 'https://space-sign.ai/industries/business-processes',
            },
          ]}
        />
        <BusinessProcesses />
      </main>
    </EnglishWrapper>
  );
}
