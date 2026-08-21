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
  Brain,
  Sparkles,
  Users,
  Lock,
  Shield,
  Upload,
  CheckCircle,
  ArrowUpRight,
  Award,
} from 'lucide-react';

const whySwitchReasons = [
  {
    icon: Brain,
    title: 'AI Contract Intelligence',
    description: 'BoldSign has zero AI features. SpaceSign includes document chat, clause extraction, risk detection, and contract analysis on every plan.',
    highlight: true,
  },
  {
    icon: Shield,
    title: 'Enterprise Compliance',
    description: 'HIPAA, SOC 2 Type II, and eIDAS compliance on all plans. BoldSign offers basic ESIGN/UETA compliance only.',
    highlight: true,
  },
  {
    icon: DollarSign,
    title: 'Better Value at Scale',
    description: 'BoldSign free is limited. SpaceSign Pro at $15/mo includes unlimited docs, AI, and enterprise compliance BoldSign charges extra for.',
    highlight: false,
  },
  {
    icon: Lock,
    title: 'Self-Hosting Option',
    description: 'Deploy on your own infrastructure for data sovereignty. BoldSign is cloud-only with no self-hosting option.',
    highlight: false,
  },
  {
    icon: Zap,
    title: 'AI-Powered Workflow',
    description: 'AI auto-detects signature fields, extracts key terms, and analyzes risks. BoldSign requires manual field placement.',
    highlight: false,
  },
  {
    icon: Users,
    title: 'Team Management',
    description: 'Role-based permissions, team workspaces, and advanced admin controls. BoldSign has limited team features on lower tiers.',
    highlight: false,
  },
];

const featureComparison = [
  { feature: 'AI Document Chat', spacesign: true, boldsign: false, highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, boldsign: false, highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, boldsign: false, highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, boldsign: false, highlight: true },
  { feature: 'E-Signature', spacesign: true, boldsign: true },
  { feature: 'E-Notarization', spacesign: true, boldsign: false },
  { feature: 'Templates', spacesign: 'Unlimited', boldsign: 'Unlimited (paid)' },
  { feature: 'Bulk Send', spacesign: true, boldsign: 'Paid only' },
  { feature: 'Custom Branding', spacesign: true, boldsign: 'Paid only' },
  { feature: 'HIPAA Compliance', spacesign: true, boldsign: false },
  { feature: 'SOC 2 Type II', spacesign: true, boldsign: false },
  { feature: 'eIDAS Compliance', spacesign: true, boldsign: true },
  { feature: 'Free Plan', spacesign: 'Yes - 5 docs/mo', boldsign: 'Yes - unlimited' },
  { feature: 'Transparent Pricing', spacesign: true, boldsign: true },
  { feature: 'No Hidden Fees', spacesign: true, boldsign: true },
  { feature: 'Self-Hosting', spacesign: true, boldsign: false },
  { feature: 'API Access', spacesign: 'All paid plans', boldsign: 'Paid only' },
  { feature: 'Setup Time', spacesign: '< 5 minutes', boldsign: '< 10 minutes' },
];

const pricingComparison = [
  { tier: 'Free', spacesign: '$0 (5 docs/mo)', boldsign: '$0 (unlimited)', note: 'BoldSign wins on free volume' },
  { tier: 'Starter', spacesign: '$7/mo', boldsign: '$10/mo (annual)', note: 'SpaceSign saves 30%' },
  { tier: 'Pro / Business', spacesign: '$15/mo (unlimited)', boldsign: '$20/mo (annual)', note: 'SpaceSign saves 25% + AI' },
  { tier: 'Enterprise', spacesign: 'Custom (self-hosting)', boldsign: 'Custom (cloud only)', note: 'SpaceSign offers self-hosting' },
  { tier: 'HIPAA Compliance', spacesign: 'Included', boldsign: 'Not available', note: 'SpaceSign only' },
  { tier: 'AI Features', spacesign: 'Included', boldsign: 'Not available', note: 'SpaceSign only' },
];

const testimonials = [
  {
    quote: 'We switched from BoldSign for the AI contract analysis. Being able to chat with our contracts and extract key clauses automatically has saved our legal team hours every week.',
    author: 'Sarah Chen',
    role: 'Legal Operations Manager',
    company: 'TechStart Inc.',
  },
  {
    quote: 'BoldSign was fine for basic signing, but we needed HIPAA compliance and self-hosting. SpaceSign gave us both at a lower price than BoldSign business tier.',
    author: 'Marcus Rodriguez',
    role: 'CTO',
    company: 'HealthData Solutions',
  },
  {
    quote: 'The AI risk detection alone is worth the switch. We catch problematic clauses before they become issues — something BoldSign simply cannot do.',
    author: 'Emily Watson',
    role: 'Contract Manager',
    company: 'GlobalScale Corp',
  },
];

