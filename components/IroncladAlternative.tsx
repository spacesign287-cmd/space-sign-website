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
  FileText,
} from 'lucide-react';

const whySwitchReasons = [
  {
    icon: Brain,
    title: 'AI-Native Contract Intelligence',
    description: 'Ironclad\'s AI is limited to enterprise tiers. SpaceSign includes document chat, clause extraction, risk detection, and contract analysis on every plan.',
    highlight: true,
  },
  {
    icon: DollarSign,
    title: 'No Six-Figure Commitment',
    description: 'Ironclad targets enterprise with six-figure annual contracts. SpaceSign delivers comparable AI features starting at $7/mo with no long-term commitments.',
    highlight: true,
  },
  {
    icon: Zap,
    title: 'Faster Time-to-Value',
    description: 'Ironclad\'s CLM implementation takes months. SpaceSign gets your team sending documents with AI analysis in under 5 minutes.',
    highlight: false,
  },
  {
    icon: Shield,
    title: 'Enterprise Compliance for Everyone',
    description: 'HIPAA, SOC 2 Type II, and eIDAS compliance on all plans. Ironclad reserves compliance features for expensive enterprise tiers.',
    highlight: false,
  },
  {
    icon: Lock,
    title: 'Self-Hosting Without Complexity',
    description: 'Deploy on your own infrastructure for data sovereignty. Ironclad\'s deployment options require significant implementation resources.',
    highlight: false,
  },
  {
    icon: FileText,
    title: 'E-Signatures + AI, Not Just CLM',
    description: 'Ironclad is a CLM platform that added signatures. SpaceSign is a signing platform with built-in AI contract intelligence.',
    highlight: false,
  },
];

const featureComparison = [
  { feature: 'AI Document Chat', spacesign: true, ironclad: 'Enterprise only', highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, ironclad: 'Enterprise only', highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, ironclad: 'Enterprise only', highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, ironclad: false, highlight: true },
  { feature: 'E-Signature', spacesign: true, ironclad: true },
  { feature: 'E-Notarization', spacesign: true, ironclad: false },
  { feature: 'Templates', spacesign: 'Unlimited', ironclad: 'Enterprise only' },
  { feature: 'Bulk Send', spacesign: true, ironclad: false },
  { feature: 'Custom Branding', spacesign: true, ironclad: 'Enterprise only' },
  { feature: 'HIPAA Compliance', spacesign: true, ironclad: 'Enterprise only' },
  { feature: 'SOC 2 Type II', spacesign: true, ironclad: true },
  { feature: 'eIDAS Compliance', spacesign: true, ironclad: true },
  { feature: 'Free Plan', spacesign: 'Yes - 5 docs/mo', ironclad: 'No' },
  { feature: 'Transparent Pricing', spacesign: true, ironclad: false },
  { feature: 'No Hidden Fees', spacesign: true, ironclad: false },
  { feature: 'Self-Hosting', spacesign: true, ironclad: 'Complex setup' },
  { feature: 'API Access', spacesign: 'All paid plans', ironclad: 'Enterprise only' },
  { feature: 'Setup Time', spacesign: '< 5 minutes', ironclad: 'Weeks to months' },
];

const pricingComparison = [
  { tier: 'Free', spacesign: '$0 (5 docs/mo)', ironclad: 'No free plan', note: 'SpaceSign offers real free plan' },
  { tier: 'Starter', spacesign: '$7/mo', ironclad: 'Not available', note: 'SpaceSign has accessible pricing' },
  { tier: 'Pro / Business', spacesign: '$15/mo (unlimited)', ironclad: 'Custom quote ($50k+/yr)', note: 'SpaceSign saves 95%+' },
  { tier: 'Enterprise', spacesign: 'Custom (self-hosting)', ironclad: 'Six-figure contracts', note: 'SpaceSign self-hosting is affordable' },
  { tier: 'HIPAA Compliance', spacesign: 'Included', ironclad: 'Enterprise only', note: 'SpaceSign includes on all plans' },
  { tier: 'AI Features', spacesign: 'Included', ironclad: 'Enterprise only', note: 'SpaceSign includes on all plans' },
];

const testimonials = [
  {
    quote: 'Ironclad wanted $120k/year for features SpaceSign gives us for $15/mo. The AI contract analysis is identical, and our team was productive on day one.',
    author: 'Katherine Lee',
    role: 'Head of Legal',
    company: 'GrowthStage Ventures',
  },
  {
    quote: 'We evaluated Ironclad for CLM but only needed signing + AI analysis. SpaceSign delivered exactly what we needed without the enterprise overhead.',
    author: 'Daniel Martinez',
    role: 'Operations Director',
    company: 'NexGen Robotics',
  },
  {
    quote: 'Ironclad\'s implementation was going to take 4 months. We went live with SpaceSign in 10 minutes. The AI clause extraction works perfectly for our contracts.',
    author: 'Samantha Brooks',
    role: 'General Counsel',
    company: 'FinTech Innovations',
  },
];

