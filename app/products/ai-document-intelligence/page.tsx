import AIDocumentIntelligence from "@/components/AIDocumentIntelligence";
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Intelligence | SpaceSign Powered by PACE AI',
  description: 'Upload any document and let PACE AI extract metadata, analyze clauses, chat with your contracts, and compare versions with 95%+ accuracy. See document differences, obligations, and risks instantly.',
  keywords: 'ai document analysis, document chat, metadata extraction, ai document comparison, contract intelligence, document ai, pace ai, clause extraction, document insights',
  alternates: {
        canonical: '/products/ai-document-intelligence',
        languages: {
            'en': 'https://space-sign.ai/products/ai-document-intelligence',
            'de': 'https://space-sign.ai/de/products/ai-document-intelligence',
            'ja': 'https://space-sign.ai/ja-jp/products/ai-document-intelligence',
            'zh': 'https://space-sign.ai/chinese/products/ai-document-intelligence',
            'x-default': 'https://space-sign.ai/products/ai-document-intelligence',
        },
    },
};

export default function AIDocumentIntelligencePage() {
  return (
    <EnglishWrapper>
      <Script id="ai-document-intelligence-ld" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'SpaceSign AI Document Intelligence',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web-based',
          description: 'AI-powered document intelligence platform for contract analysis, clause extraction, document chat, version comparison, and risk detection with 95%+ accuracy.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            priceValidUntil: '2026-12-31',
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            bestRating: '5',
            worstRating: '1',
            ratingCount: '1250',
            reviewCount: '1127',
          },
          featureList: [
            'AI document analysis',
            'Clause extraction',
            'Document chat',
            'Version comparison',
            'Risk detection',
            'Metadata extraction',
            '95%+ accuracy',
          ],
        })}
      </Script>
      <main className="min-h-screen grid-pattern-bg">
        <AIDocumentIntelligence />
      </main>
    </EnglishWrapper>
  );
}
