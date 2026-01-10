import Comparison from "@/components/comparison";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: '#1 Space Sign vs Docusign & Alternatives | Cheaper & Better eSignature Solutions',
  description: 'Looking for Docusign competitors? Compare Space Sign with Docusign, Adobe Sign, and other e-signature platforms. Find cheaper alternatives, better features, and why teams choose Space Sign for secure document signing.',
  keywords: 'docusign pricing, docusign alternatives, docusign competitors, better than docusign, cheaper alternative to docusign',
  alternates: {
    canonical: '/products/comparison',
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
