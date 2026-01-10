import Hospitality from '@/components/Hospitality';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Hospitality | SpaceSign',
  description:
    "Automate guest onboarding, contracts, and compliance with SpaceSign's AI-powered eSignature solution — built for hotels, resorts, and hospitality businesses.",
  alternates: {
    canonical: '/industries/hospitality',
  },
};

export default function HospitalityPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Hospitality />
      </main>
    </EnglishWrapper>
  );
}
