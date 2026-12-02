import ArticlesListing from '@/components/ArticlesListing';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Articles & Research | Space Sign',
  description:
    'In-depth articles on e-signatures, AI document analysis, compliance, and agreement automation from the Space Sign team.',
  keywords: [
    'e-signature articles',
    'AI contract analysis',
    'document automation research',
    'compliance guides',
    'electronic signature resources',
  ],
  alternates: {
    canonical: '/resources/articles',
    languages: {
      en: 'https://space-sign.ai/resources/articles',
      'x-default': 'https://space-sign.ai/resources/articles',
    },
  },
  openGraph: {
    title: 'Articles & Research | Space Sign',
    description:
      'In-depth articles on e-signatures, AI document analysis, compliance, and agreement automation.',
    type: 'website',
    url: 'https://space-sign.ai/resources/articles',
  },
};

export default function ArticlesPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Resources', url: 'https://space-sign.ai/resources' },
          {
            name: 'Articles',
            url: 'https://space-sign.ai/resources/articles',
          },
        ]}
      />
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <ArticlesListing />
      </main>
    </EnglishWrapper>
  );
}
