'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Megaphone,
  Users,
  Handshake,
  Camera,
  ShieldCheck,
  FileSignature,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Building2,
  BookOpen,
  Clock,
  BadgeCheck,
  PenTool,
  Ticket,
  FileText,
  Briefcase,
  Home,
  Heart,
  GraduationCap,
  Laptop,
  Scale,
  Microscope,
  HandHeart,
  ShoppingCart,
  Network,
  Anchor,
  Ship,
  Fuel,
  Hotel,
  Calculator,
  Truck,
  Landmark,
} from 'lucide-react';
import { caseStudiesData } from '@/app/case-studies/caseStudiesData';
import { marketingMarketFaqs } from '@/data/marketing-market-faqs';

const heroTasks = [
  'Influencer and creator agreements',
  'Agency retainers and statements of work',
  'Media buys and insertion orders',
  'Model, talent, and photo releases',
  'Sponsorship and event contracts',
  'Campaign vendor NDAs and terms',
  'Sweepstakes rules and waivers',
  'Brand ambassador and partner deals',
];

const valueCards = [
  {
    icon: Clock,
    title: 'Move at campaign speed',
    description:
      'Send an agreement in minutes and let creators and vendors sign from their phones, so approvals never hold up a launch date.',
    accent: 'from-blue-600 to-indigo-600',
  },
  {
    icon: ShieldCheck,
    title: 'Keep every deal brand-safe',
    description:
      'AI review flags missing usage rights, exclusivity gaps, auto-renewals, and off-playbook terms before anything is signed.',
    accent: 'from-rose-500 to-pink-600',
  },
  {
    icon: FileSignature,
    title: 'Prove every signature',
    description:
      'A tamper-evident audit trail records who signed, when, and from where, giving legal and finance a clean record for every campaign.',
    accent: 'from-emerald-500 to-teal-600',
  },
];

const useCases = [
  {
    icon: Megaphone,
    title: 'Influencer and creator agreements',
    description:
      'Lock in deliverables, usage rights, exclusivity, and payment terms with a guided signing flow creators can finish from their phones.',
    href: '/electronic-signature-software',
  },
  {
    icon: Handshake,
    title: 'Agency retainers and SOWs',
    description:
      'Route statements of work, retainer agreements, and change orders through the right approvals before work begins.',
    href: '/products/iam',
  },
  {
    icon: Users,
    title: 'Media buying and insertion orders',
    description:
      'Sign insertion orders, sponsorship placements, and ad agreements with publishers and networks without email ping-pong.',
    href: '/industries/procurement',
  },
  {
    icon: Camera,
    title: 'Talent, model, and photo releases',
    description:
      'Collect signed releases and usage consent from talent, photographers, and models in the same place as the campaign brief.',
    href: '/industries/legal',
  },
  {
    icon: Ticket,
    title: 'Sponsorships and event contracts',
    description:
      'Execute sponsor agreements, venue contracts, and vendor terms before the event opens its doors.',
    href: '/industries/hospitality',
  },
  {
    icon: ShieldCheck,
    title: 'Campaign NDAs and partner terms',
    description:
      'Protect creative, data, and launch plans with NDAs, co-marketing agreements, and partner terms that are easy to send and track.',
    href: '/industries/legal',
  },
];

const exampleWorkflows = [
  {
    icon: Megaphone,
    title: 'Creator campaign kit',
    description:
      'Bundle an influencer agreement, content usage release, and campaign NDA into one request with a shared deadline.',
    href: '/electronic-signature-software',
  },
  {
    icon: Handshake,
    title: 'Agency retainer and SOW',
    description:
      'Send a master retainer with a scoped SOW, route internal budget approval, and collect signatures in order.',
    href: '/products/iam',
  },
  {
    icon: Ticket,
    title: 'Event sponsorship packet',
    description:
      'Collect a sponsor agreement, venue terms, and vendor waivers before the event run-of-show is locked.',
    href: '/industries/hospitality',
  },
  {
    icon: Camera,
    title: 'Brand asset usage release',
    description:
      'Capture signed photo and likeness releases with every shoot so every asset is cleared for paid and organic use.',
    href: '/online-notary-services',
  },
];

