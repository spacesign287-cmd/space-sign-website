import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Document Review Tool — Automate Document Analysis with AI',
  description: 'AI document review tool that automates document analysis. Extract data, detect anomalies, and summarize content with SpaceSign\'s intelligent document processing.',
  keywords: [
    'AI document review tool',
    'AI document analysis',
    'automated document review',
    'AI document processing',
    'intelligent document review',
    'AI contract document review',
    'document summarization AI',
    'AI data extraction from documents',
    'AI document comparison',
    'automated document analysis software',
    'AI legal document review',
    'document intelligence platform',
    'AI-powered document review',
    'smart document analysis',
    'SpaceSign AI document review',
  ],
  openGraph: {
  title: 'AI Document Review Tool | Automate Analysis with AI',
    description: 'AI document review tool that automates document analysis. Extract data, detect anomalies, and summarize content with AI.',
    type: 'website',
    siteName: 'SpaceSign',
    url: 'https://space-sign.ai/ai-document-review',
    images: [
      {
        url: '/images/spacesign-ai-document-review-og.jpg',
        width: 1200,
        height: 630,
        alt: 'SpaceSign AI Document Review Tool',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Document Review Tool — Automate Document Analysis',
    description: 'AI document review tool that automates document analysis. Extract data, detect anomalies, and summarize content.',
    images: ['/images/spacesign-ai-document-review-twitter.jpg'],
    creator: '@spacesign',
  },
  alternates: {
    canonical: '/ai-document-review',
    languages: {
      'en': 'https://space-sign.ai/ai-document-review',
      'x-default': 'https://space-sign.ai/ai-document-review',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': 160,
    },
  },
  category: 'AI Document Review Software',
  classification: 'AI-Powered Document Intelligence and Automated Review Platform',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'Product'],
  name: 'SpaceSign AI Document Review',
  alternateName: 'SpaceSign AI Document Analysis',
  description: 'AI-powered document review tool that automates analysis, extracts data, detects anomalies, and summarizes content for faster, more accurate document processing.',
  applicationCategory: ['BusinessApplication', 'ProductivityApplication'],
  operatingSystem: 'Web-based',
  url: 'https://space-sign.ai/ai-document-review',
  image: 'https://space-sign.ai/images/spacesign-ai-document-review-hero.jpg',
  author: {
    '@id': 'https://space-sign.ai/#organization',
  },
  publisher: {
    '@id': 'https://space-sign.ai/#organization',
  },
  featureList: [
    'Automated Document Analysis',
    'AI Data Extraction',
    'Anomaly Detection',
    'Document Summarization',
    'Multi-Format Support (PDF, Word, Text)',
    'Batch Document Processing',
    'Document Comparison',
    'Smart Search & Highlighting',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    priceValidUntil: '2025-12-31',
    availability: 'https://schema.org/InStock',
    url: 'https://space-sign.ai/pricing',
    description: 'Free trial with premium plans available',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '185',
    reviewCount: '156',
  },
  mainEntity: {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is AI document review?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'AI document review uses artificial intelligence to automatically read, analyze, and extract insights from documents — including risk flags, key data points, and plain-language summaries.',
        },
      },
      {
        '@type': 'Question',
        name: 'What file formats does AI document review support?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'SpaceSign supports PDF, Microsoft Word (.docx), plain text, and most common document formats for AI-powered review and analysis.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is AI document review secure for confidential files?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. SpaceSign uses end-to-end encryption, SOC 2 compliance, and never trains AI on your uploaded documents. Your data stays confidential.',
        },
      },
    ],
  },
};

