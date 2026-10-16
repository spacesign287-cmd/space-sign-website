import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import ComplianceDocumentGenerator from '@/components/ComplianceDocumentGenerator';

export const metadata: Metadata = {
  title: 'Compliance Document Generator | SpaceSign',
  description:
    'Generate ready-to-sign compliance checklists, audit trails, and regulatory adherence documents for HIPAA, GDPR, SOX, PCI-DSS, and more. One-click signing with SpaceSign.',
  keywords: [
    'compliance document generator',
    'compliance checklist',
    'audit trail generator',
    'regulatory adherence',
    'HIPAA compliance',
    'GDPR compliance',
    'SOX compliance',
    'e-signature compliance',
  ],
  alternates: {
        canonical: 'https://space-sign.ai/tools/compliance-document-generator',
        languages: {
            'en': 'https://space-sign.ai/https://space-sign.ai/tools/compliance-document-generator',
            'de': 'https://space-sign.ai/de/https://space-sign.ai/tools/compliance-document-generator',
            'ja': 'https://space-sign.ai/ja-jp/https://space-sign.ai/tools/compliance-document-generator',
            'zh': 'https://space-sign.ai/chinese/https://space-sign.ai/tools/compliance-document-generator',
            'x-default': 'https://space-sign.ai/https://space-sign.ai/tools/compliance-document-generator',
        },
    },
};

export default function ComplianceDocumentGeneratorPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <ComplianceDocumentGenerator />
      </main>
    </EnglishWrapper>
  );
}
