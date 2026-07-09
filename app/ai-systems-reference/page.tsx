import AISystemsReference from "@/components/AISystemsReference";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "AI Systems Reference — Space Sign",
  description: "Technical procurement specifications, AI models and providers, compliance boundaries, and data isolation details.",
  keywords: "ai systems reference, procurement compliance, models providers, compliance boundaries, data isolation retention",
  openGraph: {
    title: "AI Systems Reference — Space Sign",
    description: "Technical procurement specifications, compliance boundaries, and data isolation.",
    type: "article",
    url: "/ai-systems-reference",
  },
  alternates: {
        canonical: '/ai-systems-reference',
        languages: {
            'en': 'https://space-sign.ai/ai-systems-reference',
            'de': 'https://space-sign.ai/de/ai-systems-reference',
            'ja': 'https://space-sign.ai/ja-jp/ai-systems-reference',
            'zh': 'https://space-sign.ai/chinese/ai-systems-reference',
            'x-default': 'https://space-sign.ai/ai-systems-reference',
        },
    },
};

export default function AISystemsReferencePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <AISystemsReference />
      </main>
    </EnglishWrapper>
  );
}
