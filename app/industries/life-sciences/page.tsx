import LifeScience from '@/components/LifeScience';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Life Sciences Contract Signing | SpaceSign',
  description:
    'Fast-track life sciences innovation with AI-driven contracts. Automate research agreements, trials, and compliance for breakthrough discoveries.',
  alternates: {
    canonical: '/industries/life-sciences',
  },
};

export default function LifeSciencePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <LifeScience />
      </main>
    </EnglishWrapper>
  );
}