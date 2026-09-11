import Compliance from "@/components/Compliance";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Compliance Center: ESIGN, UETA, eIDAS | SpaceSign",
  description: "Stay compliant with Space Sign — ESIGN, UETA, eIDAS, and HIPAA compliant e-signatures. Legally binding digital agreements trusted by businesses worldwide.",
  keywords: "compliance, e-signature legality, HIPAA, GDPR, SOC 2, ISO 27001",
  openGraph: {
    title: "Compliance Center: ESIGN, UETA, eIDAS | SpaceSign",
    description: "Learn about e-signature legality, healthcare compliance, and certifications.",
    type: "article",
    url: "/compliance",
  },
  alternates: {
        canonical: '/compliance',
        languages: {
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
