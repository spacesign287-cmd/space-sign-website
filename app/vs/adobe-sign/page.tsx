import AdobeSignComparison from "@/components/AdobeSignComparison";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs Adobe Sign 2026: Better, Cheaper Alternative with AI | Full Comparison',
  description: 'Switching from Adobe Acrobat Sign? Compare Space Sign vs Adobe Acrobat Sign side-by-side: pricing, AI features, security, and transaction limits. Discover why teams choose Space Sign as the smarter, more affordable alternative with built-in AI document intelligence.',
  keywords: 'space sign vs adobe sign, adobe sign alternative, adobe acrobat sign competitor, better than adobe sign, cheaper than adobe sign, adobe sign pricing comparison, switch from adobe sign, adobe sign vs space sign, ai esignature alternative, adobe sign replacement',
  openGraph: {
    title: 'Space Sign vs Adobe Sign: Complete 2026 Comparison',
    description: 'See why teams are switching from Adobe Acrobat Sign to Space Sign for better AI, lower costs, and no seat minimums.',
    type: 'article',
    url: '/vs/adobe-sign',
  },
  alternates: {
        canonical: '/vs/adobe-sign',
        languages: {
            'en': 'https://space-sign.ai/vs/adobe-sign',
            'de': 'https://space-sign.ai/de/vs/adobe-sign',
            'ja': 'https://space-sign.ai/ja-jp/vs/adobe-sign',
            'zh': 'https://space-sign.ai/chinese/vs/adobe-sign',
            'x-default': 'https://space-sign.ai/vs/adobe-sign',
        },
    },
};

export default function AdobeSignVsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <AdobeSignComparison />
      </main>
    </EnglishWrapper>
  );
}
