'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Cloud,
  Database,
  FileText,
  Gauge,
  GitCompareArrows,
  Layers,
  LineChart,
  Lock,
  Plug,
  Radar,
  RefreshCw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Workflow,
} from 'lucide-react';

export interface DigitalTwinFAQ {
  question: string;
  answer: string;
}

interface AgreementDigitalTwinProps {
  faqs: DigitalTwinFAQ[];
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const benefits = [
  {
    title: 'Test changes before they reach the business',
    description:
      'Model clause edits, approval routes, and renewal rules virtually before you roll them out to live agreements.',
    icon: TestTube2,
  },
  {
    title: 'Stop chasing status across email and spreadsheets',
    description:
      'See who owns each obligation, what is signed, and what is overdue from a single live view.',
    icon: Radar,
  },
  {
    title: 'Improve cycle time, accuracy, and compliance',
    description:
      'Automate hand-offs and reminders so agreements move faster without skipping required controls.',
    icon: Gauge,
  },
  {
    title: 'Mitigate financial and legal risk',
    description:
      'Surface risky clauses, missed obligations, and upcoming expirations before they become losses.',
    icon: ShieldAlert,
  },
  {
    title: 'Move from reactive to proactive planning',
    description:
      'Forecast renewals, capacity, and spend from contract data instead of waiting for a missed date.',
    icon: CalendarClock,
  },
  {
    title: 'Unlock data-driven agreement decisions',
    description:
      'Turn signed documents into structured, queryable data your legal, finance, and operations teams can trust.',
    icon: BarChart3,
  },
];

const platformCapabilities = [
  {
    title: 'AI document intelligence',
    description:
      'Extract parties, clauses, dates, values, and obligations from PDF, Word, and scanned files into structured twin data.',
    href: '/products/ai-document-intelligence',
    icon: Sparkles,
    accent: 'from-fuchsia-600 to-purple-600',
  },
  {
    title: 'Live data connections',
    description:
      'Keep the twin current with REST APIs, webhooks, and ERP, CRM, and database syncs instead of manual updates.',
    href: '/features/integration-capabilities',
    icon: Plug,
    accent: 'from-blue-600 to-cyan-500',
  },
  {
    title: 'Audit-grade evidence',
    description:
      'Bind every signature, identity check, consent event, and document version to a tamper-evident audit trail.',
    href: '/audit-trail-explained',
    icon: ShieldCheck,
    accent: 'from-emerald-600 to-teal-500',
  },
  {
    title: 'Cloud and enterprise deployment',
    description:
      'Run in a shared cloud, a private environment, or a self-hosted deployment that fits your security model.',
    href: '/enterprise',
    icon: Cloud,
    accent: 'from-sky-600 to-indigo-500',
  },
  {
    title: 'Built-in libraries and templates',
    description:
      'Standardize the templates, fields, and workflows that feed the twin so every agreement starts consistent.',
    href: '/features/libraries',
    icon: Layers,
    accent: 'from-purple-600 to-blue-600',
  },
  {
    title: 'One connected agreement workspace',
    description:
      'Combine AI review, approval routing, e-signature, notarization, and evidence without stitching tools together.',
    href: '/products/iam',
    icon: Workflow,
    accent: 'from-amber-500 to-orange-500',
  },
];

const challenges = [
  {
    challenge: 'Data without decisions',
    solution: 'A twin that turns contract data into prioritized next actions and owners.',
  },
  {
    challenge: 'Obligations lost in spreadsheets',
    solution: 'Obligation tracking with owners, dates, and automated alerts in one live model.',
  },
  {
    challenge: 'Risk discovered at renewal',
    solution: 'Continuous clause and obligation monitoring that flags exposure early.',
  },
  {
    challenge: 'Disconnected tools and records',
    solution: 'A single workspace linked to e-signature, AI review, and your existing systems.',
  },
  {
    challenge: 'Approval changes tested in production',
    solution: 'Virtual scenario testing for routing rules and clause variations before rollout.',
  },
  {
    challenge: 'Evidence spread across inboxes',
    solution: 'A complete, exportable audit trail for every version, signature, and decision.',
  },
];

const industryExamples = [
  {
    industry: 'Construction',
    title: 'A global construction firm cut document approval time by 74%',
    description:
      'Field teams sign change orders on site while AI checks terms and the twin tracks every project obligation.',
    href: '/case-studies/global-construction-firm-esignature',
    icon: Layers,
  },
  {
    industry: 'Legal',
    title: 'A 200-attorney firm reduced contract review time by 82%',
    description:
      'AI handles first-pass review and feeds clause data into a living model attorneys can query instantly.',
    href: '/case-studies/law-firm-contract-analysis-ai',
    icon: Scale,
  },
  {
    industry: 'Real Estate',
    title: 'A national real estate firm closed 40% more deals per quarter',
    description:
      'Templates, e-signature, and renewal timelines stay synchronized so no closing date is missed.',
    href: '/case-studies/commercial-real-estate-firm-esignature',
    icon: CalendarClock,
  },
];

const resources = [
  {
    title: 'AI document intelligence',
    description: 'See how clauses and metadata become structured twin data.',
    href: '/products/ai-document-intelligence',
    icon: Sparkles,
  },
  {
    title: 'Agreement management',
    description: 'Track obligations, approvals, and renewals across the lifecycle.',
    href: '/products/iam',
    icon: Workflow,
  },
  {
    title: 'Audit trails explained',
    description: 'Understand the evidence behind every signature and change.',
    href: '/audit-trail-explained',
    icon: ShieldCheck,
  },
  {
    title: 'Compliance center',
    description: 'Review ESIGN, UETA, eIDAS, and HIPAA guidance.',
    href: '/compliance',
    icon: Scale,
  },
  {
    title: 'Security overview',
    description: 'Learn how documents and twin data are protected.',
    href: '/security',
    icon: Lock,
  },
  {
    title: 'SpaceSign blog',
    description: 'Practical guides for agreement operations and AI.',
    href: '/blog',
    icon: BookOpen,
  },
];

const twinEvents = [
  { label: 'Source document synced', detail: 'v3 • 12s ago' },
  { label: 'Signature verified', detail: '2 of 2 signers' },
  { label: 'Obligation owner assigned', detail: 'Finance' },
  { label: 'Renewal playbook armed', detail: '41 days out' },
];

export default function AgreementDigitalTwin({ faqs }: AgreementDigitalTwinProps) {
  return (
    <>
      <section className="px-4 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.5 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2"
              >
                <GitCompareArrows className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">AGREEMENT DIGITAL TWIN</span>
              </motion.div>
              <motion.h1
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-5 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl"
              >
                Digital Twin Software for{' '}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Agreements
                </span>
              </motion.h1>
              <motion.p
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8 max-w-xl text-lg leading-relaxed text-gray-600"
              >
                Turn every contract into a living, verifiable replica. SpaceSign mirrors
                obligations, approvals, signatures, and risk in real time — so you can see what is
                happening, predict what comes next, and act before deadlines slip.
              </motion.p>
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <Link
                  href="/pricing"
                  aria-label="Start free with SpaceSign"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-purple-600 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(124,58,237,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Start free</span>
                  <ArrowRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/request-a-demo"
                  aria-label="Book a live demo of SpaceSign"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-gray-200/80 bg-white/90 px-8 py-4 text-base font-semibold text-gray-800 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:text-purple-700 hover:shadow-[0_12px_30px_-10px_rgba(124,58,237,0.25)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                >
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    <span className="absolute h-2.5 w-2.5 rounded-full bg-purple-500/70 transition-transform duration-300 group-hover:scale-0" />
                    <span className="h-2.5 w-2.5 scale-0 rounded-full bg-purple-600 transition-transform duration-300 group-hover:scale-100" />
                  </span>
                  Book a demo
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-purple-200 to-blue-200 opacity-40 blur-3xl" />
              <div className="relative rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-2xl backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Digital twin
                    </p>
                    <p className="font-bold text-gray-900">Vendor Services Agreement</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Live
                  </span>
                </div>

                <div className="mb-5 grid grid-cols-3 gap-3">
                  {[
                    { label: 'Obligations', value: '12' },
                    { label: 'Risk flags', value: '2' },
                    { label: 'To renewal', value: '41d' },
                  ].map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-gray-100 bg-gray-50/70 p-3 text-center"
                    >
                      <p className="text-xl font-extrabold text-gray-900">{metric.value}</p>
                      <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-purple-100 bg-purple-50/70 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-purple-700">
                    <RefreshCw className="h-4 w-4" />
                    Twin status
                  </div>
                  <div className="space-y-2.5">
                    {twinEvents.map((event) => (
                      <div key={event.label} className="flex items-center gap-2 text-xs">
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-500" />
                        <span className="text-gray-700">{event.label}</span>
                        <span className="ml-auto whitespace-nowrap text-gray-400">
                          {event.detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-medium text-gray-500">
                  {[
                    { label: 'ERP', icon: Database },
                    { label: 'CRM', icon: LineChart },
                    { label: 'API', icon: Plug },
                    { label: 'Webhooks', icon: RefreshCw },
                  ].map((source) => {
                    const Icon = source.icon;
                    return (
                      <span
                        key={source.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-2.5 py-1"
                      >
                        <Icon className="h-3 w-3 text-purple-500" />
                        {source.label}
                      </span>
                    );
                  })}
                  <span className="ml-auto text-gray-400">Synced 12s ago</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-purple-600">
                The concept
              </p>
              <h2 className="mb-5 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
                What Is an Agreement{' '}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Digital Twin?
                </span>
              </h2>
              <p className="mb-4 text-lg leading-relaxed text-gray-600">
                A digital twin is a dynamic virtual replica of a real-world system that mirrors its
                behavior and performance. For agreements, that means a living model of every
                contract — its clauses, parties, obligations, approvals, signatures, and dates —
                kept in sync with reality.
              </p>
              <p className="mb-6 text-lg leading-relaxed text-gray-600">
                Unlike a static PDF in a folder, an agreement digital twin can forecast outcomes,
                test decisions, and respond to change. It connects contract data to the people and
                systems that act on it, so the agreement keeps working long after it is signed.
              </p>
              <ul className="space-y-3">
                {[
                  'Mirrors the true state of every agreement, not a snapshot',
                  'Connects clauses and obligations to owners and systems',
                  'Continuously updates as signatures, data, and deadlines change',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4"
            >
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  <FileText className="h-4 w-4" />
                  Static contract file
                </div>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                    PDF stored in a shared folder
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                    Manual reminders in a spreadsheet
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
                    Reviewed once, then left to drift
                  </li>
                </ul>
              </div>

              <div className="flex justify-center text-gray-300">
                <ArrowRight className="h-5 w-5 rotate-90" />
              </div>

              <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 p-5 shadow-md">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-700">
                  <GitCompareArrows className="h-4 w-4" />
                  Agreement digital twin
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Clause-level data linked to obligations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Live status, owners, and automated alerts
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Predictive renewal and risk signals
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Why Agreement{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Digital Twin Technology?
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Learn from the past, adapt to the present, and prepare for the future with a living
              model of your agreements.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold leading-snug text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-50 to-white px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-purple-600">
              The platform
            </p>
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Why SpaceSign as Your{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Digital Twin Platform?
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              A digital twin is only useful when it stays current and connected. SpaceSign combines
              document intelligence, e-signature, evidence, and integrations in one platform, so the
              twin reflects what is actually happening.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platformCapabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <motion.div
                  key={capability.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={capability.href}
                    className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
                  >
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${capability.accent} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-gray-900">{capability.title}</h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
                      {capability.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Solve Real Challenges With{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Agreement Digital Twins
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Most teams do not have a document problem. They have a visibility problem. Here is how
              a live agreement model closes the gap.
            </p>
          </motion.div>

          <div className="space-y-3">
            {challenges.map((item, index) => (
              <motion.div
                key={item.challenge}
                {...fadeUp}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="grid gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-2 md:items-center md:gap-8"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500">
                    <ShieldAlert className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Your challenge
                    </p>
                    <p className="font-semibold text-gray-900">{item.challenge}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      SpaceSign solves it with
                    </p>
                    <p className="text-gray-700">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Digital Twin Technology in Action:{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Industry Examples
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              See how teams use a living agreement model to remove delays, reduce risk, and keep
              every obligation on track.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industryExamples.map((example, index) => {
              const Icon = example.icon;
              return (
                <motion.div
                  key={example.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={example.href}
                    className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-purple-600">
                        {example.industry}
                      </span>
                    </div>
                    <h3 className="mb-2 flex-1 text-lg font-bold leading-snug text-gray-900">
                      {example.title}
                    </h3>
                    <p className="mb-5 text-sm leading-relaxed text-gray-600">
                      {example.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600">
                      Read the case study
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/case-studies"
              aria-label="View more case studies"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-gray-200/80 bg-white px-8 py-4 text-base font-semibold text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-purple-50/50 hover:text-purple-700 hover:shadow-[0_12px_30px_-10px_rgba(124,58,237,0.2)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
            >
              More case studies
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Take a Closer Look at{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Agreement Digital Twins
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Guides, tools, and resources to help you put contract data to work.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={resource.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={resource.href}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-lg"
                  >
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-purple-700">
                        {resource.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        {resource.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 md:pb-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f] px-6 py-14 text-center shadow-2xl md:px-12"
          >
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-purple-400/20 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
                Build a Digital Twin for Every Agreement
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
                Talk to our team and see how a living model of your agreements can streamline
                reviews, approvals, renewals, and compliance.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/request-a-demo"
                  aria-label="Book a live demo of SpaceSign"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4a3d6f]"
                >
                  Book a demo
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/pricing"
                  aria-label="View SpaceSign pricing plans"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:bg-white/20 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4a3d6f]"
                >
                  View pricing
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[900px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              FAQs About Agreement Digital Twins
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about what a twin tracks, how it stays current, and how it fits your
              existing process.
            </p>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={faq.question}
                {...fadeUp}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  {faq.question}
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
