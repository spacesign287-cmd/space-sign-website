import Healthcare from '@/components/Healthcare';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Healthcare | SpaceSign',
  description:
    "Transform patient care and healthcare operations with SpaceSign's AI-powered document automation. Digitize EHR processes, automate workflows, and ensure HIPAA compliance effortlessly.",
  alternates: {
    canonical: '/industries/healthcare',
  },
};

export default function HealthcarePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Healthcare />
      </main>
    </EnglishWrapper>
  );
}
