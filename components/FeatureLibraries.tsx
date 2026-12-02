'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  FileSearch,
  FileText,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LayoutTemplate,
  PenTool,
  Scale,
  ShieldCheck,
  Sparkles,
  Stamp,
  Upload,
  Workflow,
} from 'lucide-react';

export interface LibraryFAQ {
  question: string;
  answer: string;
}

interface FeatureLibrariesProps {
  faqs: LibraryFAQ[];
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const libraries = [
  {
    name: 'E-Signature Library',
    description:
      'Send, sign, and track agreements with legally binding electronic signatures, reusable fields, and tamper-evident audit trails.',
    href: '/electronic-signature-software',
    icon: PenTool,
    accent: 'from-purple-600 to-blue-600',
    tint: 'bg-purple-50 text-purple-600',
  },
  {
    name: 'Template Library',
    description:
      'Start from ready-to-use NDAs, service agreements, offer letters, and sales contracts, then adapt them to your process.',
    href: '/contract-template-library',
    icon: LayoutTemplate,
    accent: 'from-blue-600 to-cyan-500',
    tint: 'bg-blue-50 text-blue-600',
  },
  {
    name: 'AI Document Intelligence Library',
    description:
      'Read, summarize, and interrogate documents. Extract clauses, detect risk, and chat with contracts using cited AI answers.',
    href: '/products/ai-document-intelligence',
    icon: Sparkles,
    accent: 'from-fuchsia-600 to-purple-600',
    tint: 'bg-fuchsia-50 text-fuchsia-600',
  },
  {
    name: 'Notarization Library',
    description:
      'Add remote online notarization to any workflow with identity verification, secure video sessions, and digital seals.',
    href: '/online-notary-services',
    icon: Stamp,
    accent: 'from-amber-500 to-orange-500',
    tint: 'bg-amber-50 text-amber-600',
  },
  {
    name: 'Agreement Management Library',
    description:
      'Organize the full contract lifecycle with approval routing, obligation tracking, renewals, and team collaboration.',
    href: '/products/iam',
    icon: Workflow,
    accent: 'from-emerald-600 to-teal-500',
    tint: 'bg-emerald-50 text-emerald-600',
  },
  {
    name: 'Compliance & Audit Library',
    description:
      'Keep every agreement defensible with consent records, audit trails, retention controls, and compliance-ready reporting.',
    href: '/compliance',
    icon: ShieldCheck,
    accent: 'from-slate-700 to-slate-500',
    tint: 'bg-slate-100 text-slate-700',
  },
];

const workflowSteps = [
  {
    title: 'Capture the document',
    description: 'Upload a contract, start from a template, or trigger a workflow from your own system.',
    href: '/contract-template-library',
    icon: Upload,
  },
  {
    title: 'Review with AI',
    description: 'Extract clauses, flag risks, and compare versions before anything is sent for approval.',
    href: '/products/ai-document-intelligence',
    icon: FileSearch,
  },
  {
    title: 'Route for approval',
    description: 'Assign reviewers, set conditions, and keep everyone moving inside one shared workspace.',
    href: '/products/iam',
    icon: Workflow,
  },
  {
    title: 'Sign securely',
    description: 'Collect legally binding signatures on desktop or mobile with a complete audit trail.',
    href: '/electronic-signature-software',
    icon: PenTool,
  },
  {
    title: 'Notarize when required',
    description: 'Escalate to a remote online notary with identity verification and a tamper-evident seal.',
    href: '/online-notary-services',
    icon: Stamp,
  },
  {
    title: 'Keep it audit-ready',
    description: 'Store consent, timestamps, and identity evidence in a defensible, searchable record.',
    href: '/audit-trail-explained',
    icon: ShieldCheck,
  },
];

const industryExamples = [
  {
    industry: 'Construction',
    title: 'A global construction firm cut document approval time by 74%',
    description: 'Field teams collect signatures on job sites and AI checks change orders before execution.',
    href: '/case-studies/global-construction-firm-esignature',
    icon: Building2,
  },
  {
    industry: 'Healthcare',
    title: 'A healthcare network standardized HIPAA consent management',
    description: 'Consent workflows combine e-signature, audit trails, and compliance controls.',
    href: '/case-studies/midwest-healthcare-network-hipaa',
    icon: HeartPulse,
  },
  {
    industry: 'Legal',
    title: 'A 200-attorney firm reduced contract review time by 82%',
    description: 'The AI document intelligence library handles first-pass review before attorneys weigh in.',
    href: '/case-studies/law-firm-contract-analysis-ai',
    icon: Scale,
  },
  {
    industry: 'Financial Services',
    title: 'A regional bank cut loan closing time by 63%',
    description: 'Loan packages move through review, signature, and compliance checks in one flow.',
    href: '/case-studies/regional-bank-esignature-compliance',
    icon: Landmark,
  },
  {
    industry: 'Real Estate',
    title: 'A national real estate firm closed 40% more deals per quarter',
    description: 'Agents combine templates, e-signature, and audit records to move deals faster.',
    href: '/case-studies/commercial-real-estate-firm-esignature',
    icon: Home,
  },
];

const resources = [
  {
    title: 'Contract template library',
    description: 'Browse free templates ready to customize and send.',
    href: '/contract-template-library',
    icon: LayoutTemplate,
  },
  {
    title: 'AI document intelligence',
    description: 'See how AI review and clause extraction work.',
    href: '/products/ai-document-intelligence',
    icon: Sparkles,
  },
  {
    title: 'Audit trails explained',
    description: 'Understand the evidence behind every signature.',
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
    description: 'Learn how documents and data are protected.',
    href: '/security',
    icon: ShieldCheck,
  },
  {
    title: 'SpaceSign blog',
    description: 'Practical guides for agreement workflows and AI.',
    href: '/blog',
    icon: BookOpen,
  },
];

export default function FeatureLibraries({ faqs }: FeatureLibrariesProps) {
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
                <Layers className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">PLATFORM LIBRARIES</span>
              </motion.div>
              <motion.h1
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-5 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl"
              >
                SpaceSign{' '}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Libraries
                </span>
              </motion.h1>
              <motion.p
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8 max-w-xl text-lg leading-relaxed text-gray-600"
              >
                Six built-in libraries in one unified platform. Compose complete agreement
                workflows — from AI review and approval to signature, notarization, and audit.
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
                      Unified workspace
                    </p>
                    <p className="font-bold text-gray-900">One agreement, every library</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {libraries.map((library) => {
                    const Icon = library.icon;
                    return (
                      <div
                        key={library.name}
                        className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm"
                      >
                        <span
                          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${library.accent} text-white`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-xs font-semibold leading-tight text-gray-700">
                          {library.name.replace(' Library', '')}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-5 rounded-xl border border-purple-100 bg-purple-50/70 p-4">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-purple-700">
                    <Workflow className="h-4 w-4" />
                    Workflow status
                  </div>
                  <div className="space-y-2">
                    {['AI review complete', 'Approval routed', 'Signature collected'].map(
                      (item, index) => (
                        <div key={item} className="flex items-center gap-2 text-xs text-gray-600">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          <span>{item}</span>
                          <span className="ml-auto text-gray-400">{index + 1}/3</span>
                        </div>
                      )
                    )}
                  </div>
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
                One platform
              </p>
              <h2 className="mb-5 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
                Automate Complex Document Operations in{' '}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  One Secure Workspace
                </span>
              </h2>
              <p className="mb-4 text-lg leading-relaxed text-gray-600">
                Real agreement workflows don&apos;t exist in isolation. A contract may need AI
                review, several approvals, an electronic signature, and a notary before it is
                complete. Handling each step in a separate tool gives you only a narrow view of the
                work.
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                SpaceSign brings six libraries together in a single workspace. Combine their
                elements inside one workflow to capture the full lifecycle of an agreement — and
                keep the evidence in one auditable record.
              </p>
            </motion.div>
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Documents captured', value: 'Upload or template', icon: FileText },
                { label: 'AI review', value: 'Clauses and risks', icon: Sparkles },
                { label: 'Approvals', value: 'Conditional routing', icon: Workflow },
                { label: 'Evidence', value: 'Audit-ready records', icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.value}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Discover{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                SpaceSign Libraries
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Use each library on its own to model a specific task, or combine their building
              blocks to automate the logic, constraints, and hand-offs of an entire agreement
              process.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {libraries.map((library, index) => {
              const Icon = library.icon;
              return (
                <motion.div
                  key={library.name}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={library.href}
                    className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
                  >
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${library.accent} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-bold text-gray-900">{library.name}</h3>
                    <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
                      {library.description}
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

      <section className="bg-gradient-to-b from-slate-50 to-white px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6 }}
              className="order-2 rounded-3xl border border-gray-200 bg-white p-6 shadow-xl lg:order-1"
            >
              <div className="mb-4 flex items-center gap-2">
                <LayoutTemplate className="h-5 w-5 text-purple-600" />
                <span className="text-sm font-bold text-gray-900">Custom library builder</span>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Master services agreement', type: 'Template', tint: 'bg-blue-50 text-blue-600' },
                  { name: 'Vendor onboarding pack', type: 'Workflow', tint: 'bg-purple-50 text-purple-600' },
                  { name: 'Procurement approval rules', type: 'Logic', tint: 'bg-emerald-50 text-emerald-600' },
                  { name: 'Customer consent fields', type: 'Parameters', tint: 'bg-amber-50 text-amber-600' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/60 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${item.tint}`}>
                      {item.type}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-3 text-xs text-purple-700">
                <CheckCircle2 className="h-4 w-4" />
                Reuse across projects and teams
              </div>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }} className="order-1 lg:order-2">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-purple-600">
                Build once, reuse everywhere
              </p>
              <h2 className="mb-5 text-3xl font-extrabold leading-tight text-gray-900 md:text-4xl lg:text-5xl">
                Create Your Own Reusable{' '}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Custom Libraries
                </span>
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-gray-600">
                Package your own templates, workflows, fields, and approval rules into reusable
                libraries. Tailor them to your industry, then share them across projects and teams
                so every agreement starts from the same standard.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contract-template-library"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white transition-all hover:bg-gray-800"
                >
                  Browse templates
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 transition-all hover:border-purple-300 hover:text-purple-700"
                >
                  Talk to our team
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Explore Workflows Built With{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Different Libraries
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              A single workflow can use several libraries at once. Here is how a contract moves
              from intake to a defensible, signed record.
            </p>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={step.href}
                    className="group block h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-3xl font-extrabold text-gray-100 transition-colors group-hover:text-purple-100">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mb-2 font-bold text-gray-900">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{step.description}</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-gradient-to-r from-purple-50 to-blue-50 p-6 sm:flex-row"
          >
            <p className="text-center text-gray-700 sm:text-left">
              <span className="font-bold text-gray-900">Example:</span> AI review, approval
              routing, e-signature, notarization, and audit evidence combined in one flow.
            </p>
            <Link
              href="/products/iam"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-semibold text-purple-700 shadow-sm transition-all hover:shadow-md"
            >
              See agreement management
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              SpaceSign Libraries in Action:{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Industry Examples
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              See how teams combine multiple libraries to automate — and streamline — the
              processes that matter to their industry.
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
                  className={index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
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
                SpaceSign Libraries
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Guides, tools, and resources to help you get more from every library.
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
                Want to Improve Agreement Workflows and Optimize Systems?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
                Talk to our team and see how you can streamline, standardize, and improve agreement
                operations with the SpaceSign libraries.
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
              <br />
            </div>
          </motion.div>
        </div>
      </section>
      

      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[900px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              FAQs About SpaceSign Libraries
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about choosing, combining, and extending libraries.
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
