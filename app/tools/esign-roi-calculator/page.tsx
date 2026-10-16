import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import ESignatureROICalculator from '@/components/ESignatureROICalculator';

export const metadata: Metadata = {
  title: 'E-Signature ROI Calculator | SpaceSign',
  description:
    'Calculate  annual cost savings, time recovered, and ROI from switching to digital signatures. Download a PDF report for stakeholder buy-in.',
  keywords: [
    'e-signature ROI calculator',
    'digital signature cost savings',
    'document signing ROI',
    'electronic signature savings calculator',
  ],
  alternates: {
        canonical: 'https://space-sign.ai/tools/esign-roi-calculator',
        languages: {
            'en': 'https://space-sign.ai/https://space-sign.ai/tools/esign-roi-calculator',
            'de': 'https://space-sign.ai/de/https://space-sign.ai/tools/esign-roi-calculator',
            'ja': 'https://space-sign.ai/ja-jp/https://space-sign.ai/tools/esign-roi-calculator',
            'zh': 'https://space-sign.ai/chinese/https://space-sign.ai/tools/esign-roi-calculator',
            'x-default': 'https://space-sign.ai/https://space-sign.ai/tools/esign-roi-calculator',
        },
    },
};

export default function ESignatureROICalculatorPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <ESignatureROICalculator />
      </main>
    </EnglishWrapper>
  );
}
