'use client';
import React, { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Star,
  Shield,
  Zap,
  Cloud,
  Users,
  Clock,
  Sparkles,
  Database,
} from 'lucide-react';

const featuresList: { id: string; title: string; blurb: string; icon: any }[] = [
  {
    id: 'ai-insights',
    title: 'AI-driven automation',
    blurb: 'Auto-extract clauses, detect risks, and power workflows so teams move faster.',
    icon: Zap,
  },
  {
    id: 'enterprise-security',
    title: 'Enterprise security & compliance',
    blurb: 'Encryption, role-based access, retention policies and tamper-evident logs.',
    icon: Shield,
  },
  {
    id: 'integrations',
    title: 'Deep integrations',
    blurb: 'Native connectors for CRM, storage and workflow platforms — plug & play sync.',
    icon: Cloud,
  },
  {
    id: 'scalability',
    title: 'Scale & reliability',
    blurb: 'Designed for teams and high-volume workflows with SLA-level reliability.',
    icon: Database,
  },
  {
    id: 'ux',
    title: 'Modern, fast UX',
    blurb: 'Intuitive authoring, fast signing flows and mobile-first experiences.',
    icon: Sparkles,
  },
  {
    id: 'support',
    title: 'Dedicated support & onboarding',
    blurb: 'Customer success, templates and professional services to accelerate rollout.',
    icon: Users,
  },
];

type CompetitorKey = 'spacesign' | 'Yodeck' | 'OptiSigns' | 'SignageSpace';
type ComparisonRow = { dimension: string } & Record<CompetitorKey, string>;

const competitorColumns: { key: CompetitorKey; label: string; accent?: string }[] = [
  { key: 'spacesign', label: 'SpaceSign', accent: 'bg-indigo-600' },
  { key: 'Yodeck', label: 'Yodeck' },
  { key: 'OptiSigns', label: 'OptiSigns' },
  { key: 'SignageSpace', label: 'Signage Space' },
];

// new data pulled from the PDF tables
const comparisonRows: ComparisonRow[] = [
  {
    dimension: 'Core USP',
    spacesign: 'Easiest setup & fastest deployment',
    Yodeck: 'Free screen forever + pre-configured hardware',
    OptiSigns: 'Most apps, templates, and features (4000+)',
    SignageSpace: 'No player hardware — 100% free app-based',
  },
  {
    dimension: 'GTM Model',
    spacesign: 'Freemium PLG with instant upgrade paths',
    Yodeck: 'Freemium PLG',
    OptiSigns: 'Freemium PLG',
    SignageSpace: 'Freemium PLG',
  },
  {
    dimension: 'Target Niche',
    spacesign: 'Restaurants, retail, corporate offices (focused SMB)',
    Yodeck: 'All SMBs, resellers',
    OptiSigns: 'Retail, corporate, restaurants',
    SignageSpace: 'All SMBs (general)',
  },
  {
    dimension: 'Setup & Onboarding',
    spacesign: '🚀 One-minute setup via streamlined mobile/web app',
    Yodeck: 'Easy with Raspberry Pi, but requires hardware purchase/wait time',
    OptiSigns: 'Generally easy, yet feature volume can create complexity',
    SignageSpace: 'Simple app-based; users bring their own device/hardware',
  },
  {
    dimension: 'Monetization Clarity',
    spacesign: '💰 Clear, feature-gated SaaS tiers (screen count + advanced scheduling)',
    Yodeck: 'Hardware sales + SaaS tiers (mixed hardware/software pricing)',
    OptiSigns: 'Feature-gated SaaS tiers (clear for software)',
    SignageSpace: 'Unclear from data (likely SaaS or advertising)',
  },
  {
    dimension: 'Best For…',
    spacesign: 'SMBs seeking a fast, reliable, user-friendly solution without technical overhead',
    Yodeck: 'Teams that need a guaranteed free first screen and deep scheduling options',
    OptiSigns: 'Power users demanding maximum apps and integrations',
    SignageSpace: 'Cost-sensitive users wanting 100% app-based control and no hardware',
  },
];

