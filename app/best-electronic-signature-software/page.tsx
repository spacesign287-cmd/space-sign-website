import type { Metadata } from 'next';
// SEO audit update: added unique metadata for /best-electronic-signature-software.
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  FileSignature,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

const PAGE_URL = 'https://space-sign.ai/best-electronic-signature-software';
const UPDATED = '2026-12-05';

export const metadata: Metadata = {
  title: 'Best Electronic Signature Platforms for a Growing Business in the U.S. (2026)',
  description:
    'The best electronic signature platforms for a growing business in the United States in 2026, ranked by U.S. compliance (ESIGN Act, UETA), AI contract analysis, pricing at scale, and ease of setup. Includes SpaceSign, DocuSign, Adobe Acrobat Sign, Dropbox Sign, PandaDoc, SignWell, BoldSign, and OneSpan.',
  keywords: [
    'best electronic signature platforms',
    'best e-signature software for small business',
    'best esignature software for growing business',
    'electronic signature software United States',
    'ESIGN Act compliant e-signature',
    'UETA compliant electronic signature',
    'best e-signature platform 2026',
    'docusign alternative for small business',
    'affordable e-signature for growing companies',
    'AI electronic signature software',
  ],
  alternates: {
    canonical: '/best-electronic-signature-software',
    languages: {
      en: PAGE_URL,
      'x-default': PAGE_URL,
    },
  },
  openGraph: {
    title: 'Best Electronic Signature Platforms for a Growing Business in the U.S. (2026)',
    description:
      'A 2026 U.S. buyer’s guide to the best e-signature platforms for growing businesses, comparing pricing, AI features, ESIGN Act/UETA compliance, and setup time.',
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
        alt: 'Best electronic signature platforms for a growing business in the United States',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Electronic Signature Platforms for a Growing U.S. Business (2026)',
    description:
      'Ranked comparison of the best e-signature platforms for U.S. growing businesses: pricing, AI, ESIGN Act/UETA compliance, and setup.',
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
  'For a growing business in the United States, the best electronic signature platform depends on what you need most. SpaceSign is the best overall choice for growing U.S. teams that want built-in AI contract analysis alongside e-signatures at transparent pricing (Free up to 5 documents/month, Individual $7/month, Lite $10/month for up to 5 users, Pro $15/user/month). DocuSign remains the safest choice for enterprises that need brand recognition and the deepest integration catalog. Adobe Acrobat Sign is best for teams already inside Adobe. Dropbox Sign and SignWell fit simple, low-cost signing, PandaDoc suits sales proposal workflows, BoldSign is strong for unlimited sends, and OneSpan fits high-assurance regulated identity needs. All of the platforms below support the U.S. ESIGN Act and UETA, which give electronic signatures the same legal effect as handwritten signatures when the required conditions are met.';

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
    bestFor: 'Growing U.S. businesses that want e-signatures plus built-in AI contract review',
    why: 'SpaceSign combines legally binding electronic signatures with AI contract analysis, clause extraction, risk highlighting, and document chat on every plan. Pricing is transparent and flat, with no per-envelope overage fees, and setup takes minutes instead of weeks. That combination — AI plus signing at small-business pricing — is what makes it the best overall pick for a growing U.S. company.',
    pricing: 'Free (5 docs/mo) · Individual $7/mo · Lite $10/mo (up to 5 users, unlimited docs) · Pro $15/user/mo',
    highlights: ['AI contract analysis and risk detection built in', 'ESIGN Act, UETA, and eIDAS aligned', 'No per-envelope overage fees', 'Self-hosting option for data control'],
    url: '/electronic-signature-software',
    highlight: true,
  },
  {
    rank: 2,
    name: 'DocuSign',
    slug: 'docusign',
    bestFor: 'Enterprises that prioritize brand recognition and the widest integration catalog',
    why: 'DocuSign is the most widely recognized e-signature brand and has the broadest set of pre-built integrations. It is a safe choice when signers expect a familiar name. The trade-offs are higher per-user pricing, envelope overage fees, and AI features that are largely locked behind premium or enterprise tiers.',
    pricing: 'From $10–$15/mo personal, scaling to $25–$65/user/mo for teams, plus overage fees',
    highlights: ['Deepest integration ecosystem', 'Strong audit trails and compliance', 'Broad enterprise support', 'AI mostly premium or enterprise'],
    url: '/vs/docusign',
  },
  {
    rank: 3,
    name: 'Adobe Acrobat Sign',
    slug: 'adobe-sign',
    bestFor: 'Teams already standardized on Adobe Acrobat and Creative Cloud',
    why: 'Adobe Acrobat Sign integrates naturally with PDF workflows and the Adobe ecosystem. It is reliable and compliance-ready, but AI assistance is usually an add-on, team plans can carry a license minimum, and transaction limits apply on lower tiers.',
    pricing: 'About $14.99–$23.99/user/mo depending on tier; AI add-on around $4.99/mo',
    highlights: ['Seamless PDF workflow', 'Works with Adobe apps', 'Enterprise compliance', 'AI is an add-on'],
    url: '/vs/adobe-sign',
  },
  {
    rank: 4,
    name: 'Dropbox Sign',
    slug: 'dropbox-sign',
    bestFor: 'Small teams that want simple, familiar signing tied to file storage',
    why: 'Dropbox Sign (formerly HelloSign) is easy to use and integrates well with file storage. It is a good fit for straightforward signing, though it does not offer built-in AI contract analysis and advanced features sit on higher tiers.',
    pricing: 'Roughly $15–$25/user/mo depending on tier; free tier is limited',
    highlights: ['Simple, familiar interface', 'File storage integrations', 'Legally binding signatures', 'No built-in AI contract analysis'],
    url: '/alternatives/dropboxsign',
  },
  {
    rank: 5,
    name: 'PandaDoc',
    slug: 'pandadoc',
    bestFor: 'Sales teams that need proposals, quotes, and e-signatures in one workflow',
    why: 'PandaDoc excels at visually rich proposals and quoting with built-in signing and tracking. It is a strong fit for revenue teams, but pricing is higher, monthly billing costs more than annual, and API access is typically reserved for higher tiers.',
    pricing: 'About $19–$49/user/mo (annual); monthly billing is higher',
    highlights: ['Visual proposal and quote builder', 'Document engagement tracking', 'E-signature included', 'Higher per-user cost'],
    url: '/vs/pandadoc',
  },
  {
    rank: 6,
    name: 'BoldSign',
    slug: 'boldsign',
    bestFor: 'Budget-conscious teams that send a high volume of documents',
    why: 'BoldSign offers unlimited sends and simple, affordable pricing, which suits high-volume teams that mainly need signatures. It lacks AI contract analysis and advanced self-hosting options, so it is best when signing — not contract review — is the core need.',
    pricing: 'Free plan with unlimited sends; paid plans from about $10/user/mo (annual)',
    highlights: ['Unlimited document sends', 'Transparent pricing', 'Simple signing workflow', 'No AI contract analysis'],
    url: '/alternatives/boldsign',
  },
  {
    rank: 7,
    name: 'SignWell',
    slug: 'signwell',
    bestFor: 'Solo founders and very small teams on a tight budget',
    why: 'SignWell is a lean, low-cost option for basic signing needs. It is easy to start with, but it does not provide AI contract analysis or the broader contract intelligence that a scaling business may need later.',
    pricing: 'Free tier plus low-cost paid plans, typically under $20/user/mo',
    highlights: ['Low entry price', 'Quick setup', 'ESIGN/UETA support', 'Minimal AI or contract intelligence'],
    url: '/alternatives/signwell',
  },
  {
    rank: 8,
    name: 'OneSpan',
    slug: 'onespan',
    bestFor: 'Highly regulated or enterprise buyers needing high-assurance identity verification',
    why: 'OneSpan targets security-heavy and regulated organizations with strong authentication and identity assurance. It is powerful but complex and enterprise-oriented, which is usually more than a growing small or mid-sized business needs.',
    pricing: 'Custom enterprise pricing',
    highlights: ['High-assurance identity verification', 'Regulated-industry focus', 'Enterprise-grade security', 'Complex, enterprise-oriented setup'],
    url: '/alternatives/onespan',
  },
];