const migrationSteps = [
  { step: '1', title: 'Export from BoldSign', description: 'Download your completed documents and templates as PDFs from your BoldSign account.', icon: Upload },
  { step: '2', title: 'Upload to SpaceSign', description: 'Drag and drop your PDFs. AI auto-detects signature fields, dates, and key clauses instantly.', icon: CheckCircle },
  { step: '3', title: 'Invite Your Team', description: 'Add team members with role-based permissions. No complex configuration needed.', icon: Users },
  { step: '4', title: 'Start Sending', description: 'Recreate templates or send documents directly. Your workflows transfer seamlessly.', icon: ArrowUpRight },
];

const faqs = [
  { question: 'Why switch from BoldSign to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that BoldSign lacks entirely. You also get HIPAA and SOC 2 compliance, self-hosting options, and enterprise features at a competitive price.' },
  { question: 'Does BoldSign have AI features?', answer: 'No. BoldSign is a basic e-signature platform without AI capabilities. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan at no extra cost.' },
  { question: 'BoldSign has a free unlimited plan — is SpaceSign better?', answer: 'BoldSign free offers unlimited sends but no AI, no HIPAA, no SOC 2, and limited features. SpaceSign free includes 5 docs/mo with AI features and full compliance. For most teams, SpaceSign paid plans offer better value.' },
  { question: 'How much does SpaceSign cost vs BoldSign?', answer: 'SpaceSign Starter is $7/mo vs BoldSign $10/mo. SpaceSign Pro is $15/mo vs BoldSign $20/mo. SpaceSign includes AI features and enterprise compliance that BoldSign charges extra for or does not offer.' },
  { question: 'Is SpaceSign compliant with the same regulations as BoldSign?', answer: 'SpaceSign exceeds BoldSign compliance. We maintain eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II. BoldSign only supports basic ESIGN/UETA/eIDAS compliance.' },
  { question: 'Can I migrate my BoldSign documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from BoldSign and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour.' },
];

export default function BoldSignAlternative() {
  return (
    <>
      {/* HERO */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
          <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">BoldSign Alternative</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-black tracking-tight mb-6">
          Looking for a{' '}
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">BoldSign Alternative</span>?
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8 max-w-3xl mx-auto">
          Keep unlimited sends — add AI contract intelligence, HIPAA compliance, and self-hosting.
          Better features at a competitive price.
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

      {/* WHY SWITCH */}
      <div id="why-switch" className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            Why Teams Switch from BoldSign to SpaceSign
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
            BoldSign is great for basic signing. SpaceSign adds AI intelligence and enterprise compliance.
          </p>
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
            Feature Comparison: SpaceSign vs BoldSign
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
                <th className="px-6 py-4 text-center font-semibold">BoldSign</th>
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
                    {typeof row.boldsign === 'boolean' ? (
                      row.boldsign ? <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                    ) : (
                      <span className="text-sm font-medium">{row.boldsign}</span>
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
          <p className="text-gray-700 dark:text-gray-300 mt-2">BoldSign wins on free volume. SpaceSign wins on value and features.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-6 py-4 text-left font-semibold">Tier</th>
                <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                  <div className="flex items-center justify-center gap-1.5"><Sparkles className="h-4 w-4 text-yellow-400 fill-current" /> SpaceSign</div>
                </th>
                <th className="px-6 py-4 text-center font-semibold">BoldSign</th>
                <th className="px-6 py-4 text-left font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {pricingComparison.map((row, idx) => (
                <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'}>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{row.tier}</td>
                  <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">{row.spacesign}</td>
                  <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">{row.boldsign}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            What Teams Say After Switching
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <motion.div key={t.author} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md p-6 flex flex-col">
              <div className="flex-1">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed italic mb-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                <p className="font-bold text-gray-900 dark:text-white text-sm">{t.author}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{t.role}, {t.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MIGRATION GUIDE */}
      <div className="mb-24" id="migration">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            How to Migrate from BoldSign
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
            Ready to Upgrade from BoldSign?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Start with SpaceSign&apos;s free plan — 5 documents per month, AI contract analysis included, no credit card required. Add intelligence to your signing workflow.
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
