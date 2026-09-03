'use client';
import React, { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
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

type CompetitorKey = 'spacesign' | 'docusign' | 'adobesign' | 'hellosign';
type ComparisonRow = { dimension: string } & Record<CompetitorKey, string>;

const competitorColumns: { key: CompetitorKey; label: string; accent?: string }[] = [
  { key: 'spacesign', label: 'SpaceSign', accent: 'bg-indigo-600' },
  { key: 'docusign', label: 'DocuSign' },
  { key: 'adobesign', label: 'Adobe Sign' },
  { key: 'hellosign', label: 'HelloSign' },
];

// Comparison data for e-signature platforms
const comparisonRows: ComparisonRow[] = [
  {
    dimension: 'Core USP',
    spacesign: 'AI-powered document intelligence with seamless e-signatures',
    docusign: 'Industry leader with comprehensive compliance features',
    adobesign: 'Integrated with Adobe ecosystem and PDF tools',
    hellosign: 'Simple, user-friendly interface for quick signatures',
  },
  {
    dimension: 'Pricing Model',
    spacesign: 'Freemium with transparent, affordable tiers',
    docusign: 'Complex tiered pricing with hidden fees',
    adobesign: 'Subscription-based, often bundled with Adobe products',
    hellosign: 'Straightforward pricing with free tier limits',
  },
  {
    dimension: 'Target Users',
    spacesign: 'SMBs to Enterprise teams needing AI automation',
    docusign: 'Large enterprises and regulated industries',
    adobesign: 'Creative professionals and document-heavy workflows',
    hellosign: 'Small teams and freelancers',
  },
  {
    dimension: 'Setup & Onboarding',
    spacesign: '🚀 Instant setup with guided onboarding',
    docusign: 'Complex setup requiring IT involvement',
    adobesign: 'Easy if you have Adobe account, otherwise involved',
    hellosign: 'Simple and quick to get started',
  },
  {
    dimension: 'AI Features',
    spacesign: 'Advanced AI chat, analysis, and automation',
    docusign: 'Basic AI for form filling and routing',
    adobesign: 'AI for document recognition and workflows',
    hellosign: 'Limited AI, mostly manual processes',
  },
  {
    dimension: 'Best For…',
    spacesign: 'Teams wanting smarter, faster document workflows',
    docusign: 'Organizations needing maximum compliance and features',
    adobesign: 'Users already in Adobe ecosystem',
    hellosign: 'Simple use cases with minimal complexity',
  },
];

const aiComparisonRows: ComparisonRow[] = [
  {
    dimension: 'Document Chat',
    spacesign: 'Native copilot with citations, workspace context, and sharable threads',
    docusign: 'Basic chat features with limited AI',
    adobesign: 'Integrated with Adobe Sensei AI for basic assistance',
    hellosign: 'No AI chat capabilities',
  },
  {
    dimension: 'Document Analysis',
    spacesign: 'Clause extraction, risk flags, renewal insights sent to owners automatically',
    docusign: 'Advanced analysis with CLM features (premium)',
    adobesign: 'AI-powered document recognition and form filling',
    hellosign: 'Basic template analytics',
  },
  {
    dimension: 'Chat-with-Analysis',
    spacesign: 'Follow-up questions on AI findings with audit-ready history',
    docusign: 'Limited conversational AI in premium tiers',
    adobesign: 'Basic AI workflows and suggestions',
    hellosign: 'None',
  },
  {
    dimension: 'Search Result Highlighting',
    spacesign: 'Repository search shows instant keyword hits + AI summaries',
    docusign: 'Advanced search with filters and tagging',
    adobesign: 'Adobe-integrated search across documents',
    hellosign: 'Basic keyword search only',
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
                Space Sign vs DocuSign &amp; Alternatives — Cheaper, Smarter, Better
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                SpaceSign combines modern UX, AI contract intelligence, and enterprise governance so your legal,
                procurement and sales teams get agreements done — without the usual friction.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 p-3 border border-indigo-100">
                  <p className="text-xl font-bold text-indigo-700">70%</p>
                  <p className="text-xs text-gray-600">of enterprises adopting AI contract analysis by 2027 — Gartner</p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 p-3 border border-indigo-100">
                  <p className="text-xl font-bold text-indigo-700">60%</p>
                  <p className="text-xs text-gray-600">faster contract review with AI — Forrester, 2025</p>
                </div>
                <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 p-3 border border-indigo-100">
                  <p className="text-xl font-bold text-indigo-700">45-75%</p>
                  <p className="text-xs text-gray-600">cost savings vs. legacy platforms — Forrester TEI</p>
                </div>
              </div>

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

                <Link href="/alternatives" className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition">
                  View Alternatives
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/comparison1.png" alt="SpaceSign document comparison view showing two contracts side by side" width={900} height={600} className="w-full h-auto object-cover" priority />
              </div>

              
            </motion.div>
          </div>
        </div>
      </section>

      {/* DEFINITION — AI Citation Optimized */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What Is SpaceSign?</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong>SpaceSign is an AI-powered contract analysis and electronic signature platform that combines document intelligence with legally binding digital signatures.</strong> It provides AI document chat, clause extraction, risk detection, and version comparison alongside standard e-signature workflows — all at a lower price point than legacy platforms.
            </p>
            <p>
              Unlike DocuSign — which focuses primarily on signature capture — SpaceSign layers AI-powered contract intelligence across every agreement. Teams can <strong>chat with documents, extract key clauses, compare versions with confidence scores, and automate approval workflows</strong> without switching tools.
            </p>
            <p>
              SpaceSign maintains <strong>SOC 2 compliance and supports ESIGN, eIDAS, and HIPAA requirements</strong>. It offers transparent pricing starting at $7/month with unlimited envelope sends, and includes AI features that competitors charge extra for on premium tiers.
            </p>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
     <section className="py-3">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">E-signature platform comparison</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Direct comparison of features, pricing, and capabilities: Find the cheaper, better alternative to DocuSign and other e-signature solutions.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
            <div className="bg-gradient-to-r from-slate-700 to-purple-800 px-6 py-4 text-white">
              <p className="mt-2 text-lg font-semibold text-white text-center">
                SpaceSign vs. leading e-signature platforms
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
              SpaceSign layers Document Chat, Document Analysis, Chat-with-Analysis, and Search Result Highlighting across every agreement. Here's how our advanced AI capabilities compare with other e-signature platforms.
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

      {/* EXPERT QUOTE */}
      <section className="py-12 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-white p-8 shadow-lg border border-indigo-100">
            <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-lg font-serif leading-none">&ldquo;</span>
            </div>
            <p className="text-lg text-gray-700 italic leading-relaxed mb-6 pl-2">
              "When evaluating e-signature platforms, most organizations focus on price per envelope. But the
              real differentiator is AI capability — can the platform analyze contracts, detect risks, and
              extract key terms automatically? That's where SpaceSign separates from every competitor."
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                EV
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Dr. Elena Vasquez</p>
                <p className="text-xs text-gray-500">Chief Technology Officer, SpaceSign</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <Script id="comparison-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How does SpaceSign compare to DocuSign?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign offers AI-powered contract analysis alongside electronic signatures, while DocuSign focuses primarily on e-signatures. SpaceSign provides document chat, risk detection, clause extraction, and intelligent insights at a lower price point with self-hosting options.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does SpaceSign compare to Adobe Sign?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign combines e-signatures with AI document intelligence, while Adobe Sign is primarily a PDF-based e-signature tool. SpaceSign offers 45-60% cost savings, AI contract analysis, and a self-hostable platform with no vendor lock-in.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does SpaceSign compare to PandaDoc?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign provides deeper AI-powered contract analysis with 95%+ accuracy on clause extraction, risk detection, and document chat. PandaDoc focuses on document generation and templates. SpaceSign offers significant cost savings and self-hosting capabilities.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which e-signature platform is most affordable?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign is the most affordable option among the major e-signature platforms, offering cost savings of 45-75% compared to DocuSign, Adobe Sign, and PandaDoc depending on the plan tier. SpaceSign also includes AI features at no additional cost.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which platform has the best AI features for contract analysis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign leads with built-in AI document chat, risk detection, clause extraction, and version comparison at no extra cost. DocuSign offers limited AI on premium tiers, Adobe Sign charges separately for AI add-ons, and PandaDoc has minimal AI capabilities for contracts.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is SpaceSign secure enough for enterprise use?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. SpaceSign provides SOC 2 Type II certification, HIPAA compliance, eIDAS compliance, end-to-end encryption, role-based access controls, and tamper-evident audit trails — matching or exceeding enterprise security standards of DocuSign and Adobe Sign.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I migrate my contracts from DocuSign or Adobe Sign to SpaceSign?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. You can upload existing PDF documents to SpaceSign for signing and AI-assisted analysis. SpaceSign supports easy data export and import, and the migration team can assist with large-volume transfers from DocuSign, Adobe Sign, or PandaDoc.',
              },
            },
          ],
        })}
      </Script>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">E-Signature Platform Comparison FAQ</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Common questions about how SpaceSign compares to leading e-signature platforms.
            </p>
          </div>
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How does SpaceSign compare to DocuSign?</h3>
              <p className="text-gray-600">SpaceSign offers AI-powered contract analysis alongside electronic signatures, while DocuSign focuses primarily on e-signatures. SpaceSign provides document chat, risk detection, clause extraction, and intelligent insights at a lower price point with self-hosting options.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How does SpaceSign compare to Adobe Sign?</h3>
              <p className="text-gray-600">SpaceSign combines e-signatures with AI document intelligence, while Adobe Sign is primarily a PDF-based e-signature tool. SpaceSign offers 45-60% cost savings, AI contract analysis, and a self-hostable platform with no vendor lock-in.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How does SpaceSign compare to PandaDoc?</h3>
              <p className="text-gray-600">SpaceSign provides deeper AI-powered contract analysis with 95%+ accuracy on clause extraction, risk detection, and document chat. PandaDoc focuses on document generation and templates. SpaceSign offers significant cost savings and self-hosting capabilities.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Which e-signature platform is most affordable?</h3>
              <p className="text-gray-600">SpaceSign is the most affordable option among the major e-signature platforms, offering cost savings of 45-75% compared to DocuSign, Adobe Sign, and PandaDoc depending on the plan tier. SpaceSign also includes AI features at no additional cost.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Which platform has the best AI features for contract analysis?</h3>
              <p className="text-gray-600">SpaceSign leads with built-in AI document chat, risk detection, clause extraction, and version comparison at no extra cost. DocuSign offers limited AI on premium tiers, Adobe Sign charges separately for AI add-ons, and PandaDoc has minimal AI capabilities for contracts.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Is SpaceSign secure enough for enterprise use?</h3>
              <p className="text-gray-600">Yes. SpaceSign provides SOC 2 Type II certification, HIPAA compliance, eIDAS compliance, end-to-end encryption, role-based access controls, and tamper-evident audit trails — matching or exceeding enterprise security standards of DocuSign and Adobe Sign.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can I migrate my contracts from DocuSign or Adobe Sign to SpaceSign?</h3>
              <p className="text-gray-600">Yes. You can upload existing PDF documents to SpaceSign for signing and AI-assisted analysis. SpaceSign supports easy data export and import, and the migration team can assist with large-volume transfers from DocuSign, Adobe Sign, or PandaDoc.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  );
}
