import AITrust from "@/components/AITrust";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "AI Claims & Trust",
  description: "Transparency about how Space Sign's AI works, our validation efforts, accuracy commitments, and data training policies.",
  keywords: "ai trust, ai accuracy, ai validation, space sign compliance, contract analysis accuracy, data isolation, human in the loop",
  openGraph: {
    title: "AI Claims & Trust",
    description: "Transparency about how Space Sign's AI works, validation status, and compliance.",
    type: "article",
    url: "/ai-trust",
  },
  alternates: {
        canonical: '/ai-trust',
        languages: {
            'x-default': 'https://space-sign.ai/ai-trust',
        },
    },
};

export default function AITrustPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <AITrust />
      </main>
    </EnglishWrapper>
  );
}
