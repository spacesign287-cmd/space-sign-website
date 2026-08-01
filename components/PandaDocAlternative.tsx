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
  FileText,
  Lock,
  AlertTriangle,
  Upload,
  CheckCircle,
  ArrowUpRight,
} from 'lucide-react';

const painPoints = [
  {
    icon: DollarSign,
    title: '46% Monthly Billing Markup',
    description: 'PandaDoc charges $35/mo for monthly billing on Starter vs $19/mo annual — a 46% penalty for flexibility.',
    severity: 'high',
  },
  {
    icon: Lock,
    title: 'CRM Integrations Locked',
    description: 'Basic CRM integrations (HubSpot, Salesforce) are restricted to the Business plan at $49/user/mo.',
    severity: 'high',
  },
  {
    icon: AlertTriangle,
    title: 'AI Features Behind Paywall',
    description: 'Custom AI blocks require premium seat premiums. Basic AI capabilities are limited on lower tiers.',
    severity: 'medium',
  },
  {
    icon: X,
    title: 'No Free Plan',
    description: 'Only a 7-day trial. No ongoing free tier for occasional use or evaluation.',
    severity: 'medium',
  },
  {
    icon: FileText,
    title: 'Tier-Limited Templates',
    description: 'Template creation and storage are restricted by plan tier, limiting flexibility for growing teams.',
    severity: 'low',
  },
  {
    icon: Clock,
    title: 'Slow Setup Process',
    description: 'Complex configuration and mandatory training phases mean days to weeks before your team is productive.',
    severity: 'low',
  },
];

const howSpaceSignSolves = [
  {
    painPoint: 'High monthly billing costs',
    solution: 'Simple, transparent pricing at $7/mo (Individual) or $15/mo (Pro) with no monthly billing markup.',
    icon: DollarSign,
  },
  {
    painPoint: 'CRM integrations locked to expensive tiers',
    solution: 'API access, webhook support, and integration-ready features on all paid plans — not just Enterprise.',
    icon: Zap,
  },
  {
    painPoint: 'AI features require premium add-ons',
    solution: 'AI document chat, clause extraction, risk detection, and contract analysis included on every plan at no extra cost.',
    icon: Brain,
  },
  {
    painPoint: 'No free plan for occasional use',
    solution: 'Free plan with 5 documents per month, full audit trails, and legal compliance. No credit card required.',
    icon: Sparkles,
  },
  {
    painPoint: 'Templates limited by plan tier',
    solution: 'Unlimited templates on all paid plans. No caps on template creation or storage.',
    icon: FileText,
  },
  {
    painPoint: 'Complex, slow onboarding',
    solution: 'Modern UI with instant setup. Upload your PDFs and start sending in under 5 minutes.',
    icon: Clock,
  },
];

const featureComparison = [
  { feature: 'AI Document Chat', spacesign: true, pandadoc: 'Limited', highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, pandadoc: false, highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, pandadoc: 'Limited', highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, pandadoc: false, highlight: true },
  { feature: 'E-Signature', spacesign: true, pandadoc: true },
  { feature: 'E-Notarization', spacesign: true, pandadoc: 'Separate add-on' },
  { feature: 'Templates', spacesign: 'Unlimited', pandadoc: 'Tier-limited' },
  { feature: 'Bulk Send', spacesign: true, pandadoc: 'Business+ only' },
  { feature: 'Custom Branding', spacesign: true, pandadoc: 'Business+ only' },
  { feature: 'HIPAA Compliance', spacesign: true, pandadoc: 'Enterprise only' },
  { feature: 'SOC 2 Type II', spacesign: true, pandadoc: true },
  { feature: 'eIDAS Compliance', spacesign: true, pandadoc: true },
  { feature: 'Free Plan', spacesign: 'Yes - Generous', pandadoc: false },
  { feature: 'Transparent Pricing', spacesign: true, pandadoc: false },
  { feature: 'No Hidden Fees', spacesign: true, pandadoc: false },
  { feature: 'Setup Time', spacesign: '< 5 minutes', pandadoc: 'Days to weeks' },
];

const pricingComparison = [
  { tier: 'Free', spacesign: '$0 (5 docs/mo)', pandadoc: 'Not available', savings: null },
  { tier: 'Starter', spacesign: '$7/mo', pandadoc: '$19/user/mo (annual)', savings: 'Save 63%' },
  { tier: 'Business', spacesign: '$15/mo', pandadoc: '$49/user/mo (annual)', savings: 'Save 69%' },
  { tier: 'Monthly Billing', spacesign: '$7-$15/mo', pandadoc: '$35-$65/user/mo', savings: 'Save 50-77%' },
];

