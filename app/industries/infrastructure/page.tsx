import Infrastructure from '@/components/Infrastructure';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Infrastructure eSignature Tool | SpaceSign',
  description:
    "Digitize infrastructure project workflows with SpaceSign's AI-powered eSign platform. Automate contracts, approvals, and compliance across engineering and construction projects.",
  alternates: {
    canonical: '/industries/infrastructure',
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
