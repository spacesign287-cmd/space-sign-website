'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Signature,
  Sparkles,
  Landmark,
  Workflow,
  Plug,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Bot,
  Layers,
  Lock,
  Zap,
  Clock,
  Gauge,
  Blocks,
  Fingerprint,
  ChevronRight,
  BookOpen,
  Users,
} from 'lucide-react';

const solutions = [
  {
    icon: Signature,
    title: 'eSignature',
    description:
      'Capture legally binding electronic signatures with a one-click experience on any device. Add fields, set signing order, and complete agreements in minutes.',
    href: '/electronic-signature-software',
    color: 'from-purple-600 to-indigo-600',
    tag: 'Sign',
  },
  {
    icon: Sparkles,
    title: 'AI Document Intelligence',
    description:
      'Chat with documents, extract clauses, detect risks, and compare versions automatically before anything reaches a signer.',
    href: '/products/ai-document-intelligence',
    color: 'from-sky-600 to-blue-700',
    tag: 'Analyze',
  },
  {
    icon: Landmark,
    title: 'Remote Online Notarization',
    description:
      'Connect signers with licensed notaries 24/7 through a fully compliant remote notarization workflow with identity verification.',
    href: '/online-notary-services',
    color: 'from-amber-500 to-orange-600',
    tag: 'Notarize',
  },
  {
    icon: Workflow,
    title: 'Intelligent Agreement Management',
    description:
      'Centralize contract intake, approvals, obligations, and renewal tracking with AI-assisted routing across every team.',
    href: '/products/iam',
    color: 'from-emerald-500 to-teal-600',
    tag: 'Manage',
  },
  {
    icon: Plug,
    title: 'Integrations & API',
    description:
      'Embed signing, status updates, and audit data directly into your CRM, storage, and product workflows through pre-built connectors and a robust API.',
    href: '/enterprise',
    color: 'from-violet-600 to-fuchsia-600',
    tag: 'Connect',
  },
  {
    icon: ShieldCheck,
    title: 'Security, Compliance & Audit',
    description:
      'SOC 2, eIDAS, ESIGN, UETA, HIPAA, and PIPEDA controls with tamper-evident audit trails and downloadable completion certificates.',
    href: '/security',
    color: 'from-rose-500 to-red-600',
    tag: 'Govern',
  },
];

const moduleCards = [
  {
    title: 'eSignature',
    image: '/images/esign1.png',
    alt: 'People signing documents on mobile and desktop',
    description:
      'Collect enforceable signatures from any device. Build reusable templates, send in bulk, and track every envelope in real time.',
    href: '/electronic-signature-software',
    label: 'Signature workflows',
  },
  {
    title: 'AI Document Intelligence',
    image: '/images/spaceai_ecosystem.png',
    alt: 'SpaceSign AI document intelligence ecosystem diagram',
    description:
      'Interrogate term sheets, surface risk flags, and answer stakeholder questions with cited, document-grounded answers.',
    href: '/products/ai-document-intelligence',
    label: 'Contract intelligence',
  },
  {
    title: 'Remote Online Notarization',
    image: '/images/enotor.png',
    alt: 'Remote online notarization session',
    description:
      'Add a licensed notary to the signing flow without scheduling an in-person appointment. Identity-check, record, and seal remotely.',
    href: '/online-notary-services',
    label: 'Notary services',
  },
  {
    title: 'Intelligent Agreement Management',
    image: '/images/iam2.png',
    alt: 'Agreement management dashboard',
    description:
      'Track obligations, deadlines, and renewals across your agreement repository so nothing slips after the signature.',
    href: '/products/iam',
    label: 'Post-signature management',
  },
  {
    title: 'Enterprise & Integrations',
    image: '/images/enterprise.png',
    alt: 'SpaceSign enterprise integration overview',
    description:
      'Connect the platform to your stack with APIs, webhooks, and enterprise-grade administration for teams at scale.',
    href: '/enterprise',
    label: 'Platform connectivity',
  },
  {
    title: 'Security & Compliance',
    image: '/images/enterprise2.png',
    alt: 'SpaceSign security and compliance overview',
    description:
      'Encryption in transit and at rest, granular access controls, and audit trails designed for regulated industries.',
    href: '/compliance',
    label: 'Trust center',
  },
];

