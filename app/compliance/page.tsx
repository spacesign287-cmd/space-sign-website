import Compliance from "@/components/Compliance";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Compliance at Space Sign — Trust Center",
  description: "Learn about e-signature legality (ESIGN, UETA, eIDAS), healthcare compliance (HIPAA), and certifications at Space Sign.",
  keywords: "compliance, e-signature legality, HIPAA, GDPR, SOC 2, ISO 27001",
  openGraph: {
    title: "Compliance at Space Sign — Trust Center",
    description: "Learn about e-signature legality, healthcare compliance, and certifications.",
    type: "article",
    url: "/compliance",
  },
  alternates: {
        canonical: '/compliance',
        languages: {
            'en': 'https://space-sign.ai/compliance',
            'de': 'https://space-sign.ai/de/compliance',
            'ja': 'https://space-sign.ai/ja-jp/compliance',
            'zh': 'https://space-sign.ai/chinese/compliance',
            'x-default': 'https://space-sign.ai/compliance',
        },
    },
};

export default function CompliancePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <Compliance />
      </main>
    </EnglishWrapper>
  );
}
