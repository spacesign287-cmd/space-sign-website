import type { Metadata } from 'next';
import PdfSign from '@/components/PdfSign';
import EnglishWrapper from '@/components/EnglishWrapper';

export const metadata: Metadata = {
  title: 'How to Sign a PDF Online Free | Step-by-Step Guide | SpaceSign',
  description: 'Learn how to sign a PDF online for free. AI-powered PDF signing tool with legally binding electronic signatures. ESIGN, UETA, and eIDAS compliant.',
  keywords: [
    'sign pdf',
    'how to sign pdf',
    'pdf signing online',
    'sign pdf free',
    'electronic signature pdf',
    'pdf sign tool',
  ],
  alternates: {
    canonical: '/pdf-sign',
    languages: {
      'en': 'https://space-sign.ai/pdf-sign',
      'x-default': 'https://space-sign.ai/pdf-sign',
    },
  },
  robots: {
    index: true,
    follow: true,
  },
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Sign a PDF',
  description: 'Step-by-step guide to signing a PDF document online with SpaceSign.',
  step: [
    {
      '@type': 'HowToStep',
      name: 'Upload Your PDF',
      text: 'Drag and drop your PDF file into the SpaceSign signing tool or click to browse and select it from your device.',
    },
    {
      '@type': 'HowToStep',
      name: 'Create Your Signature',
      text: 'Draw, type, or upload your signature using the built-in signature creator.',
    },
    {
      '@type': 'HowToStep',
      name: 'Place Signature on Document',
      text: 'Click anywhere on the PDF to place your signature. Resize and position it as needed.',
    },
    {
      '@type': 'HowToStep',
      name: 'Download Signed PDF',
      text: 'Download the signed PDF to your device or share it via email directly from the platform.',
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://space-sign.ai',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Sign PDF',
      item: 'https://space-sign.ai/pdf-sign',
    },
  ],
};

export default function PdfSignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <EnglishWrapper>
        <main className="min-h-screen grid-pattern-bg">
          <PdfSign />
        </main>
      </EnglishWrapper>
    </>
  );
}
