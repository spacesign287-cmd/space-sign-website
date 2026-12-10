import WhitePapersListing from '@/components/WhitePapersListing';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'White Papers | SpaceSign',
  description:
    'Research-backed white papers on e-signatures, AI document review, compliance, contract management, and agreement automation from the SpaceSign team.',
  keywords: [
    'e-signature white papers',
    'AI contract review research',
    'agreement automation white paper',
    'digital signature compliance guide',
    'contract management research',
    'remote online notarization guide',
  ],
  alternates: {
    canonical: '/resources/white-papers',
    languages: {
      en: 'https://space-sign.ai/resources/white-papers',
      'x-default': 'https://space-sign.ai/resources/white-papers',
    },
  },
  openGraph: {
    title: 'White Papers | SpaceSign',
    description:
      'Research-backed white papers on e-signatures, AI document review, compliance, and agreement automation.',
    type: 'website',
    url: 'https://space-sign.ai/resources/white-papers',
  },
};

export default function WhitePapersPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Resources', url: 'https://space-sign.ai/resources' },
          {
            name: 'White papers',
            url: 'https://space-sign.ai/resources/white-papers',
          },
        ]}
      />
      <main>
        <WhitePapersListing />
      </main>
    </EnglishWrapper>
  );
}