const workflowExample = [
  {
    step: '01',
    title: 'Intake',
    description: 'An HR team uploads an offer letter and assigns signers, approvers, and a start date.',
    icon: FileText,
    module: 'eSignature',
  },
  {
    step: '02',
    title: 'Analyze',
    description: 'AI extracts compensation, notice-period, and jurisdiction clauses and flags missing policies.',
    icon: Bot,
    module: 'AI Document Intelligence',
  },
  {
    step: '03',
    title: 'Sign',
    description: 'The candidate and hiring manager sign from any device while finance approves in parallel.',
    icon: Signature,
    module: 'eSignature',
  },
  {
    step: '04',
    title: 'Notarize',
    description: 'When required, a licensed notary joins the session to witness and seal the agreement remotely.',
    icon: Landmark,
    module: 'Remote Online Notarization',
  },
  {
    step: '05',
    title: 'Govern',
    description: 'The executed document is stored with an audit trail and tracked for renewal and compliance.',
    icon: ShieldCheck,
    module: 'Agreement Management',
  },
];

const caseStudies = [
  {
    image: '/images/construction.png',
    alt: 'Construction site',
    industry: 'Construction',
    title: 'Global construction firm cut document approval time by 74%',
    href: '/case-studies/global-construction-firm-esignature',
  },
  {
    image: '/images/healthcare.png',
    alt: 'Healthcare professionals',
    industry: 'Healthcare',
    title: 'Midwest healthcare network achieved 100% HIPAA compliance',
    href: '/case-studies/midwest-healthcare-network-hipaa',
  },
  {
    image: '/images/legal.png',
    alt: 'Legal team reviewing contracts',
    industry: 'Legal',
    title: '200-attorney law firm reduced contract review time by 82%',
    href: '/case-studies/law-firm-contract-analysis-ai',
  },
  {
    image: '/images/insurance.png',
    alt: 'Financial services office',
    industry: 'Financial Services',
    title: 'Regional bank cut loan closing time by 63%',
    href: '/case-studies/regional-bank-esignature-compliance',
  },
  {
    image: '/images/real-estate.png',
    alt: 'Real estate property',
    industry: 'Real Estate',
    title: 'National real estate firm closed 40% more deals per quarter',
    href: '/case-studies/commercial-real-estate-firm-esignature',
  },
];

const resources = [
  {
    title: 'AI document analysis: the future of contract review',
    action: 'Read the blog post',
    href: '/blog/ai-document-analysis-future',
  },
  {
    title: 'How to chat with documents and cite every answer',
    action: 'Read the guide',
    href: '/blog/document-chat-ai-guide',
  },
  {
    title: 'eIDAS and ESIGN compliance in 2026',
    action: 'Read the guide',
    href: '/blog/eidas-esign-compliance-2026',
  },
  {
    title: '10 e-signature workflow templates',
    action: 'Explore templates',
    href: '/blog/workflow-automation-templates',
  },
  {
    title: 'Calculate your e-signature ROI',
    action: 'Open the calculator',
    href: '/tools/esign-roi-calculator',
  },
  {
    title: 'Detect risky clauses before you sign',
    action: 'Run the risk detector',
    href: '/tools/contract-risk-detector',
  },
];

const faqs = [
  {
    question: 'Do I need to use all six SpaceSign solutions together?',
    answer:
      'No. Each module works independently, so you can start with eSignature or AI Document Intelligence and add notarization, agreement management, integrations, or compliance controls as your needs grow. All modules share the same platform, data model, and audit trail when you combine them.',
  },
  {
    question: 'Which SpaceSign solution should I start with?',
    answer:
      'Start with the step that creates the most friction in your current process. Most teams begin with eSignature to eliminate printing and chasing, then add AI Document Intelligence for review. Regulated teams often add Remote Online Notarization, and operations teams add Intelligent Agreement Management for post-signature tracking.',
  },
  {
    question: 'Can I combine multiple modules in a single workflow?',
    answer:
      'Yes. A single workflow can collect signatures, run AI analysis, require notarization, and hand the executed document to agreement management. Use AI-assisted routing to decide which steps run in parallel and which require approval.',
  },
  {
    question: 'Can I build reusable templates and custom workflows?',
    answer:
      'Yes. Package your own templates, approval chains, fields, and signing logic, then reuse them across teams and projects. This keeps high-volume processes consistent while still allowing per-document customization.',
  },
  {
    question: 'Are SpaceSign signatures legally binding and compliant?',
    answer:
      'SpaceSign signatures are designed to be legally binding under the ESIGN Act, eIDAS, UETA, and PIPEDA, with SOC 2, HIPAA, and eIDAS-aligned controls. Every signed document includes a tamper-evident audit trail, signer metadata, and a downloadable certificate of completion.',
  },
  {
    question: 'Can I integrate SpaceSign with my existing tools?',
    answer:
      'Yes. SpaceSign provides APIs, webhooks, and pre-built connectors for CRMs, document storage, and workflow tools, so signing status and audit data stay in sync with the systems your team already uses.',
  },
];

