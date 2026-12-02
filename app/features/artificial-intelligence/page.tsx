import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import ArtificialIntelligence from '@/components/ArtificialIntelligence';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'What is AI in SpaceSign?',
    answer:
      'SpaceSign AI is a set of document intelligence features built into the signing platform. It extracts clauses and metadata, flags risks, summarizes agreements, answers questions about documents, and helps route findings into approvals and e-signature.',
  },
  {
    question: 'Does SpaceSign AI replace legal review?',
    answer:
      'No. SpaceSign AI is designed to assist reviewers, not replace legal judgment. It highlights clauses, risks, and missing protections with references to the source document so qualified reviewers can decide what to accept or escalate.',
  },
  {
    question: 'What documents can SpaceSign AI analyze?',
    answer:
      'You can analyze PDF, Word (DOCX), and image-based documents, including NDAs, service agreements, employment contracts, vendor agreements, leases, and purchase orders. Scanned and native digital files are both supported.',
  },
  {
    question: 'Is my data used to train AI models?',
    answer:
      'SpaceSign documents its data-handling and AI training policies on the AI Trust page. Review those details or contact the team before uploading confidential or regulated documents.',
  },
  {
    question: 'Can AI review connect to e-signature?',
    answer:
      'Yes. AI findings can feed directly into approval workflows, e-signature requests, notarization when required, and a complete audit trail, so agreements move from review to signature in one platform.',
  },
];

export const metadata: Metadata = {
  title: 'Artificial Intelligence for E-Signatures and Contracts',
  description:
    'Explore SpaceSign AI: contract review, clause extraction, document chat, risk detection, and AI-assisted agreement workflows combined with secure e-signature and notarization.',
  keywords: [
    'AI e-signature',
    'artificial intelligence contract review',
    'AI document intelligence',
    'AI contract analysis',
    'document chat AI',
    'AI agreement workflow',
    'AI risk detection',
    'clause extraction',
    'SpaceSign AI',
  ],
  openGraph: {
    title: 'Artificial Intelligence for E-Signatures and Contracts | SpaceSign',
    description:
      'AI contract review, document chat, and risk detection inside a secure e-signature and notarization platform.',
    type: 'website',
    url: 'https://space-sign.ai/features/artificial-intelligence',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Artificial Intelligence',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artificial Intelligence for E-Signatures and Contracts | SpaceSign',
    description:
      'AI contract review, document chat, and risk detection inside a secure e-signature and notarization platform.',
    images: ['/images/icononly_transparent_nobuffer.png'],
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
    canonical: '/features/artificial-intelligence',
    languages: {
      'x-default': 'https://space-sign.ai/features/artificial-intelligence',
    },
  },
};

export default function ArtificialIntelligencePage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Features', url: 'https://space-sign.ai/features/libraries' },
          {
            name: 'Artificial Intelligence',
            url: 'https://space-sign.ai/features/artificial-intelligence',
          },
        ]}
      />
      <JsonLd
        id="artificial-intelligence-faq-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />
      <JsonLd
        id="artificial-intelligence-webpage-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Artificial Intelligence for E-Signatures and Contracts',
          description:
            'SpaceSign AI combines contract review, clause extraction, document chat, and risk detection with secure e-signature and notarization.',
          url: 'https://space-sign.ai/features/artificial-intelligence',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          about: [
            'Artificial Intelligence',
            'Contract Analysis',
            'Electronic Signature',
            'Document Intelligence',
          ],
        }}
      />
      <main className="min-h-screen grid-pattern-bg">
        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="transition-colors hover:text-purple-600">
                Home
              </Link>
            </li>
            <li>
              <span className="mx-2">/</span>
            </li>
            <li>
              <Link href="/features/libraries" className="transition-colors hover:text-purple-600">
                Features
              </Link>
            </li>
            <li>
              <span className="mx-2">/</span>
            </li>
            <li>
              <span className="font-medium text-purple-600">Artificial Intelligence</span>
            </li>
          </ol>
        </nav>

        <ArtificialIntelligence faqs={faqs} />

        <section className="container mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
              Related AI and agreement resources
            </h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/ai-contract-analysis"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI contract analysis software
              </Link>
              <Link
                href="/ai-document-review"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI document review tool
              </Link>
              <Link
                href="/products/ai-document-intelligence"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI document intelligence
              </Link>
              <Link
                href="/ai-trust"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI trust and transparency
              </Link>
              <Link
                href="/ai-systems-reference"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI systems reference
              </Link>
              <Link
                href="/features/libraries"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Platform libraries
              </Link>
            </div>
          </div>
        </section>
      </main>
    </EnglishWrapper>
  );
}
