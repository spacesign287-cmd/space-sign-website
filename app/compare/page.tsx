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
  HelpCircle,
} from 'lucide-react';
import EnglishWrapper from '@/components/EnglishWrapper';
import EfficiencyClaims from '@/components/EfficiencyClaims';

interface FeatureComparison {
  feature: string;
  spacesign: boolean | string;
  docusign: boolean | string;
  adobesign: boolean | string;
  pandadoc: boolean | string;
  highlight?: boolean;
}

const featureComparisonData: FeatureComparison[] = [
  { feature: 'AI Document Chat', spacesign: true, docusign: false, adobesign: 'Add-on ($4.99/mo)', pandadoc: 'Limited', highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, docusign: 'Premium only', adobesign: false, pandadoc: false, highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, docusign: 'Limited', adobesign: 'Limited', pandadoc: 'Limited', highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, docusign: false, adobesign: 'Add-on ($4.99/mo)', pandadoc: false, highlight: true },
  { feature: 'Advanced Document Search', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'E-Signature', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'E-Notarization', spacesign: true, docusign: 'Limited', adobesign: 'Limited', pandadoc: 'Yes (separate add-on)' },
  { feature: 'Mobile Apps', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'API & Integrations', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'Audit Trails', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'Templates', spacesign: 'Unlimited', docusign: 'Tier-limited', adobesign: 'Tier-limited', pandadoc: 'Tier-limited' },
  { feature: 'Bulk Send', spacesign: true, docusign: 'Premium only', adobesign: 'Premium only', pandadoc: 'Business+ only' },
  { feature: 'Custom Branding', spacesign: true, docusign: 'Business+ only', adobesign: 'Business+ only', pandadoc: 'Business+ only' },
  { feature: 'HIPAA Compliance', spacesign: true, docusign: true, adobesign: true, pandadoc: 'Enterprise only' },
  { feature: 'SOC 2 Type II', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'eIDAS Compliance', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
  { feature: 'Free Plan', spacesign: 'Yes - Generous', docusign: false, adobesign: false, pandadoc: false },
  { feature: 'Transparent Pricing', spacesign: true, docusign: false, adobesign: false, pandadoc: false },
  { feature: 'No Hidden Fees', spacesign: true, docusign: false, adobesign: false, pandadoc: false },
  { feature: 'Setup Time', spacesign: '< 5 minutes', docusign: 'Days to weeks', adobesign: 'Days to weeks', pandadoc: 'Days to weeks' },
];

const pricingComparison = [
  {
    tier: 'Single User / Starter',
    spacesign: '$7/mo ($5/mo annual)',
    docusign: '$10-$15/mo (Personal, 5 docs/mo cap)',
    adobesign: '$14.99-$16.99/user/mo (Standard for teams)',
    pandadoc: '$19/user/mo annual ($35/mo monthly)',
  },
  {
    tier: 'Team / Business',
    spacesign: '$10-$15/user/mo ($8-$11/user/mo annual)',
    docusign: '$25-$65/user/mo (Standard/Business Pro)',
    adobesign: '$19.99-$29.99/user/mo (Pro/Studio for teams)',
    pandadoc: '$49/user/mo annual ($65/mo monthly)',
  },
  {
    tier: 'Enterprise',
    spacesign: 'Custom quote (No overages)',
    docusign: 'Custom quote',
    adobesign: 'Custom quote',
    pandadoc: 'Custom quote',
  },
  {
    tier: 'Hidden Costs / Add-ons',
    spacesign: 'None (AI, API, Custom Branding and templates included)',
    docusign: 'SMS delivery ($0.40+/send), ID verification ($2.50+/attempt), API ($1.25-$4.80/env), Overage fees ($3-$8/env)',
    adobesign: 'AI Assistant ($4.99/mo), 2-license minimum on team plans, 150 transaction/year limit',
    pandadoc: 'Monthly billing markup (~46% higher), CRM integrations locked to Business+, API requires Enterprise',
  },
];

const competitors = [
  {
    name: 'DocuSign',
    slug: 'docusign',
    bestFor: 'Large legacy enterprises requiring traditional signature workflows.',
    pricingOverview: 'From $10-$15/mo for single users, scaling to $25-$65/user/mo for teams with potential overage fees.',
    pros: [
      'Robust global audit trails and compliance.',
      'Widely recognized brand name among signers.',
      'Extensive suite of pre-built integrations.',
    ],
    cons: [
      'Heavy envelope overage fees ($3-$8 per document).',
      'AI features locked behind custom enterprise contracts.',
      'Template limits on standard tiers.',
    ],
  },
  {
    name: 'BoldSign',
    slug: 'boldsign',
    bestFor: 'Teams looking for affordable e-signatures with unlimited sends.',
    pricingOverview: 'Free plan with unlimited sends. Paid plans start at $10/mo (annual) with additional features.',
    pros: [
      'Unlimited document sends on free and paid plans.',
      'Simple, intuitive interface for quick document signing.',
      'Transparent pricing with no hidden fees.',
    ],
    cons: [
      'No AI contract analysis or risk detection features.',
      'Limited self-hosting options.',
      'Fewer advanced integrations compared to competitors.',
    ],
  },
  {
    name: 'PandaDoc',
    slug: 'pandadoc',
    bestFor: 'Sales teams requiring visual document design and quote building templates.',
    pricingOverview: 'Starter plan is $19/user/mo annually ($35/mo monthly), scaling to $49/user/mo annually ($65/mo monthly) for Business.',
    pros: [
      'Visual document builder with interactive fields.',
      'Strong custom proposal and quoting templates.',
      'Detailed tracking of document interaction time.',
    ],
    cons: [
      'Almost 46% price hike when choosing monthly billing over annual billing.',
      'API access is restricted to custom Enterprise contracts.',
      'CRM integrations locked behind higher Business tiers.',
    ],
  },
];

const faqs = [
  {
    question: 'How secure is Space Sign for my documents?',
    answer: 'Space Sign prioritizes security. We utilize end-to-end encryption for all documents and data, secure authentication protocols, and adhere to industry compliance standards (including eIDAS, UETA, and the ESIGN Act) to protect your agreements.',
  },
  {
    question: "How accurate is Space Sign's AI contract analysis?",
    answer: 'We have not yet published quantitative accuracy benchmarks for our AI features. Evaluation is ongoing, and users should review AI-generated summaries and risk warnings before relying on them for legal or business decisions.',
  },
  {
    question: 'Can I migrate my templates and documents from DocuSign, BoldSign, or PandaDoc?',
    answer: 'You can upload your existing PDF templates and contracts directly to Space Sign. Dedicated migration tools for specific competitor platforms are not currently documented — please contact our support team for guidance on large volume migration projects.',
  },
  {
    question: 'What file formats does Space Sign support?',
    answer: 'Space Sign supports standard PDF documents for digital signing and AI-assisted document intelligence analysis.',
  },
];

export default function CompareHubPage() {
  return (
    <EnglishWrapper>
      <main className="min-h-screen grid-pattern-bg pt-24 pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* HERO SECTION */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 dark:bg-purple-900/30 border border-purple-200/50 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-semibold text-purple-800 dark:text-purple-300">2026 Alternatives Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
              E-Signature Software{" "}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Comparison 2026
              </span>
            </h1>

            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Compare Space Sign with DocuSign, BoldSign, and PandaDoc — pricing, AI features, and what each platform actually includes.
              <br className="hidden sm:block" />
              <Link href="/best-electronic-signature-software" className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">
                See the 2026 ranking of the best e-signature platforms for growing U.S. businesses.
              </Link>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="https://sign.pmspace.ai/signin"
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
              <Link
                href="/alternatives"
                className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 dark:bg-indigo-900/30 px-8 py-4 text-lg font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition"
              >
                View Alternatives
              </Link>
            </div>
          </div>

          {/* STATS BAR */}
          <div className="grid grid-cols-2 gap-6 max-w-xl mx-auto mb-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/80 shadow-md p-6 text-center">
            <div>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                3
              </div>
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                Platforms Compared
              </div>
            </div>
            <div className="border-l border-gray-200 dark:border-gray-800">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                20
              </div>
              <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                Features Evaluated
              </div>
            </div>
          </div>

          {/* FEATURE COMPARISON TABLE */}
          <div className="mb-24">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Core Feature Comparison
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                See exactly how each platform compares. AI features highlighted.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg bg-white dark:bg-gray-900">
              <table className="w-full min-w-[800px] border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-gray-800">
                    <th className="px-6 py-4 text-left font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                      <div className="flex items-center justify-center gap-1.5">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        Space Sign
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
                    <th className="px-6 py-4 text-center font-semibold">Adobe Sign</th>
                    <th className="px-6 py-4 text-center font-semibold">PandaDoc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-850">
                  {featureComparisonData.map((row, idx) => (
                    <tr
                      key={row.feature}
                      className={`${
                        idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50/50 dark:bg-gray-950/20'
                      } ${row.highlight ? 'border-l-4 border-l-purple-500' : ''}`}
                    >
                      <td className={`px-6 py-4 ${row.highlight ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                        <div className="flex items-center gap-2">
                          {row.highlight && <Sparkles className="h-4 w-4 text-purple-600 dark:text-purple-400" />}
                          {row.feature}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center bg-purple-50/30 dark:bg-purple-950/10 font-medium">
                        {typeof row.spacesign === 'boolean' ? (
                          row.spacesign ? (
                            <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm font-semibold text-purple-700 dark:text-purple-300">{row.spacesign}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-gray-650 dark:text-gray-350">
                        {typeof row.docusign === 'boolean' ? (
                          row.docusign ? (
                            <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-red-500 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{row.docusign}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-gray-650 dark:text-gray-350">
                        {typeof row.adobesign === 'boolean' ? (
                          row.adobesign ? (
                            <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-red-500 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{row.adobesign}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-gray-650 dark:text-gray-350">
                        {typeof row.pandadoc === 'boolean' ? (
                          row.pandadoc ? (
                            <Check className="h-5 w-5 text-gray-600 dark:text-gray-400 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-red-500 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{row.pandadoc}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                <span>AI-powered capabilities</span>
              </div>
            </div>
          </div>

          {/* SECURITY, COMPLIANCE & AUDIT TRAIL COMPARISON */}
          <div className="mb-24 rounded-3xl border border-purple-200/70 bg-gradient-to-br from-purple-50 to-blue-50 dark:border-purple-900/40 dark:from-purple-950/20 dark:to-blue-950/20 p-8 sm:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                  Security, Compliance &amp; Audit Trails Compared
                </h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                  Go deeper than features and pricing. Compare DocuSign, Adobe Acrobat Sign,
                  Dropbox Sign, PandaDoc, and SpaceSign on SOC 2, ISO 27001, eIDAS, HIPAA,
                  encryption, tamper evidence, and audit trail export.
                </p>
              </div>
              <Link
                href="/compare/security-compliance-audit-trails"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg hover:scale-102 transition-transform"
              >
                Read the comparison
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* PRICING COMPARISON TABLE */}
          <div className="mb-24">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Pricing & Hidden Cost Breakdown
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                Evaluate plans and verify what each system actually charges.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-lg bg-white dark:bg-gray-900">
              <table className="w-full min-w-[800px] border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white border-b border-gray-800">
                    <th className="px-6 py-4 text-left font-semibold">Tier</th>
                    <th className="px-6 py-4 text-left font-semibold bg-indigo-950/80">
                      <div className="flex items-center gap-1.5">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        Space Sign
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left font-semibold">DocuSign</th>
                    <th className="px-6 py-4 text-left font-semibold">Adobe Sign</th>
                    <th className="px-6 py-4 text-left font-semibold">PandaDoc</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-850">
                  {pricingComparison.map((row, idx) => (
                    <tr
                      key={row.tier}
                      className={
                        row.tier.includes('Hidden')
                          ? 'bg-amber-50/20 dark:bg-amber-950/5'
                          : idx % 2 === 0
                          ? 'bg-white dark:bg-gray-900'
                          : 'bg-gray-50/50 dark:bg-gray-950/20'
                      }
                    >
                      <td className="px-6 py-5 font-semibold text-gray-900 dark:text-white max-w-[150px]">
                        {row.tier}
                      </td>
                      <td className="px-6 py-5 text-emerald-700 dark:text-emerald-400 bg-purple-50/30 dark:bg-purple-950/10 font-semibold max-w-[200px]">
                        {row.spacesign}
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-650 dark:text-gray-350 max-w-[220px] leading-relaxed">
                        {row.docusign}
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-650 dark:text-gray-350 max-w-[220px] leading-relaxed">
                        {row.adobesign}
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-650 dark:text-gray-350 max-w-[220px] leading-relaxed">
                        {row.pandadoc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 leading-relaxed">
              * Competitor pricing based on publicly available rates and third-party pricing analysis as of June 2026. Actual costs may vary with add-ons, contract terms, and negotiated enterprise pricing.
            </p>
          </div>

          {/* DETAILED COMPETITOR CARDS */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Detailed Competitor Breakdown
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                Evaluate pros and cons based strictly on verified features and limits.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {competitors.map((comp) => (
                <div
                  key={comp.name}
                  className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/60 dark:border-gray-800/80 shadow-md overflow-hidden p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-2">
                      {comp.name}
                    </h3>
                    
                    <div className="mb-4">
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-1">
                        Best For
                      </span>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                        {comp.bestFor}
                      </p>
                    </div>

                    <div className="mb-6">
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-1">
                        Pricing Overview
                      </span>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        {comp.pricingOverview}
                      </p>
                    </div>

                    {/* Pros */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 mb-2.5 flex items-center gap-1.5">
                        <Check className="h-4 w-4" />
                        Verified Pros
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        {comp.pros.map((pro, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-emerald-500 mt-0.5">•</span>
                            <span className="leading-relaxed">{pro}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Cons */}
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-red-700 dark:text-red-400 mb-2.5 flex items-center gap-1.5">
                        <X className="h-4 w-4" />
                        Verified Cons
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        {comp.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-red-500 mt-0.5">•</span>
                            <span className="leading-relaxed">{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                    <Link
                      href={`/vs/${comp.slug}`}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-750 border border-gray-250/50 dark:border-gray-700 text-sm font-bold text-gray-800 dark:text-gray-200 transition-colors"
                    >
                      Compare vs {comp.name}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* EFFICIENCY CLAIMS */}
          <EfficiencyClaims />

          {/* FAQ SECTION */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2">
                <HelpCircle className="h-6 w-6 text-purple-600" />
                Comparison FAQs
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Get answers to common integration, migration, and performance questions.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-gray-800/80 p-6 sm:p-8"
                >
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed whitespace-pre-wrap">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Ready to Switch to a Smarter E-Signature Platform?
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join hundreds of growing organizations that switch to Space Sign for better AI contract analysis and transparent pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="https://sign.pmspace.ai/signin"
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
                <Link
                  href="/alternatives"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                >
                  View Alternatives
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>
    </EnglishWrapper>
  );
}