const migrationSteps = [
  { step: '1', title: 'Export from PandaDoc', description: 'Download your documents and templates from PandaDoc as PDF files. All standard PDF formats are supported.', icon: Upload },
  { step: '2', title: 'Upload to SpaceSign', description: 'Drag and drop your PDFs into SpaceSign. AI auto-detects signature fields, dates, and key clauses.', icon: CheckCircle },
  { step: '3', title: 'Invite Your Team', description: 'Add team members and set permissions. No complex configuration — everyone is productive in minutes.', icon: Users },
  { step: '4', title: 'Start Sending', description: 'Recreate templates or send documents directly. Your existing workflows transfer seamlessly.', icon: ArrowUpRight },
];

const faqs = [
  { question: 'Why switch from PandaDoc to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) on every plan at a fraction of PandaDoc pricing. No 46% monthly billing markup, no CRM integrations locked behind expensive tiers, and a generous free plan.' },
  { question: 'How much can I save by switching from PandaDoc?', answer: 'Teams typically save 50-77% when switching. PandaDoc Starter costs $19/user/mo (annual) or $35/mo (monthly). SpaceSign Pro costs $15/mo with unlimited documents, no per-user fees, and no hidden costs.' },
  { question: 'Can I migrate my PandaDoc templates to SpaceSign?', answer: 'Yes. Download your templates as PDFs from PandaDoc and upload them to SpaceSign. AI auto-detects signature fields. Most teams complete migration in under an hour.' },
  { question: 'Does SpaceSign have the same CRM integrations as PandaDoc?', answer: 'SpaceSign provides API access, webhook support, and integration-ready features on all paid plans. PandaDoc locks basic CRM integrations (HubSpot, Salesforce) behind their $49/user/mo Business plan.' },
  { question: 'Is SpaceSign as secure as PandaDoc?', answer: 'Yes. SpaceSign maintains eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II compliance. Both platforms offer enterprise-grade security, but SpaceSign also provides self-hosting options for data sovereignty.' },
  { question: 'Can I try SpaceSign before canceling PandaDoc?', answer: 'Yes. SpaceSign offers a free plan with 5 documents per month — no credit card required. Test all features including AI contract analysis before making the switch.' },
];

export default function PandaDocAlternative() {
  return (
    <>
      {/* HERO */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
          <TrendingDown className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">PandaDoc Alternative</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
          Looking for a{' '}
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">PandaDoc Alternative</span>?
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-3xl mx-auto">
          Get AI-powered contract intelligence, transparent pricing, and no hidden fees.
          Switch from PandaDoc in minutes — save 50-77% while gaining advanced AI features.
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

      {/* PAIN POINTS */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Common PandaDoc Frustrations
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
            Teams cite these as the top reasons they look for PandaDoc alternatives.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {painPoints.map((p, idx) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md p-6">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                  <p.icon className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{p.title}</h3>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${p.severity === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : p.severity === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                    {p.severity} impact
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* HOW SPACESIGN SOLVES */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            How SpaceSign Solves Each Problem
          </h2>
        </div>
        <div className="space-y-4 max-w-3xl mx-auto">
          {howSpaceSignSolves.map((item, idx) => (
            <motion.div key={item.painPoint} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: idx * 0.07 }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <item.icon className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-red-600 dark:text-red-400 font-semibold line-through mb-1">{item.painPoint}</p>
                  <p className="text-gray-900 dark:text-white font-medium">{item.solution}</p>
                </div>
                <Check className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FEATURE COMPARISON */}
      <div className="mb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Feature Comparison: SpaceSign vs PandaDoc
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
                <th className="px-6 py-4 text-center font-semibold">PandaDoc</th>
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
                    {typeof row.pandadoc === 'boolean' ? (
                      row.pandadoc ? <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                    ) : (
                      <span className="text-sm font-medium">{row.pandadoc}</span>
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
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Pricing Comparison</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">See how much you save by switching from PandaDoc.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-6 py-4 text-left font-semibold">Tier</th>
                <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                  <div className="flex items-center justify-center gap-1.5"><Sparkles className="h-4 w-4 text-yellow-400 fill-current" /> SpaceSign</div>
                </th>
                <th className="px-6 py-4 text-center font-semibold">PandaDoc</th>
                <th className="px-6 py-4 text-center font-semibold">You Save</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {pricingComparison.map((row, idx) => (
                <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'}>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{row.tier}</td>
                  <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">{row.spacesign}</td>
                  <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">{row.pandadoc}</td>
                  <td className="px-6 py-4 text-center">
                    {row.savings ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 dark:bg-green-900/30 px-3 py-1 text-sm font-semibold text-green-700 dark:text-green-400">
                        <TrendingDown className="h-4 w-4" /> {row.savings}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-500 dark:text-gray-400">-</span>
                    )}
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
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            How to Migrate from PandaDoc
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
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
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/80 p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Ready to Switch from PandaDoc?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Start with SpaceSign&apos;s free plan — 5 documents per month, AI contract analysis included, no credit card required. See why teams save 50-77%.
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
