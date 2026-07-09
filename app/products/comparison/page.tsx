import Comparison from "@/components/comparison";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: '#1 Space Sign vs Docusign & Alternatives | Cheaper & Better eSignature Solutions',
  description: 'Looking for Docusign competitors? Compare Space Sign with Docusign, Adobe Sign, and other e-signature platforms. Find cheaper alternatives, better features, and why teams choose Space Sign for secure document signing.',
  keywords: 'docusign pricing, docusign alternatives, docusign competitors, better than docusign, cheaper alternative to docusign',
  alternates: {
        canonical: '/products/comparison',
        languages: {
            'en': 'https://space-sign.ai/products/comparison',
            'de': 'https://space-sign.ai/de/products/comparison',
            'ja': 'https://space-sign.ai/ja-jp/products/comparison',
            'zh': 'https://space-sign.ai/chinese/products/comparison',
            'x-default': 'https://space-sign.ai/products/comparison',
        },
    },
};
export default function ComparisonPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <Comparison />
      </main>
    </EnglishWrapper>
  );
}
