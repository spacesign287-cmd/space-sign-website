import ComparisonSchema from '@/components/ComparisonSchema';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';
import EnglishWrapper from '@/components/EnglishWrapper';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SpaceSign vs Ironclad: Contract Analysis Comparison',
  description:
    'Compare SpaceSign vs Ironclad for contract analysis: AI review, clause extraction, pricing, deployment, and e-signature. See which platform fits your team.',
  keywords: [
    'space sign vs ironclad',
    'ironclad vs spacesign',
    'ironclad alternative',
    'contract analysis platform comparison',
    'contract analysis software',
    'ironclad pricing comparison',
    'cheaper than ironclad',
    'ironclad competitor',
  ],
  openGraph: {
    title: 'SpaceSign vs Ironclad: Contract Analysis Comparison',
    description:
      'Compare SpaceSign vs Ironclad on AI contract analysis, pricing, deployment, and e-signature.',
    type: 'article',
    url: '/vs/ironclad',
  },
  alternates: {
    canonical: '/vs/ironclad',
    languages: {
      'en': 'https://space-sign.ai/vs/ironclad',
      'x-default': 'https://space-sign.ai/vs/ironclad',
    },
  },
};

const ironcladFaqs = [
  {
    question: 'How does SpaceSign compare to Ironclad for contract analysis?',
    answer:
      'SpaceSign bundles AI contract analysis, clause extraction, risk detection, document comparison, and e-signature into one platform with self-serve pricing. Ironclad is an enterprise contract lifecycle management platform with AI features typically packaged into custom enterprise agreements.',
  },
  {
    question: 'Is SpaceSign cheaper than Ironclad?',
    answer:
      'SpaceSign publishes self-serve plans starting at $7/month with a free tier, so teams can evaluate the product before committing. Ironclad uses custom enterprise pricing that is generally structured around annual contracts.',
  },
  {
    question: 'Can SpaceSign handle contract lifecycle management?',
    answer:
      'SpaceSign focuses on contract analysis, review, comparison, and signature workflows rather than full enterprise CLM. Teams that need clause review, risk detection, and e-signature without a months-long implementation often choose SpaceSign; teams needing deep enterprise CLM configuration may prefer a dedicated CLM platform.',
  },
  {
    question: 'Does SpaceSign support HIPAA-compliant signing workflows?',
    answer:
      'SpaceSign supports HIPAA-compliant signing workflows with access controls, encryption, and a tamper-evident electronic signature audit trail. Healthcare teams can review agreements with AI before sending them for signature.',
  },
  {
    question: 'Can I migrate documents from Ironclad to SpaceSign?',
    answer:
      'Yes. Export your documents and templates from Ironclad as PDFs and upload them to SpaceSign. AI-assisted field detection helps place signature fields, and most teams can start sending documents the same day.',
  },
  {
    question: 'Where can I see a detailed Ironclad alternative breakdown?',
    answer:
      'The dedicated Ironclad alternative page compares feature differences, migration steps, and pricing in more detail. This page focuses on the head-to-head contract analysis comparison.',
  },
];

const comparisonRows = [
  { feature: 'AI contract analysis', spacesign: 'Included on all plans', ironclad: 'Enterprise tiers' },
  { feature: 'AI document review and clause extraction', spacesign: 'Included', ironclad: 'Enterprise tiers' },
  { feature: 'Contract risk detection', spacesign: 'Included', ironclad: 'Limited' },
  { feature: 'Document version comparison', spacesign: 'Included', ironclad: 'Available' },
  { feature: 'E-signature', spacesign: 'Included', ironclad: 'Included' },
  { feature: 'Enterprise CLM workflow configuration', spacesign: 'Lightweight workflows', ironclad: 'Advanced' },
  { feature: 'Self-serve pricing', spacesign: 'From $7/month', ironclad: 'Custom enterprise quote' },
  { feature: 'Free plan', spacesign: 'Yes', ironclad: 'No' },
  { feature: 'Deployment options', spacesign: 'Cloud or self-hosted', ironclad: 'Cloud with enterprise implementation' },
  { feature: 'Typical time to value', spacesign: 'Minutes', ironclad: 'Weeks to months' },
];

