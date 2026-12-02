import SolutionsLibrary from '@/components/SolutionsLibrary';
import EnglishWrapper from '@/components/EnglishWrapper';
import Script from 'next/script';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SpaceSign Solutions Library | eSignature, AI, Notary & Agreement Management',
  description:
    'Explore six connected SpaceSign modules — eSignature, AI Document Intelligence, Remote Online Notarization, Agreement Management, Integrations, and Security — and combine them in one secure platform.',
  keywords:
    'esignature solutions, AI document intelligence, remote online notarization, agreement management, esignature platform modules, secure digital signing',
  openGraph: {
    title: 'SpaceSign Solutions Library',
    description:
      'Six connected modules in one secure agreement platform. Combine signing, AI analysis, notarization, and governance across every document workflow.',
    type: 'website',
    url: '/solutions',
  },
  alternates: {
    canonical: '/solutions',
    languages: {
      en: 'https://space-sign.ai/solutions',
      'x-default': 'https://space-sign.ai/solutions',
    },
  },
};

export default function SolutionsPage() {
  return (
    <EnglishWrapper>
      <Script id="solutions-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Do I need to use all six SpaceSign solutions together?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Each module works independently, so you can start with eSignature or AI Document Intelligence and add notarization, agreement management, integrations, or compliance controls as your needs grow. All modules share the same platform, data model, and audit trail when you combine them.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which SpaceSign solution should I start with?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Start with the step that creates the most friction in your current process. Most teams begin with eSignature to eliminate printing and chasing, then add AI Document Intelligence for review. Regulated teams often add Remote Online Notarization, and operations teams add Intelligent Agreement Management for post-signature tracking.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I combine multiple modules in a single workflow?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. A single workflow can collect signatures, run AI analysis, require notarization, and hand the executed document to agreement management. Use AI-assisted routing to decide which steps run in parallel and which require approval.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I build reusable templates and custom workflows?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Package your own templates, approval chains, fields, and signing logic, then reuse them across teams and projects. This keeps high-volume processes consistent while still allowing per-document customization.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are SpaceSign signatures legally binding and compliant?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign signatures are designed to be legally binding under the ESIGN Act, eIDAS, UETA, and PIPEDA, with SOC 2, HIPAA, and eIDAS-aligned controls. Every signed document includes a tamper-evident audit trail, signer metadata, and a downloadable certificate of completion.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I integrate SpaceSign with my existing tools?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. SpaceSign provides APIs, webhooks, and pre-built connectors for CRMs, document storage, and workflow tools, so signing status and audit data stay in sync with the systems your team already uses.',
              },
            },
          ],
        })}
      </Script>
      <main className="min-h-screen grid-pattern-bg">
        <SolutionsLibrary />
      </main>
    </EnglishWrapper>
  );
}
