import DocuSignComparison from "@/components/DocuSignComparison";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Space Sign vs DocuSign 2026: Better, Cheaper Alternative with AI | Full Comparison',
  description: 'Switching from DocuSign? Compare Space Sign vs DocuSign side-by-side: pricing, AI features, security, and ease of use. Discover why teams choose Space Sign as the smarter, more affordable DocuSign alternative with advanced AI document intelligence.',
  keywords: 'space sign vs docusign, docusign alternative, docusign competitor, better than docusign, cheaper than docusign, docusign pricing comparison, switch from docusign, docusign vs space sign, ai esignature alternative, docusign replacement',
  openGraph: {
    title: 'Space Sign vs DocuSign: Complete 2026 Comparison',
    description: 'See why teams are switching from DocuSign to Space Sign for better AI, lower costs, and simpler workflows.',
    type: 'article',
    url: '/vs/docusign',
  },
  alternates: {
        canonical: '/vs/docusign',
        languages: {
            'en': 'https://space-sign.ai/vs/docusign',
            'de': 'https://space-sign.ai/de/vs/docusign',
            'ja': 'https://space-sign.ai/ja-jp/vs/docusign',
            'zh': 'https://space-sign.ai/chinese/vs/docusign',
            'x-default': 'https://space-sign.ai/vs/docusign',
        },
    },
};

export default function DocuSignVsPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <DocuSignComparison />
      </main>
    </EnglishWrapper>
  );
}
