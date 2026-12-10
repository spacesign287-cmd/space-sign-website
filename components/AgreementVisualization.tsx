'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  GitBranch,
  Layers,
  Maximize2,
  Radio,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
  Wand2,
  Workflow,
} from 'lucide-react';

export interface AgreementVisualizationFAQ {
  question: string;
  answer: string;
}

interface AgreementVisualizationProps {
  faqs: AgreementVisualizationFAQ[];
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const howItems = [
  {
    title: 'Live connection',
    description:
      'Every uploaded agreement is turned into structured, connected data — parties, clauses, obligations, dates, and signatures — through AI document intelligence.',
    icon: Radio,
  },
  {
    title: 'Real-time updates',
    description:
      'Status changes, approvals, comments, and signature events stream into the visual model the moment they happen, so the view always reflects reality.',
    icon: RefreshCw,
  },
  {
    title: 'Live workflow',
    description:
      'Obligations, renewals, and approvals move through a single visual timeline that stays synchronized with the underlying agreement.',
    icon: Workflow,
  },
];

const featureTabs = [
  {
    id: 'clarity',
    label: 'Clarity',
    title: 'See every clause at a glance',
    description:
      'Turn a flat document into a clear, visual map of what matters. Parties, key clauses, obligations, and risk flags are surfaced and connected, so anyone can understand an agreement without reading it line by line.',
    points: [
      'Highlight parties, dates, values, and obligations directly on the document',
      'Color-code clause risk and approval status',
      'Link related records across the agreement lifecycle',
    ],
    icon: Eye,
  },
  {
    id: 'synchronization',
    label: 'Synchronization',
    title: 'Every change, reflected instantly',
    description:
      'The visual view stays perfectly aligned with the agreement. When a signer signs, a reviewer comments, or an obligation changes, the scene updates in real time — no refresh, no stale dashboards.',
    points: [
      'Live signature and delivery status on every agreement',
      'Instant propagation of approvals and rejections',
      'Tamper-evident audit events bound to each visual node',
    ],
    icon: RefreshCw,
  },
  {
    id: 'customization',
    label: 'Customization',
    title: 'Model agreements the way your team works',
    description:
      'Choose which layers to show and how they look. Swap in your own fields, tags, and views so the visual model matches your process, your roles, and your portfolio — not a generic template.',
    points: [
      'Configurable views for legal, finance, and operations',
      'Custom fields, tags, and obligation categories',
      'Reusable visual templates for repeat agreement types',
    ],
    icon: Wand2,
  },
  {
    id: 'flexibility',
    label: 'Flexibility',
    title: 'Go as deep as the decision requires',
    description:
      'Keep the view simple when you need a quick status check, or expand it into a full obligation and evidence map. You decide how much detail to surface for each audience.',
    points: [
      'Layered views from summary to clause-level evidence',
      'Drill from portfolio to agreement to individual field',
      'Share read-only views without exposing sensitive data',
    ],
    icon: Layers,
  },
  {
    id: 'immersion',
    label: 'Immersion',
    title: 'Step into the life of every agreement',
    description:
      'Walk through the full lifecycle in one connected experience — from draft and review to signature, notarization, renewal, and archive — instead of jumping between disconnected screens.',
    points: [
      'End-to-end lifecycle timeline for each agreement',
      'First-person clarity on who did what, and when',
      'Guided walkthroughs for reviews and audits',
    ],
    icon: Maximize2,
  },
];

const impactTabs = [
  {
    id: 'legal',
    label: 'Legal',
    title: 'Review and compare agreements visually',
    description:
      'See clause changes, obligations, and risk flags laid out side by side. Reviewers can compare versions, drill into the source language, and approve with confidence.',
    points: [
      'Clause-level risk and deviation highlighting',
      'Version comparison across drafts and executed copies',
      'Evidence linked to every approval decision',
    ],
    href: '/industries/legal',
    linkLabel: 'Legal agreement workflows',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    title: 'Track supplier and production agreements in one view',
    description:
      'Visualize supplier contracts, quality obligations, and renewal dates against the operations they support, so procurement and plant teams stay aligned.',
    points: [
      'Supplier and vendor obligation tracking',
      'Renewal and compliance dates on a shared timeline',
      'Status synced with ERP and procurement systems',
    ],
    href: '/industries/supply-chains',
    linkLabel: 'Supply chain agreements',
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    title: 'Make patient and vendor paperwork visible',
    description:
      'Surface consent, vendor, and compliance agreements with the fields that matter to care teams, while keeping sensitive data scoped and auditable.',
    points: [
      'Consent and authorization status at a glance',
      'Vendor and BAA obligations in one view',
      'Tamper-evident records for audits',
    ],
    href: '/industries/healthcare',
    linkLabel: 'Healthcare e-signatures',
  },
  {
    id: 'real-estate',
    label: 'Real Estate',
    title: 'See every lease, offer, and closing as it happens',
    description:
      'Track offers, leases, and closing documents through a live visual pipeline, with signature status and key dates connected to each property and party.',
    points: [
      'Deal pipeline with signature and contingency status',
      'Lease renewal and expiration visibility',
      'Connected parties, properties, and documents',
    ],
    href: '/industries/real-estate',
    linkLabel: 'Real estate agreements',
  },
  {
    id: 'procurement',
    label: 'Procurement',
    title: 'Connect contracts to the source-to-pay process',
    description:
      'Link supplier agreements to purchase orders, approvals, and payment obligations so procurement can see what is signed, due, and at risk.',
    points: [
      'Obligations tied to purchase orders and invoices',
      'Approval chains visible end to end',
      'Spend and renewal insight from agreement data',
    ],
    href: '/industries/procurement',
    linkLabel: 'Procurement workflows',
  },
];

const resources = [
  {
    title: 'Turn documents into visual agreement data',
    description: 'Explore AI document intelligence',
    href: '/products/ai-document-intelligence',
    icon: ScanLine,
  },
  {
    title: 'A living model of every agreement',
    description: 'Read about the agreement digital twin',
    href: '/features/digital-twin',
    icon: GitBranch,
  },
  {
    title: 'Trace every change with confidence',
    description: 'Understand tamper-evident audit trails',
    href: '/audit-trail-explained',
    icon: ShieldCheck,
  },
  {
    title: 'Connect the view to your systems',
    description: 'See integration capabilities',
    href: '/features/integration-capabilities',
    icon: Boxes,
  },
];

function AgreementScene({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live agreement view
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.1fr_0.9fr]">
        <div className="relative rounded-xl border border-white/10 bg-slate-900/60 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
              <FileText className="h-3.5 w-3.5 text-violet-300" />
              Master Services Agreement
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Signed
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-11/12 rounded bg-white/10" />
            <div className="h-1.5 w-4/5 rounded bg-white/10" />
            <div className="rounded-md border border-amber-400/40 bg-amber-400/10 px-2 py-1">
              <div className="h-1.5 w-3/4 rounded bg-amber-300/50" />
            </div>
            <div className="h-1.5 w-10/12 rounded bg-white/10" />
            <div className="rounded-md border border-violet-400/40 bg-violet-400/10 px-2 py-1">
              <div className="h-1.5 w-2/3 rounded bg-violet-300/50" />
            </div>
            <div className="h-1.5 w-5/6 rounded bg-white/10" />
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['2 parties', '12 clauses', '1 renewal'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-slate-900/60 p-3">
          <span className="mb-3 block text-[11px] font-semibold text-slate-300">Lifecycle</span>
          <ol className="space-y-3">
            {[
              { label: 'Drafted', done: true },
              { label: 'Reviewed', done: true },
              { label: 'Signed', done: true, active: true },
              { label: 'Renewal', done: false },
            ].map((step) => (
              <li key={step.label} className="flex items-center gap-2">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${
                    step.active
                      ? 'bg-violet-500 text-white'
                      : step.done
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-white/5 text-slate-500'
                  }`}
                >
                  {step.done ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                </span>
                <span
                  className={`text-xs ${
                    step.active ? 'font-semibold text-white' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-3 rounded-lg border border-white/5 bg-white/[0.04] px-2.5 py-2">
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
              <CalendarClock className="h-3 w-3 text-sky-300" />
              Auto-renews in 45 days
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SceneMock({ mode }: { mode: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 shadow-sm">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-200/40 blur-2xl" />
      <div className="relative rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <FileText className="h-4 w-4 text-violet-600" />
            Agreement
          </span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live
          </span>
        </div>

        {mode === 'clarity' && (
          <div className="space-y-2">
            <div className="h-1.5 w-11/12 rounded bg-slate-100" />
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <div className="w-full space-y-1">
                <div className="h-1.5 w-3/4 rounded bg-amber-200" />
                <span className="text-[10px] font-semibold text-amber-700">Indemnity clause</span>
              </div>
            </div>
            <div className="h-1.5 w-10/12 rounded bg-slate-100" />
            <div className="flex items-start gap-2 rounded-lg border border-violet-200 bg-violet-50 p-2">
              <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
              <div className="w-full space-y-1">
                <div className="h-1.5 w-2/3 rounded bg-violet-200" />
                <span className="text-[10px] font-semibold text-violet-700">Payment terms</span>
              </div>
            </div>
            <div className="h-1.5 w-5/6 rounded bg-slate-100" />
          </div>
        )}

        {mode === 'synchronization' && (
          <div className="space-y-2.5">
            {[
              { label: 'Document viewed', done: true },
              { label: 'Signature captured', done: true },
              { label: 'Approval routed', done: true, active: true },
              { label: 'Archived', done: false },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[11px] text-slate-600">
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full ${
                      row.active
                        ? 'bg-violet-600 text-white'
                        : row.done
                          ? 'bg-emerald-100 text-emerald-600'
                          : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {row.done ? <Check className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                  </span>
                  {row.label}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    row.done ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                />
              </div>
            ))}
          </div>
        )}

        {mode === 'customization' && (
          <div className="space-y-3">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              View
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['Standard', 'High-value', 'Renewal'].map((v, i) => (
                <span
                  key={v}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    i === 1
                      ? 'bg-violet-600 text-white'
                      : 'border border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  {v}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Parties', value: '2' },
                { label: 'Clauses', value: '12' },
                { label: 'Obligations', value: '5' },
                { label: 'Risk flags', value: '1' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-slate-100 bg-slate-50 p-2 text-center"
                >
                  <div className="text-sm font-bold text-slate-800">{s.value}</div>
                  <div className="text-[10px] text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {mode === 'flexibility' && (
          <div className="space-y-2">
            {[
              { label: 'Logic layer', on: true },
              { label: 'Obligations', on: true },
              { label: 'Evidence', on: false },
            ].map((layer) => (
              <div
                key={layer.label}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
              >
                <span className="flex items-center gap-2 text-[11px] text-slate-600">
                  <Layers className="h-3.5 w-3.5 text-violet-500" />
                  {layer.label}
                </span>
                <span
                  className={`relative h-4 w-7 rounded-full transition-colors ${
                    layer.on ? 'bg-violet-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${
                      layer.on ? 'left-3.5' : 'left-0.5'
                    }`}
                  />
                </span>
              </div>
            ))}
          </div>
        )}

        {mode === 'immersion' && (
          <div className="relative rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-sky-500 p-4 text-white shadow-inner">
            <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
            <div className="relative">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-semibold backdrop-blur">
                <Maximize2 className="h-3 w-3" />
                Walkthrough
              </span>
              <div className="mt-4 text-lg font-bold leading-tight">
                Draft → Signature → Renewal
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] text-white/80">
                <Users className="h-3 w-3" /> 2 parties connected
                <span className="mx-1">·</span>
                <BadgeCheck className="h-3 w-3" /> Fully auditable
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AgreementVisualization({ faqs }: AgreementVisualizationProps) {
  const [activeFeature, setActiveFeature] = useState(featureTabs[0].id);
  const [activeImpact, setActiveImpact] = useState(impactTabs[0].id);

  const activeFeatureTab = featureTabs.find((tab) => tab.id === activeFeature) ?? featureTabs[0];
  const activeImpactTab = impactTabs.find((tab) => tab.id === activeImpact) ?? impactTabs[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-16 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100 backdrop-blur"
            >
              <Sparkles className="h-4 w-4" />
              Immersive Agreement Visualization
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              See Every Agreement{' '}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">
                Come to Life
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              SpaceSign turns flat documents into living, visual agreement models. Watch clauses,
              obligations, approvals, and signatures update in real time — so every decision is
              grounded in the current state of the deal.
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
            <AgreementScene />
          </motion.div>
        </div>
      </section>

      {/* What is immersive agreement visualization */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 max-w-3xl">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              What Is Immersive Agreement Visualization?
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              It is a live, visual view of an agreement. Instead of opening a static PDF and
              reconstructing its meaning from scratch, teams see parties, clauses, obligations,
              approvals, and signatures mapped together and kept current. SpaceSign combines AI
              document intelligence, e-signature, audit trails, and integrations to turn documents
              into a scene you can understand at a glance.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-500">
                <FileText className="h-4 w-4" />
                A flat document
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 h-3 w-1/2 rounded bg-slate-200" />
                  <div className="space-y-2">
                    {[11, 9, 10, 8, 11, 7].map((w, i) => (
                      <div
                        key={i}
                        className="h-1.5 rounded bg-slate-100"
                        style={{ width: `${w * 8}%` }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-500">
                  Meaning is buried in the text. Status lives in email. Obligations live in
                  spreadsheets. Nobody sees the whole picture.
                </p>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="rounded-2xl border border-violet-200 bg-white p-6 shadow-sm ring-1 ring-violet-100"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-violet-700">
                <Eye className="h-4 w-4" />
                The same agreement, visualized
              </div>
              <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5">
                <div className="rounded-lg border border-violet-200 bg-white p-4 shadow-sm">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="h-3 w-1/2 rounded bg-violet-200" />
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Signed
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-10/12 rounded bg-slate-100" />
                    <div className="rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700">
                      Indemnity clause · medium risk
                    </div>
                    <div className="h-1.5 w-9/12 rounded bg-slate-100" />
                    <div className="rounded-md border border-violet-200 bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-700">
                      Payment terms · 30 days
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {['2 parties', '7 obligations', 'Renews in 45d'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-violet-100 bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Meaning, status, and obligations are surfaced and connected — and they update as
                  the agreement moves.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              How Does SpaceSign Visualize Agreements?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Three connected capabilities keep the visual model accurate, current, and useful.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {howItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key features */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Key Features of Visual Agreements
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Clarity, live synchronization, customization, flexibility, and an immersive view of
              the full agreement lifecycle.
            </p>
          </motion.div>

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {featureTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeFeature;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFeature(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-200'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-violet-300 hover:text-violet-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeFeatureTab.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid items-center gap-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
          >
            <div>
              <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                {activeFeatureTab.label}
              </span>
              <h3 className="mb-3 text-2xl font-extrabold text-gray-900 md:text-3xl">
                {activeFeatureTab.title}
              </h3>
              <p className="mb-5 text-base leading-relaxed text-gray-600">
                {activeFeatureTab.description}
              </p>
              <ul className="space-y-2.5">
                {activeFeatureTab.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <SceneMock mode={activeFeatureTab.id} />
          </motion.div>
        </div>
      </section>

      {/* Real-world impact */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Real-world Impact of Agreement Visualization
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              See how a live, visual view of agreements changes the way teams work across
              industries.
            </p>
          </motion.div>

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {impactTabs.map((tab) => {
              const isActive = tab.id === activeImpact;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveImpact(tab.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-200'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-violet-300 hover:text-violet-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeImpactTab.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid items-center gap-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
          >
            <div>
              <h3 className="mb-3 text-2xl font-extrabold text-gray-900 md:text-3xl">
                {activeImpactTab.title}
              </h3>
              <p className="mb-5 text-base leading-relaxed text-gray-600">
                {activeImpactTab.description}
              </p>
              <ul className="mb-6 space-y-2.5">
                {activeImpactTab.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={activeImpactTab.href}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-violet-700"
              >
                {activeImpactTab.linkLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <AgreementScene />
          </motion.div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Take a Closer Look
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Explore the capabilities that power immersive agreement visualization.
            </p>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((res, index) => {
              const Icon = res.icon;
              return (
                <motion.div
                  key={res.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={res.href}
                    className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                  >
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mb-2 text-base font-bold text-gray-900 group-hover:text-purple-700">
                      {res.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-purple-600">
                      {res.description}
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
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
                Bring Your Agreements Into View
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
                Start free, or talk to our team about visualizing your agreement portfolio with AI,
                e-signature, and audit-grade evidence.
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
              FAQs About Agreement Visualization
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about seeing your agreements as living models.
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
