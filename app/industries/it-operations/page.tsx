import ITOperations from '@/components/ITOperations';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IT Operations Contract Signing | SpaceSign',
  description:
    'Revolutionize IT operations with AI-driven contracts. Automate vendor management, compliance, and service agreements for seamless IT workflows.',
  alternates: {
    canonical: '/industries/it-operations',
  },
};

export default function ITOperationsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <ITOperations />
      </main>
    </EnglishWrapper>
  );
}