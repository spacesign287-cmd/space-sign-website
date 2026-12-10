import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import FeatureTimeline from '@/components/FeatureTimeline';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'When did electronic signatures become legally recognized?',
    answer:
      'Legal recognition arrived in stages. Utah passed the first US digital signature law in 1995, the Uniform Electronic Transactions Act (UETA) was approved in 1999, and the federal ESIGN Act was signed in 2000. In the EU, the 1999 Electronic Signatures Directive and later the eIDAS Regulation established a framework that made qualified electronic signatures legally equivalent to handwritten signatures.',
  },
  {
    question: 'What is the difference between a digital signature and an electronic signature?',
    answer:
      'An electronic signature is a broad legal concept for any electronic indication of intent to sign, such as a typed name or a drawn mark. A digital signature is a specific cryptographic technique that uses keys and hashing to prove the signer’s identity and detect tampering. Many e-signature workflows use digital signatures under the hood to secure and verify the evidence.',
  },
  {
    question: 'What did the ESIGN Act and UETA change?',
    answer:
      'Together they gave electronic records and signatures the same legal effect as paper, provided key conditions are met, such as consumer consent and record retention. ESIGN applies at the federal level in the United States, while UETA provides a model adopted by most states. They are the legal foundation most US e-signature workflows rely on today.',
  },
  {
    question: 'What is eIDAS and why does it matter?',
    answer:
      'eIDAS (Regulation (EU) No 910/2014) created a common European framework for electronic identification, signatures, timestamps, and seals. It defined simple, advanced, and qualified electronic signatures, and it gives qualified signatures the same legal effect as handwritten signatures across the EU. The revised eIDAS 2 framework adds the EU Digital Identity Wallet.',
  },
  {
    question: 'Why is post-quantum cryptography relevant to signatures?',
    answer:
      'Some widely used digital signature algorithms could be weakened by future quantum computers. NIST published its first post-quantum cryptography standards in 2024, including ML-DSA for digital signatures, so vendors and standards bodies can begin migrating to algorithms designed to resist quantum attacks.',
  },
  {
    question: 'How does SpaceSign build on this history?',
    answer:
      'SpaceSign combines AI document intelligence, electronic signatures, remote notarization, and audit-ready evidence in one platform. It applies the legal and cryptographic foundations described in this timeline to everyday agreement workflows, while adding AI review and structured agreement data on top.',
  },
];

export const metadata: Metadata = {
  title: 'The SpaceSign Timeline: The Evolution of E-Signatures',
  description:
    'Trace the laws and technology behind electronic signatures — from Diffie–Hellman and RSA to ESIGN, UETA, eIDAS, remote notarization, AI contract review, and post-quantum security.',
  keywords: [
    'history of electronic signatures',
    'e-signature timeline',
    'ESIGN Act history',
    'UETA electronic transactions',
    'eIDAS regulation timeline',
    'remote online notarization history',
    'digital signature history',
    'post-quantum signatures',
    'AI contract review history',
    'SpaceSign timeline',
  ],
  openGraph: {
    title: 'The SpaceSign Timeline: The Evolution of E-Signatures',
    description:
      'From public-key cryptography to AI-reviewed agreements — the laws and technology that made electronic signatures enforceable and trusted.',
    type: 'article',
    url: 'https://space-sign.ai/features/timeline',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'The SpaceSign Timeline',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The SpaceSign Timeline: The Evolution of E-Signatures',
    description:
      'From Diffie–Hellman to eIDAS 2 and post-quantum signatures — how electronic signatures became law and standard practice.',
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
    canonical: '/features/timeline',
    languages: {
      'x-default': 'https://space-sign.ai/features/timeline',
    },
  },
};

export default function TimelinePage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Features', url: 'https://space-sign.ai/features/libraries' },
          {
            name: 'Timeline',
            url: 'https://space-sign.ai/features/timeline',
          },
        ]}
      />
      <JsonLd
        id="timeline-faq-schema"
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
        id="timeline-webpage-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'The SpaceSign Timeline: The Evolution of E-Signatures',
          description:
            'A dated timeline of the laws and technologies behind electronic signatures, from public-key cryptography to eIDAS, remote notarization, AI contract review, and post-quantum security.',
          url: 'https://space-sign.ai/features/timeline',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          publisher: { '@id': 'https://space-sign.ai/#organization' },
          about: [
            'Electronic Signature',
            'Digital Signature',
            'ESIGN Act',
            'UETA',
            'eIDAS',
            'Remote Online Notarization',
            'Post-Quantum Cryptography',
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
              <span className="font-medium text-purple-600">Timeline</span>
            </li>
          </ol>
        </nav>

        <FeatureTimeline faqs={faqs} />
      </main>
    </EnglishWrapper>
  );
}
