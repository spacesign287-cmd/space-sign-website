import type { Metadata } from 'next';
import Link from 'next/link';
import EnglishWrapper from '@/components/EnglishWrapper';
import ContractRiskDetector from '@/components/ContractRiskDetector';

const pageUrl = 'https://space-sign.ai/tools/contract-risk-detector';

const faqs = [
  {
    question: 'How does the free contract risk detector work?',
    answer:
      'The tool reads the contract text in your browser and checks it against a set of pattern-based rules for common risk areas. It produces a risk score, clause coverage checklist, and suggestions for what to review.',
  },
  {
    question: 'Is the risk detector using AI?',
    answer:
      'No. This free tool uses deterministic pattern matching, not a generative AI model. It is a first-pass checklist, not a legal opinion, and it can produce false positives or miss issues.',
  },
  {
    question: 'Which risk areas does it check?',
    answer:
      'The rules cover categories such as liability, indemnification, automatic renewal, non-compete or exclusivity, IP assignment, liquidated damages, unilateral change rights, jury or class-action waivers, dispute resolution, confidentiality, and warranty disclaimers.',
  },
  {
    question: 'Which files can I upload?',
    answer:
      'You can upload PDF, TXT, or Markdown files up to 20 MB, or paste the contract text directly into the tool.',
  },
  {
    question: 'Does the tool store my contract?',
    answer:
      'The analysis runs in your browser using local file reads. The tool does not need to send the document to a Space Sign server to generate the report.',
  },
  {
    question: 'Can I rely on the risk score?',
    answer:
      'No. The score is a heuristic summary of pattern matches. It is not a legal risk assessment and does not replace review by qualified counsel. Use it to decide where to look, not what to sign.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Space Sign Contract Risk Detector',
  url: pageUrl,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web browser',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  description:
    'A free browser-based tool that flags common risky contract terms and missing clauses using pattern-based rules.',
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
  title: 'Free Contract Risk Detector | Space Sign',
  description:
    'Run a free browser-based first pass on a contract. Flag common risky terms, missing clauses, and one-sided language with a risk score. PDF, TXT, or Markdown up to 20 MB.',
  keywords: [
    'contract risk detector',
    'contract risk analysis',
    'risky contract clauses',
    'contract checker',
    'contract clause analyzer',
    'free contract analysis',
  ],
  alternates: {
    canonical: '/tools/contract-risk-detector',
    languages: {
      en: pageUrl,
      'x-default': pageUrl,
    },
  },
  openGraph: {
    title: 'Free Contract Risk Detector | Space Sign',
    description:
      'Flag common risky contract terms and missing clauses with a free browser-based first pass.',
    url: pageUrl,
    type: 'website',
  },
};

export default function ContractRiskDetectorPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ContractRiskDetector />

        <article className="container mx-auto max-w-4xl px-6 pb-16">
          <section aria-labelledby="how-it-works" className="mb-12">
            <h2 id="how-it-works" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              How this contract risk detector works
            </h2>
            <p className="text-gray-600 mb-4">
              The tool reads the text you provide and checks it against pattern-based rules for
              common contract risk areas. It returns:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'A risk score',
                  text: 'A heuristic 0-100 summary based on the rules that matched.',
                },
                {
                  title: 'Findings with excerpts',
                  text: 'The wording that triggered each rule, so you can check the source.',
                },
                {
                  title: 'Clause coverage',
                  text: 'A checklist showing whether important clause categories appear present.',
                },
                {
                  title: 'Review suggestions',
                  text: 'Prompts describing what to negotiate or check with counsel.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl p-5 border border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="checks" className="mb-12">
            <h2 id="checks" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Risk areas the rules cover
            </h2>
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
              <ul className="grid sm:grid-cols-2 gap-2 text-sm text-gray-600">
                {[
                  'Unlimited or uncapped liability',
                  'Broad indemnification',
                  'Automatic renewal / evergreen term',
                  'Non-compete or exclusivity',
                  'Broad IP assignment / work made for hire',
                  'Penalties or liquidated damages',
                  'Unilateral modification rights',
                  'Jury or class-action waivers',
                  'Non-solicitation',
                  'Assignment requiring consent',
                  'Mandatory arbitration',
                  'Extended payment terms',
                  'Perpetual or irrevocable license',
                  'Termination for convenience',
                  'Perpetual confidentiality obligation',
                  'Warranty disclaimer',
                  'Audit rights',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-violet-600 font-bold">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section aria-labelledby="example" className="mb-12">
            <h2 id="example" className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Example: a one-sided vendor agreement
            </h2>
            <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
              <p className="text-gray-600 mb-4">
                Suppose a vendor agreement contains an automatic renewal clause and an
                indemnity that covers the vendor&apos;s own negligence. A first pass may flag:
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                {[
                  'a high-severity automatic renewal finding with the renewal language quoted;',
                  'a high-severity indemnification finding tied to negligence language;',
                  'a missing liability cap in the clause-coverage checklist; and',
                  'a suggestion to add an opt-out window and narrow the indemnity.',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-violet-600 font-bold">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-600 text-sm mt-4">
                The findings tell you where to look. Counsel decides whether the terms are
                acceptable and how to negotiate them.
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
                  'The tool uses keyword and pattern matching, not legal reasoning or a generative AI model.',
                  'It can flag language that is acceptable in context (false positives) and miss risks phrased in unusual ways (false negatives).',
                  'Scanned or image-only PDFs may not extract text reliably.',
                  'The risk score is a heuristic summary, not a legal risk rating.',
                  'It is not legal advice. Have qualified counsel review important agreements.',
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
                  title: 'Compare two versions',
                  description: 'See exactly what changed between the original and the revised contract.',
                  href: '/tools/contract-comparison',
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
                  className="bg-white rounded-xl p-5 border border-gray-100 hover:border-violet-300 transition-colors"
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
                    <span aria-hidden="true" className="text-violet-600 text-xl">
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
