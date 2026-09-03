import Healthcare from '@/components/Healthcare';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Healthcare eSignature & AI Document Signing',
  description:
    "SpaceSign HIPAA-compliant eSignature platform for healthcare. Sign patient consent forms, medical records, and insurance docs securely.",
  alternates: {
        canonical: '/industries/healthcare',
        languages: {
            'en': 'https://space-sign.ai/industries/healthcare',
            'de': 'https://space-sign.ai/de/industries/healthcare',
            'ja': 'https://space-sign.ai/ja-jp/industries/healthcare',
            'zh': 'https://space-sign.ai/chinese/industries/healthcare',
            'x-default': 'https://space-sign.ai/industries/healthcare',
        },
    },
};

export default function HealthcarePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Healthcare />
      </main>
    </EnglishWrapper>
  );
}