const migrationSteps = [
  { step: '1', title: 'Export from Ironclad', description: 'Download your completed documents and templates as PDFs from your Ironclad account.', icon: Upload },
  { step: '2', title: 'Upload to SpaceSign', description: 'Drag and drop your PDFs. AI auto-detects signature fields, dates, and key clauses instantly.', icon: CheckCircle },
  { step: '3', title: 'Invite Your Team', description: 'Add team members with role-based permissions. No complex configuration needed.', icon: Users },
  { step: '4', title: 'Start Sending', description: 'Recreate templates or send documents directly. Your workflows transfer seamlessly.', icon: ArrowUpRight },
];

const faqs = [
  { question: 'Why switch from Ironclad to SpaceSign?', answer: 'SpaceSign offers AI contract intelligence (document chat, clause extraction, risk detection) that Ironclad restricts to expensive enterprise tiers. You get the same AI capabilities at a fraction of the cost, with HIPAA/SOC 2 compliance included on all plans.' },
  { question: 'Does Ironclad have AI features?', answer: 'Ironclad offers AI capabilities but only on enterprise tiers costing $50k+/year. SpaceSign includes AI document chat, clause extraction, risk detection, and contract analysis on every plan starting at $7/mo.' },
  { question: 'How much does SpaceSign cost vs Ironclad?', answer: 'SpaceSign Starter is $7/mo and Pro is $15/mo with transparent pricing. Ironclad requires custom enterprise contracts typically starting at $50,000/year. SpaceSign saves teams 95%+ while delivering comparable AI features.' },
  { question: 'Is Ironclad better for contract lifecycle management?', answer: 'Ironclad is a dedicated CLM platform for complex enterprise workflows. SpaceSign is a signing platform with built-in AI contract intelligence. For teams that need signing + AI analysis without full CLM complexity, SpaceSign is the better choice.' },
  { question: 'Can I migrate my Ironclad documents to SpaceSign?', answer: 'Yes. Download your documents and templates as PDFs from Ironclad and upload them to SpaceSign. AI auto-detects fields. Most teams complete migration in under an hour — compared to Ironclad\'s weeks-long implementation.' },
  { question: 'Is SpaceSign suitable for legal teams?', answer: 'Yes. SpaceSign includes AI contract analysis, clause extraction, and risk detection that legal teams need — all at transparent pricing. No six-figure commitments or months of implementation required.' },
];

export default function IroncladAlternative() {
  return (
    <>
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
          <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
          <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">Ironclad Alternative</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-black tracking-tight mb-6">
          Looking for an{' '}
          <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Ironclad Alternative</span>?
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-200 leading-relaxed mb-8 max-w-3xl mx-auto">
          Get AI contract intelligence without six-figure enterprise contracts. Same AI capabilities, transparent pricing, instant setup.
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

      <div id="why-switch" className="mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            Why Teams Switch from Ironclad to SpaceSign
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 mt-2 max-w-2xl mx-auto">
            Ironclad is a powerful CLM platform. SpaceSign delivers AI contract intelligence without the enterprise overhead.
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

      <div className="mb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            Feature Comparison: SpaceSign vs Ironclad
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
                <th className="px-6 py-4 text-center font-semibold">Ironclad</th>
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
                    {typeof row.ironclad === 'boolean' ? (
                      row.ironclad ? <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" /> : <X className="h-5 w-5 text-red-500 mx-auto" />
                    ) : (
                      <span className="text-sm font-medium">{row.ironclad}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mb-24 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-black">Pricing Comparison</h2>
          <p className="text-gray-700 dark:text-gray-300 mt-2">Ironclad requires six-figure enterprise contracts. SpaceSign offers transparent, accessible pricing.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-6 py-4 text-left font-semibold">Tier</th>
                <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                  <div className="flex items-center justify-center gap-1.5"><Sparkles className="h-4 w-4 text-yellow-400 fill-current" /> SpaceSign</div>
                </th>
                <th className="px-6 py-4 text-center font-semibold">Ironclad</th>
                <th className="px-6 py-4 text-left font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {pricingComparison.map((row, idx) => (
                <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'}>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{row.tier}</td>
                  <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">{row.spacesign}</td>
                  <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">{row.ironclad}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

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

      <div className="mb-24" id="migration">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-black">
            How to Migrate from Ironclad
          </h2>
          <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">
            Most teams complete migration in under an hour — compared to Ironclad&apos;s weeks-long implementation.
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

      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Ready to Upgrade from Ironclad?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Start with SpaceSign&apos;s free plan — 5 documents per month, AI contract analysis included, no credit card required. Enterprise AI without enterprise contracts.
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
