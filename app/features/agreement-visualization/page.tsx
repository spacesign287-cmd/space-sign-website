import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import AgreementVisualization from '@/components/AgreementVisualization';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'What is immersive agreement visualization?',
    answer:
      'It is a live, visual view of an agreement. Instead of a static PDF, SpaceSign maps parties, clauses, obligations, approvals, and signatures into one connected view that updates as the agreement changes. Teams can understand status and risk at a glance rather than reconstructing meaning from text and email.',
  },
  {
    question: 'How is this different from a contract repository?',
    answer:
      'A repository stores files. Agreement visualization models them. SpaceSign extracts structured data from each document, connects obligations and approvals, and keeps the view synchronized with signature events, audit records, and integrations so the picture always reflects the current state of the deal.',
  },
  {
    question: 'What sources can feed the visual view?',
    answer:
      'Uploaded PDF, Word, and scanned agreements are processed by AI document intelligence. You can also connect CRM, ERP, procurement, and database systems through REST APIs and webhooks so related records and status flow into the visual model automatically.',
  },
  {
    question: 'Is the visualization updated in real time?',
    answer:
      'Yes. Signature events, document views, approvals, comments, and obligation changes update the view as they happen. Status indicators, lifecycle steps, and risk flags stay aligned with the underlying agreement without manual refreshes.',
  },
  {
    question: 'Can I customize what the visual view shows?',
    answer:
      'Yes. You can choose which layers to display, define custom fields and obligation categories, and create reusable views for legal, finance, and operations teams. Each audience sees the level of detail it needs without exposing sensitive data.',
  },
  {
    question: 'Does the visualization replace legal review?',
    answer:
      'No. Visualization helps reviewers see more, faster. It surfaces clauses, obligations, and risk with references to the source document, but qualified legal, finance, and compliance professionals remain responsible for judgment and final decisions.',
  },
  {
    question: 'How is agreement data secured?',
    answer:
      'SpaceSign protects documents and visual model data with encryption in transit and at rest, scoped access controls, audit logging, and deployment options that include shared cloud, private cloud, and self-hosted environments. Review the security and compliance pages for the controls that apply to your plan.',
  },
];

export const metadata: Metadata = {
  title: 'Immersive Agreement Visualization | SpaceSign',
  description:
    'See every agreement come to life. SpaceSign turns static documents into living, visual models that track clauses, obligations, approvals, signatures, and risk in real time.',
  keywords: [
    'agreement visualization',
    'visual contract analysis',
    'immersive agreement view',
    'real-time agreement tracking',
    'contract visualization software',
    'agreement digital twin',
    'AI contract visualization',
    'SpaceSign visualization',
  ],
  openGraph: {
    title: 'Immersive Agreement Visualization | SpaceSign',
    description:
      'A live, visual view of every agreement. Track clauses, obligations, approvals, and signatures in real time.',
    type: 'website',
    url: 'https://space-sign.ai/features/agreement-visualization',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Immersive Agreement Visualization',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Immersive Agreement Visualization | SpaceSign',
    description:
      'A live, visual view of every agreement. Track clauses, obligations, approvals, and signatures in real time.',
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
    canonical: '/features/agreement-visualization',
    languages: {
      'x-default': 'https://space-sign.ai/features/agreement-visualization',
    },
  },
};

export default function AgreementVisualizationPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Features', url: 'https://space-sign.ai/features/libraries' },
          {
            name: 'Immersive Agreement Visualization',
            url: 'https://space-sign.ai/features/agreement-visualization',
          },
        ]}
      />
      <JsonLd
        id="agreement-visualization-faq-schema"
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
        id="agreement-visualization-webpage-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Immersive Agreement Visualization',
          description:
            'SpaceSign turns agreements into living, visual models that track clauses, obligations, approvals, signatures, and risk in real time.',
          url: 'https://space-sign.ai/features/agreement-visualization',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          about: [
            'Agreement Visualization',
            'Contract Intelligence',
            'Electronic Signature',
            'Audit Trail',
          ],
        }}
      />
      <main className="min-h-screen grid-pattern-bg">
        <nav
          aria-label="Breadcrumb"
          className="container mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
        >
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
              <span className="font-medium text-purple-600">Immersive Agreement Visualization</span>
            </li>
          </ol>
        </nav>

        <AgreementVisualization faqs={faqs} />

        <section className="container mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
              Related agreement intelligence resources
            </h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/products/ai-document-intelligence"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI document intelligence
              </Link>
              <Link
                href="/features/digital-twin"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Agreement digital twin
              </Link>
              <Link
                href="/features/integration-capabilities"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Integration capabilities
              </Link>
              <Link
                href="/audit-trail-explained"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Audit trails explained
              </Link>
              <Link
                href="/features/artificial-intelligence"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI for e-signatures
              </Link>
              <Link
                href="/request-a-demo"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Request a demo
              </Link>
            </div>
          </div>
        </section>
      </main>
    </EnglishWrapper>
  );
}
