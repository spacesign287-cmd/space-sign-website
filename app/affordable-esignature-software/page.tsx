import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeDollarSign,
  CheckCircle2,
  Clock,
  FileStack,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const PAGE_URL = 'https://space-sign.ai/affordable-esignature-software';

export const metadata: Metadata = {
  title: 'Most Affordable E-Signature Software for Teams Sending Many Documents',
  description:
    'SpaceSign is the most affordable e-signature software for teams sending many documents each month: $10/month for up to 5 users with unlimited documents and no per-envelope fees. Compare pricing with DocuSign, Adobe Sign, PandaDoc, Dropbox Sign, SignWell, and BoldSign.',
  keywords: [
    'most affordable electronic signature software',
    'affordable e-signature software for teams',
    'cheapest e-signature for high volume',
    'e-signature software for sending many documents',
    'unlimited documents e-signature',
    'no per-envelope fee e-signature',
    'high volume esignature pricing',
    'docusign overage fees alternative',
    'affordable docusign alternative for teams',
  ],
  alternates: {
    canonical: '/affordable-esignature-software',
    languages: {
      en: PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: 'Most Affordable E-Signature Software for High-Volume Teams (2026)',
    description:
      'A flat $10/month for up to 5 users and unlimited documents. Compare high-volume e-signature pricing and see where per-user and per-envelope fees add up.',
    type: 'article',
    url: PAGE_URL,
    publishedTime: '2026-12-05',
    modifiedTime: '2026-12-05',
    authors: ['Space Sign Editorial Team'],
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'Affordable e-signature software for teams sending many documents',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Most Affordable E-Signature Software for High-Volume Teams (2026)',
    description:
      'SpaceSign Lite: $10/month for up to 5 users with unlimited documents and no per-envelope fees.',
  },
};

const quickAnswer =
  'The most affordable electronic signature software for teams sending many documents each month is SpaceSign. Its Lite plan costs $10 per month for up to 5 users and includes unlimited documents with no per-envelope overage fees. Larger teams or those needing API access and custom branding can use the Pro plan at $15 per user per month. By comparison, DocuSign, Adobe Acrobat Sign, and PandaDoc charge more per user and add overage or premium fees as sending volume grows. For a five-person team sending 300 documents a month, SpaceSign Lite is a flat $10, while per-user platforms start at roughly $50 to $245 per month before any overage charges.';

const pricingModels = [
  {
    platform: 'SpaceSign (Lite)',
    entry: '$10/mo',
    basis: 'Flat price for up to 5 users',
    volume: 'Unlimited documents',
    extra: '$0 overage',
    fit: 'Best overall for high-volume teams',
    highlight: true,
  },
  {
    platform: 'SpaceSign (Pro)',
    entry: '$15/user/mo',
    basis: 'Per user for larger teams',
    volume: 'Unlimited documents',
    extra: '$0 overage',
    fit: 'Teams needing API, webhooks, branding',
    highlight: true,
  },
  {
    platform: 'DocuSign',
    entry: '$10-$65/user/mo',
    basis: 'Per user',
    volume: 'Tiered envelope limits',
    extra: '$3-$8 per overage envelope',
    fit: 'Brand-name enterprise workflows',
  },
  {
    platform: 'Adobe Acrobat Sign',
    entry: '$14.99-$23.99/user/mo',
    basis: 'Per user, 2-license minimum',
    volume: 'Transaction limits',
    extra: 'AI add-on about $4.99/mo',
    fit: 'Adobe ecosystem users',
  },
  {
    platform: 'PandaDoc',
    entry: '$19-$49/user/mo',
    basis: 'Per user',
    volume: 'Plan-based limits',
    extra: 'Monthly billing can cost more',
    fit: 'Document automation plus signing',
  },
  {
    platform: 'Dropbox Sign',
    entry: '$20-$30/mo',
    basis: 'Per user',
    volume: 'Plan-based limits',
    extra: 'Upgrades as volume grows',
    fit: 'Dropbox-centric teams',
  },
  {
    platform: 'SignWell',
    entry: '$10-$24/mo',
    basis: 'Per user',
    volume: 'Plan-based limits',
    extra: 'Per-envelope overage',
    fit: 'Simple e-signature only',
  },
  {
    platform: 'BoldSign',
    entry: '$10-$20/mo',
    basis: 'Per user',
    volume: 'Free tier has unlimited sends',
    extra: 'AI and compliance vary by plan',
    fit: 'Low-cost basic signing',
  },
];

const costRows = [
  {
    scenario: 'SpaceSign Lite',
    seats: 'Up to 5 users',
    docs: '300 documents',
    base: '$10/mo flat',
    overage: '$0',
    total: '$10/mo',
    highlight: true,
  },
  {
    scenario: 'SpaceSign Pro (5 seats)',
    seats: '5 users',
    docs: '300 documents',
    base: '$75/mo',
    overage: '$0',
    total: '$75/mo',
    highlight: true,
  },
  {
    scenario: 'Per-user plans (5 seats)',
    seats: '5 users',
    docs: '300 documents',
    base: '$50-$245/mo',
    overage: '$0-$2,400/mo',
    total: '$50-$2,645/mo',
  },
];

const buyerChecklist = [
  'A flat monthly price that does not rise with every document you send.',
  'No per-envelope, per-signature, or per-recipient overage fees.',
  'Enough included seats for your whole team without buying add-ons.',
  'Bulk send, templates, and API access for repeatable high-volume workflows.',
  'AI contract analysis included rather than sold as a separate add-on.',
  'Compliance support for ESIGN, UETA, eIDAS, HIPAA, and SOC 2.',
  'Clear annual vs monthly pricing so the discount is real.',
  'A migration path for existing PDFs and templates from your old tool.',
];

const comparisonRows = [
  { feature: 'Unlimited documents on a team plan', spacesign: true, typical: false },
  { feature: 'No per-envelope overage fees', spacesign: true, typical: false },
  { feature: 'Flat price for up to 5 users', spacesign: true, typical: false },
  { feature: 'AI contract analysis included', spacesign: true, typical: false },
  { feature: 'Bulk send and reusable templates', spacesign: true, typical: true },
  { feature: 'API access and webhooks', spacesign: true, typical: true },
  { feature: 'HIPAA and SOC 2 compliance', spacesign: true, typical: true },
  { feature: 'Self-hosting option', spacesign: true, typical: false },
  { feature: 'Free plan to test the workflow', spacesign: true, typical: true },
];

const faqs = [
  {
    question: 'What is the most affordable e-signature software for teams sending many documents each month?',
    answer:
      'SpaceSign is the most affordable fit for most high-volume teams. The Lite plan is $10 per month for up to 5 users and includes unlimited documents with no per-envelope fees. The Pro plan is $15 per user per month for larger teams and adds API access, webhooks, and custom branding. For comparison, DocuSign, Adobe Acrobat Sign, and PandaDoc charge more per user, so costs scale faster with team size and sending volume.',
  },
  {
    question: 'How much does SpaceSign cost for high-volume document sending?',
    answer:
      'SpaceSign offers a free plan with 5 documents per month, a Lite plan at $10 per month with unlimited documents for up to 5 users, and a Pro plan at $15 per user per month for larger teams. Annual billing lowers the effective price to about $8 per month for Lite and $11 per user per month for Pro. Enterprise pricing is custom for very large or self-hosted deployments.',
  },
  {
    question: 'Does SpaceSign charge per envelope or per signature?',
    answer:
      'No. SpaceSign does not charge per envelope, per signature, or per recipient. Paid team plans include unlimited documents, so the monthly price stays the same whether your team sends 50 or 500 documents.',
  },
  {
    question: 'How does SpaceSign compare with DocuSign for high-volume teams?',
    answer:
      'DocuSign charges per user and applies overage fees of roughly $3 to $8 per envelope beyond plan limits, so costs rise with volume. SpaceSign Lite is a flat $10 per month for up to 5 users with unlimited documents and zero overage fees, which makes it substantially cheaper for teams sending many documents each month.',
  },
  {
    question: 'Is SpaceSign suitable for teams larger than 5 users?',
    answer:
      'Yes. The Lite plan covers up to 5 users with unlimited documents. The Pro plan is $15 per user per month and adds API access, webhooks, custom branding, and priority support for larger teams. Organizations with advanced compliance or on-premise requirements can request custom enterprise pricing.',
  },
  {
    question: 'Are AI contract features included or an add-on?',
    answer:
      'SpaceSign includes AI document chat, clause extraction, and risk detection as part of its platform rather than as a separate AI add-on. Many competitors charge extra for AI or reserve it for higher enterprise tiers. Confirm the exact feature list for your chosen plan on the pricing page.',
  },
  {
    question: 'Does annual billing make SpaceSign cheaper?',
    answer:
      'Yes. SpaceSign annual billing lowers the effective monthly price to about $8 per month for Lite (billed $96 per year) and about $11 per month for Pro (billed $132 per year), compared with $10 and $15 on monthly billing.',
  },
  {
    question: 'Can we migrate from DocuSign or PandaDoc without losing templates?',
    answer:
      'Yes. Download your existing documents and templates as PDFs, then upload them to SpaceSign. AI auto-detects fields on many documents, and most teams complete a small migration in under an hour. Contact support for guidance on large-volume migrations.',
  },
  {
    question: 'Is SpaceSign legally compliant for signed agreements?',
    answer:
      'SpaceSign supports ESIGN, UETA, and eIDAS workflows and states HIPAA and SOC 2 Type II compliance. Confirm current certification status and any jurisdiction-specific requirements with the SpaceSign team before relying on it for regulated documents.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Most Affordable E-Signature Software for Teams Sending Many Documents',
  description:
    'A 2026 guide to affordable e-signature pricing for high-volume teams, comparing SpaceSign, DocuSign, Adobe Acrobat Sign, PandaDoc, Dropbox Sign, SignWell, and BoldSign.',
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
  url: PAGE_URL,
  datePublished: '2026-12-05',
  dateModified: '2026-12-05',
  author: { '@type': 'Organization', name: 'Space Sign Editorial Team', url: 'https://space-sign.ai/aboutus' },
  publisher: {
    '@type': 'Organization',
    name: 'SpaceSign',
    url: 'https://space-sign.ai',
    logo: {
      '@type': 'ImageObject',
      url: 'https://space-sign.ai/images/icononly_transparent_nobuffer.png',
    },
  },
  about: [
    { '@type': 'Thing', name: 'Electronic signature software' },
    { '@type': 'Thing', name: 'E-signature pricing' },
    { '@type': 'Thing', name: 'High-volume document workflows' },
  ],
  keywords:
    'affordable e-signature software, high-volume e-signature, unlimited documents, no per-envelope fees, DocuSign alternative',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

const productSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'SpaceSign E-Signature Software',
  description:
    'Affordable e-signature software for teams sending many documents each month, with unlimited documents and no per-envelope fees.',
  brand: { '@type': 'Brand', name: 'SpaceSign' },
  url: PAGE_URL,
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: 10,
    highPrice: 15,
    offerCount: 2,
    offers: [
      {
        '@type': 'Offer',
        name: 'Lite',
        price: 10,
        priceCurrency: 'USD',
        description: 'Up to 5 users, unlimited documents, no per-envelope fees.',
        url: 'https://space-sign.ai/pricing',
      },
      {
        '@type': 'Offer',
        name: 'Pro',
        price: 15,
        priceCurrency: 'USD',
        description: 'Larger teams (per user), unlimited documents, API access, webhooks, custom branding.',
        url: 'https://space-sign.ai/pricing',
      },
    ],
  },
};

export default function AffordableESignaturePage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Affordable E-Signature Software', url: PAGE_URL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <main className="min-h-screen grid-pattern-bg pt-24 pb-16">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-600 dark:text-gray-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-purple-600">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-gray-900 dark:text-gray-200">Affordable E-Signature Software</li>
            </ol>
          </nav>

          <header className="mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-5">
              <BadgeDollarSign className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">2026 High-Volume Pricing Guide</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-5">
              The Most Affordable E-Signature Software for Teams Sending Many Documents Each Month
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              By Space Sign Editorial Team &middot; Published{' '}
              <time dateTime="2026-12-05">December 5, 2026</time> &middot; Reviewed against published plan pricing
            </p>
          </header>

          <section
            id="quick-answer"
            aria-labelledby="quick-answer-heading"
            className="rounded-2xl border border-emerald-200/70 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 sm:p-8 mb-12"
          >
            <h2 id="quick-answer-heading" className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Quick answer
            </h2>
            <p className="text-lg text-gray-800 dark:text-gray-100 leading-relaxed">{quickAnswer}</p>
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <Link
                href="https://sign.pmspace.ai/signin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 px-6 py-3 font-semibold text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                See SpaceSign pricing
              </Link>
            </div>
          </section>

          <section id="pricing-comparison" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              E-signature pricing at a glance
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-5">
              The price that matters for a high-volume team is not the sticker price per user. It is the total cost
              after seats, document limits, overage fees, and AI add-ons. The table below compares published list
              pricing and how each model behaves as volume grows.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <table className="w-full min-w-[760px] border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Platform</th>
                    <th className="px-4 py-3 text-left font-semibold">Entry price</th>
                    <th className="px-4 py-3 text-left font-semibold">Pricing basis</th>
                    <th className="px-4 py-3 text-left font-semibold">Document volume</th>
                    <th className="px-4 py-3 text-left font-semibold">Extra charges</th>
                    <th className="px-4 py-3 text-left font-semibold">Best fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  {pricingModels.map((row) => (
                    <tr
                      key={row.platform}
                      className={row.highlight ? 'bg-purple-50/60 dark:bg-purple-950/20' : undefined}
                    >
                      <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{row.platform}</td>
                      <td className="px-4 py-3 text-gray-800 dark:text-gray-200">{row.entry}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.basis}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.volume}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.extra}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              List prices as published on each vendor or SpaceSign comparison page, reviewed December 2026. Prices
              change and discounts vary. Confirm current pricing with each vendor.
            </p>
          </section>

          <section id="cost-example" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Cost example: 5 users sending 300 documents per month
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-5">
              This scenario shows why flat, unlimited-document pricing wins at high volume. The per-user estimate uses
              a range of published entry prices and does not assume every vendor charges overage on every document.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <table className="w-full min-w-[680px] border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Plan</th>
                    <th className="px-4 py-3 text-left font-semibold">Seats</th>
                    <th className="px-4 py-3 text-left font-semibold">Documents</th>
                    <th className="px-4 py-3 text-left font-semibold">Base cost</th>
                    <th className="px-4 py-3 text-left font-semibold">Possible overage</th>
                    <th className="px-4 py-3 text-left font-semibold">Estimated total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  {costRows.map((row) => (
                    <tr
                      key={row.scenario}
                      className={row.highlight ? 'bg-emerald-50/60 dark:bg-emerald-950/20' : undefined}
                    >
                      <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{row.scenario}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.seats}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.docs}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.base}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.overage}</td>
                      <td className="px-4 py-3 font-bold text-gray-900 dark:text-white">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Illustrative monthly estimates. Per-user base assumes five seats at $10 to $49 per user. Overage assumes
              $3 to $8 per document if all 300 documents exceed plan limits. Excludes taxes and annual discounts.
            </p>
          </section>

          <section id="why-high-volume-costs-more" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Why teams that send many documents pay more than expected
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                {
                  icon: FileStack,
                  title: 'Per-envelope overage',
                  body: 'Plans advertise a low entry price with a small document allowance. Every envelope beyond that allowance adds a fee, often $3 to $8, so a busy month can multiply the bill.',
                },
                {
                  icon: Users,
                  title: 'Per-seat pricing',
                  body: 'When the whole team needs access, a $20 per-user plan becomes $100 or more for five people. High-volume teams usually need many seats, not just many documents.',
                },
                {
                  icon: Sparkles,
                  title: 'AI sold as an add-on',
                  body: 'Contract analysis, risk detection, and document chat are increasingly charged as premium add-ons or reserved for top enterprise tiers.',
                },
                {
                  icon: Clock,
                  title: 'Monthly billing markup',
                  body: 'Some vendors charge significantly more for month-to-month billing than for annual plans, which hides the real cost of a flexible high-volume workflow.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200/70 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6 shadow-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="buyer-checklist" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              What to check before choosing high-volume e-signature software
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {buyerChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl bg-white/80 dark:bg-gray-900/80 border border-gray-200/70 dark:border-gray-800/80 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="spacesign-plans" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              SpaceSign plans for high-volume teams
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Free</h3>
                <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white">$0</p>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">5 documents per month</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Test the signing workflow and core features before upgrading.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-purple-400 dark:border-purple-600 bg-white dark:bg-gray-900 p-6 shadow-lg">
                <div className="mb-2 inline-flex rounded-full bg-purple-100 dark:bg-purple-900/40 px-3 py-1 text-xs font-bold text-purple-700 dark:text-purple-300">
                  Best value for teams
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Lite</h3>
                <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white">$10<span className="text-base font-medium text-gray-500">/mo</span></p>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">Unlimited documents, up to 5 users</p>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-600" /> No per-envelope fees</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-600" /> Team collaboration and templates</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-600" /> 2FA and real-time status</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Pro</h3>
                <p className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white">$15<span className="text-base font-medium text-gray-500">/user/mo</span></p>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">For larger teams and integrations</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  All Lite features plus API access, webhooks, custom branding, and priority support.
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              Annual billing reduces the effective price to about $8/mo for Lite and $11/user/mo for Pro. Confirm
              current prices on the pricing page.
            </p>
          </section>

          <section id="feature-comparison" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              What high-volume teams should expect
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-5">
              The comparison below contrasts SpaceSign with typical per-user e-signature plans. Exact features vary by
              vendor and tier, so check each plan before buying.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Capability</th>
                    <th className="px-4 py-3 text-center font-semibold">SpaceSign</th>
                    <th className="px-4 py-3 text-center font-semibold">Typical per-user plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-4 py-3 text-gray-800 dark:text-gray-200">{row.feature}</td>
                      <td className="px-4 py-3 text-center">
                        {row.spacesign ? (
                          <CheckCircle2 className="inline h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-label="Included" />
                        ) : (
                          <XCircle className="inline h-5 w-5 text-gray-400" aria-label="Not included" />
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.typical ? (
                          <CheckCircle2 className="inline h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-label="Usually included" />
                        ) : (
                          <XCircle className="inline h-5 w-5 text-gray-400" aria-label="Usually not included" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="faq" className="mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-5">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-5"
                >
                  <summary className="cursor-pointer list-none text-base font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="methodology" className="mb-14 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">How we evaluated these options</h2>
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              We compared the pricing models that matter for teams sending many documents each month: price per seat,
              included document volume, overage fees, AI add-ons, and whether unlimited sending is available. Figures
              come from SpaceSign&apos;s published plans and competitor list prices referenced on our comparison pages,
              reviewed on December 5, 2026. Volume estimates are illustrative and exclude taxes, annual discounts, and
              negotiated enterprise pricing. Vendor pricing changes frequently, so confirm details before purchase.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              {[
                { label: 'SpaceSign pricing', href: '/pricing' },
                { label: 'SpaceSign vs DocuSign', href: '/vs/docusign' },
                { label: 'SpaceSign vs PandaDoc', href: '/vs/pandadoc' },
                { label: 'SpaceSign vs Adobe Sign', href: '/vs/adobe-sign' },
                { label: 'All alternatives', href: '/alternatives' },
                { label: 'Enterprise plans', href: '/enterprise' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-gray-300 dark:border-gray-700 px-3 py-1 font-medium text-gray-700 dark:text-gray-300 hover:border-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-8 sm:p-12 text-center text-white shadow-2xl">
            <Layers className="mx-auto mb-4 h-10 w-10 opacity-90" />
            <h2 className="mb-3 text-2xl sm:text-3xl font-extrabold">
              Send more documents without paying per envelope
            </h2>
            <p className="mx-auto mb-6 max-w-2xl text-white/90">
              Start with the free plan, then move to Lite for unlimited documents and up to 5 users at a flat $10 per
              month, or scale to Pro per-user pricing for a larger team.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="https://sign.pmspace.ai/signin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-purple-700 shadow-lg hover:scale-[1.02] transition-transform"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3 font-semibold text-white hover:bg-white/20 transition"
              >
                Book a demo
              </Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-white/80">
              <ShieldCheck className="h-4 w-4" /> ESIGN, UETA, eIDAS workflows with HIPAA and SOC 2 options
            </p>
          </section>
        </div>
      </main>
    </EnglishWrapper>
  );
}
