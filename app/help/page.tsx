import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import HelpHub from '@/components/help/HelpHub';
import JsonLd from '@/components/seo/JsonLd';
import { helpCollections, helpCollectionOrder } from '@/data/help-center';

const PAGE_URL = 'https://space-sign.ai/help';
const TITLE = 'Help Center: Documentation, Tutorials & Guides';
const DESCRIPTION =
  'SpaceSign help center: product documentation, step-by-step tutorials, guides to AI contract analysis and electronic signatures, and API integration concepts.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'SpaceSign help',
    'SpaceSign documentation',
    'SpaceSign tutorials',
    'electronic signature help',
    'AI contract analysis guide',
    'e-signature API',
  ],
  alternates: {
    canonical: '/help',
    languages: {
      en: PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Help Center',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/images/icononly_transparent_nobuffer.png'],
  },
};

export default function HelpPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${PAGE_URL}#collection`,
    name: 'SpaceSign Help Center',
    description: DESCRIPTION,
    url: PAGE_URL,
    inLanguage: 'en',
    isPartOf: { '@id': 'https://space-sign.ai/#website' },
    publisher: { '@id': 'https://space-sign.ai/#organization' },
    hasPart: helpCollectionOrder.map((key) => {
      const collection = helpCollections[key];
      return {
        '@type': 'CollectionPage',
        name: collection.title,
        description: collection.description,
        url: `${PAGE_URL}/${key}`,
      };
    }),
  };

  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <JsonLd id="help-collection-schema" data={collectionSchema} />
        <HelpHub />
      </main>
    </EnglishWrapper>
  );
}
