'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Check,
  CircleCheck,
  ExternalLink,
  FileText,
  FolderOpen,
  Grid2x2,
  LayoutGrid,
  Mail,
  MessagesSquare,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Stamp,
  Users,
  Video,
  Zap,
} from 'lucide-react';

export interface Microsoft365IntegrationFAQ {
  question: string;
  answer: string;
}

interface Microsoft365IntegrationProps {
  faqs: Microsoft365IntegrationFAQ[];
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const integrationSteps = [
  {
    icon: Mail,
    title: 'Live connection from Outlook',
    description:
      'Add the SpaceSign add-in to Outlook and send any attachment for signature without leaving your inbox. Recipients receive a tracked envelope and you follow status from the same message thread.',
  },
  {
    icon: MessagesSquare,
    title: 'Real-time updates in Teams',
    description:
      'Approve, reject, and track agreements inside Teams channels and chats. Status changes post as cards and notifications so reviewers act where the conversation already happens.',
  },
  {
    icon: FolderOpen,
    title: 'A live workflow in SharePoint and OneDrive',
    description:
      'Store source files in SharePoint or OneDrive and file completed agreements back automatically with metadata, version history, and audit evidence attached.',
  },
];

const keyFeatures = [
  {
    icon: Send,
    title: 'Send for signature from Outlook',
    description:
      'Turn an email attachment into a tracked envelope in one click. Add recipients, place fields, and insert a secure signing link directly into the message. SpaceSign syncs delivery, views, and completion back to Outlook.',
    points: ['One-click envelope creation', 'Insert signing links in email', 'Status in the message thread'],
  },
  {
    icon: MessagesSquare,
    title: 'Approvals and notifications in Teams',
    description:
      'Route agreements to the right reviewer with adaptive cards in Teams. Approvers can review the document, leave comments, and approve or reject without switching apps. Every action is recorded in the audit trail.',
    points: ['Approve or reject from a card', 'Channel and chat notifications', 'Review status pinned to the deal'],
  },
  {
    icon: FolderOpen,
    title: 'Automatic filing in SharePoint and OneDrive',
    description:
      'Connect SpaceSign to the libraries your teams already use. Signed PDFs, certificates, and audit reports are saved to the correct folder with consistent naming and metadata for retention and discovery.',
    points: ['Auto-file completed documents', 'Apply metadata and retention', 'Version history preserved'],
  },
  {
    icon: FileText,
    title: 'Works with Word and Office files',
    description:
      'Create and edit agreements in Word, then send them for signature without exporting to another tool. Templates and clause libraries stay consistent, and tracked changes carry through to the final signed copy.',
    points: ['Edit and co-author in Word', 'Send for signature from Office', 'Preserve formatting and fields'],
  },
  {
    icon: ShieldCheck,
    title: 'Identity, security, and compliance',
    description:
      'Sign in with Microsoft Entra ID, enforce multi-factor authentication, and keep access aligned with your tenant policies. SpaceSign records signer identity, consent, and timestamps in a tamper-evident audit trail.',
    points: ['Entra ID single sign-on', 'Tenant-aligned access policies', 'Tamper-evident audit trail'],
  },
];

const industries = [
  {
    icon: Building2,
    name: 'Sales and revenue',
    description:
      'Send quotes, order forms, and MSAs from Outlook the moment a deal closes, then file signed copies in the account folder in SharePoint.',
    href: '/industries/accounting-and-tax',
  },
  {
    icon: Stamp,
    name: 'Legal and compliance',
    description:
      'Route contracts to counsel through Teams approvals, keep redlines in Word, and preserve an audit trail for every signature.',
    href: '/industries/legal',
  },
  {
    icon: Users,
    name: 'Human resources',
    description:
      'Issue offer letters and policy acknowledgements from Word and collect signatures from new hires before their first day.',
    href: '/industries/education',
  },
  {
    icon: Zap,
    name: 'Finance and procurement',
    description:
      'Trigger purchase and vendor agreements from Teams, track approval status, and archive completed documents automatically.',
    href: '/industries/construction',
  },
  {
    icon: Sparkles,
    name: 'Healthcare',
    description:
      'Collect patient and vendor consent forms with identity verification while keeping records inside your Microsoft 365 tenant.',
    href: '/industries/healthcare',
  },
  {
    icon: LayoutGrid,
    name: 'Real estate',
    description:
      'Share listings and lease documents from OneDrive, sign from a phone, and file executed agreements back to the property folder.',
    href: '/industries/real-estate',
  },
];

const resources = [
  {
    icon: Play,
    title: 'Revolutionizing agreement workflows',
    description: 'Watch the full Microsoft 365 demo',
    href: '/videos',
  },
  {
    icon: BookOpen,
    title: 'Set up SpaceSign with Microsoft 365',
    description: 'Follow the setup guide',
    href: '/help',
  },
  {
    icon: Video,
    title: 'How-to: sign inside Teams and Outlook',
    description: 'Watch the walkthrough',
    href: '/videos',
  },
  {
    icon: ExternalLink,
    title: 'Security and compliance overview',
    description: 'Review the controls',
    href: '/security',
  },
];

export default function Microsoft365Integration({ faqs }: Microsoft365IntegrationProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-16 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-sky-100 backdrop-blur"
            >
              <Grid2x2 className="h-4 w-4" />
              Microsoft 365 Integration
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Sign and Manage Agreements{' '}
              <span className="bg-gradient-to-r from-sky-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                Inside Microsoft 365
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              Send, review, approve, and sign agreements without leaving Outlook, Teams,
              SharePoint, or Word. SpaceSign brings e-signature, AI review, and audit trails into
              the tools your team already uses every day.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.19 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="https://sign.pmspace.ai"
                className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-slate-900 shadow-[0_12px_32px_-12px_rgba(139,92,246,0.7)] ring-1 ring-white/60 transition-all duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                <span className="relative">Start free trial</span>
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <Link
                href="/request-a-demo"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                Talk to an expert
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-violet-950/50 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-xs font-medium text-slate-400">Microsoft 365 connection</span>
              </div>
              <div className="mt-4 space-y-3">
                {['Outlook add-in', 'Microsoft Teams app', 'SharePoint library', 'Word for the web'].map(
                  (item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.12 }}
                      className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.04] px-3 py-2.5"
                    >
                      <span className="text-sm text-slate-300">{item}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                        <CircleCheck className="h-3.5 w-3.5" />
                        Connected
                      </span>
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is the integration */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              What Is SpaceSign and Microsoft 365 Integration?
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              Microsoft 365 is where your team writes, shares, and discusses agreements. SpaceSign
              is the agreement layer that sits inside it: signatures, approvals, AI review, and
              audit evidence happen in the Microsoft tools you already have open.
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-50 to-blue-50 text-violet-600">
                  <FileText className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-gray-900">Agreement in SpaceSign</h3>
              </div>
              <div className="rounded-xl border border-gray-100 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                  <span>Master services agreement</span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-700">
                    Awaiting signature
                  </span>
                </div>
                <div className="mt-4 space-y-2">
                  {['Signer 1 — signed', 'Signer 2 — viewed', 'Approver — pending'].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600"
                    >
                      <span>{row}</span>
                      <Check className="h-4 w-4 text-emerald-500" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-violet-50 text-sky-600">
                  <MessagesSquare className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-gray-900">Same agreement in Microsoft Teams</h3>
              </div>
              <div className="rounded-xl border border-gray-100 bg-slate-50/70 p-4">
                <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
                  <p className="text-xs font-semibold text-gray-500">Approvals · Deal room</p>
                  <p className="mt-2 text-sm font-semibold text-gray-900">
                    Master services agreement
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Requested by Sales · 2 of 3 approvals complete
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">
                      Approve
                    </span>
                    <span className="rounded-md border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600">
                      Review
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-gray-500">
                  Signed PDF files to SharePoint automatically when the final approver responds.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it integrates */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              How Does SpaceSign Integrate With Microsoft 365?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Three connected surfaces keep the agreement in sync with the conversation, the file,
              and the record of truth.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {integrationSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Key Features of the Integration
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Everything you need to run agreements inside Microsoft 365, from the first draft in
              Word to the filed, signed copy in SharePoint.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {keyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{feature.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-gray-600">{feature.description}</p>
                  <ul className="mt-auto space-y-2">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-gray-700">
                        <BadgeCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-purple-600" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry impact */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Real-World Impact Across Teams
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              See how the SpaceSign and Microsoft 365 integration fits into the workflows teams run
              every day.
            </p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{industry.name}</h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
                    {industry.description}
                  </p>
                  <Link
                    href={industry.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600"
                  >
                    Explore the workflow
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Take a Closer Look at This Integration
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Demos, setup guides, and security details to help you evaluate the integration.
            </p>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
                    className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-lg"
                  >
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-bold text-gray-900 group-hover:text-purple-700">
                      {resource.title}
                    </h3>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-600">
                      {resource.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-600">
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

      {/* CTA */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f] px-6 py-14 text-center shadow-2xl md:px-12"
          >
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-purple-400/20 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-sky-400/20 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
                Try SpaceSign&apos;s Integration With Microsoft 365
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
                Start a free trial and connect Outlook, Teams, SharePoint, or OneDrive in minutes.
                Talk to our team if you need help planning a tenant-wide rollout.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="https://sign.pmspace.ai"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
                >
                  Start free trial
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <Link
                  href="/request-a-demo"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:bg-white/20"
                >
                  Request a demo
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[900px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              FAQs About the Microsoft 365 Integration
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about signing and managing agreements inside Microsoft 365.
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
