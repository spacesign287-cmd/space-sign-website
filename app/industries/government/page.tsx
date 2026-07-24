
import Government from '@/components/government';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Government eSignature & Secure Document Signing',
  description:
    "Empower governance with SpaceSign's AI-powered document signing. Automate approvals, ensure compliance, and enhance transparency across departments.",
  alternates: {
        canonical: '/industries/government',
        languages: {
            'en': 'https://space-sign.ai/industries/government',
            'de': 'https://space-sign.ai/de/industries/government',
            'ja': 'https://space-sign.ai/ja-jp/industries/government',
            'zh': 'https://space-sign.ai/chinese/industries/government',
            'x-default': 'https://space-sign.ai/industries/government',
        },
    },
};

export default function GovernmentPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Government />
      </main>
    </EnglishWrapper>
  );
}
