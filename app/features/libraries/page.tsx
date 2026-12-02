import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import FeatureLibraries from '@/components/FeatureLibraries';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'Do I need technical skills to use SpaceSign libraries?',
    answer:
      'No. Each library is designed to be used visually. You can drag fields, choose templates, and configure approval steps from the interface. Teams that need deeper control can automate workflows through the API and integrations.',
  },
  {
    question: 'How do I choose which library to use?',
    answer:
      'Start with the task you need to complete. Use the E-Signature Library to collect signatures, the AI Document Intelligence Library to review and extract clauses, the Notarization Library when a notary is required, and the Agreement Management Library to coordinate the full lifecycle. Most workflows combine several libraries.',
  },
  {
    question: 'Can I use more than one library in a single workflow?',
    answer:
      'Yes. Libraries are designed to work together. For example, a contract can be reviewed with AI, routed for approval, signed electronically, notarized if needed, and stored with a complete audit trail — all inside one workflow.',
  },
  {
    question: 'Can I customize library elements?',
    answer:
      'Yes. You can add fields, adjust approval logic, and adapt templates to match your process. Custom libraries let you package those changes and reuse them across projects and teams.',
  },
  {
    question: 'Can I create my own libraries in SpaceSign?',
    answer:
      'Yes. You can build custom libraries that bundle your own templates, fields, workflows, and rules. Reusable libraries help teams standardize how agreements are created, reviewed, and signed.',
  },
];

export const metadata: Metadata = {
  title: 'SpaceSign Libraries: E-Signature, AI, Templates & More',
  description:
    'Explore six built-in SpaceSign libraries for e-signature, templates, AI document intelligence, notarization, agreement management, and compliance. Combine them in one workflow.',
  keywords: [
    'e-signature library',
    'contract template library',
    'AI document intelligence library',
    'online notarization library',
    'agreement management library',
    'compliance audit library',
    'document workflow libraries',
  ],
  openGraph: {
    title: 'SpaceSign Libraries: E-Signature, AI, Templates & More',
    description:
      'Six built-in libraries in one unified platform. Compose complete agreement workflows from AI review to signature, notarization, and audit.',
    type: 'website',
    url: '/features/libraries',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Libraries',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpaceSign Libraries: E-Signature, AI, Templates & More',
    description:
      'Six built-in libraries in one unified platform for AI review, e-signature, notarization, and audit.',
    images: ['/images/icononly_transparent_nobuffer.png'],
    creator: '@spacesign',
  },
  alternates: {
    canonical: '/features/libraries',
    languages: {
      'x-default': 'https://space-sign.ai/features/libraries',
    },
  },
};

export default function LibrariesPage() {
  return (
    <EnglishWrapper>
      <JsonLd
        id="libraries-faq-schema"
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
        id="libraries-collection-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'SpaceSign Libraries',
          description:
            'Six built-in SpaceSign libraries for e-signature, templates, AI document intelligence, notarization, agreement management, and compliance.',
          url: 'https://space-sign.ai/features/libraries',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          about: [
            'Electronic Signature',
            'Contract Templates',
            'AI Document Intelligence',
            'Online Notarization',
            'Agreement Management',
            'Compliance',
          ],
        }}
      />
      <main className="min-h-screen grid-pattern-bg">
        <FeatureLibraries faqs={faqs} />
      </main>
    </EnglishWrapper>
  );
}
