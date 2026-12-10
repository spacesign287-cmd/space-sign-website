import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import Microsoft365Integration from '@/components/Microsoft365Integration';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'What is the SpaceSign integration with Microsoft 365?',
    answer:
      'It connects SpaceSign to the Microsoft tools your team already uses: Outlook, Microsoft Teams, SharePoint, OneDrive, and Word. You can send documents for signature, approve agreements, and file completed records without switching to a separate application. SpaceSign keeps signature status, audit evidence, and document metadata in sync across every surface.',
  },
  {
    question: 'Do I need Microsoft 365 to use SpaceSign?',
    answer:
      'No. SpaceSign works as a standalone e-signature and agreement platform. The Microsoft 365 integration is optional and adds convenience for teams that want to sign, approve, and store agreements inside Outlook, Teams, SharePoint, or OneDrive.',
  },
  {
    question: 'Can I send a document for signature directly from Outlook?',
    answer:
      'Yes. Install the SpaceSign add-in for Outlook, compose an email, attach a document, and send it as a tracked envelope in one click. Recipients receive a secure signing link, and delivery, view, and completion events appear in the same message thread so you can follow progress without leaving your inbox.',
  },
  {
    question: 'How do approvals work in Microsoft Teams?',
    answer:
      'SpaceSign posts an approval card to a Teams channel or chat with a link to the agreement. Reviewers can open the document, leave comments, and approve or reject from the card. Every response is recorded in the audit trail, and the requester sees status updates in real time.',
  },
  {
    question: 'Where are signed documents stored in SharePoint or OneDrive?',
    answer:
      'You choose the target library or folder during setup. When an agreement is completed, SpaceSign saves the signed PDF, signature certificate, and audit report to that location with consistent naming and metadata. Existing version history and retention policies continue to apply.',
  },
  {
    question: 'Does the integration work with Word and other Office files?',
    answer:
      'Yes. You can edit agreements in Word and send them for signature without exporting to another format. Formatting, tracked changes, and fields carry through to the signed copy, and templates stay consistent with the clause and template libraries in SpaceSign.',
  },
  {
    question: 'How is access secured with Microsoft identity?',
    answer:
      'SpaceSign supports single sign-on with Microsoft Entra ID and can align access with your tenant policies, including multi-factor authentication. Signer identity, consent, timestamps, and document events are captured in a tamper-evident audit trail. Review the security and compliance pages for the controls that apply to your plan.',
  },
  {
    question: 'How do I set up the Microsoft 365 integration?',
    answer:
      'An administrator installs the SpaceSign app for Microsoft 365 from the Microsoft marketplace or your tenant admin center, then connects the SpaceSign workspace. After that, users can enable the Outlook add-in, add the Teams app to a channel, and choose SharePoint or OneDrive folders for automatic filing. The help center walks through each step.',
  },
];

export const metadata: Metadata = {
  title: 'Microsoft 365 Integration for E-Signature | SpaceSign',
  description:
    'Send, approve, and sign agreements inside Outlook, Microsoft Teams, SharePoint, OneDrive, and Word. Connect SpaceSign to Microsoft 365 for e-signature, AI review, and audit trails.',
  keywords: [
    'Microsoft 365 integration',
    'e-signature for Outlook',
    'sign documents in Teams',
    'SharePoint e-signature',
    'OneDrive electronic signature',
    'Word e-signature',
    'Microsoft Entra ID SSO',
    'SpaceSign Microsoft integration',
  ],
  openGraph: {
    title: 'Microsoft 365 Integration for E-Signature | SpaceSign',
    description:
      'Sign and approve agreements inside Outlook, Teams, SharePoint, OneDrive, and Word with SpaceSign.',
    type: 'website',
    url: 'https://space-sign.ai/features/microsoft-365-integration',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Microsoft 365 Integration',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Microsoft 365 Integration for E-Signature | SpaceSign',
    description:
      'Sign and approve agreements inside Outlook, Teams, SharePoint, OneDrive, and Word with SpaceSign.',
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
    canonical: '/features/microsoft-365-integration',
    languages: {
      'x-default': 'https://space-sign.ai/features/microsoft-365-integration',
    },
  },
};

export default function Microsoft365IntegrationPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Features', url: 'https://space-sign.ai/features/libraries' },
          {
            name: 'Microsoft 365 Integration',
            url: 'https://space-sign.ai/features/microsoft-365-integration',
          },
        ]}
      />
      <JsonLd
        id="microsoft-365-integration-faq-schema"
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
        id="microsoft-365-integration-webpage-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Microsoft 365 Integration for E-Signature',
          description:
            'SpaceSign connects to Microsoft 365 so teams can send, approve, and sign agreements inside Outlook, Teams, SharePoint, OneDrive, and Word.',
          url: 'https://space-sign.ai/features/microsoft-365-integration',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          about: [
            'Microsoft 365',
            'Electronic Signature',
            'Microsoft Outlook',
            'Microsoft Teams',
            'SharePoint',
            'OneDrive',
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
              <span className="font-medium text-purple-600">Microsoft 365 Integration</span>
            </li>
          </ol>
        </nav>

        <Microsoft365Integration faqs={faqs} />

        <section className="container mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
              Related integration and agreement resources
            </h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/features/integration-capabilities"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Integration capabilities
              </Link>
              <Link
                href="/features/artificial-intelligence"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Artificial intelligence
              </Link>
              <Link
                href="/features/digital-twin"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Agreement digital twin
              </Link>
              <Link
                href="/features/libraries"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Platform libraries
              </Link>
              <Link
                href="/security"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Security
              </Link>
              <Link
                href="/help"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Help center
              </Link>
            </div>
          </div>
        </section>
      </main>
    </EnglishWrapper>
  );
}
