import PandaDocComparison from "@/components/PandaDocComparison";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs PandaDoc 2026: Better, Cheaper Alternative with AI | Full Comparison',
  description: 'Switching from PandaDoc? Compare Space Sign vs PandaDoc side-by-side: pricing, AI features, templates, and API access. Discover why teams choose Space Sign as the smarter, more affordable alternative with built-in AI document intelligence and no developer lockouts.',
  keywords: 'space sign vs pandadoc, pandadoc alternative, pandadoc competitor, better than pandadoc, cheaper than pandadoc, pandadoc pricing comparison, switch from pandadoc, pandadoc vs space sign, ai esignature alternative, pandadoc replacement',
  openGraph: {
    title: 'Space Sign vs PandaDoc: Complete 2026 Comparison',
    description: 'See why teams are switching from PandaDoc to Space Sign for better AI, lower costs, and open API access.',
    type: 'article',
    url: '/vs/pandadoc',
  },
  alternates: {
        canonical: '/vs/pandadoc',
        languages: {
            'en': 'https://space-sign.ai/vs/pandadoc',
            'de': 'https://space-sign.ai/de/vs/pandadoc',
            'ja': 'https://space-sign.ai/ja-jp/vs/pandadoc',
            'zh': 'https://space-sign.ai/chinese/vs/pandadoc',
            'x-default': 'https://space-sign.ai/vs/pandadoc',
        },
    },
};

export default function PandaDocVsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <PandaDocComparison />
      </main>
    </EnglishWrapper>
  );
}
