import Nonprofit from '@/components/Nonprofit';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nonprofit eSignature Solution | SpaceSign',
  description:
    'Amplify nonprofit impact with AI-powered contracts. Streamline grants, partnerships, and operations for greater social good.',
  alternates: {
    canonical: '/industries/nonprofit',
  },
};

export default function NonprofitPage() {
  return (
    <main className="min-h-screen bg-white">
      <Nonprofit />
    </main>
  );
}