import Link from 'next/link';
import type { Metadata } from 'next';
import EnglishWrapper from '@/components/EnglishWrapper';
import JsonLd from '@/components/seo/JsonLd';
import { faqPageSchema } from '@/lib/schema';
import { faqs, faqRelatedLinks } from '@/data/faqs';

const PAGE_URL = 'https://space-sign.ai/faq';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about SpaceSign: AI contract analysis, electronic signatures, security, compliance, pricing, supported formats, integrations, and support.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: 'Frequently Asked Questions | SpaceSign',
    description:
      'Answers to common questions about SpaceSign AI contract analysis, electronic signatures, security, compliance, and pricing.',
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'SpaceSign Frequently Asked Questions',
      },
    ],
  },
};

export default function FAQPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <JsonLd id="faq-page-schema" data={faqPageSchema(faqs, PAGE_URL)} />

        <section className="px-4 pb-4 pt-16 sm:px-6 md:pt-24">
          <div className="container mx-auto max-w-4xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-purple-600">
              SpaceSign Help Center
            </p>
            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              Clear answers about how SpaceSign analyzes contracts, collects electronic
              signatures, protects documents, and fits into your workflow. These answers are
              limited to capabilities described on the public website.
            </p>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6">
          <div className="container mx-auto max-w-4xl space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-100 bg-white p-6 shadow-sm [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer select-none items-center justify-between gap-4 text-left font-semibold text-gray-900 transition-colors hover:text-purple-700">
                  <h2 className="text-lg">{faq.question}</h2>
                  <span className="shrink-0 text-xl text-purple-600 transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6">
          <div className="container mx-auto max-w-4xl rounded-2xl border border-purple-100 bg-white/80 p-8">
            <h2 className="text-2xl font-bold text-gray-900">Explore related pages</h2>
            <p className="mt-2 text-gray-600">
              Learn more about the products and resources referenced in these answers.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {faqRelatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 font-medium text-purple-700 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/request-a-demo"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg"
              >
                Request a demo
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50"
              >
                View pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
    </EnglishWrapper>
  );
}
