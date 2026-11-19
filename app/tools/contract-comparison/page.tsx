import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import ContractComparison from '@/components/ContractComparison';

const pageUrl = 'https://space-sign.ai/tools/contract-comparison';

const faqs = [
  {
    question: 'How does the free contract comparison tool work?',
    answer:
      'The tool reads the text from each document in your browser, aligns paragraphs heuristically, and compares wording. It highlights added, removed, and modified passages and creates a separate summary of payment-term changes.',
  },
  {
    question: 'Which files can I compare?',
    answer:
      'You can upload PDF, TXT, or Markdown files up to 20 MB per version, or paste the text of each version directly into the tool.',
  },
  {
    question: 'Is the comparison done by AI?',
    answer:
      'No. This free tool uses deterministic text alignment and comparison, not a generative AI model. It can miss changes in meaning, so review the highlighted passages and use qualified counsel for material revisions.',
  },
  {
    question: 'Does the tool store my contracts?',
    answer:
      'The comparison runs in your browser using local file reads. The tool does not need to send the document to a Space Sign server to produce the diff.',
  },
  {
    question: 'What should I check after comparing versions?',
    answer:
      'Confirm changes to liability, payment, termination, renewal, confidentiality, and governing-law clauses. Check the highlighted wording against the source, then decide whether the change needs negotiation or legal review.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Space Sign Contract Comparison Tool',
  url: pageUrl,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web browser',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description:
    'A free browser-based tool that compares two contract versions and highlights added, removed, modified, and payment-related changes.',
  isPartOf: {
    '@id': 'https://space-sign.ai/#organization',
  },
  mainEntity: {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  },
};

export const metadata: Metadata = {
  title: 'Free Contract Comparison Tool | Space Sign',
  description:
    'Compare two contract versions in your browser. See added, removed, and modified passages plus a payment-terms summary. PDF, TXT, or Markdown up to 20 MB.',
  keywords: [
    'contract comparison',
    'compare contracts',
    'contract diff',
    'compare contract versions',
    'contract redline',
    'added clauses',
    'removed clauses',
    'payment terms comparison',
    'free contract comparison tool',
  ],
  alternates: {
    canonical: '/tools/contract-comparison',
    languages: {
      en: pageUrl,
      'x-default': pageUrl,
    },
  },
  openGraph: {
    title: 'Free Contract Comparison Tool | Space Sign',
    description:
      'Compare two contract versions in your browser and review added, removed, and modified passages.',
    url: pageUrl,
    type: 'website',
  },
};

export default function ContractComparisonPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ContractComparison />

        <article className="container mx-auto max-w-4xl px-6 pb-16">
          <section aria-labelledby="how-it-works" className="mb-12">
            <h2 id="how-it-works" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              How this contract comparison works
            </h2>
            <p className="text-gray-600 mb-4">
              Add the original and revised versions. The tool extracts the text, aligns
              paragraphs, and compares the wording. The result separates three kinds of change:
            </p>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              {[
                {
                  title: 'Added',
                  text: 'Language that appears only in the revised version.',
                },
                {
                  title: 'Removed',
                  text: 'Language that appeared in the original but is gone.',
                },
                {
                  title: 'Modified',
                  text: 'Passages that still align but contain changed wording.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl p-5 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="text-gray-600">
              A separate summary highlights changes connected to payment terms, fees, invoices,
              billing, and related language.
            </p>
          </section>

          <section aria-labelledby="example" className="mb-12">
            <h2 id="example" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Example: reviewing a revised vendor agreement
            </h2>
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
              <p className="text-gray-600 mb-4">
                A vendor returns a revised master services agreement. A comparison can quickly
                show whether the revision:
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  'changes the liability cap or adds a carve-out;',
                  'moves a payment date or changes a late-payment charge;',
                  'adds an automatic renewal clause;',
                  'removes a termination right; or',
                  'changes the governing law or dispute forum.',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-indigo-600 font-bold">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 text-sm mt-4">
                The tool points you to the changed text. A reviewer still decides whether the
                change is acceptable and whether counsel should review it.
              </p>
            </div>
          </section>

          <section aria-labelledby="limits" className="mb-12">
            <h2 id="limits" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Limitations
            </h2>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <ul className="space-y-2 text-sm text-gray-700">
                {[
                  'The comparison is heuristic and may miss changes in meaning, especially where wording is reorganized.',
                  'PDF text quality affects the result; scanned or image-only PDFs may not extract reliably.',
                  'Tables, columns, and unusual layouts can make paragraph alignment less accurate.',
                  'The tool highlights differences; it does not decide which version is legally preferable.',
                  'It is not legal advice. Have qualified counsel review material contract revisions.',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-amber-700 font-bold">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="next-steps" className="mb-12">
            <h2 id="next-steps" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Next steps
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: 'Review clauses and risks with AI',
                  description: 'Identify common clauses, flag potential risks, and ask cited questions.',
                  href: '/ai-contract-analysis',
                },
                {
                  title: 'Run a free risk check',
                  description: 'Flag common risky terms and missing clauses in the browser.',
                  href: '/tools/contract-risk-detector',
                },
                {
                  title: 'Check supported formats',
                  description: 'See accepted file types and how to prepare a contract before upload.',
                  href: '/supported-file-formats',
                },
                {
                  title: 'Sign the approved version',
                  description: 'Upload the final PDF, place a signature, and download the signed file.',
                  href: '/esign-pdf',
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="bg-white rounded-xl p-5 border border-gray-100 hover:border-indigo-300 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 mb-1">{link.title}</h3>
                  <p className="text-sm text-gray-600">{link.description}</p>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="faq" className="mb-8">
            <h2 id="faq" className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="bg-white rounded-xl p-6 border border-gray-100"
                >
                  <summary className="font-semibold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
                    {faq.question}
                    <span aria-hidden="true" className="text-indigo-600 text-xl">
                      +
                    </span>
                  </summary>
                  <p className="text-gray-600 mt-3 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </article>
      </main>
    </EnglishWrapper>
  );
}
