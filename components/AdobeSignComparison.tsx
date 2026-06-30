'use client';
import React, { JSX } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Star,
  Shield,
  Zap,
  DollarSign,
  Users,
  Clock,
  Sparkles,
  TrendingDown,
  Award,
  ArrowRight,
  MessageSquare,
  FileSearch,
  Workflow,
  Lock,
} from 'lucide-react';

interface FeatureComparison {
  feature: string;
  spacesign: boolean | string;
  adobesign: boolean | string;
  highlight?: boolean;
}

const featureComparisonData: FeatureComparison[] = [
  { feature: 'AI Document Chat', spacesign: true, adobesign: 'Add-on ($4.99/mo)', highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, adobesign: false, highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, adobesign: 'Limited', highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, adobesign: 'Add-on ($4.99/mo)', highlight: true },
  { feature: 'Advanced Document Search', spacesign: true, adobesign: true },
  { feature: 'E-Signature', spacesign: true, adobesign: true },
  { feature: 'E-Notarization', spacesign: true, adobesign: 'Limited' },
  { feature: 'Mobile Apps', spacesign: true, adobesign: true },
  { feature: 'API & Integrations', spacesign: true, adobesign: true },
  { feature: 'Audit Trails', spacesign: true, adobesign: true },
  { feature: 'Templates', spacesign: 'Unlimited', adobesign: 'Tier-limited' },
  { feature: 'Bulk Send', spacesign: true, adobesign: 'Premium only' },
  { feature: 'Custom Branding', spacesign: true, adobesign: 'Business+ only' },
  { feature: 'HIPAA Compliance', spacesign: true, adobesign: true },
  { feature: 'SOC 2 Type II', spacesign: true, adobesign: true },
  { feature: 'eIDAS Compliance', spacesign: true, adobesign: true },
  { feature: 'Free Plan', spacesign: 'Yes - Generous', adobesign: false },
  { feature: 'Transparent Pricing', spacesign: true, adobesign: false },
  { feature: 'No Hidden Fees', spacesign: true, adobesign: false },
  { feature: 'Setup Time', spacesign: '< 5 minutes', adobesign: 'Days to weeks' },
];

const pricingComparison = [
  {
    tier: 'Single User / Starter',
    spacesign: '$7/mo ($5/mo annual)',
    adobesign: '$14.99-$16.99/user/mo (Standard for teams)',
    savings: 'Save 50-70%',
  },
  {
    tier: 'Team / Business',
    spacesign: '$10-$15/user/mo ($8-$11/user/mo annual)',
    adobesign: '$19.99-$29.99/user/mo (Pro/Studio for teams)',
    savings: 'Save 45-60%',
  },
  {
    tier: 'Enterprise',
    spacesign: 'Custom quote (No overages)',
    adobesign: 'Custom quote (Volume caps)',
    savings: 'Highly competitive',
  },
];

const whySwitchReasons = [
  {
    icon: DollarSign,
    title: 'No 2-License Minimums',
    description: 'Adobe Sign requires at least 2 licenses for team plans. Space Sign allows you to pay for exactly what you need, with no minimum seat requirements.',
    color: 'emerald',
  },
  {
    icon: Sparkles,
    title: 'AI Included, Not a Paid Add-on',
    description: 'Adobe charges an extra $4.99/mo per user for their AI Assistant. Space Sign includes robust AI Document Chat, Risk Detection, and analysis at no extra cost.',
    color: 'indigo',
  },
  {
    icon: Shield,
    title: 'No Overage Caps on Envelopes',
    description: 'Adobe enforces a strict 150 transaction/year limit per seat. Space Sign offers unlimited sending without hidden penalties or transaction caps.',
    color: 'blue',
  },
  {
    icon: Users,
    title: 'Collaborative Team Workspace',
    description: 'Deploy instantly. Team sharing, custom templates, and advanced audit trials are built in, making onboarding straightforward and friction-free.',
    color: 'purple',
  },
  {
    icon: Lock,
    title: 'Enterprise-grade Compliance',
    description: 'Full SOC 2, HIPAA, and eIDAS compliance standard across our core plans without requiring expensive custom upgrades.',
    color: 'red',
  },
  {
    icon: TrendingDown,
    title: 'Transparent, Low Billing',
    description: 'Save 45-70% on standard per-user costs. We have zero hidden setup costs, zero overage charges, and offer a generous free tier.',
    color: 'orange',
  },
];