export default function IroncladComparisonPage() {
  return (
    <EnglishWrapper>
      <ComparisonSchema
        competitorName="Ironclad"
        competitorUrl="https://www.ironcladapp.com"
        pageUrl="/vs/ironclad"
        spaceSignPricing={[
          { price: '0', priceCurrency: 'USD', description: 'Free plan - 5 documents/month' },
          { price: '7', priceCurrency: 'USD', description: 'Individual plan - 5 documents/month' },
          { price: '15', priceCurrency: 'USD', description: 'Pro plan - Unlimited documents' },
        ]}
        competitorPricing={[
          { price: '50000', priceCurrency: 'USD', description: 'Reported enterprise minimum' },
          { price: '100000', priceCurrency: 'USD', description: 'Reported enterprise plus tier' },
        ]}
        faqs={ironcladFaqs}
        features={[
          'AI Contract Analysis',
          'AI Document Review',
          'Clause Extraction',
          'Risk Detection',
          'Document Comparison',
          'E-Signature',
          'Audit Trails',
          'HIPAA-Compliant Workflows',
          'Self-Hosted Deployment',
          'Transparent Pricing',
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Compare', url: 'https://space-sign.ai/compare' },
          { name: 'SpaceSign vs Ironclad', url: 'https://space-sign.ai/vs/ironclad' },
        ]}
      />

      <main className="min-h-screen grid-pattern-bg pt-24 pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
              <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">
                Contract Analysis Platform Comparison
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              SpaceSign vs Ironclad
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Compare contract analysis software side by side. See how SpaceSign&apos;s AI contract review,
              clause extraction, risk detection, and e-signature compare with Ironclad&apos;s enterprise CLM
              platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://sign.pmspace.ai/signin"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-102 transition-transform"
              >
                Start Free Trial
              </a>
              <Link
                href="/alternatives/ironclad"
                className="inline-flex items-center justify-center rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                Read the Ironclad alternative guide
              </Link>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-20">
            {[
              {
                title: 'AI analysis included',
                description: 'Contract analysis, clause extraction, and risk detection are part of the core platform.',
              },
              {
                title: 'Self-serve pricing',
                description: 'Start from $7/month or a free plan instead of a custom enterprise contract.',
              },
              {
                title: 'Minutes to value',
                description: 'Upload a contract and review AI findings without a multi-month implementation.',
              },
              {
                title: 'Signing built in',
                description: 'Move analyzed contracts directly into an e-signature workflow with audit trails.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6 shadow-md"
              >
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mb-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Contract Analysis Comparison
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                Feature-level comparison for teams evaluating a contract analysis platform.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg bg-white dark:bg-gray-900">
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-6 py-4 text-left font-semibold">Capability</th>
                    <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">SpaceSign</th>
                    <th className="px-6 py-4 text-center font-semibold">Ironclad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {comparisonRows.map((row, idx) => (
                    <tr key={row.feature} className={idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'}>
                      <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-200">{row.feature}</td>
                      <td className="px-6 py-4 text-center text-sm font-semibold text-purple-700 dark:text-purple-300 bg-purple-50/30 dark:bg-purple-950/10">
                        {row.spacesign}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-400">
                        {row.ironclad}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
              Competitor information is based on publicly available details as of November 2026. Enterprise
              packaging and feature availability can change; confirm current terms directly with the vendor.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 mb-20">
            <div className="rounded-2xl border border-purple-200/60 bg-white/80 dark:bg-gray-900/80 p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                When SpaceSign is the better fit
              </h2>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li>You want AI contract analysis and e-signature in one self-serve platform.</li>
                <li>You need to review NDAs, vendor agreements, and customer contracts quickly.</li>
                <li>You want transparent pricing with a free plan before committing.</li>
                <li>You need HIPAA-compliant signing workflows and audit-ready records.</li>
                <li>You want to deploy in minutes rather than run a long implementation project.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-200/60 bg-white/80 dark:bg-gray-900/80 p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                When Ironclad may be the better fit
              </h2>
              <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                <li>You need deep enterprise contract lifecycle management configuration.</li>
                <li>You have dedicated legal operations staff to manage a CLM rollout.</li>
                <li>You require custom approval matrices and complex clause libraries at scale.</li>
                <li>You have an existing enterprise procurement process for CLM vendors.</li>
              </ul>
            </div>
          </div>

          <div className="max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
              SpaceSign vs Ironclad FAQ
            </h2>
            <div className="space-y-4">
              {ironcladFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="bg-white/80 dark:bg-gray-900/80 rounded-2xl border border-gray-200/60 dark:border-gray-800/80 p-6"
                >
                  <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer list-none flex items-center justify-between">
                    {faq.question}
                    <span className="text-purple-600 text-xl">+</span>
                  </summary>
                  <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">Ready to Compare Contract Analysis Platforms?</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Upload a contract, review AI findings, and send it for signature in one workflow. Start with a free
              plan and explore the full comparison.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://sign.pmspace.ai/signin"
                className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 text-lg font-semibold text-purple-700 hover:scale-102 transition-transform shadow-xl"
              >
                Start Free Trial
              </a>
              <Link
                href="/request-a-demo"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </main>
    </EnglishWrapper>
  );
}
