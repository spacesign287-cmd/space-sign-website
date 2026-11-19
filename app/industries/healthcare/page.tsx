import Healthcare from '@/components/Healthcare';
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HIPAA Compliant E-Signatures for Healthcare | SpaceSign',
  description:
    'HIPAA compliant e-signatures for patient consent, medical records, and insurance forms. Secure, audit-ready signing with BAAs and tamper-evident trails.',
  keywords: [
    'HIPAA compliant e-signatures',
    'HIPAA electronic signature',
    'healthcare e-signature',
    'HIPAA compliant eSignature software',
    'patient consent e-signature',
    'medical record e-signature',
    'e-signature for healthcare',
    'BAA e-signature',
    'audit trail electronic signature',
  ],
  alternates: {
        canonical: '/industries/healthcare',
        languages: {
            'en': 'https://space-sign.ai/industries/healthcare',
            'de': 'https://space-sign.ai/de/industries/healthcare',
            'ja': 'https://space-sign.ai/ja-jp/industries/healthcare',
            'zh': 'https://space-sign.ai/chinese/industries/healthcare',
            'x-default': 'https://space-sign.ai/industries/healthcare',
        },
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
