import Nonprofit from '@/components/Nonprofit';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nonprofit eSignature & Document Signing',
  description:
    'Amplify nonprofit impact with AI-powered contract management. Streamline grants, partnerships, and volunteer agreements for greater social good. Try it free.',
  alternates: {
        canonical: '/industries/nonprofit',
        languages: {
            'en': 'https://space-sign.ai/industries/nonprofit',
            'de': 'https://space-sign.ai/de/industries/nonprofit',
            'ja': 'https://space-sign.ai/ja-jp/industries/nonprofit',
            'zh': 'https://space-sign.ai/chinese/industries/nonprofit',
            'x-default': 'https://space-sign.ai/industries/nonprofit',
        },
    },
};

export default function NonprofitPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Nonprofit />
      </main>
    </EnglishWrapper>
  );
}