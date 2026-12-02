import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import AgreementDigitalTwin from '@/components/AgreementDigitalTwin';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'What is an agreement digital twin?',
    answer:
      'An agreement digital twin is a living, data-connected model of a contract. It mirrors the agreement’s clauses, parties, obligations, approvals, signatures, and key dates, and it updates as the real agreement changes. Unlike a static PDF, it can surface risk, forecast renewals, and connect contract data to the systems and people that act on it.',
  },
  {
    question: 'Is a digital twin just a contract repository?',
    answer:
      'No. A repository stores documents. A digital twin models them. SpaceSign extracts structured data from each agreement, tracks obligations and status, connects to other systems through APIs and webhooks, and keeps a verifiable record of every change so teams can make decisions from the model rather than opening files one by one.',
  },
  {
    question: 'What data can a SpaceSign agreement digital twin track?',
    answer:
      'A twin can track parties, effective and expiration dates, renewal terms, payment and delivery obligations, approval status, signer identity and consent, clause-level risk flags, document versions, and related records from your CRM, ERP, or database. What it tracks depends on the documents you upload and the metadata you choose to capture.',
  },
  {
    question: 'How does the digital twin stay up to date?',
    answer:
      'SpaceSign updates the twin as documents are edited, reviewed, approved, signed, or notarized. Integrations, webhooks, and scheduled syncs can pull in status from your ERP, CRM, and other systems, while audit events capture who changed what and when. Automated alerts notify owners when an obligation or renewal date approaches.',
  },
  {
    question: 'Can I build a digital twin for contracts that are already signed?',
    answer:
      'Yes. Upload existing PDF, Word, or scanned agreements and AI document intelligence can extract clauses, dates, parties, and obligations into structured twin data. You can then assign owners, set reminders, and connect the record to your downstream systems without re-papering the contract.',
  },
  {
    question: 'Does a digital twin replace legal or compliance review?',
    answer:
      'No. An agreement digital twin helps reviewers and operators see more, faster. It highlights clauses, obligations, and risks with references to the source document, but qualified legal, finance, and compliance professionals remain responsible for judgment and final decisions.',
  },
  {
    question: 'Is agreement twin data secure?',
    answer:
      'SpaceSign protects documents and twin data with encryption in transit and at rest, scoped access controls, audit logging, and deployment options that include shared cloud, private cloud, and self-hosted environments. Review the security and compliance pages for the controls that apply to your plan.',
  },
];

export const metadata: Metadata = {
  title: 'Agreement Digital Twin Software',
  description:
    'Turn every contract into a living digital twin. SpaceSign mirrors obligations, approvals, signatures, and risk in real time with AI document intelligence, e-signature, audit trails, and integrations.',
  keywords: [
    'agreement digital twin',
    'contract digital twin',
    'digital twin software',
    'contract lifecycle intelligence',
    'living contract model',
    'real-time agreement tracking',
    'AI contract monitoring',
    'digital twin for contracts',
    'SpaceSign digital twin',
  ],
  openGraph: {
    title: 'Agreement Digital Twin Software | SpaceSign',
    description:
      'A living, verifiable replica of every agreement. Track obligations, approvals, signatures, renewals, and risk in real time.',
    type: 'website',
    url: 'https://space-sign.ai/features/digital-twin',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Agreement Digital Twin',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agreement Digital Twin Software | SpaceSign',
    description:
      'A living, verifiable replica of every agreement. Track obligations, approvals, signatures, renewals, and risk in real time.',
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
    canonical: '/features/digital-twin',
    languages: {
      'x-default': 'https://space-sign.ai/features/digital-twin',
    },
  },
};

export default function DigitalTwinPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Features', url: 'https://space-sign.ai/features/libraries' },
          {
            name: 'Agreement Digital Twin',
            url: 'https://space-sign.ai/features/digital-twin',
          },
        ]}
      />
      <JsonLd
        id="digital-twin-faq-schema"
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
        id="digital-twin-webpage-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Agreement Digital Twin Software',
          description:
            'SpaceSign turns agreements into living digital twins that track obligations, approvals, signatures, renewals, and risk in real time.',
          url: 'https://space-sign.ai/features/digital-twin',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          about: [
            'Agreement Digital Twin',
            'Contract Lifecycle Management',
            'Electronic Signature',
            'Document Intelligence',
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
              <span className="font-medium text-purple-600">Agreement Digital Twin</span>
            </li>
          </ol>
        </nav>

        <AgreementDigitalTwin faqs={faqs} />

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
                href="/products/iam"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Intelligent agreement management
              </Link>
              <Link
                href="/features/artificial-intelligence"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                AI for e-signatures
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
