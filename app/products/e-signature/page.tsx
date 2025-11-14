import ESignature from "@/components/eSignature";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'e-Signature | Space Sign',
  description: 'Explore Space Sign’s e-signature solutions for secure, efficient, and legally binding digital document signing.',
  alternates: {
    canonical: '/products/e-signature',
  },
};
export default function ESignaturePage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
        <ESignature />
    </main>
  );
}