export default function SolutionsLibrary(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/60" />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-5">
                <Layers className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  SpaceSign Platform Modules
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-5">
                SpaceSign Solutions Library
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-8 leading-relaxed">
                Six connected modules in one secure agreement platform. Combine signing, AI analysis,
                notarization, and governance to handle every deal, contract, and document workflow
                from a single system of record.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Try for free
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  Get a quote
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-semibold text-gray-500">
                {['SOC 2', 'eIDAS', 'ESIGN', 'UETA', 'HIPAA', 'PIPEDA'].map((badge) => (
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
              <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-2xl">
                <Image
                  src="/images/spaceai_ecosystem.png"
                  alt="SpaceSign platform modules connecting eSignature, AI, notarization, and agreement management"
                  width={1677}
                  height={938}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>

              <div className="absolute -bottom-6 left-5 right-5 mx-auto flex max-w-md items-center gap-4 rounded-2xl border border-gray-100 bg-white/95 p-4 shadow-xl backdrop-blur">
                <div className="rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 p-2.5">
                  <Gauge className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">One platform, one audit trail</p>
                  <p className="text-xs text-gray-500">
                    Every module writes to the same verifiable record.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="order-2 lg:order-1"
            >
              <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
                <Image
                  src="/images/showcase.jpg"
                  alt="SpaceSign agreement workspace"
                  width={567}
                  height={652}
                  className="h-auto w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-5">
                Run the entire agreement lifecycle in one secure environment
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Agreements do not exist in isolation. A sales contract starts with a proposal, moves
                through legal review, gets signed by multiple parties, may need notarization, and then
                lives on in an audit trail for years. Using disconnected tools gives you only a narrow
                view of that journey.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                SpaceSign solves this with six built-in modules for the stages every agreement passes
                through. Use them independently or combine elements within a single workflow to capture
                the full complexity of real operations.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Zap, label: 'Faster turnaround', value: 'Up to 80%' },
                  { icon: Lock, label: 'Tamper-evident', value: 'Audit trail' },
                  { icon: Fingerprint, label: 'Signer identity', value: 'Verified' },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-gray-100 bg-gray-50/60 p-4"
                    >
                      <Icon className="h-5 w-5 text-purple-600 mb-2" />
                      <p className="text-base font-bold text-gray-900">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Discover SpaceSign Solutions
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Use each module on its own to solve a specific problem, or combine their capabilities to
              model the logic, constraints, and dynamics of your entire agreement process.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${solution.color} shadow-md`}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                        {solution.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{solution.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-600">{solution.description}</p>
                  </div>

                  <Link
                    href={solution.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 transition-colors hover:text-purple-800"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Use modules independently — or together
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Each solution is production-ready on its own. Combined, they cover the full journey from
              document intake to long-term governance without handoffs between vendors.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moduleCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-xl"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-700 backdrop-blur">
                    {card.label}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600 mb-4">{card.description}</p>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 transition-colors hover:text-purple-800"
                  >
                    Explore {card.title}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-indigo-50/60 to-purple-50/60">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 mb-5 shadow-sm">
                <Blocks className="h-4 w-4 text-purple-600" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  Reusable building blocks
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-5">
                Build your own reusable agreement workflows
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Package your own templates, approval chains, fields, and signing logic into reusable
                workflows. Configure them once, then deploy them across teams and projects so
                high-volume processes stay consistent.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  'Standardize offer letters, NDAs, and vendor agreements with shared templates.',
                  'Reuse approval chains and conditional routing across business units.',
                  'Keep AI extraction rules and compliance checks aligned to each document type.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                href="/enterprise"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
              >
                Explore enterprise workflows
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="overflow-hidden rounded-3xl border border-white bg-white shadow-2xl"
            >
              <Image
                src="/images/enterprise2.png"
                alt="Reusable workflows and templates in SpaceSign"
                width={686}
                height={509}
                className="h-auto w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              See modules working together
            </h2>
            <p className="text-gray-600 leading-relaxed">
              An employee onboarding packet shows how the modules combine. Signing handles the offer,
              AI checks policy language, notarization seals required documents, and agreement
              management tracks obligations after the start date.
            </p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-5">
            <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent md:block" />
            {workflowExample.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="relative rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500">
                    Step {item.step}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-600">{item.description}</p>
                  <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                    {item.module}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 rounded-2xl border border-gray-100 bg-gray-50/70 px-6 py-4 text-sm text-gray-600">
            <span className="inline-flex items-center gap-2 font-semibold text-gray-800">
              <Clock className="h-4 w-4 text-purple-600" />
              Typical onboarding packet
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Completed in hours, not weeks
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Fully auditable
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                SpaceSign solutions in action: industry examples
              </h2>
              <p className="text-gray-600 leading-relaxed">
                See how organizations combine modules to simulate interconnected processes and achieve
                measurable results.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
            >
              More case studies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <Link
                  href={study.href}
                  className="group block h-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <Image
                      src={study.image}
                      alt={study.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-500">
                      {study.industry}
                    </span>
                    <h3 className="mt-2 text-base font-bold leading-snug text-gray-900 group-hover:text-purple-700 transition-colors">
                      {study.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600">
                      Read the case study
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Take a closer look at SpaceSign solutions
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600 leading-relaxed">
              Explore guides, tools, and on-demand resources to see how each module works in practice.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-gray-100 bg-gray-50/60 p-5 transition-colors hover:border-purple-200 hover:bg-purple-50/40"
              >
                <div>
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm">
                    <BookOpen className="h-4 w-4 text-purple-600" />
                  </div>
                  <h3 className="text-sm font-bold leading-snug text-gray-900 group-hover:text-purple-700 transition-colors">
                    {resource.title}
                  </h3>
                  <span className="mt-2 inline-block text-xs font-semibold text-gray-500">
                    {resource.action}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-gray-400 transition-colors group-hover:text-purple-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 p-8 text-white shadow-2xl sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl mb-3">
                  Want to streamline every agreement in your organization?
                </h2>
                <p className="text-white/85 leading-relaxed">
                  Talk to our team to see how eSignature, AI document intelligence, notarization, and
                  agreement management can work together for your workflows.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-purple-700 hover:scale-[1.02] transition-transform"
                >
                  Book a demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Get a quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              FAQs about SpaceSign solutions
            </h2>
            <p className="mx-auto max-w-2xl text-gray-600 leading-relaxed">
              Common questions about how the modules work independently and together.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-gray-900">
                  {faq.question}
                  <ChevronRight className="h-5 w-5 flex-shrink-0 text-purple-600 transition-transform group-open:rotate-90" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold text-gray-900">More insightful resources</h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 hover:text-purple-800 transition-colors"
            >
              Visit the blog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'AI contract analysis explained',
                category: 'AI',
                href: '/blog/ai-contract-analysis-comparison-2026',
              },
              {
                title: 'How to choose an e-signature platform',
                category: 'Buying guide',
                href: '/blog/e-signature-legal-guide-complete',
              },
              {
                title: 'Enterprise security for e-signatures',
                category: 'Security',
                href: '/blog/enterprise-security-esignatures',
              },
            ].map((post) => (
              <Link
                key={post.href}
                href={post.href}
                className="group flex flex-col justify-between rounded-2xl border border-gray-100 bg-gray-50/60 p-6 transition-colors hover:border-purple-200 hover:bg-purple-50/40"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
                    <FileText className="h-5 w-5 text-purple-600" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    {post.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold leading-snug text-gray-900 group-hover:text-purple-700 transition-colors">
                    {post.title}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600">
                  Read more
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-16">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-100 bg-gray-50/60 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-white p-2.5 shadow-sm">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Not sure which modules you need?
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Explore pricing, or start free and add capabilities as your workflows grow.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  View pricing
                </Link>
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Start for free
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