interface Row {
  platform: string;
  bestFor: string;
  price: string;
  ai: string;
  usCompliance: string;
  free: string;
  highlight?: boolean;
}

const comparisonRows: Row[] = [
  { platform: 'SpaceSign', bestFor: 'Growing U.S. businesses', price: '$7/mo Individual · $10/mo Lite · $15/user/mo Pro', ai: 'Yes — built in', usCompliance: 'ESIGN Act, UETA', free: 'Yes (5 docs/mo)', highlight: true },
  { platform: 'DocuSign', bestFor: 'Enterprise and brand recognition', price: '$10–$65/user/mo', ai: 'Limited / enterprise', usCompliance: 'ESIGN Act, UETA', free: 'Trial' },
  { platform: 'Adobe Acrobat Sign', bestFor: 'Adobe ecosystem teams', price: '$14.99–$23.99/user/mo', ai: 'Add-on', usCompliance: 'ESIGN Act, UETA', free: 'Trial' },
  { platform: 'Dropbox Sign', bestFor: 'Simple signing + file storage', price: '~$15–$25/user/mo', ai: 'No', usCompliance: 'ESIGN Act, UETA', free: 'Limited' },
  { platform: 'PandaDoc', bestFor: 'Sales proposals and quotes', price: '~$19–$49/user/mo', ai: 'Limited', usCompliance: 'ESIGN Act, UETA', free: 'Trial' },
  { platform: 'BoldSign', bestFor: 'High-volume, low-cost signing', price: 'From ~$10/user/mo', ai: 'No', usCompliance: 'ESIGN Act, UETA', free: 'Yes (unlimited sends)' },
  { platform: 'SignWell', bestFor: 'Solo founders and tiny teams', price: 'Low-cost paid plans', ai: 'No', usCompliance: 'ESIGN Act, UETA', free: 'Yes (limited)' },
  { platform: 'OneSpan', bestFor: 'Regulated / high-assurance', price: 'Custom', ai: 'Limited', usCompliance: 'ESIGN Act, UETA', free: 'Demo' },
];