export default function AdobeSignComparison(): JSX.Element {
  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 pt-24 pb-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white">The Smart Adobe Sign Alternative</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
              Space Sign vs Adobe Sign:<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Better AI, Simpler Workflows
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Get enterprise e-signatures with advanced AI contract intelligence for less. 
              No 2-license minimums. No extra AI fees. No hidden limits. Just transparent value.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link
                href="https://sign.spaceaiapp.com/signin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-105 transition-transform"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link 
                href="/request-a-demo" 
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
              >
                Book a Demo
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-400" />
                <span>5 free documents/month forever</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-400" />
                <span>No license minimums</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRICING COMPARISON */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pricing Comparison: Save 45-60%</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get all features for less. Avoid license minimums, transaction cap limits, or add-on fees.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xl bg-white">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-gradient-to-r from-slate-800 to-indigo-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Plan</th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Space Sign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">Adobe Sign</th>
                  <th className="px-6 py-4 text-left font-semibold">Your Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pricingComparison.map((row, idx) => (
                  <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-5 font-semibold text-gray-900">{row.tier}</td>
                    <td className="px-6 py-5 text-emerald-700 font-semibold bg-emerald-50">{row.spacesign}</td>
                    <td className="px-6 py-5 text-gray-600">{row.adobesign}</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                        <TrendingDown className="h-4 w-4" />
                        {row.savings}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            * Competitor pricing based on publicly available rates and third-party pricing analysis as of June 2026. Actual costs may vary with add-ons, contract terms, and negotiated enterprise pricing.
          </p>
        </div>
      </section>

      {/* FEATURE COMPARISON TABLE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Feature-by-Feature Comparison</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Compare features side-by-side. AI features highlighted.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xl bg-white">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Space Sign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">Adobe Sign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {featureComparisonData.map((row, idx) => (
                  <tr 
                    key={row.feature} 
                    className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} ${row.highlight ? 'border-l-4 border-l-indigo-500' : ''}`}
                  >
                    <td className={`px-6 py-4 ${row.highlight ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                      <div className="flex items-center gap-2">
                        {row.highlight && <Sparkles className="h-4 w-4 text-indigo-600" />}
                        {row.feature}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center bg-emerald-50">
                      {typeof row.spacesign === 'boolean' ? (
                        row.spacesign ? (
                          <Check className="h-6 w-6 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-semibold text-emerald-700">{row.spacesign}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.adobesign === 'boolean' ? (
                        row.adobesign ? (
                          <Check className="h-6 w-6 text-gray-600 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-medium text-gray-600">{row.adobesign}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-indigo-500" />
              <span>AI-powered features</span>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SWITCH */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Teams Switch from Adobe Sign</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real reasons companies are choosing Space Sign.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {whySwitchReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-2xl bg-white p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-${reason.color}-100 mb-4`}>
                    <Icon className={`h-7 w-7 text-${reason.color}-600`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{reason.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI ADVANTAGE SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              The AI Difference: Space Sign Goes Further
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Adobe charges separate add-on licenses for general AI assistant features. Space Sign integrates advanced document AI in every account.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-8 border border-indigo-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-indigo-600">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Document Chat</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Ask questions about your contracts in plain English. "What's the termination clause?" 
                "When does this renew?" Get instant, accurate answers.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Included</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <span className="h-5 w-5 text-red-600 font-bold text-center">$</span>
                <span className="font-medium text-gray-600">Adobe Sign: $4.99/mo add-on</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 p-8 border border-cyan-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-cyan-600">
                  <FileSearch className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Risk Detection</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Automatically identify risky clauses, unfavorable terms, and compliance issues before you sign. 
                Protect your business with every contract.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Included</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <X className="h-5 w-5 text-red-600" />
                <span className="font-medium text-gray-600">Adobe Sign: Not available</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-8 border border-purple-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-purple-600">
                  <Workflow className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">AI Contract Analysis</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Extract key terms, obligations, dates, and parties automatically. Turn contracts into 
                structured data you can search and manage.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Included</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <span className="h-5 w-5 text-yellow-600 font-bold text-center">~</span>
                <span className="font-medium text-gray-600">Adobe Sign: Limited keyword tags</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 border border-emerald-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-600">
                  <Lock className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Smart Search & Retrieval</h3>
              </div>
              <p className="text-gray-700 mb-4">
                Find any contract or clause instantly with natural language search. "Show me all NDAs expiring 
                in Q2" - done.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Advanced AI search</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <Check className="h-5 w-5 text-gray-400" />
                <span className="font-medium text-gray-600">Adobe Sign: Basic search filters</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Switch to Space Sign?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join hundreds of teams who switched to Space Sign for better AI, lower costs, and simpler e-signing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link
              href="https://sign.spaceaiapp.com/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-indigo-600 hover:scale-105 transition-transform shadow-2xl"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
            >
              View Pricing
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-5 w-5" />
              <span>No user minimums</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
