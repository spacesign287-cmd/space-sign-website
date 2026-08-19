import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import DocumentAuthenticationVerifier from '@/components/DocumentAuthenticationVerifier';

export const metadata: Metadata = {
  title: 'Document Authentication Verifier | SpaceSign',
  description:
    'Verify document signatures, check certificate status, and detect tampering with instant trust verification. Free authentication report for PDF, DOCX, and TXT files.',
  keywords: [
    'document verification',
    'signature verification',
    'certificate validation',
    'tamper detection',
    'document authentication',
    'digital signature check',
    'PDF verification',
    'document integrity',
  ],
  alternates: {
    canonical: 'https://space-sign.ai/tools/document-authentication-verifier',
    languages: {
      en: 'https://space-sign.ai/tools/document-authentication-verifier',
      de: 'https://space-sign.ai/de/tools/document-authentication-verifier',
      ja: 'https://space-sign.ai/ja-jp/tools/document-authentication-verifier',
      zh: 'https://space-sign.ai/chinese/tools/document-authentication-verifier',
      'x-default': 'https://space-sign.ai/tools/document-authentication-verifier',
    },
  },
};

export default function DocumentAuthenticationVerifierPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <DocumentAuthenticationVerifier />
      </main>
    </EnglishWrapper>
  );
}
