import Legal from '@/components/Legal';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transform Legal Workflows with AI | SpaceSign',
  description:
    'Elevate legal practice with AI-powered agreements. Automate document drafting, review, and client collaboration for efficient legal operations.',
  alternates: {
    canonical: '/industries/legal',
  },
};

export default function LegalPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen bg-white">
        <Legal />
      </main>
    </EnglishWrapper>
  );
}