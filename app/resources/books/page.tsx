import BooksListing from '@/components/BooksListing';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Books | SpaceSign',
  description:
    'Practical textbooks, tutorials, and reference material for learning e-signature workflows, agreement automation, and SpaceSign.',
  keywords: [
    'SpaceSign books',
    'e-signature textbook',
    'agreement automation book',
    'digital signature tutorial',
    'contract automation guide',
  ],
  alternates: {
    canonical: '/resources/books',
    languages: {
      en: 'https://space-sign.ai/resources/books',
      'x-default': 'https://space-sign.ai/resources/books',
    },
  },
  openGraph: {
    title: 'Books | SpaceSign',
    description:
      'Practical textbooks, tutorials, and reference material for learning e-signature workflows, agreement automation, and SpaceSign.',
    type: 'website',
    url: 'https://space-sign.ai/resources/books',
  },
};

export default function BooksPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Resources', url: 'https://space-sign.ai/resources' },
          {
            name: 'Books',
            url: 'https://space-sign.ai/resources/books',
          },
        ]}
      />
      <main>
        <BooksListing />
      </main>
    </EnglishWrapper>
  );
}
