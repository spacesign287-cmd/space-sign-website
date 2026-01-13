import Defense from '@/components/Defense';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Defense | SpaceSign',
  description:
    "Secure defense operations with SpaceSign's AI-powered document signing platform. Ensure classified compliance, automate mission workflows, and maintain total data integrity.",
  alternates: {
    canonical: '/industries/defense',
  },
};

export default function DefensePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Defense />
      </main>
    </EnglishWrapper>
  );
}
