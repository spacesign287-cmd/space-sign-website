
import OilAndGas from '@/components/OilandGas';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Signing for Oil & Gas | SpaceSign',
  description:
    "Optimize oil and gas operations with SpaceSign's AI-powered document automation. Simplify compliance, safety, and field workflows securely and efficiently.",
  alternates: {
    canonical: '/industries/oil-and-gas',
  },
};

export default function OilAndGasPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <OilAndGas />
      </main>
    </EnglishWrapper>
  );
}
