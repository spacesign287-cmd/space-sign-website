import Comparison from "@/components/comparison";
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Comparison | Space Sign',
  description: 'Compare Space Sign with other e-signature solutions to see why we are the best choice for your document signing needs.',
  alternates: {
    canonical: '/products/comparison',
  },
};
export default function ComparisonPage() {
  return (
    <main className="min-h-screen grid-pattern-bg">
        <Comparison />
    </main>
  );
}