import Infrastructure from '@/components/Infrastructure';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Infrastructure | SpaceSign',
  description:
    "Digitize infrastructure project workflows with SpaceSign's AI-powered eSign platform. Automate contracts, approvals, and compliance across engineering and construction projects.",
  alternates: {
    canonical: '/industries/infrastructure',
  },
};

export default function InfrastructurePage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <Infrastructure />
    </main>
  );
}
