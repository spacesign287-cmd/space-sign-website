import WarehouseOperations from '@/components/WarehouseOperations';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Warehouse Operations eSignature & Agreement Automation | SpaceSign',
  description:
    'SpaceSign eSignature software for warehouse operations. Digitize receiving documents, supplier and carrier agreements, staff onboarding, safety records, and compliance audit trails with AI.',
  alternates: {
    canonical: '/industries/warehouse-operations',
    languages: {
      'en': 'https://space-sign.ai/industries/warehouse-operations',
      'x-default': 'https://space-sign.ai/industries/warehouse-operations',
    },
  },
};

export default function WarehouseOperationsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            {
              name: 'Warehouse Operations',
              url: 'https://space-sign.ai/industries/warehouse-operations',
            },
          ]}
        />
        <WarehouseOperations />
      </main>
    </EnglishWrapper>
  );
}
