import Marine from '@/components/Marine';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Marine Industry eSignature | SpaceSign',
  description:
    "Streamline vessel documentation, port clearances, and logistics with SpaceSign's AI-powered document automation. Ensure maritime compliance and security effortlessly.",
  alternates: {
    canonical: '/industries/marine',
  },
};

export default function MarinePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Marine />
      </main>
    </EnglishWrapper>
  );
}
