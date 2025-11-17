import ITOperations from '@/components/ITOperations';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Streamline IT Operations with Smart Contracts | SpaceSign',
  description:
    'Revolutionize IT operations with AI-driven contracts. Automate vendor management, compliance, and service agreements for seamless IT workflows.',
  alternates: {
    canonical: '/industries/it-operations',
  },
};

export default function ITOperationsPage() {
  return (
    <main className="min-h-screen bg-white">
      <ITOperations />
    </main>
  );
}