import SignatureReadinessChecklist from "@/components/SignatureReadinessChecklist";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Signature Readiness Checklist — Space Sign",
  description: "Evaluate your business workflows and determine if your organization is ready to adopt electronic signatures.",
  keywords: "esignature readiness, digital signature checklist, document analysis self-assessment, contract automation readiness",
  openGraph: {
    title: "Signature Readiness Checklist — Space Sign",
    description: "Evaluate your business workflows and determine if your organization is ready to adopt electronic signatures.",
    type: "article",
    url: "/signature-readiness-checklist",
  },
  alternates: {
        canonical: '/signature-readiness-checklist',
        languages: {
            'en': 'https://space-sign.ai/signature-readiness-checklist',
            'de': 'https://space-sign.ai/de/signature-readiness-checklist',
            'ja': 'https://space-sign.ai/ja-jp/signature-readiness-checklist',
            'zh': 'https://space-sign.ai/chinese/signature-readiness-checklist',
            'x-default': 'https://space-sign.ai/signature-readiness-checklist',
        },
    },
};

export default function SignatureReadinessPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <SignatureReadinessChecklist />
      </main>
    </EnglishWrapper>
  );
}
