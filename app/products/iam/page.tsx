import IntelligentAgreementManagement from "@/components/intelligentAgreementManagement";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Intelligent Agreement Management | Space Sign',
  description: `'Discover Space Sign's intelligent agreement management solutions for streamlined contract lifecycle management and enhanced document workflows.'`,
  alternates: {
    canonical: '/products/iam',
  },
};
export default function IamPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <IntelligentAgreementManagement />
      </main>
    </EnglishWrapper>
  );
}