const relatedPosts = [
  {
    title: 'The complete guide to e-signature law and enforceability',
    href: '/blog/e-signature-legal-guide-complete',
    category: 'Compliance',
  },
  {
    title: 'AI contract analysis that cuts review time',
    href: '/blog/ai-contract-analysis-reduces-review-time',
    category: 'AI Review',
  },
  {
    title: 'Workflow automation templates for faster approvals',
    href: '/blog/workflow-automation-templates',
    category: 'Workflows',
  },
  {
    title: 'Mobile signing best practices for busy counterparties',
    href: '/blog/mobile-signing-best-practices',
    category: 'Mobile',
  },
  {
    title: 'E-signature guide for small business teams',
    href: '/blog/e-signature-small-business-guide',
    category: 'Guides',
  },
  {
    title: 'How SpaceSign compares with DocuSign',
    href: '/blog/docusign-alternative-comparison',
    category: 'Comparison',
  },
];

const moreMarkets = [
  {
    icon: Calculator,
    name: 'Accounting & Tax',
    href: '/industries/accounting-and-tax',
    points: ['client engagement letters', 'e-file authorizations', 'tax approvals'],
  },
  {
    icon: Building2,
    name: 'Construction',
    href: '/industries/construction',
    points: ['subcontractor onboarding', 'change orders', 'lien waivers'],
  },
  {
    icon: GraduationCap,
    name: 'Education',
    href: '/industries/education',
    points: ['enrollment forms', 'faculty contracts', 'consent forms'],
  },
  {
    icon: Landmark,
    name: 'Government',
    href: '/industries/government',
    points: ['procurement', 'inter-agency agreements', 'public records'],
  },
  {
    icon: Heart,
    name: 'Healthcare',
    href: '/industries/healthcare',
    points: ['patient consent', 'business associate agreements', 'intake'],
  },
  {
    icon: ShieldCheck,
    name: 'Insurance',
    href: '/industries/insurance',
    points: ['policy applications', 'claims', 'broker agreements'],
  },
  {
    icon: Laptop,
    name: 'IT & Operations',
    href: '/industries/it-operations',
    points: ['vendor NDAs', 'MSAs', 'security questionnaires'],
  },
  {
    icon: Scale,
    name: 'Legal',
    href: '/industries/legal',
    points: ['engagement letters', 'client intake', 'court filings'],
  },
  {
    icon: Microscope,
    name: 'Life Sciences',
    href: '/industries/life-sciences',
    points: ['clinical consent', 'site agreements', 'regulatory docs'],
  },
  {
    icon: HandHeart,
    name: 'Nonprofit',
    href: '/industries/nonprofit',
    points: ['grant agreements', 'volunteer onboarding', 'donor forms'],
  },
  {
    icon: ShoppingCart,
    name: 'Procurement',
    href: '/industries/procurement',
    points: ['supplier onboarding', 'purchase orders', 'vendor terms'],
  },
  {
    icon: Home,
    name: 'Real Estate',
    href: '/industries/real-estate',
    points: ['lease agreements', 'listing paperwork', 'disclosures'],
  },
  {
    icon: Truck,
    name: 'Transportation',
    href: '/industries/transportation',
    points: ['carrier contracts', 'bills of lading', 'driver onboarding'],
  },
  {
    icon: Network,
    name: 'Supply Chains',
    href: '/industries/supply-chains',
    points: ['supplier agreements', 'logistics documents', 'compliance forms'],
  },
  {
    icon: Hotel,
    name: 'Hospitality',
    href: '/industries/hospitality',
    points: ['event contracts', 'vendor terms', 'guest waivers'],
  },
  {
    icon: Anchor,
    name: 'Marine',
    href: '/industries/marine',
    points: ['crew agreements', 'charter contracts', 'port documents'],
  },
  {
    icon: Ship,
    name: 'Ports & Terminals',
    href: '/industries/ports',
    points: ['berth requests', 'cargo manifests', 'customs filings'],
  },
  {
    icon: Fuel,
    name: 'Oil & Gas',
    href: '/industries/oil-and-gas',
    points: ['vendor contracts', 'field permits', 'safety sign-offs'],
  },
  {
    icon: Briefcase,
    name: 'Infrastructure',
    href: '/industries/infrastructure',
    points: ['project agreements', 'compliance records', 'inspections'],
  },
];

