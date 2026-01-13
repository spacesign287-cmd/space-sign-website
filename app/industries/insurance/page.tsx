import Insurance from '@/components/Insurance';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insurance Contract Signing AI | SpaceSign',
  description:
    'Transform insurance workflows with AI-powered agreements. Automate policies, claims, and compliance for faster, more secure operations.',
  alternates: {
    canonical: '/industries/insurance',
  },
};

export default function InsurancePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Insurance />
      </main>
    </EnglishWrapper>
  );
}