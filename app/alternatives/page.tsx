'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Award,
  Brain,
  DollarSign,
  Zap,
  Shield,
  Clock,
  TrendingDown,
} from 'lucide-react';
import EnglishWrapper from '@/components/EnglishWrapper';
import BreadcrumbSchema from '@/components/BreadcrumbSchema';

interface CompetitorEntry {
  name: string;
  slug: string;
  route: 'alternatives' | 'vs';
  tagline: string;
  keyDifferentiator: string;
  threatLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
}

const competitors: CompetitorEntry[] = [
  {
    name: 'DocuSign',
    slug: 'docusign',
    route: 'vs',
    tagline: 'Market leader in e-signatures',
    keyDifferentiator: 'AI contract intelligence at a fraction of the price — no overage fees, no add-on costs.',
    threatLevel: 'CRITICAL',
  },
  {
    name: 'PandaDoc',
    slug: 'pandadoc',
    route: 'vs',
    tagline: 'Document automation + e-signatures',
    keyDifferentiator: 'Built-in AI clause extraction and risk detection without enterprise-tier lock-in.',
    threatLevel: 'CRITICAL',
  },
  {
    name: 'Adobe Acrobat Sign',
    slug: 'adobe-sign',
    route: 'vs',
    tagline: 'Adobe ecosystem integration',
    keyDifferentiator: 'AI features included free — no $4.99/mo per-user add-on required.',
    threatLevel: 'CRITICAL',
  },
  {
    name: 'BoldSign',
    slug: 'boldsign',
    route: 'alternatives',
    tagline: 'Electronic signature software',
    keyDifferentiator: 'Unlimited document sends on paid plans with AI analysis built in.',
    threatLevel: 'CRITICAL',
  },
  {
    name: 'Dropbox Sign',
    slug: 'dropboxsign',
    route: 'alternatives',
    tagline: 'File sharing + signatures',
    keyDifferentiator: 'AI-powered contract intelligence without needing a Dropbox subscription.',
    threatLevel: 'HIGH',
  },
  {
    name: 'AddoSign',
    slug: 'addosign',
    route: 'alternatives',
    tagline: 'Dropbox ecosystem signatures',
    keyDifferentiator: 'Full AI document chat and clause extraction at transparent, lower pricing.',
    threatLevel: 'HIGH',
  },
  {
    name: 'SignWell',
    slug: 'signwell',
    route: 'alternatives',
    tagline: 'Online document signing',
    keyDifferentiator: 'AI contract analysis and risk detection that SignWell lacks entirely.',
    threatLevel: 'HIGH',
  },
  {
    name: 'OneSpan',
    slug: 'onespan',
    route: 'alternatives',
    tagline: 'Digital agreements, enterprise',
    keyDifferentiator: 'Modern AI-native platform vs legacy enterprise complexity.',
    threatLevel: 'MEDIUM',
  },
  {
    name: 'Ironclad',
    slug: 'ironclad',
    route: 'alternatives',
    tagline: 'Contract lifecycle management',
    keyDifferentiator: 'AI contract intelligence with simpler setup and lower total cost.',
    threatLevel: 'MEDIUM',
  },
  {
    name: 'SpotDraft',
    slug: 'spotdraft',
    route: 'alternatives',
    tagline: 'Contract management for legal',
    keyDifferentiator: 'AI-powered clause extraction and risk detection at a more accessible price point.',
    threatLevel: 'LOW',
  },
];

const reasonsToSwitch = [
  {
    icon: Brain,
    title: 'AI Built In, Not Bolted On',
    description: 'Document chat, clause extraction, risk detection, and contract analysis come standard on every plan — not locked behind expensive add-ons or enterprise contracts.',
  },
  {
    icon: DollarSign,
    title: 'Transparent, Lower Pricing',
    description: 'Pro plan at $15/mo with unlimited docs. No overage fees, no SMS charges, no hidden costs that balloon your invoice.',
  },
  {
    icon: Zap,
    title: 'No Per-Envelope Fees',
    description: 'Send unlimited documents on paid plans. Competitors charge $3-$8 per envelope overage — we don\'t.',
  },
  {
    icon: Shield,
    title: 'Enterprise-Grade Security',
    description: 'eIDAS, ESIGN Act, UETA, HIPAA, and SOC 2 Type II compliance. Self-hosting option for data sovereignty.',
  },
  {
    icon: Clock,
    title: 'Setup in Minutes, Not Weeks',
    description: 'Modern UI, no complex configuration. Upload your PDFs and start sending in under 5 minutes.',
  },
  {
    icon: TrendingDown,
    title: 'No Vendor Lock-In',
    description: 'Standard PDF format, transparent pricing, and no long-term contracts keep you in control.',
  },
];