export default function AIDocumentReviewPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BreadcrumbSchema items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'AI Document Review', url: 'https://space-sign.ai/ai-document-review' },
        ]} />

        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-6 pt-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-purple-600 transition-colors">Home</Link>
            </li>
            <li><span className="mx-2">/</span></li>
            <li>
              <span className="text-purple-600 font-medium">AI Document Review</span>
            </li>
          </ol>
        </nav>

        <article role="main" aria-label="AI Document Review Tool" className="container mx-auto max-w-7xl px-6 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              AI Document Review Tool
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              SpaceSign&apos;s AI document review software automates document analysis. Extract key data, detect
              anomalies, and get plain-language summaries — turning hours of manual review into minutes for legal,
              operations, and compliance teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://sign.pmspace.ai"
                className="inline-flex items-center justify-center px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Start Free Trial
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Automated Data Extraction',
                description: 'AI pulls key information — dates, amounts, parties, obligations — from any document without manual data entry.',
              },
              {
                title: 'Anomaly Detection',
                description: 'Flag unusual terms, missing clauses, and deviations from standard language that might indicate risk.',
              },
              {
                title: 'Smart Summarization',
                description: 'Get concise, plain-language summaries of lengthy documents so you can grasp the essentials in seconds.',
              },
              {
                title: 'Batch Processing',
                description: 'Review hundreds of documents simultaneously. Upload entire folders and get consistent AI analysis across all files.',
              },
              {
                title: 'Document Comparison',
                description: 'Compare two versions side-by-side with AI-highlighted differences in terms, clauses, and key provisions.',
              },
              {
                title: 'Secure & Compliant',
                description: 'Enterprise-grade encryption, SOC 2 compliance, and data isolation ensure your confidential documents stay protected.',
              },
            ].map((feature) => (
              <div key={feature.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              How AI Document Review Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Upload Documents',
                  description: 'Drop PDFs, Word docs, or text files into SpaceSign. Batch uploads supported for high-volume review.',
                },
                {
                  step: '02',
                  title: 'AI Analyzes Content',
                  description: 'Our AI reads every page, identifies key data points, flags anomalies, and benchmarks against industry standards.',
                },
                {
                  step: '03',
                  title: 'Review & Act',
                  description: 'Access structured summaries, export data, and share findings with your team — all in one dashboard.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-700 rounded-full text-lg font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <div className="max-w-3xl mx-auto text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                An AI Document Review Tool Built for Contract Workflows
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Pair AI document review with contract analysis and e-signature. Review clauses, compare versions,
                flag risks, and send the final document for signature without switching tools.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <Link href="/ai-contract-analysis" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                AI contract analysis software
              </Link>
              <Link href="/products/ai-document-intelligence" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                Document intelligence platform
              </Link>
              <Link href="/industries/legal" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                Legal document review AI
              </Link>
              <Link href="/electronic-signature-software" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                Electronic signature software
              </Link>
              <Link href="/audit-trail-explained" className="rounded-full border border-purple-200 bg-purple-50 px-4 py-2 font-semibold text-purple-700 hover:bg-purple-100">
                Electronic signature audit trail
              </Link>
            </div>
          </section>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: 'What is AI document review?',
                  answer: 'AI document review uses artificial intelligence to automatically read, analyze, and extract insights from documents — including risk flags, key data points, and plain-language summaries.',
                },
                {
                  question: 'How fast is AI document review?',
                  answer: 'SpaceSign can analyze a standard contract in under 30 seconds. Batch processing handles hundreds of documents in minutes, compared to hours of manual review.',
                },
                {
                  question: 'Can AI review different types of documents?',
                  answer: 'Yes. AI document review works across contracts, agreements, reports, invoices, policies, and most business document types in PDF, Word, and text formats.',
                },
                {
                  question: 'What about document security?',
                  answer: 'SpaceSign uses end-to-end encryption, SOC 2 Type II compliance, and data isolation. Your documents are never used to train AI models and are deleted after processing.',
                },
              ].map((faq) => (
                <details key={faq.question} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                    {faq.question}
                    <span className="text-purple-600 text-xl">+</span>
                  </summary>
                  <p className="text-gray-600 mt-4 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="text-center mt-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Automate Document Review?
            </h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Stop spending hours on manual document review. Let AI handle the heavy lifting while your team focuses on decisions.
            </p>
            <a
              href="https://sign.pmspace.ai"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              Start Free Trial
            </a>
          </div>
        </article>
      </main>
    </EnglishWrapper>
  );
}
