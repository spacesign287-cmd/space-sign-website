'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  X,
  Star,
  Zap,
  DollarSign,
  Clock,
  Brain,
  Sparkles,
  TrendingDown,
  Users,
  Lock,
  Shield,
  Upload,
  CheckCircle,
  ArrowUpRight,
} from 'lucide-react';

const whySwitchReasons = [
  {
    icon: Brain,
    title: 'AI Contract Analysis',
    description: 'SignWell has zero AI features. SpaceSign includes document chat, clause extraction, risk detection, and contract analysis on every plan.',
    highlight: true,
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'SpaceSign Pro at $15/mo with unlimited docs. SignWell charges per-envelope fees that add up quickly for growing teams.',
    highlight: true,
  },
  {
    icon: Shield,
    title: 'Enterprise Compliance',
    description: 'HIPAA, SOC 2 Type II, and eIDAS compliance on all plans. SignWell offers basic ESIGN/UETA compliance only.',
    highlight: false,
  },
  {
    icon: Zap,
    title: 'No Per-Envelope Fees',
    description: 'Send unlimited documents on paid plans. SignWell charges per envelope over your plan limit.',
    highlight: false,
  },
  {
    icon: Lock,
    title: 'Self-Hosting Option',
    description: 'Deploy on your own infrastructure for data sovereignty. SignWell is cloud-only with no self-hosting option.',
    highlight: false,
  },
  {
    icon: Clock,
    title: 'Modern AI-Powered UX',
    description: 'AI auto-detects signature fields, extracts key terms, and analyzes risks. SignWell requires manual field placement.',
    highlight: false,
  },
];

const featureComparison = [
  { feature: 'AI Document Chat', spacesign: true, signwell: false, highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, signwell: false, highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, signwell: false, highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, signwell: false, highlight: true },
  { feature: 'E-Signature', spacesign: true, signwell: true },
  { feature: 'E-Notarization', spacesign: true, signwell: false },
  { feature: 'Templates', spacesign: 'Unlimited', signwell: 'Tier-limited' },
  { feature: 'Bulk Send', spacesign: true, signwell: 'Paid only' },
  { feature: 'Custom Branding', spacesign: true, signwell: 'Business only' },
  { feature: 'HIPAA Compliance', spacesign: true, signwell: false },
  { feature: 'SOC 2 Type II', spacesign: true, signwell: false },
  { feature: 'eIDAS Compliance', spacesign: true, signwell: true },
  { feature: 'Free Plan', spacesign: 'Yes - 5 docs/mo', signwell: 'Yes - 3 docs/mo' },
  { feature: 'Transparent Pricing', spacesign: true, signwell: false },
  { feature: 'No Hidden Fees', spacesign: true, signwell: false },
  { feature: 'Self-Hosting', spacesign: true, signwell: false },
  { feature: 'Setup Time', spacesign: '< 5 minutes', signwell: '< 10 minutes' },
];

const pricingComparison = [
  { tier: 'Free', spacesign: '$0 (5 docs/mo)', signwell: '$0 (3 docs/mo)', advantage: 'SpaceSign' },
  { tier: 'Starter', spacesign: '$7/mo', signwell: '$10/mo (annual)', advantage: 'SpaceSign' },
  { tier: 'Pro', spacesign: '$15/mo (unlimited)', signwell: '$24/mo (annual)', advantage: 'SpaceSign' },
  { tier: 'Per-Envelope Fees', spacesign: 'None', signwell: 'Yes (over plan limit)', advantage: 'SpaceSign' },
  { tier: 'HIPAA Compliance', spacesign: 'Included', signwell: 'Not available', advantage: 'SpaceSign' },
  { tier: 'Self-Hosting', spacesign: 'Available', signwell: 'Not available', advantage: 'SpaceSign' },
];

const migrationSteps = [
  { step: '1', title: 'Export from SignWell', description: 'Download your completed documents and templates as PDFs from your SignWell account.', icon: Upload },
  { step: '2', title: 'Upload to SpaceSign', description: 'Drag and drop your PDFs. AI auto-detects signature fields, dates, and key clauses instantly.', icon: CheckCircle },
  { step: '3', title: 'Invite Your Team', description: 'Add team members with role-based permissions. No complex configuration needed.', icon: Users },
  { step: '4', title: 'Start Sending', description: 'Recreate templates or send documents directly. Your workflows transfer seamlessly.', icon: ArrowUpRight },
];

