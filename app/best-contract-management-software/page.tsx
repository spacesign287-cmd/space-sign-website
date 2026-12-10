import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Bot,
  Building2,
  CheckCircle2,
  FileSearch,
  FileSignature,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const PAGE_URL = 'https://space-sign.ai/best-contract-management-software';
const UPDATED = '2026-12-05';

export const metadata: Metadata = {
  title: 'Best Contract Management Software for a Mid-Sized Business (2026)',
  description:
    'The best contract management software for a mid-sized business in 2026, ranked by AI contract review, contract lifecycle management, e-signature, pricing at scale, and setup time. Includes SpaceSign, Ironclad, DocuSign CLM, PandaDoc, Juro, Concord, Contractbook, and LinkSquares.',
  keywords: [
    'best contract management software',
    'contract management software for mid-sized business',
    'best contract management software for mid-size companies',
    'mid-market contract management software',
    'CLM software for mid-sized business',
    'contract lifecycle management software',
    'AI contract management software',
    'best CLM software 2026',
    'contract management software comparison',
    'affordable contract management software',
    'Ironclad alternative for mid-market',
    'DocuSign CLM alternative',
  ],
  alternates: {
    canonical: '/best-contract-management-software',
    languages: {
      en: PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: 'Best Contract Management Software for a Mid-Sized Business (2026)',
    description:
      'A 2026 buyer’s guide to the best contract management software for mid-sized businesses, comparing AI contract review, CLM workflow, e-signature, pricing, and setup time.',
    type: 'article',
    url: PAGE_URL,
    publishedTime: UPDATED,
    modifiedTime: UPDATED,
    authors: ['Space Sign Editorial Team'],
    images: [
      {
        url: '/images/icononly_transparent_nobuffer.png',
        width: 512,
        height: 512,
        alt: 'Best contract management software for a mid-sized business',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Contract Management Software for a Mid-Sized Business (2026)',
    description:
      'Ranked comparison of the best contract management software for mid-sized businesses: AI review, CLM workflow, e-signature, pricing, and setup.',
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
};

const quickAnswer =
  'For a mid-sized business, the best contract management software depends on whether you mainly need contract review, contract lifecycle management (CLM), or e-signature. SpaceSign is the best overall choice for mid-sized teams that want AI contract analysis, clause extraction, risk detection, and legally binding e-signatures in one platform at transparent, per-seat pricing. Ironclad is best for legal-led CLM at scaling companies, DocuSign CLM is the natural pick if you already standardize on DocuSign eSignature, PandaDoc suits sales proposal and quote workflows, Juro fits collaborative sales-to-legal contracting, Concord and Contractbook are strong mid-market CLM options, and LinkSquares is best for AI contract analytics and repository search. Most mid-sized businesses do not need a full enterprise CLM in year one; they need review, workflow, and signing that work together without a long implementation.';

interface Platform {
  rank: number;
  name: string;
  slug: string;
  bestFor: string;
  why: string;
  pricing: string;
  highlights: string[];
  url: string;
  highlight?: boolean;
}

const platforms: Platform[] = [
  {
    rank: 1,
    name: 'SpaceSign',
    slug: 'spacesign',
    bestFor: 'Mid-sized teams that want AI contract review plus e-signature in one platform',
    why: 'SpaceSign combines AI contract analysis, clause extraction, risk highlighting, document chat, and legally binding e-signatures in a single platform. For a mid-sized business, that means one system for reviewing incoming contracts and getting them signed, instead of stitching together a review tool, a repository, and a separate signature vendor. Pricing is transparent and per-seat, setup takes minutes rather than weeks, and there is no long implementation project. That combination of AI review plus signing at mid-market pricing is what makes it the best overall pick for most mid-sized companies.',
    pricing: 'Free (5 docs/mo) · Individual $7/mo · Lite $10/mo (up to 5 users, unlimited docs) · Pro $15/user/mo',
    highlights: [
      'AI contract review, clause extraction, and risk detection built in',
      'Legally binding e-signatures in the same workflow',
      'No per-envelope overage fees',
      'Fast setup with a self-hosting option for data control',
    ],
    url: '/electronic-signature-software',
    highlight: true,
  },
  {
    rank: 2,
    name: 'Ironclad',
    slug: 'ironclad',
    bestFor: 'Legal-led CLM at scaling companies with dedicated legal ops',
    why: 'Ironclad is a mature contract lifecycle management platform built for legal teams that need configurable workflows, approval chains, and a single repository. It is a strong choice for a mid-sized company with a legal operations owner. The trade-offs are enterprise-style pricing, a longer implementation, and more configuration than a small team can absorb without dedicated admin time.',
    pricing: 'Quote-based enterprise pricing; typically a significant annual commitment',
    highlights: [
      'Deep CLM workflow and approval design',
      'Strong contract repository and reporting',
      'AI features built for legal teams',
      'Longer implementation and higher cost',
    ],
    url: '/vs/ironclad',
  },
  {
    rank: 3,
    name: 'DocuSign CLM',
    slug: 'docusign-clm',
    bestFor: 'Companies already standardized on DocuSign eSignature',
    why: 'DocuSign CLM (part of DocuSign Intelligent Agreement Management) is the natural upgrade if your team already sends every contract through DocuSign. It adds repository, workflow, and AI on top of the signing experience signers already know. It is a safe choice for continuity, but pricing is modular, features are split across plans and add-ons, and the total cost can climb quickly.',
    pricing: 'Modular, quote-based pricing tied to seats and modules',
    highlights: [
      'Familiar DocuSign signing experience',
      'Repository, workflow, and AI add-ons',
      'Broad integration catalog',
      'Costs rise with modules and volume',
    ],
    url: '/vs/docusign',
  },
  {
    rank: 4,
    name: 'PandaDoc',
    slug: 'pandadoc',
    bestFor: 'Sales teams that need proposals, quotes, and e-signatures together',
    why: 'PandaDoc is strongest when contracts are really sales documents: proposals, quotes, and order forms that need rich formatting, tracking, and a quick signature. For a mid-sized business with a revenue team that lives in proposals, it can replace two tools at once. It is less of a legal-grade CLM, and per-user pricing plus monthly billing premiums can add up.',
    pricing: 'About $19–$49/user/mo (annual); monthly billing is higher',
    highlights: [
      'Visual proposal and quote builder',
      'Document engagement tracking',
      'E-signature included',
      'Less focused on legal-grade CLM',
    ],
    url: '/vs/pandadoc',
  },
  {
    rank: 5,
    name: 'Juro',
    slug: 'juro',
    bestFor: 'Sales-to-legal collaboration with reusable, dynamic templates',
    why: 'Juro is built around collaboration between sales and legal, with dynamic templates, a browser-based editor, and a clean interface that non-lawyers can use. It is a good fit for mid-sized companies that want contracts to move through sales without becoming a bottleneck. It is narrower than a full enterprise CLM and best when template-driven contracting is the core need.',
    pricing: 'Quote-based mid-market pricing',
    highlights: [
      'Dynamic, self-serve contract templates',
      'Strong sales and legal collaboration',
      'Clean, modern interface',
      'Narrower than full enterprise CLM',
    ],
    url: '/products/iam',
  },
  {
    rank: 6,
    name: 'Concord',
    slug: 'concord',
    bestFor: 'Mid-market teams that want simple cloud CLM with collaboration',
    why: 'Concord offers cloud contract management with drafting, collaboration, approvals, and e-signature in a package that is easier to adopt than enterprise CLM. It suits mid-sized businesses that want a repository and workflow without a heavy implementation. It is less AI-forward than the top picks on this list.',
    pricing: 'Quote-based; tiered for mid-market teams',
    highlights: [
      'Cloud repository and collaboration',
      'Approvals and e-signature included',
      'Easier adoption than enterprise CLM',
      'Less advanced AI review',
    ],
    url: '/products/iam',
  },
  {
    rank: 7,
    name: 'Contractbook',
    slug: 'contractbook',
    bestFor: 'Small and mid-sized teams that want automation plus e-signature',
    why: 'Contractbook pairs template automation, a contract repository, and e-signature in a product designed for smaller teams. It is a practical step up from shared drives and email for a mid-sized business that is standardizing its contracting. It is not built for complex, multi-level enterprise approvals.',
    pricing: 'Tiered subscription pricing aimed at SMB and mid-market',
    highlights: [
      'Template automation and repository',
      'E-signature included',
      'Good fit for standardizing small teams',
      'Limited complex enterprise approvals',
    ],
    url: '/products/iam',
  },
  {
    rank: 8,
    name: 'LinkSquares',
    slug: 'linksquares',
    bestFor: 'AI contract analytics and repository search for mid-market legal teams',
    why: 'LinkSquares focuses on AI-powered contract analytics: extracting key terms from an existing contract library, making obligations searchable, and giving legal teams visibility into what they have signed. It is a strong choice when the primary problem is a messy archive rather than day-to-day workflow. It is less of an all-in-one signing and review tool for non-legal teams.',
    pricing: 'Quote-based; positioned for mid-market legal teams',
    highlights: [
      'AI extraction across existing contracts',
      'Searchable repository and reporting',
      'Strong for contract analytics',
      'Not a full e-signature-first platform',
    ],
    url: '/ai-contract-analysis',
  },
];

interface Row {
  platform: string;
  bestFor: string;
  price: string;
  ai: string;
  clm: string;
  esign: string;
  highlight?: boolean;
}

const comparisonRows: Row[] = [
  { platform: 'SpaceSign', bestFor: 'AI review + e-signature in one tool', price: '$7/mo Individual · $10/mo Lite · $15/user/mo Pro', ai: 'Yes — built in', clm: 'Review, workflow, signing', esign: 'Yes — built in', highlight: true },
  { platform: 'Ironclad', bestFor: 'Legal-led CLM at scale', price: 'Quote-based enterprise', ai: 'Yes — legal focus', clm: 'Deep / configurable', esign: 'Add-on / integration' },
  { platform: 'DocuSign CLM', bestFor: 'Existing DocuSign shops', price: 'Modular, quote-based', ai: 'Add-on', clm: 'Deep', esign: 'Yes — DocuSign' },
  { platform: 'PandaDoc', bestFor: 'Sales proposals and quotes', price: '~$19–$49/user/mo', ai: 'Limited', clm: 'Proposal-centric', esign: 'Yes' },
  { platform: 'Juro', bestFor: 'Sales-to-legal templates', price: 'Quote-based mid-market', ai: 'Limited', clm: 'Template-driven', esign: 'Yes' },
  { platform: 'Concord', bestFor: 'Simple cloud CLM', price: 'Quote-based', ai: 'Limited', clm: 'Moderate', esign: 'Yes' },
  { platform: 'Contractbook', bestFor: 'SMB/mid-market automation', price: 'Tiered subscription', ai: 'Limited', clm: 'Moderate', esign: 'Yes' },
  { platform: 'LinkSquares', bestFor: 'Contract analytics and search', price: 'Quote-based', ai: 'Yes — analytics', clm: 'Repository-centric', esign: 'Integration' },
];

const criteria = [
  {
    icon: Bot,
    title: 'AI review that is included, not bolted on',
    body: 'A mid-sized business rarely has a large legal team, so AI clause extraction, risk highlighting, and plain-language summaries do the first pass on incoming contracts. Check whether AI is included on your plan or sold as a separate add-on, because add-ons can quietly double the real cost.',
  },
  {
    icon: Workflow,
    title: 'Workflow that matches how you actually approve contracts',
    body: 'Map your real approval path — sales, finance, legal, and leadership — before you buy. The right CLM makes that path visible and auditable without forcing you to redesign your business around the software. Overly configurable tools often stall without a dedicated admin.',
  },
  {
    icon: FileSignature,
    title: 'E-signature built into the same workflow',
    body: 'If review and signing live in different systems, contracts get re-downloaded, renamed, and lost. A single workflow from draft to review to signature to filed copy removes the most common source of delay and version mistakes for a mid-sized team.',
  },
  {
    icon: Users,
    title: 'Pricing that scales with headcount, not envelopes',
    body: 'Model cost at 10, 25, and 100 users before you commit. Per-envelope overage fees and license minimums are the most common budget surprises. Flat per-seat pricing and unlimited documents usually win as sending volume grows.',
  },
  {
    icon: ShieldCheck,
    title: 'Security and compliance you can prove',
    body: 'Contracts contain your most sensitive commercial terms. Look for encryption in transit and at rest, role-based access, audit trails, and current SOC 2 status, plus HIPAA support where relevant. Ask for the current reports under NDA rather than relying on marketing pages.',
  },
];

const evaluation = [
  'AI contract review depth: clause extraction, risk detection, and plain-language summaries, and whether they are included on a normal plan.',
  'CLM depth: repository, templates, approvals, obligations, renewals, and reporting, balanced against implementation effort.',
  'E-signature and legal validity: enforceable signatures, signer identity, and a tamper-evident audit trail.',
  'Pricing at mid-market scale: cost at 10, 25, and 100 users, plus overage fees and license minimums.',
  'Time to value: whether a team without a dedicated legal-ops engineer can be productive in days rather than quarters.',
];

const faqs = [
  {
    question: 'What is the best contract management software for a mid-sized business?',
    answer:
      'SpaceSign is the best overall choice for most mid-sized businesses because it combines AI contract review, clause extraction, risk detection, and e-signature in one platform at transparent per-seat pricing, with no long implementation. Ironclad is a stronger fit for legal-led CLM at a scaling company, DocuSign CLM makes sense if you already use DocuSign, PandaDoc is best for sales proposals, and Juro, Concord, Contractbook, and LinkSquares each fit specific mid-market needs. Choose based on whether your priority is AI review, deep CLM workflow, sales contracting, or analytics on an existing contract archive.',
  },
  {
    question: 'What counts as a mid-sized business for contract management software?',
    answer:
      'For contract management, a mid-sized business (often called mid-market) is usually defined as roughly 100 to 1,000 employees, or a company with a growing volume of recurring contracts but no large legal operations department. That size typically needs a shared repository, standard templates, a clear approval path, AI-assisted review, and e-signature — but does not yet need the multi-year configuration and cost of an enterprise CLM built for thousands of users.',
  },
  {
    question: 'Do mid-sized businesses need full CLM software or just e-signature?',
    answer:
      'Most mid-sized businesses do not need a full enterprise CLM in year one. If contracts are signed but rarely reviewed, tracked, or renewed on time, a lighter platform that combines AI review, workflow, and e-signature delivers most of the value at a fraction of the cost and implementation effort. Full CLM becomes worthwhile when you have a legal operations owner, complex multi-level approvals, and a large existing contract library that needs systematic reporting.',
  },
  {
    question: 'How much does contract management software cost for a mid-sized business?',
    answer:
      'Lightweight platforms that combine review and e-signature can start from around $7 to $25 per user per month, while mid-market CLM platforms are typically quote-based and can run to several thousand dollars per year or more depending on seats and modules. Enterprise CLM contracts are usually higher and often require a significant annual commitment. Always model cost at your expected user count and document volume, and account for add-ons and overage fees.',
  },
  {
    question: 'What is the difference between contract management software and e-signature software?',
    answer:
      'E-signature software focuses on getting a document signed with a legally valid signature and audit trail. Contract management software (or CLM) adds the surrounding lifecycle: a repository, templates, drafting and collaboration, approvals, obligations, renewals, and reporting. Many mid-sized businesses now buy platforms that blend both, so a contract can move from draft to AI review to signature to a searchable repository in one system.',
  },
  {
    question: 'Can I migrate from Ironclad or DocuSign CLM to another platform?',
    answer:
      'Yes, but migration effort depends on how much history you need to carry over. Most platforms let you import existing PDFs and templates, so switching usually means re-uploading documents and reconfiguring workflows rather than rebuilding them. For a large contract library, ask the vendor for migration guidance and test a small batch before moving everything. Plan for the time needed to re-create approval paths and metadata.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Best Contract Management Software for a Mid-Sized Business (2026)',
  description:
    'Ranked 2026 buyer’s guide to the best contract management software for mid-sized businesses, comparing AI contract review, CLM workflow, e-signature, pricing, and setup time.',
  datePublished: UPDATED,
  dateModified: UPDATED,
  author: { '@type': 'Organization', name: 'Space Sign Editorial Team', url: 'https://space-sign.ai/aboutus' },
  publisher: { '@id': 'https://space-sign.ai/#organization' },
  mainEntityOfPage: PAGE_URL,
  about: { '@type': 'Thing', name: 'Contract management software' },
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Best Contract Management Software for a Mid-Sized Business (2026)',
  numberOfItems: platforms.length,
  itemListElement: platforms.map((p) => ({
    '@type': 'ListItem',
    position: p.rank,
    name: p.name,
    description: p.bestFor,
  })),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SpaceSign',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: 'https://space-sign.ai',
  description:
    'AI-powered contract management and electronic signature platform with built-in contract analysis, clause extraction, risk detection, and document chat.',
  offers: [
    { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free — up to 5 documents per month' },
    { '@type': 'Offer', price: '7', priceCurrency: 'USD', description: 'Individual — $7/month' },
    { '@type': 'Offer', price: '10', priceCurrency: 'USD', description: 'Lite — $10/month for up to 5 users, unlimited documents' },
    { '@type': 'Offer', price: '15', priceCurrency: 'USD', description: 'Pro — $15 per user/month' },
  ],
};

export default function BestContractManagementSoftwarePage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg pb-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
        <BreadcrumbSchema
          items={[
            { name: 'Home', url: 'https://space-sign.ai' },
            { name: 'Best Contract Management Software for a Mid-Sized Business', url: PAGE_URL },
          ]}
        />

        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24">
          <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <li>
              <Link href="/" className="hover:text-purple-600 transition-colors">Home</Link>
            </li>
            <li><span className="mx-2">/</span></li>
            <li><span className="text-purple-600 font-medium">Best Contract Management Software</span></li>
          </ol>
        </nav>

        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10">
          {/* HERO */}
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">2026 Mid-Market Buyer’s Guide</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              Best Contract Management Software for a Mid-Sized Business
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              We ranked the leading contract management platforms for mid-sized businesses by AI contract review,
              CLM workflow depth, e-signature, pricing at scale, and setup time — so you can tell an enterprise CLM
              apart from a tool you can actually run this quarter.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-3">Last updated {UPDATED}</p>
          </header>

          {/* QUICK ANSWER */}
          <section aria-label="Quick answer" className="mb-14 rounded-2xl border border-purple-200/70 bg-gradient-to-br from-purple-50 to-blue-50 dark:border-purple-900/40 dark:from-purple-950/20 dark:to-blue-950/20 p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Quick answer</h2>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{quickAnswer}</p>
          </section>

          {/* WHAT COUNTS AS MID-SIZED */}
          <section aria-labelledby="mid-sized" className="mb-14 rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8">
            <h2 id="mid-sized" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              What counts as a mid-sized business for contract management?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              For contract management, a mid-sized business — often called mid-market — is usually a company of
              roughly 100 to 1,000 employees, or one with a growing volume of recurring contracts but no large legal
              operations department. This is the stage where shared drives, spreadsheets, and email threads stop
              working, but a multi-year enterprise CLM implementation is still too heavy.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              A mid-sized business typically needs five things: a shared contract repository, standard templates, a
              clear approval path, AI-assisted first-pass review, and built-in e-signature. It usually does not yet
              need the deep, highly customized workflow and global reporting that enterprises buy — which is exactly
              why the rankings below weight time-to-value so heavily.
            </p>
          </section>

          {/* RANKED LIST */}
          <section aria-labelledby="ranked-list" className="mb-16">
            <h2 id="ranked-list" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              The best contract management software for a mid-sized business
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Ranked for a mid-sized team that needs contract review, workflow, and signing without a long implementation.
            </p>

            <ol className="space-y-6">
              {platforms.map((p) => (
                <li
                  key={p.slug}
                  className={`rounded-2xl border bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md p-6 sm:p-8 ${
                    p.highlight
                      ? 'border-purple-300 dark:border-purple-800 ring-1 ring-purple-200/60 dark:ring-purple-900/40'
                      : 'border-gray-200/60 dark:border-gray-800/80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        p.highlight
                          ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                      }`}>
                        {p.rank}
                      </span>
                      <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">{p.name}</h3>
                      {p.highlight && (
                        <span className="rounded-full bg-purple-100 dark:bg-purple-900/40 px-2.5 py-0.5 text-xs font-semibold text-purple-700 dark:text-purple-300">
                          Best overall
                        </span>
                      )}
                    </div>
                    <Link
                      href={p.url}
                      className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Best for: <span className="font-normal text-gray-700 dark:text-gray-300">{p.bestFor}</span>
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">{p.why}</p>

                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                    <span className="font-semibold">Pricing: </span>
                    {p.pricing}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-2">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-500" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          {/* COMPARISON TABLE */}
          <section aria-labelledby="comparison" className="mb-16">
            <h2 id="comparison" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Side-by-side comparison
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              How the leading contract management platforms compare on price, AI, CLM depth, and e-signature.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg bg-white dark:bg-gray-900">
              <table className="w-full min-w-[820px] border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Platform</th>
                    <th className="px-4 py-3 text-left font-semibold">Best for</th>
                    <th className="px-4 py-3 text-left font-semibold">Starting price</th>
                    <th className="px-4 py-3 text-left font-semibold">AI contract review</th>
                    <th className="px-4 py-3 text-left font-semibold">CLM depth</th>
                    <th className="px-4 py-3 text-left font-semibold">E-signature</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {comparisonRows.map((row) => (
                    <tr key={row.platform} className={row.highlight ? 'bg-purple-50/40 dark:bg-purple-950/10' : ''}>
                      <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{row.platform}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.bestFor}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.price}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.ai}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.clm}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.esign}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              * Pricing reflects publicly listed rates and third-party analysis as of 2026 and is often quote-based for
              CLM products. Actual costs vary by seats, modules, and contract terms — confirm current pricing with each
              vendor before purchasing.
            </p>
          </section>

          {/* HOW TO CHOOSE */}
          <section aria-labelledby="how-to-choose" className="mb-16">
            <h2 id="how-to-choose" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              How to choose contract management software for a mid-sized business
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Five criteria that matter most at mid-market scale.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {criteria.map((c) => (
                <div key={c.title} className="rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
                    <c.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{c.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOW WE EVALUATED */}
          <section aria-labelledby="methodology" className="mb-16 rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <FileSearch className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h2 id="methodology" className="text-2xl font-bold text-gray-900 dark:text-white">How we evaluated these platforms</h2>
            </div>
            <ul className="space-y-3">
              {evaluation.map((e) => (
                <li key={e} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-500" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section aria-labelledby="faq" className="mb-16">
            <h2 id="faq" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Frequently asked questions
            </h2>
            <div className="mt-6 space-y-5">
              {faqs.map((f) => (
                <div key={f.question} className="rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2">{f.question}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* INTERNAL LINKS */}
          <section aria-labelledby="related" className="mb-16 rounded-2xl border border-gray-200/60 dark:border-gray-800/80 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8">
            <h2 id="related" className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related resources</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                { href: '/ai-contract-analysis', label: 'AI contract analysis software' },
                { href: '/products/iam', label: 'Intelligent agreement management (CLM)' },
                { href: '/electronic-signature-software', label: 'Electronic signature software with AI review' },
                { href: '/best-electronic-signature-software', label: 'Best e-signature platforms for a growing business' },
                { href: '/vs/ironclad', label: 'SpaceSign vs Ironclad' },
                { href: '/vs/docusign', label: 'SpaceSign vs DocuSign' },
                { href: '/vs/pandadoc', label: 'SpaceSign vs PandaDoc' },
                { href: '/pricing', label: 'SpaceSign pricing' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline">
                  <ArrowRight className="h-4 w-4 shrink-0" />
                  {l.label}
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-8 sm:p-12 text-center text-white shadow-2xl">
            <Building2 className="h-10 w-10 mx-auto mb-4 text-white/90" />
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
              Review, manage, and sign contracts in one place
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8">
              SpaceSign gives mid-sized teams AI contract review and legally binding e-signatures on every plan, with
              transparent pricing and no per-envelope overage fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="https://sign.pmspace.ai/signin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-purple-700 shadow-xl hover:scale-102 transition-transform"
              >
                Start Free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
              >
                Book a Demo
              </Link>
            </div>
          </section>
        </div>
      </main>
    </EnglishWrapper>
  );
}
