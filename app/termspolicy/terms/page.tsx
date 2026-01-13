
import TermsAndConditions from "@/components/TermsAndConditions";
import EnglishWrapper from '@/components/EnglishWrapper';

import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Terms and Conditions | Space Sign',
  description: 'Read the Terms and Conditions for Space Sign to understand the rules and regulations for using our service.',
  alternates: {
    canonical: '/termspolicy/terms',
}
}
export default function TermsPage() {


  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <TermsAndConditions />
      </main>
    </EnglishWrapper>
  );
}
