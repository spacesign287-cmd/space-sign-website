import AuditTrailExplained from "@/components/AuditTrailExplained";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Audit Trail Explained — Space Sign",
  description: "Learn about the legally binding document audit trails generated with each agreement transaction on Space Sign.",
  keywords: "audit trail, electronic signature tracking, signing events logs, tamper evidence metadata, e-signature validity",
  openGraph: {
    title: "Audit Trail Explained — Space Sign",
    description: "Learn about the legally binding document audit trails generated with each agreement transaction.",
    type: "article",
    url: "/audit-trail-explained",
  },
  alternates: {
        canonical: '/audit-trail-explained',
        languages: {
            'en': 'https://space-sign.ai/audit-trail-explained',
            'de': 'https://space-sign.ai/de/audit-trail-explained',
            'ja': 'https://space-sign.ai/ja-jp/audit-trail-explained',
            'zh': 'https://space-sign.ai/chinese/audit-trail-explained',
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