const aiComparisonRows: ComparisonRow[] = [
  {
    dimension: 'Document Chat',
    spacesign: 'Native copilot with citations, workspace context, and sharable threads',
    Yodeck: 'Not offered',
    OptiSigns: 'Not offered',
    SignageSpace: 'Not offered',
  },
  {
    dimension: 'Document Analysis',
    spacesign: 'Clause extraction, risk flags, renewal insights sent to owners automatically',
    Yodeck: 'Basic analytics (non-document)',
    OptiSigns: 'Template analytics only',
    SignageSpace: 'None',
  },
  {
    dimension: 'Chat-with-Analysis',
    spacesign: 'Follow-up questions on AI findings with audit-ready history',
    Yodeck: 'None',
    OptiSigns: 'None',
    SignageSpace: 'None',
  },
  {
    dimension: 'Search Result Highlighting',
    spacesign: 'Repository search shows instant keyword hits + AI summaries',
    Yodeck: 'Static search (no AI)',
    OptiSigns: 'Basic keyword search',
    SignageSpace: 'Manual filtering only',
  },
];
export default function Comparison(): JSX.Element {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-24 pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 items-center">
            <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-3 rounded-full bg-indigo-50 px-3 py-1.5 mb-4">
                <Star className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-semibold text-indigo-700 uppercase">Why SpaceSign</span>
              </div>

              <h1 className="bg-gradient-to-r from-slate-700 to-purple-800 bg-clip-text text-transparent text-4xl sm:text-5xl font-extrabold mb-4">
                The smarter choice — faster, safer, and simpler
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                SpaceSign combines modern UX, AI contract intelligence, and enterprise governance so your legal,
                procurement and sales teams get agreements done — without the usual friction.
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow hover:scale-[1.01] transition-transform"
                >
                  Start Free Trial
                </Link>

                <Link href="/pricing" className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition">
                  View Pricing
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/comparison1.png" alt="Spacesign preview" width={900} height={600} className="w-full h-auto object-cover" priority />
              </div>

              
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
     <section className="py-3">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Digital signage comparison</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Direct line-of-sight on what matters: setup speed, go-to-market motion, clarity of pricing, and who each platform truly serves.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
            <div className="bg-gradient-to-r from-slate-700 to-purple-800 px-6 py-4 text-white">
              <p className="mt-2 text-lg font-semibold text-white text-center">
                SpaceSign vs. leading signage stacks
              </p>
            </div>

            <div className="overflow-x-auto bg-white">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4 w-48">Dimension</th>
                    {competitorColumns.map((col) => (
                      <th key={col.key} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-slate-300" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {comparisonRows.map((row, rowIdx) => (
                    <tr
                      key={row.dimension}
                      className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>

                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';

                        return (
                          <td
                            key={`${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign
                                ? 'bg-indigo-50 text-indigo-900 font-semibold'
                                : 'text-slate-600'
                            }`}
                          >
                            <div className="flex flex-col gap-2">
                              {isSpaceSign && (
                                <span className="inline-flex w-fit items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                  <Star className="h-3.5 w-3.5" />
                                  Top pick
                                </span>
                              )}
                              <span>{value}</span>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-indigo-500" /> SpaceSign advantage
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-slate-300" /> Competitor benchmarks (public data)
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">AI workflow comparison</h2>
            <p className="mt-2 text-gray-600 max-w-3xl mx-auto">
              SpaceSign layers Document Chat, Document Analysis, Chat-with-Analysis, and Search Result Highlighting across every agreement. Here’s how that stacks up against traditional signage providers.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-900 text-left text-xs font-semibold uppercase tracking-wide text-white/80">
                    <th className="px-6 py-4 w-48">AI capability</th>
                    {competitorColumns.map((col) => (
                      <th key={`ai-${col.key}`} className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-white/60" />
                          {col.label}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {aiComparisonRows.map((row, rowIdx) => (
                    <tr key={`ai-${row.dimension}`} className={rowIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                      <td className="px-6 py-5 text-sm font-semibold text-slate-700 align-top">
                        {row.dimension}
                      </td>
                      {competitorColumns.map((col) => {
                        const value = row[col.key];
                        const isSpaceSign = col.key === 'spacesign';
                        return (
                          <td
                            key={`ai-${row.dimension}-${col.key}`}
                            className={`px-6 py-5 align-top text-sm leading-relaxed ${
                              isSpaceSign ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'text-slate-600'
                            }`}
                          >
                            {isSpaceSign && (
                              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                                <Sparkles className="h-3.5 w-3.5" />
                                AI advantage
                              </span>
                            )}
                            <span>{value}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/request-a-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg"
            >
              Book a demo
            </Link>
            <Link
              href="https://sign.spaceaiapp.com/signin"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-base font-semibold text-gray-800 hover:bg-gray-50"
              target="_blank"
              rel="noreferrer"
            >
              Try SpaceSign
            </Link>
          </div>
        </div>
      </section>
      {/* COMPETITOR ADVANTAGES CARDS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900">Advantages over other platforms</h3>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Practical differences that impact your business every day.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Shield className="h-6 w-6 text-indigo-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Audit-first security</h4>
                  <p className="text-sm text-gray-600 mt-1">Complete audit logs, tamper-evident seals and customer-configurable retention — legal-ready evidence.</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Zap className="h-6 w-6 text-emerald-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Actionable automation</h4>
                  <p className="text-sm text-gray-600 mt-1">AI not only finds risks — it triggers renewals, tasks and approvals to remove manual work.</p>
                </div>
              </div>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
              <div className="flex items-start gap-4">
                <Users className="h-6 w-6 text-violet-600" />
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">Focused on teams</h4>
                  <p className="text-sm text-gray-600 mt-1">Role-based queues, templates, and delegation make scaling painless.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <section className="py-6">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {featuresList.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.id} whileHover={{ y: -6 }} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm flex gap-4 items-start">
                  <div className="p-2 rounded-lg bg-indigo-50">
                    <Icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{f.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{f.blurb}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        </section>
      </section>


      {/* FINAL CTA */}
      <section className="py-6">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Ready to make the switch?</h3>
                <p className="mt-2 text-white/90">Start a trial, book a demo, or speak with our team to see SpaceSign in action.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Start Trial
                </Link>

                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-600 hover:scale-[1.02] transition-transform"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  );
}