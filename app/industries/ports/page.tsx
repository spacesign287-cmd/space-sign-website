import Ports from '@/components/Ports';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ports & Terminals eSignature & Agreement Automation | SpaceSign',
  description:
    'SpaceSign eSignature software for ports and terminals. Digitize berth requests, cargo manifests, terminal leases, vendor contracts, customs filings, and safety records with AI.',
  alternates: {
    canonical: '/industries/ports',
    languages: {
      'en': 'https://space-sign.ai/industries/ports',
      'x-default': 'https://space-sign.ai/industries/ports',
    },
  },
};

export default function PortsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            {
              name: 'Ports & Terminals',
              url: 'https://space-sign.ai/industries/ports',
            },
          ]}
        />
        <Ports />
      </main>
    </EnglishWrapper>
  );
}
