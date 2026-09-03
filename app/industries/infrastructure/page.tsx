import Infrastructure from '@/components/Infrastructure';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Infrastructure eSignature & Document Signing',
  description:
    "SpaceSign eSignature platform for infrastructure projects. Sign engineering contracts, project approvals, and compliance docs with AI review.",
  alternates: {
        canonical: '/industries/infrastructure',
        languages: {
            'en': 'https://space-sign.ai/industries/infrastructure',
            'de': 'https://space-sign.ai/de/industries/infrastructure',
            'ja': 'https://space-sign.ai/ja-jp/industries/infrastructure',
            'zh': 'https://space-sign.ai/chinese/industries/infrastructure',
            'x-default': 'https://space-sign.ai/industries/infrastructure',
        },
    },
};

export default function InfrastructurePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Infrastructure />
      </main>
    </EnglishWrapper>
  );
}
