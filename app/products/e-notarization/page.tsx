import ENotarization from "@/components/eNotarization";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'e-Notarization | Space Sign',
  description: 'Discover Space Sign’s e-notarization services, enabling secure and legally binding remote notarizations for your important documents.',
  alternates: {
    canonical: '/products/e-notarization',
  },
};
export default function ENotarizationPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
        <ENotarization />
    </main>
  );
}