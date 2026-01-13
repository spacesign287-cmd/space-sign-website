import Transportation from '@/components/Transportation';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transportation eSignature Tool | SpaceSign',
  description:
    "Optimize logistics and transport operations with SpaceSign's AI-powered eSignature workflows. Automate approvals, ensure compliance, and gain actionable delivery insights.",
  alternates: {
    canonical: '/industries/transportation',
  },
};

export default function TransportationPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Transportation />
      </main>
    </EnglishWrapper>
  );
}
