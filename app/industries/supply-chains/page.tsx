import SupplyChains from '@/components/SupplyChains';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Supply Chain eSignature & Agreement Automation | SpaceSign',
  description:
    'SpaceSign eSignature software for supply chains. Automate supplier onboarding, procurement contracts, logistics documents, and compliance audit trails with AI.',
  alternates: {
    canonical: '/industries/supply-chains',
    languages: {
      'en': 'https://space-sign.ai/industries/supply-chains',
      'x-default': 'https://space-sign.ai/industries/supply-chains',
    },
  },
};

export default function SupplyChainsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            { name: 'Supply Chains', url: 'https://space-sign.ai/industries/supply-chains' }
          ]}
        />
        <SupplyChains />
      </main>
    </EnglishWrapper>
  );
}
