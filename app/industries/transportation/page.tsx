import Transportation from '@/components/Transportation';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Transportation | SpaceSign',
  description:
    "Optimize logistics and transport operations with SpaceSign's AI-powered eSignature workflows. Automate approvals, ensure compliance, and gain actionable delivery insights.",
  alternates: {
    canonical: '/industries/transportation',
  },
};

export default function TransportationPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
      <Transportation />
    </main>
  );
}