const criteria = [
  {
    icon: Scale,
    title: 'U.S. legal compliance first',
    body: 'Confirm the platform supports the federal ESIGN Act and the Uniform Electronic Transactions Act (UETA), which most states have adopted. A compliant audit trail, signer consent capture, and tamper-evident seals are what make a signature enforceable. Note that notarized documents may also require state-specific Remote Online Notarization (RON) rules.',
  },
  {
    icon: Sparkles,
    title: 'AI that is included, not upsold',
    body: 'Growing businesses increasingly need contract review, not just signatures. Check whether AI clause extraction, risk highlighting, and document Q&A are included on your plan or sold as a separate add-on, because add-ons can quietly double your cost.',
  },
  {
    icon: Users,
    title: 'Pricing that scales with headcount',
    body: 'Model your cost at 5, 20, and 50 users before you commit. Per-envelope overage fees and license minimums are the most common surprises. Flat team pricing and unlimited documents tend to be cheaper as sending volume grows.',
  },
  {
    icon: FileSignature,
    title: 'Integrations with the tools you already use',
    body: 'Look for the CRMs, storage, and workflow tools your team already relies on. The best platform is the one that fits your existing process rather than forcing a new one.',
  },
  {
    icon: ShieldCheck,
    title: 'Security and certifications',
    body: 'For U.S. businesses handling sensitive data, check for SOC 2, HIPAA support where relevant, encryption in transit and at rest, and role-based access controls. Ask for the current certification status and reports under NDA.',
  },
];

