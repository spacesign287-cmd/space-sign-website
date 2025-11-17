import Procurement from '@/components/Procurement';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Revolutionize Procurement with AI-Driven Contracts | SpaceSign',
  description:
    'Transform procurement processes with intelligent contracts. Automate sourcing, vendor management, and compliance for cost-effective operations.',
  alternates: {
    canonical: '/industries/procurement',
  },
};

export default function ProcurementPage() {
  return (
    <main className="min-h-screen bg-white">
      <Procurement />
    </main>
  );
}