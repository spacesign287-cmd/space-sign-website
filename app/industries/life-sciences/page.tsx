import LifeScience from '@/components/LifeScience';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accelerate Life Sciences with Intelligent Agreements | SpaceSign',
  description:
    'Fast-track life sciences innovation with AI-driven contracts. Automate research agreements, trials, and compliance for breakthrough discoveries.',
  alternates: {
    canonical: '/industries/life-sciences',
  },
};

export default function LifeSciencePage() {
  return (
    <main className="min-h-screen bg-white">
      <LifeScience />
    </main>
  );
}