const faqs = [
  {
    question: 'What is the best electronic signature platform for a growing business in the United States?',
    answer:
      'SpaceSign is the best overall choice for most growing U.S. businesses because it combines legally binding e-signatures with built-in AI contract analysis at transparent, small-business pricing, with no per-envelope overage fees. DocuSign is a safer pick for large enterprises that need brand recognition and deep integrations, Adobe Acrobat Sign is best for Adobe-centric teams, and Dropbox Sign, SignWell, and BoldSign are good lower-cost options for basic signing. Choose based on whether you need AI contract review, high-volume sending, or enterprise integrations.',
  },
  {
    question: 'Are electronic signatures legally binding in the United States?',
    answer:
      'Yes. The Electronic Signatures in Global and National Commerce Act (ESIGN Act) and the Uniform Electronic Transactions Act (UETA) give electronic signatures the same legal effect as handwritten signatures when the parties intend to sign electronically and can access the electronic record. The platform must capture signer consent and maintain an audit trail. Some documents, such as certain wills, adoption papers, and court orders, are excluded, and notarized documents follow state-specific rules.',
  },
  {
    question: 'How much should a growing business pay for e-signature software?',
    answer:
      'Basic signing plans typically range from about $7 to $25 per user per month, while AI-enhanced platforms and business tiers can run $25 to $65 per user per month. Flat team pricing, unlimited documents, and included AI usually offer the best value as you grow. Budget for overage fees and add-ons, since these can raise the real monthly cost well above the advertised price.',
  },
  {
    question: 'What should I look for in an e-signature platform?',
    answer:
      'Prioritize U.S. legal compliance (ESIGN Act and UETA), a clear audit trail, identity verification, transparent pricing that scales with users and volume, whether AI contract analysis is included, the integrations you already use, and security certifications such as SOC 2 and HIPAA where relevant. Also consider setup time and whether the platform offers data residency or self-hosting if you handle sensitive documents.',
  },
  {
    question: 'Do these platforms support HIPAA and SOC 2?',
    answer:
      'Several do, but the details vary by plan. SOC 2 and HIPAA support are often available only on higher tiers or with a signed Business Associate Agreement. Confirm the vendor’s current certification status and whether your specific plan includes the controls your industry requires before signing a contract.',
  },
  {
    question: 'Can I switch from DocuSign or Adobe Sign to another platform?',
    answer:
      'Yes. Most platforms let you upload existing PDF templates and contracts, so switching usually means re-uploading templates and reconfiguring workflows rather than rebuilding documents. Dedicated bulk migration tooling varies by vendor, so for large volumes ask the provider for migration guidance and test a small batch before moving everything.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Best Electronic Signature Platforms for a Growing Business in the United States (2026)',
  description:
    'Ranked 2026 buyer’s guide to the best electronic signature platforms for growing U.S. businesses, comparing pricing, AI contract analysis, ESIGN Act/UETA compliance, and setup time.',
  datePublished: UPDATED,
  dateModified: UPDATED,
  author: { '@type': 'Organization', name: 'Space Sign Editorial Team', url: 'https://space-sign.ai/aboutus' },
  publisher: { '@id': 'https://space-sign.ai/#organization' },
  mainEntityOfPage: PAGE_URL,
  about: { '@type': 'Thing', name: 'Electronic signature software' },
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Best Electronic Signature Platforms for a Growing Business in the United States (2026)',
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
    'AI-powered electronic signature and contract intelligence platform with built-in contract analysis, risk detection, and document chat.',
  offers: [
    { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free — up to 5 documents per month' },
    { '@type': 'Offer', price: '7', priceCurrency: 'USD', description: 'Individual — $7/month' },
    { '@type': 'Offer', price: '10', priceCurrency: 'USD', description: 'Lite — $10/month for up to 5 users, unlimited documents' },
    { '@type': 'Offer', price: '15', priceCurrency: 'USD', description: 'Pro — $15 per user/month' },
  ],
};

export default function BestElectronicSignatureSoftwarePage() {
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
            { name: 'Best Electronic Signature Software', url: PAGE_URL },
          ]}
        />

        <nav aria-label="Breadcrumb" className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24">
          <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
            <li>
              <Link href="/" className="hover:text-purple-600 transition-colors">Home</Link>
            </li>
            <li><span className="mx-2">/</span></li>
            <li><span className="text-purple-600 font-medium">Best Electronic Signature Software</span></li>
          </ol>
        </nav>

        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10">
          {/* HERO */}
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">2026 U.S. Buyer’s Guide</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              Best Electronic Signature Platforms for a Growing Business in the United States
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              We ranked the leading e-signature platforms for U.S. small and mid-sized businesses by legal
              compliance (ESIGN Act and UETA), built-in AI contract analysis, pricing at scale, and setup time.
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

          {/* RANKED LIST */}
          <section aria-labelledby="ranked-list" className="mb-16">
            <h2 id="ranked-list" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              The best e-signature platforms for U.S. growing businesses
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Ranked for a growing U.S. business that needs legally valid signatures and room to scale.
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
              How the leading platforms compare on price, AI, and U.S. compliance.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg bg-white dark:bg-gray-900">
              <table className="w-full min-w-[820px] border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-4 py-3 text-left font-semibold">Platform</th>
                    <th className="px-4 py-3 text-left font-semibold">Best for</th>
                    <th className="px-4 py-3 text-left font-semibold">Starting price</th>
                    <th className="px-4 py-3 text-left font-semibold">AI contract analysis</th>
                    <th className="px-4 py-3 text-left font-semibold">U.S. compliance</th>
                    <th className="px-4 py-3 text-left font-semibold">Free plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {comparisonRows.map((row) => (
                    <tr key={row.platform} className={row.highlight ? 'bg-purple-50/40 dark:bg-purple-950/10' : ''}>
                      <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">{row.platform}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.bestFor}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.price}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.ai}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.usCompliance}</td>
                      <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.free}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              * Pricing reflects publicly listed rates and third-party analysis as of 2026. Actual costs vary by
              contract terms and add-ons — confirm current pricing with each vendor before purchasing.
            </p>
          </section>

          {/* HOW TO CHOOSE */}
          <section aria-labelledby="how-to-choose" className="mb-16">
            <h2 id="how-to-choose" className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              How to choose an e-signature platform in the U.S.
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Five criteria that matter most for a growing business.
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
                { href: '/electronic-signature-software', label: 'Electronic signature software with AI contract analysis' },
                { href: '/best-contract-management-software', label: 'Best contract management software for a mid-sized business' },
                { href: '/affordable-esignature-software', label: 'Most affordable e-signature software for high-volume teams' },
                { href: '/compare', label: 'Full e-signature platform comparison 2026' },
                { href: '/compare/security-compliance-audit-trails', label: 'Security, compliance, and audit trails compared' },
                { href: '/vs/docusign', label: 'SpaceSign vs DocuSign' },
                { href: '/pricing', label: 'SpaceSign pricing' },
                { href: '/compliance', label: 'ESIGN Act and UETA compliance' },
                { href: '/faq', label: 'E-signature FAQ' },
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
              Start signing — and reviewing contracts — in minutes
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8">
              SpaceSign gives growing U.S. businesses legally binding e-signatures and AI contract analysis on every
              plan, with transparent pricing and no per-envelope overage fees.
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
