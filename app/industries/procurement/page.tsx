import Procurement from '@/components/Procurement';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Procurement Contract Signing | SpaceSign',
  description:
    'Transform procurement processes with intelligent contracts. Automate sourcing, vendor management, and compliance for cost-effective operations.',
  alternates: {
    canonical: '/industries/procurement',
  },
};

export default function ProcurementPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Procurement />
      </main>
    </EnglishWrapper>
  );
}