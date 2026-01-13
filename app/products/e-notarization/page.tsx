import ENotarization from "@/components/eNotarization";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'e-Notarization | Space Sign',
  description: "Discover Space Sign's e-notarization services, enabling secure and legally binding remote notarizations for your important documents.",
  alternates: {
    canonical: '/products/e-notarization',
  },
};
export default function ENotarizationPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
          <ENotarization />
      </main>
    </EnglishWrapper>
  );
}