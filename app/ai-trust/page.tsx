import AITrust from "@/components/AITrust";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "AI Claims & Trust — Space Sign",
  description: "Transparency about how Space Sign's AI works, our validation efforts, accuracy commitments, and data training policies.",
  keywords: "ai trust, ai accuracy, ai validation, space sign compliance, contract analysis accuracy, data isolation, human in the loop",
  openGraph: {
    title: "AI Claims & Trust — Space Sign",
    description: "Transparency about how Space Sign's AI works, validation status, and compliance.",
    type: "article",
    url: "/ai-trust",
  },
  alternates: {
        canonical: '/ai-trust',
        languages: {
            'en': 'https://space-sign.ai/ai-trust',
            'de': 'https://space-sign.ai/de/ai-trust',
            'ja': 'https://space-sign.ai/ja-jp/ai-trust',
            'zh': 'https://space-sign.ai/chinese/ai-trust',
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
