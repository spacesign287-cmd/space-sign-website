import Support from '@/components/Support';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SpaceSign Support | Help, Communities & Resources',
  description:
    'Find SpaceSign support resources: user communities, learning materials, contact channels, and plan-based support options.',
  alternates: {
    canonical: '/resources/support',
    languages: {
      en: 'https://space-sign.ai/resources/support',
      'x-default': 'https://space-sign.ai/resources/support',
    },
  },
  openGraph: {
    title: 'SpaceSign Support and Forums',
    description:
      'Get help with SpaceSign: communities, resources, contact channels, and support reviews.',
    type: 'website',
    url: 'https://space-sign.ai/resources/support',
  },
};

export default function SupportPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Support />
      </main>
    </EnglishWrapper>
  );
}
