import Conference from '@/components/Conference';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';
import type { Metadata } from 'next';

const pageUrl = 'https://space-sign.ai/resources/conference';

export const metadata: Metadata = {
  title: 'SpaceSign Conference | SpaceSign',
  description:
    'The annual SpaceSign Conference brings together agreement automation practitioners. Session recordings, presentations, and the conference archive.',
  keywords: [
    'SpaceSign conference',
    'e-signature conference',
    'agreement automation conference',
    'contract automation summit',
    'SpaceSign community',
  ],
  alternates: {
    canonical: '/resources/conference',
    languages: {
      en: 'https://space-sign.ai/resources/conference',
      'x-default': 'https://space-sign.ai/resources/conference',
    },
  },
  openGraph: {
    title: 'SpaceSign Conference',
    description:
      'The annual SpaceSign Conference: customer stories, product roadmap, hands-on labs, and community awards.',
    type: 'website',
    url: pageUrl,
  },
};

const conferenceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'SpaceSign Conference 2026',
  description:
    'Annual SpaceSign customer conference with roadmap sessions, customer stories, hands-on labs, and community awards.',
  startDate: '2026-09-15',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: {
    '@type': 'VirtualLocation',
    url: pageUrl,
  },
  organizer: {
    '@type': 'Organization',
    name: 'SpaceSign',
    url: 'https://space-sign.ai/',
  },
};

export default function ConferencePage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Resources', url: 'https://space-sign.ai/resources' },
          {
            name: 'Conference',
            url: pageUrl,
          },
        ]}
      />
      <JsonLd id="conference-schema" data={conferenceSchema} />
      <main>
        <Conference />
      </main>
    </EnglishWrapper>
  );
}
