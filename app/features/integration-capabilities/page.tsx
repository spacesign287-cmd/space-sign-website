import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import IntegrationCapabilities from '@/components/IntegrationCapabilities';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import JsonLd from '@/components/seo/JsonLd';

const faqs = [
  {
    question: 'What systems can SpaceSign integrate with?',
    answer:
      'SpaceSign integrates with ERP, CRM, MRP, and BI systems, SQL and NoSQL databases, and any service exposing a REST API. Common targets include Salesforce, HubSpot, NetSuite, SAP, and Microsoft Dynamics.',
  },
  {
    question: 'Does SpaceSign offer an API?',
    answer:
      'Yes. SpaceSign provides a documented REST API and Cloud API for creating envelopes, sending for signature, checking status, and downloading completed documents programmatically.',
  },
  {
    question: 'Can I embed signing inside my own application?',
    answer:
      'Yes. Embedded signing lets you host the signing ceremony inside your own dashboards, portals, and SaaS products with a branded experience.',
  },
  {
    question: 'How do webhooks work in SpaceSign?',
    answer:
      'You can subscribe to envelope, signer, and document events. When an event fires, SpaceSign sends a payload to your endpoint so you can trigger downstream automations in real time.',
  },
  {
    question: 'Are there SDKs available?',
    answer:
      'SpaceSign provides client libraries for JavaScript, Python, and .NET to accelerate integration and reduce boilerplate code.',
  },
  {
    question: 'Is there a sandbox for testing integrations?',
    answer:
      'Yes. A sandbox environment with test credentials and sample data lets you develop and validate integrations safely before going live.',
  },
  {
    question: 'How does SpaceSign handle security for integrations?',
    answer:
      'Integrations use encrypted transport, scoped API credentials, and audit logging. SpaceSign supports SSO via SAML and OIDC and aligns with common compliance requirements.',
  },
  {
    question: 'Can AI review results flow into integrations?',
    answer:
      'Yes. Clause extraction, risk flags, and summaries can route into approval workflows, signature requests, and downstream systems automatically.',
  },
];

export const metadata: Metadata = {
  title: 'Integration Capabilities in SpaceSign',
  description:
    'Connect SpaceSign to your ERP, CRM, databases, and tools with REST APIs, webhooks, SDKs, and embedded signing. Automate agreement workflows across your tech stack.',
  keywords: [
    'SpaceSign integrations',
    'e-signature API',
    'embedded signing',
    'webhooks e-signature',
    'CRM integration e-signature',
    'ERP integration',
    'e-signature SDK',
  ],
  openGraph: {
    title: 'Integration Capabilities in SpaceSign',
    description:
      'Connect SpaceSign to your tech stack with REST APIs, webhooks, SDKs, and embedded signing.',
    type: 'website',
    url: '/features/integration-capabilities',
    siteName: 'SpaceSign',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Integration Capabilities',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Integration Capabilities in SpaceSign',
    description:
      'Connect SpaceSign to your tech stack with REST APIs, webhooks, SDKs, and embedded signing.',
    images: ['/images/icononly_transparent_nobuffer.png'],
    creator: '@spacesign',
  },
  alternates: {
    canonical: '/features/integration-capabilities',
    languages: {
      'x-default': 'https://space-sign.ai/features/integration-capabilities',
    },
  },
};

export default function IntegrationCapabilitiesPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Features', url: 'https://space-sign.ai/features/libraries' },
          {
            name: 'Integration Capabilities',
            url: 'https://space-sign.ai/features/integration-capabilities',
          },
        ]}
      />
      <JsonLd
        id="integration-capabilities-faq-schema"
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
        id="integration-capabilities-webpage-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Integration Capabilities in SpaceSign',
          description:
            'SpaceSign integration capabilities: REST APIs, webhooks, SDKs, embedded signing, and enterprise system connectors.',
          url: 'https://space-sign.ai/features/integration-capabilities',
          isPartOf: { '@id': 'https://space-sign.ai/#website' },
          about: [
            'Integration',
            'REST API',
            'Webhooks',
            'Embedded Signing',
            'Electronic Signature',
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
              <span className="font-medium text-purple-600">Integration Capabilities</span>
            </li>
          </ol>
        </nav>

        <IntegrationCapabilities faqs={faqs} />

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
                href="/features/microsoft-365-integration"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Microsoft 365 integration
              </Link>
              <Link
                href="/features/artificial-intelligence"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Artificial intelligence
              </Link>
              <Link
                href="/products/iam"
                className="rounded-full border border-slate-200 bg-white px-4 py-2 font-semibold text-violet-700 hover:border-violet-200 hover:bg-violet-50"
              >
                Intelligent agreement management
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
