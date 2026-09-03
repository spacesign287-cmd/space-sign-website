import type { Metadata } from 'next';
import CreateDigitalSignature from '@/components/CreateDigitalSignature';
import EnglishWrapper from '@/components/EnglishWrapper';

export const metadata: Metadata = {
  title: 'How to Create a Digital Signature | Free Online Tool | SpaceSign',
  description: 'Learn how to create a legally binding digital signature online for free. Step-by-step guide with AI-powered signing, ESIGN & eIDAS compliant.',
  keywords: [
    'create digital signature',
    'how to create digital signature',
    'digital signature online',
    'create electronic signature',
    'free digital signature',
    'legally binding digital signature',
  ],
  alternates: {
    canonical: '/create-digital-signature',
    languages: {
      'en': 'https://space-sign.ai/create-digital-signature',
      'x-default': 'https://space-sign.ai/create-digital-signature',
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
  name: 'How to Create a Digital Signature',
  description: 'Step-by-step guide to creating a legally binding digital signature online with SpaceSign.',
  step: [
    {
      '@type': 'HowToStep',
      name: 'Create a Free Account',
      text: 'Sign up for a free SpaceSign account. No credit card required.',
    },
    {
      '@type': 'HowToStep',
      name: 'Upload Your Document',
      text: 'Drag and drop any PDF, Word, or image file into the platform.',
    },
    {
      '@type': 'HowToStep',
      name: 'Draw or Type Your Signature',
      text: 'Use the signature tool to draw your signature with a mouse or trackpad, type it in a styled font, or upload an image of your handwritten signature.',
    },
    {
      '@type': 'HowToStep',
      name: 'Place and Save',
      text: 'Click on the document where you want the signature to appear, then download or send the signed document.',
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
      name: 'Create Digital Signature',
      item: 'https://space-sign.ai/create-digital-signature',
    },
  ],
};

export default function CreateDigitalSignaturePage() {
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
          <CreateDigitalSignature />
        </main>
      </EnglishWrapper>
    </>
  );
}
