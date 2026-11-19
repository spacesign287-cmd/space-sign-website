import AIDocumentIntelligence from "@/components/AIDocumentIntelligence";
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Intelligence | SpaceSign Powered by PACE AI',
  description: 'Upload documents and let PACE AI extract metadata, analyze clauses, and chat with contracts — a contract analysis platform with 95%+ accuracy. Try free.',
  keywords: [
    'AI document analysis',
    'contract analysis platform',
    'AI contract analysis software',
    'document chat AI',
    'metadata extraction',
    'contract intelligence',
    'clause extraction',
    'SpaceSign PACE AI',
  ],
  openGraph: {
    title: 'AI Document Intelligence | SpaceSign Powered by PACE AI',
    description: 'Upload documents and let PACE AI extract metadata, analyze clauses, and chat with contracts — 95%+ accuracy. Try free.',
    type: 'website',
    siteName: 'SpaceSign',
    url: 'https://space-sign.ai/products/ai-document-intelligence',
    images: [
      {
        url: '/images/spacesign-ai-contract-analysis-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign AI Document Intelligence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Document Intelligence | SpaceSign Powered by PACE AI',
    description: 'PACE AI extracts metadata, analyzes clauses, and lets you chat with contracts — 95%+ accuracy.',
    images: ['/images/spacesign-twitter-card.jpg'],
    creator: '@spacesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
      <Script id="ai-document-intelligence-faq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is AI document intelligence?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AI document intelligence uses artificial intelligence to automatically analyze, extract, and interpret information from documents. SpaceSign AI Document Intelligence powered by PACE AI can extract metadata, identify clauses, compare document versions, detect risks, and let you chat with your documents to find information instantly.',
              },
            },
            {
              '@type': 'Question',
              name: 'How accurate is SpaceSign AI document analysis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign AI document analysis achieves 95%+ accuracy for metadata extraction and clause detection. The PACE AI engine continuously improves through machine learning, and accuracy varies by document type and complexity. Complex legal contracts may have slightly lower accuracy than standardized forms.',
              },
            },
            {
              '@type': 'Question',
              name: 'What types of documents can I upload for AI analysis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can upload PDF, Word (DOCX), and image-based documents including contracts, agreements, NDAs, lease agreements, purchase orders, service agreements, and more. The system supports both scanned documents and native digital files.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I chat with my documents?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, SpaceSign AI Document Intelligence includes a document chat feature that lets you ask natural language questions about your document content. Simply upload a document and start asking questions like "What is the termination clause?" or "When does this contract expire?"',
              },
            },
            {
              '@type': 'Question',
              name: 'How does clause extraction work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Clause extraction uses AI to automatically identify and categorize clauses within your documents, such as termination, confidentiality, indemnification, and governing law clauses. The system highlights each clause, provides a plain-language summary, and flags potential risks or unusual wording.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does AI document comparison work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AI document comparison analyzes two versions of a document side-by-side and automatically highlights additions, deletions, and modifications. It goes beyond simple redlining by identifying semantic changes, such as altered dates, updated terms, and modified obligations.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is my document data secure during AI analysis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, SpaceSign employs SOC 2 compliant security practices with end-to-end encryption for all documents uploaded for AI analysis. Documents are processed in isolated environments, and you maintain full control over data retention and deletion.',
              },
            },
          ],
        })}
      </Script>
      <main className="min-h-screen grid-pattern-bg">
        <AIDocumentIntelligence />
        <section className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="rounded-2xl border border-purple-200/60 bg-white/80 p-6 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
              Related contract analysis resources
            </h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link href="/ai-contract-analysis" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                AI contract analysis software
              </Link>
              <Link href="/ai-document-review" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                AI document review tool
              </Link>
              <Link href="/tools/contract-risk-detector" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                Contract risk detector
              </Link>
              <Link href="/vs/ironclad" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                SpaceSign vs Ironclad
              </Link>
              <Link href="/electronic-signature-software" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                Electronic signature software
              </Link>
            </div>
          </div>
        </section>
      </main>
    </EnglishWrapper>
  );
}
