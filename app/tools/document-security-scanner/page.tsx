import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import DocumentSecurityScanner from '@/components/DocumentSecurityScanner';

export const metadata: Metadata = {
  title: 'Document Security Scanner | SpaceSign',
  description:
    'Scan documents for hidden metadata, sensitive information exposure, and security vulnerabilities. Get a detailed report with recommendations.',
  keywords: [
    'document security scanner',
    'metadata scanner',
    'document vulnerability check',
    'sensitive data detection',
    'document security audit',
  ],
  alternates: {
        canonical: 'https://space-sign.ai/tools/document-security-scanner',
        languages: {
            'en': 'https://space-sign.ai/https://space-sign.ai/tools/document-security-scanner',
            'de': 'https://space-sign.ai/de/https://space-sign.ai/tools/document-security-scanner',
            'ja': 'https://space-sign.ai/ja-jp/https://space-sign.ai/tools/document-security-scanner',
            'zh': 'https://space-sign.ai/chinese/https://space-sign.ai/tools/document-security-scanner',
            'x-default': 'https://space-sign.ai/https://space-sign.ai/tools/document-security-scanner',
        },
    },
};

export default function DocumentSecurityScannerPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <DocumentSecurityScanner />
      </main>
    </EnglishWrapper>
  );
}