const threatColors: Record<string, string> = {
  CRITICAL: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  HIGH: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  MEDIUM: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  LOW: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
};

export default function AlternativesIndexPage() {
  return (
    <EnglishWrapper>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://space-sign.ai' },
          { name: 'Alternatives', url: 'https://space-sign.ai/alternatives' },
        ]}
      />
      <main className="min-h-screen grid-pattern-bg pt-24 pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* HERO */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">2026 Alternatives Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              SpaceSign as an{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Alternative
              </span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-3xl mx-auto">
              Teams switch to SpaceSign for AI-powered contract intelligence, transparent pricing, and no hidden fees.
              Compare us side-by-side with every major e-signature and contract platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="https://sign.spaceaiapp.com/signin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl hover:scale-102 transition-transform"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                Book a Live Demo
              </Link>
            </div>
          </div>

          {/* STATS BAR */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/80 shadow-md p-6 text-center">
            <div>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                10
              </div>
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                Competitors Tracked
              </div>
            </div>
            <div className="border-l border-gray-200 dark:border-gray-800">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                6
              </div>
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                Reasons to Switch
              </div>
            </div>
            <div className="border-l border-gray-200 dark:border-gray-800">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                $0
              </div>
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                Hidden Fees
              </div>
            </div>
          </div>

          {/* COMPETITOR CARDS */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Compare SpaceSign vs Every Major Platform
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
                Choose a competitor to see a detailed side-by-side comparison of pricing, features, and AI capabilities.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {competitors.map((comp, idx) => (
                <motion.div
                  key={comp.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <Link
                    href={`/${comp.route}/${comp.slug}`}
                    className="block h-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md hover:shadow-xl hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 p-6 flex flex-col"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-extrabold text-gray-900 dark:text-white">
                        {comp.name}
                      </h3>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${threatColors[comp.threatLevel]}`}>
                        {comp.threatLevel}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-medium">
                      {comp.tagline}
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed flex-1 mb-4">
                      {comp.keyDifferentiator}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-bold text-purple-600 dark:text-purple-400">
                      See Full Comparison
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* COMMON REASONS TO SWITCH */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Why Teams Switch to SpaceSign
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
                Aggregated from real user feedback and competitive analysis across all platforms.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {reasonsToSwitch.map((reason, idx) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.07 }}
                  className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md p-6 sm:p-8"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-5">
                    <reason.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* PRICING SNAPSHOT */}
          <div className="mb-24 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-gray-800">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Pricing at a Glance
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                See how SpaceSign pricing compares across tiers.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th className="px-6 py-4 text-left font-semibold">Tier</th>
                    <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                      <div className="flex items-center justify-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-yellow-400 fill-current" />
                        SpaceSign
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
                    <th className="px-6 py-4 text-center font-semibold">PandaDoc</th>
                    <th className="px-6 py-4 text-center font-semibold">Adobe Sign</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  <tr className="bg-white dark:bg-gray-900">
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Free</td>
                    <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">$0 (5 docs/mo)</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">Limited trial</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">7-day trial</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">7-day trial</td>
                  </tr>
                  <tr className="bg-gray-50/50 dark:bg-gray-950/20">
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Starter</td>
                    <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">$7/mo</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">$10-$15/mo</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">$19/user/mo</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">$14.99/user/mo</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-900">
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Business</td>
                    <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">$15/mo</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">$25-$65/user/mo</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">$49/user/mo</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">$19.99/user/mo</td>
                  </tr>
                  <tr className="bg-gray-50/50 dark:bg-gray-950/20">
                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">Hidden Fees</td>
                    <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-semibold text-emerald-700 dark:text-emerald-400">None</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-400">Overage $3-$8/env</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-400">+46% monthly billing</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600 dark:text-gray-400">AI add-on $4.99/mo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Ready to Find a Better Alternative?
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join hundreds of organizations that switched to SpaceSign for AI-powered contract intelligence and pricing that doesn&apos;t surprise you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-purple-700 hover:scale-102 transition-transform shadow-xl"
                >
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>
    </EnglishWrapper>
  );
}