const testimonialSlugs = [
  'law-firm-contract-analysis-ai',
  'regional-bank-esignature-compliance',
  'commercial-real-estate-firm-esignature',
];

function testimonialFor(slug: string) {
  const study = caseStudiesData[slug];
  if (!study) return null;
  return {
    slug,
    quote: study.quote,
    author: study.quoteAuthor,
    role: study.quoteRole,
    client: study.client,
  };
}

export default function MarketingMarkets() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-white to-rose-50/60" />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5">
                <Megaphone className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold uppercase tracking-wide text-indigo-700">
                  SpaceSign for Marketing Teams
                </span>
              </div>

              <h1 className="mb-5 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Marketing{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-rose-500 bg-clip-text text-transparent">
                  e-Signature Software
                </span>
              </h1>

              <p className="mb-4 text-lg leading-relaxed text-gray-600">
                Campaigns move fast, but signatures should never be the bottleneck.
                SpaceSign lets brand, growth, and partnership teams execute creator,
                agency, media, and event agreements in minutes.
              </p>
              <p className="mb-8 text-base leading-relaxed text-gray-600">
                Review terms with AI, collect signatures from any device, and keep a
                complete audit trail behind every deal, so launch dates stay on track
                and legal stays comfortable.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.01]"
                >
                  Try for free
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                >
                  Get a quote
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold text-gray-500">
                {['ESIGN', 'UETA', 'eIDAS', 'SOC 2', 'GDPR', 'HIPAA'].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-indigo-200/50 blur-2xl" />
              <div className="absolute -bottom-6 -right-4 h-44 w-44 rounded-full bg-rose-200/50 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-2xl">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Campaign approval
                    </p>
                    <p className="text-lg font-bold text-gray-900">Summer launch packet</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Live
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'Influencer agreement', meta: 'Creator · 2 signatures', status: 'Signed', tone: 'emerald' },
                    { name: 'Media insertion order', meta: 'Publisher · 1 signature', status: 'Signed', tone: 'emerald' },
                    { name: 'Photo and likeness release', meta: 'Talent · 1 signature', status: 'Awaiting', tone: 'amber' },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3"
                    >
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                        <FileText className="h-4 w-4 text-indigo-600" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-gray-900">{row.name}</p>
                        <p className="truncate text-xs text-gray-500">{row.meta}</p>
                      </div>
                      <span
                        className={`flex-shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                          row.tone === 'emerald'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-gradient-to-r from-indigo-600 to-rose-500 p-4 text-white">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <PenTool className="h-4 w-4" />
                    Signature captured
                  </div>
                  <div className="mt-2 h-8 rounded-md border border-white/40 bg-white/15" />
                  <p className="mt-2 text-xs text-white/80">
                    Completed in 43 seconds from a mobile device.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-white py-16">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <h2 className="mb-6 text-3xl font-bold text-gray-900 sm:text-4xl">
              Why marketing teams choose SpaceSign
            </h2>
            <p className="mb-4 leading-relaxed text-gray-600">
              Marketing runs on partnerships. Every launch involves creators, agencies,
              publishers, photographers, venues, and vendors, and each one needs clear
              terms before work starts. When those agreements live in email threads and
              shared drives, approvals slip and rights get murky.
            </p>
            <p className="mb-4 leading-relaxed text-gray-600">
              SpaceSign puts those agreements into one secure workflow. Send a request,
              let AI surface the clauses that matter, collect signatures on any device,
              and keep a verifiable record that ties the signed document back to the
              campaign. No chasing, no printing, no missing releases.
            </p>
            <p className="leading-relaxed text-gray-600">
              Typical marketing agreement workflows SpaceSign handles:
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {heroTasks.map((task) => (
                <li key={task} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-600" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {valueCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} text-white shadow-md`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Digitize and automate marketing agreements
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              Apply SpaceSign across the document-heavy moments that decide whether a
              campaign ships on time.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {useCases.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                  >
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-rose-50 text-indigo-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold leading-snug text-gray-900 transition-colors group-hover:text-indigo-700">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        {item.description}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                        Learn more
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Example marketing workflows
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              Start from a template, then adapt fields, approvals, and audit rules to
              your team.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {exampleWorkflows.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-rose-500 text-white shadow-md">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900 transition-colors group-hover:text-indigo-700">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                      Open workflow
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Marketing e-signature FAQ
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              Quick answers for brand, growth, and partnership teams.
            </p>
          </div>

          <div className="space-y-3">
            {marketingMarketFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-100 bg-gray-50/60 p-5 open:bg-white open:shadow-sm"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-sm font-bold text-gray-900 marker:content-none">
                  {faq.question}
                  <ArrowRight className="h-4 w-4 flex-shrink-0 text-indigo-600 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Related posts</h2>
              <p className="mt-2 text-gray-600">
                Guidance on enforceability, AI review, and faster approval workflows.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              Visit the blog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/40"
              >
                <div>
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 shadow-sm">
                    <BookOpen className="h-4 w-4 text-indigo-600" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    {post.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold leading-snug text-gray-900 transition-colors group-hover:text-indigo-700">
                    {post.title}
                  </h3>
                </div>
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-gray-400 transition-colors group-hover:text-indigo-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              These teams trust SpaceSign
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              Teams that depend on clean records and fast approvals use SpaceSign to
              keep agreements moving.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonialSlugs.map((slug) => {
              const t = testimonialFor(slug);
              if (!t) return null;
              return (
                <div
                  key={slug}
                  className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <Quote className="mb-3 h-7 w-7 text-indigo-300" />
                  <blockquote className="flex-1 text-sm italic leading-relaxed text-gray-700">
                    {t.quote}
                  </blockquote>
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-sm font-semibold text-gray-900">{t.author}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                      <Building2 className="h-3.5 w-3.5" />
                      {t.client}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-700 via-blue-700 to-rose-600 p-8 text-white shadow-2xl sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-white/90">
                  <Megaphone className="h-4 w-4" />
                  Built for marketing speed
                </div>
                <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
                  Sign marketing agreements with SpaceSign
                </h2>
                <p className="leading-relaxed text-white/85">
                  Give creators, agencies, and vendors a faster signing experience while
                  your team keeps a complete, tamper-evident record for legal and finance.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition-transform hover:scale-[1.02]"
                >
                  Try for free
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Book a demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Explore more markets we serve
              </h2>
              <p className="mt-3 leading-relaxed text-gray-600">
                SpaceSign digitizes agreements across every industry. See how the same
                platform adapts to your sector.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
            >
              All industries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreMarkets.map((market, index) => {
              const Icon = market.icon;
              return (
                <motion.div
                  key={market.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: (index % 6) * 0.03 }}
                >
                  <Link
                    href={market.href}
                    className="group flex h-full gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-rose-50 text-indigo-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 transition-colors group-hover:text-indigo-700">
                        {market.name}
                      </h3>
                      <ul className="mt-1.5 space-y-0.5">
                        {market.points.map((point) => (
                          <li key={point} className="text-xs leading-relaxed text-gray-500">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
