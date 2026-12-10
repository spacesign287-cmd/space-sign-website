import Academia from '@/components/Academia';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';
import type { Metadata } from 'next';

const pageUrl = 'https://space-sign.ai/resources/academia';

export const metadata: Metadata = {
  title: 'SpaceSign for Academia',
  description:
    'Free e-signature tools and academic licensing for students, educators, and researchers. Request the SpaceSign academic toolkit with lesson slides, signing labs, document packs, and AI review exercises.',
  keywords: [
    'SpaceSign for academia',
    'e-signature for students',
    'electronic signature for universities',
    'academic toolkit',
    'free e-signature for education',
    'contract automation course',
    'digital signature teaching resources',
    'e-signature research license',
  ],
  alternates: {
    canonical: '/resources/academia',
    languages: {
      en: 'https://space-sign.ai/resources/academia',
      'x-default': 'https://space-sign.ai/resources/academia',
    },
  },
  openGraph: {
    title: 'SpaceSign for Academia',
    description:
      'Free tools and academic licensing for students, educators, and researchers. Bring real e-signatures and contract automation into the classroom.',
    type: 'website',
    url: pageUrl,
  },
};

const faqs = [
  {
    question: 'Is SpaceSign free for students?',
    answer:
      'Yes. The SpaceSign Learning Edition is free for students and includes the core signing workflow, templates, example documents, and audit trails. Students can create an account and start practising immediately.',
  },
  {
    question: 'How do universities get the full version?',
    answer:
      'Faculty, researchers, and departments can request SpaceSign University through the academic toolkit form. We confirm non-commercial eligibility and share academic pricing by email.',
  },
  {
    question: 'What is included in the academic toolkit?',
    answer:
      'The toolkit includes lesson-ready slides, signing labs, document packs, assessment questions, AI review exercises, and an optional office-hours session with our education team.',
  },
  {
    question: 'Can we use SpaceSign for research projects?',
    answer:
      'Yes. The academic license covers non-commercial teaching and research, including consent collection, collaboration agreements, and studies that require a verifiable signature trail.',
  },
  {
    question: 'Are signatures created with SpaceSign legally binding?',
    answer:
      'Yes. SpaceSign signatures are designed to meet the ESIGN Act, eIDAS, UETA, and PIPEDA, and every signed document includes a tamper-evident certificate of completion.',
  },
];

const faqSchema = {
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
};

export default function AcademiaPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai/' },
          { name: 'Resources', url: 'https://space-sign.ai/resources' },
          { name: 'SpaceSign for Academia', url: pageUrl },
        ]}
      />
      <JsonLd id="academia-faq-schema" data={faqSchema} />
      <main>
        <Academia />
      </main>
    </EnglishWrapper>
  );
}
