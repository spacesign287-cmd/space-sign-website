import AirportsStationsMalls from '@/components/AirportsStationsMalls';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Airports, Stations & Shopping Malls eSignature | SpaceSign',
  description:
    'SpaceSign eSignature software for airports, stations, and shopping malls. Digitize concession agreements, tenant leases, vendor contracts, and permits with AI.',
  alternates: {
    canonical: '/industries/airports-stations-shopping-malls',
    languages: {
      'en': 'https://space-sign.ai/industries/airports-stations-shopping-malls',
      'x-default': 'https://space-sign.ai/industries/airports-stations-shopping-malls',
    },
  },
};

export default function AirportsStationsMallsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai/' },
            { name: 'Industries', url: 'https://space-sign.ai/industries' },
            {
              name: 'Airports, Stations & Shopping Malls',
              url: 'https://space-sign.ai/industries/airports-stations-shopping-malls',
            },
          ]}
        />
        <AirportsStationsMalls />
      </main>
    </EnglishWrapper>
  );
}
