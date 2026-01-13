import AIDocumentIntelligence from "@/components/AIDocumentIntelligence";
import EnglishWrapper from '@/components/EnglishWrapper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Intelligence | SpaceSign Powered by PACE AI',
  description: 'Upload any document and let PACE AI extract metadata, analyze clauses, chat with your contracts, and compare versions with 95%+ accuracy. See document differences, obligations, and risks instantly.',
  keywords: 'ai document analysis, document chat, metadata extraction, ai document comparison, contract intelligence, document ai, pace ai, clause extraction, document insights',
  alternates: {
    canonical: '/products/ai-document-intelligence',
  },
};

export default function AIDocumentIntelligencePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <AIDocumentIntelligence />
      </main>
    </EnglishWrapper>
  );
}
