import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import SecurityComplianceAuditComparison from '@/components/SecurityComplianceAuditComparison';

const PAGE_URL = 'https://space-sign.ai/compare/security-compliance-audit-trails';

export const metadata: Metadata = {
  title: 'E-Signature Security, Compliance & Audit Trails Compared (2026)',
  description:
    'How DocuSign, Adobe Acrobat Sign, Dropbox Sign, PandaDoc, and SpaceSign compare on security, compliance, and audit trails: SOC 2, ISO 27001, eIDAS, HIPAA, encryption, and tamper-evident logs.',
  keywords: [
    'how do electronic signature tools compare on security compliance and audit trails',
    'electronic signature security comparison',
    'e-signature compliance comparison',
    'esignature audit trail comparison',
    'docusign vs adobe sign security',
    'dropbox sign vs pandadoc audit trail',
    'eIDAS ESIGN UETA comparison',
    'SOC 2 ISO 27001 e-signature',
  ],
  alternates: {
    canonical: '/compare/security-compliance-audit-trails',
    languages: {
      en: PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: 'E-Signature Security, Compliance & Audit Trails Compared (2026)',
    description:
      'Side-by-side comparison of DocuSign, Adobe Acrobat Sign, Dropbox Sign, PandaDoc, and SpaceSign on security controls, compliance certifications, and audit trail evidence.',
    type: 'article',
    url: PAGE_URL,
    publishedTime: '2026-12-05',
    modifiedTime: '2026-12-05',
    authors: ['Space Sign Editorial Team'],
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'Electronic signature security, compliance, and audit trail comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-Signature Security, Compliance & Audit Trails Compared (2026)',
    description:
      'How DocuSign, Adobe Acrobat Sign, Dropbox Sign, PandaDoc, and SpaceSign compare on security, compliance, and audit trails.',
  },
};

export default function SecurityComplianceAuditComparisonPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <SecurityComplianceAuditComparison />
      </main>
    </EnglishWrapper>
  );
}
