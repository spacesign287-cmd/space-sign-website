import AuditTrailExplained from "@/components/AuditTrailExplained";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Electronic Signature Audit Trail | SpaceSign',
  description: 'See what an electronic signature audit trail captures: timestamps, signer identity, IP and device metadata, and tamper evidence. Explore SpaceSign.',
  keywords: [
    'electronic signature audit trail',
    'audit trail for electronic signature',
    'e-signature audit trail',
    'signature audit log',
    'tamper-evident audit trail',
    'docusign audit trail example',
    'esignature audit certificate',
    'signer verification record',
  ],
  openGraph: {
    title: 'Electronic Signature Audit Trail | SpaceSign',
    description: 'See what an electronic signature audit trail captures: timestamps, signer identity, IP and device metadata, and tamper evidence.',
    type: 'article',
    url: '/audit-trail-explained',
  },
  alternates: {
        canonical: '/audit-trail-explained',
        languages: {
            'en': 'https://space-sign.ai/audit-trail-explained',
            'x-default': 'https://space-sign.ai/audit-trail-explained',
          },
    },
};

export default function AuditTrailPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <AuditTrailExplained />
      </main>
    </EnglishWrapper>
  );
}
