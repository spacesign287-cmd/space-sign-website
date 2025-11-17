import Insurance from '@/components/Insurance';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Insurance Agreements with AI Power | SpaceSign',
  description:
    'Transform insurance workflows with AI-powered agreements. Automate policies, claims, and compliance for faster, more secure operations.',
  alternates: {
    canonical: '/industries/insurance',
  },
};

export default function InsurancePage() {
  return (
    <main className="min-h-screen bg-white">
      <Insurance />
    </main>
  );
}