const faqs = [
  { question: 'Why switch from SignWell to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that SignWell lacks entirely. You also get HIPAA and SOC 2 compliance, self-hosting options, and transparent pricing with no per-envelope fees.' },
  { question: 'Does SignWell have AI features?', answer: 'No. SignWell is a basic e-signature platform without AI capabilities. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'How much can I save by switching from SignWell?', answer: 'SpaceSign Starter costs $7/mo vs SignWell at $10/mo. SpaceSign Pro costs $15/mo with unlimited docs vs SignWell at $24/mo. Plus, SpaceSign has no per-envelope overage fees.' },
  { question: 'Is SpaceSign compliant with the same regulations as SignWell?', answer: 'SpaceSign exceeds SignWell compliance. We maintain eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II. SignWell only supports basic ESIGN/UETA compliance.' },
  { question: 'Can I migrate my SignWell documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from SignWell and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour.' },
  { question: 'Does SpaceSign offer a free plan like SignWell?', answer: 'Yes. SpaceSign offers a free plan with 5 documents per month (vs SignWell 3), full audit trails, AI features, and legal compliance. No credit card required.' },
];

export default function SignWellAlternative() {
  return (
    <>
      {/* HERO */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
          <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">SignWell Alternative</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-black tracking-tight mb-6">
          Looking for a{' '}
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">SignWell Alternative</span>?
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8 max-w-3xl mx-auto">
          Get AI-powered contract intelligence that SignWell doesn&apos;t offer. Better compliance, lower pricing, and no per-envelope fees.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="https://sign.spaceaiapp.com/signin" target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-102 transition-transform">
            Start Free Trial <ArrowRight className="h-5 w-5" />
          </Link>
          <Link href="#why-switch"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
            See Why Teams Switch
          </Link>
        </div>
      </div>

      {/* KEY DIFFERENTIATOR BANNER */}
      <div className="max-w-3xl mx-auto mb-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-2">The #1 Reason Teams Switch</h2>
            <p className="text-white/90 leading-relaxed">
              SignWell is a basic e-signature tool with <strong>zero AI capabilities</strong>. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan — at a lower price point.
            </p>
          </div>
        </div>
      </div>

      {/* WHY SWITCH */}
      <div id="why-switch" className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            Why Teams Switch from SignWell to SpaceSign
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whySwitchReasons.map((r, idx) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: idx * 0.07 }}
              className={`bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border shadow-md p-6 ${r.highlight ? 'border-purple-300 dark:border-purple-700 ring-1 ring-purple-200 dark:ring-purple-800' : 'border-gray-200/60 dark:border-gray-800/80'}`}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
                <r.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{r.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FEATURE COMPARISON */}
      <div className="mb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            Feature Comparison: SpaceSign vs SignWell
          </h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg bg-white dark:bg-gray-900">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white border-b border-gray-800">
                <th className="px-6 py-4 text-left font-semibold">Feature</th>
                <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                  <div className="flex items-center justify-center gap-1.5">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" /> SpaceSign
                  </div>
                </th>
                <th className="px-6 py-4 text-center font-semibold">SignWell</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {featureComparison.map((row, idx) => (
                <tr key={row.feature} className={`${idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'} ${row.highlight ? 'border-l-4 border-l-purple-500' : ''}`}>
                  <td className={`px-6 py-4 ${row.highlight ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                    <div className="flex items-center gap-2">
                      {row.highlight && <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
                      {row.feature}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-medium">
                    {typeof row.spacesign === 'boolean' ? (
                      row.spacesign ? <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mx-auto" /> : <X className="h-5 w-5 text-gray-400 mx-auto" />
                    ) : (
                      <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">{row.spacesign}</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">
                    {typeof row.signwell === 'boolean' ? (
                      row.signwell ? <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                    ) : (
                      <span className="text-sm font-medium">{row.signwell}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRICING COMPARISON */}
      <div className="mb-24 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-black">Pricing Comparison</h2>
          <p className="text-gray-700 dark:text-gray-300 mt-2">SpaceSign beats SignWell on every tier — with AI included.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-6 py-4 text-left font-semibold">Tier</th>
                <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                  <div className="flex items-center justify-center gap-1.5"><Sparkles className="h-4 w-4 text-yellow-400 fill-current" /> SpaceSign</div>
                </th>
                <th className="px-6 py-4 text-center font-semibold">SignWell</th>
                <th className="px-6 py-4 text-center font-semibold">Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {pricingComparison.map((row, idx) => (
                <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'}>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{row.tier}</td>
                  <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">{row.spacesign}</td>
                  <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">{row.signwell}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 dark:bg-purple-900/30 px-3 py-1 text-sm font-semibold text-purple-700 dark:text-purple-300">
                      {row.advantage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MIGRATION GUIDE */}
      <div className="mb-24" id="migration">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            How to Migrate from SignWell
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
            Most teams complete migration in under an hour. No complex project required.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {migrationSteps.map((s, idx) => (
            <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-4">
                <s.icon className="h-6 w-6 text-white" />
              </div>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-2.5 py-1 rounded-full">Step {s.step}</span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-3 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-black">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/80 p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Ready to Switch from SignWell?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Start with SpaceSign&apos;s free plan — 5 documents per month, AI contract analysis included, no credit card required. Better features at a lower price.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="https://sign.spaceaiapp.com/signin" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-purple-700 hover:scale-102 transition-transform shadow-xl">
              Start Free Trial <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/request-a-demo"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition">
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
