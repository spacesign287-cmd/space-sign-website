import TrainingEvents from '@/components/TrainingEvents';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';
import {
  trainingEvents,
  type EventFormat,
} from '@/app/resources/training-events/trainingEventsData';
import type { Metadata } from 'next';

const pageUrl = 'https://space-sign.ai/resources/training-events';

const attendanceMode: Record<EventFormat, string> = {
  Online: 'https://schema.org/OnlineEventAttendanceMode',
  'On-site': 'https://schema.org/OfflineEventAttendanceMode',
  Hybrid: 'https://schema.org/MixedEventAttendanceMode',
};

export const metadata: Metadata = {
  title: 'Training and Events | SpaceSign',
  description:
    'Upcoming SpaceSign training and events: live webinars, administrator certification, AI contract review workshops, user groups, and the annual eSignature Automation Summit.',
  keywords: [
    'SpaceSign training',
    'e-signature training',
    'contract automation events',
    'eSignature webinars',
    'AI contract review workshop',
    'SpaceSign certification',
    'electronic signature events',
  ],
  alternates: {
    canonical: '/resources/training-events',
    languages: {
      en: 'https://space-sign.ai/resources/training-events',
      'x-default': 'https://space-sign.ai/resources/training-events',
    },
  },
  openGraph: {
  title: 'Training and Events',
    description:
      'The SpaceSign calendar of upcoming training, workshops, webinars, user groups, and the annual customer conference.',
    type: 'website',
    url: pageUrl,
  },
};

const eventsSchema = {
  '@context': 'https://schema.org',
  '@graph': trainingEvents.map((event) => ({
    '@type': 'Event',
    name: event.title,
    description: event.description,
    startDate: event.startDate,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: attendanceMode[event.format],
    location:
      event.format === 'Online'
        ? {
            '@type': 'VirtualLocation',
            url: pageUrl,
          }
        : {
            '@type': 'Place',
            name: event.location,
            address: event.location,
          },
    organizer: {
      '@type': 'Organization',
      name: 'SpaceSign',
      url: 'https://space-sign.ai/',
    },
    offers: {
      '@type': 'Offer',
      price: event.priceUSD,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: event.href.startsWith('#') ? pageUrl : event.href,
    },
  })),
};

export default function TrainingEventsPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Resources', url: 'https://space-sign.ai/resources' },
          {
            name: 'Training and Events',
            url: pageUrl,
          },
        ]}
      />
      <JsonLd id="training-events-schema" data={eventsSchema} />
      <main>
        <TrainingEvents />
      </main>
    </EnglishWrapper>
  );
}
