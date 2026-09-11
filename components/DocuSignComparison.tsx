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
  docusign: boolean | string;
  highlight?: boolean;
}

const featureComparisonData: FeatureComparison[] = [
  { feature: 'AI Document Chat', spacesign: true, docusign: false, highlight: true },
  { feature: 'AI Risk Detection', spacesign: true, docusign: 'Premium only', highlight: true },
  { feature: 'AI Contract Analysis', spacesign: true, docusign: 'Limited', highlight: true },
  { feature: 'Conversational AI Assistant', spacesign: true, docusign: false, highlight: true },
  { feature: 'Advanced Document Search', spacesign: true, docusign: true },
  { feature: 'E-Signature', spacesign: true, docusign: true },
  { feature: 'E-Notarization', spacesign: true, docusign: 'Limited' },
  { feature: 'Mobile Apps', spacesign: true, docusign: true },
  { feature: 'API & Integrations', spacesign: true, docusign: true },
  { feature: 'Audit Trails', spacesign: true, docusign: true },
  { feature: 'Templates', spacesign: 'Unlimited', docusign: 'Tier-limited' },
  { feature: 'Bulk Send', spacesign: true, docusign: 'Premium only' },
  { feature: 'Custom Branding', spacesign: true, docusign: 'Business+ only' },
  // TODO(Product/Legal): Verify SOC 2 Type II and HIPAA claims on this 
  // page are real before next deploy. Currently unverified.
  { feature: 'HIPAA Compliance', spacesign: true, docusign: true },
  { feature: 'SOC 2 Type II', spacesign: true, docusign: true },
  { feature: 'eIDAS Compliance', spacesign: true, docusign: true },
  { feature: 'Free Plan', spacesign: 'Yes - Generous', docusign: false },
  { feature: 'Transparent Pricing', spacesign: true, docusign: false },
  { feature: 'No Hidden Fees', spacesign: true, docusign: false },
  { feature: 'Setup Time', spacesign: '< 5 minutes', docusign: 'Days to weeks' },
];

const pricingComparison = [
  {
    tier: 'Free Plan',
    spacesign: '$0/month - 5 documents',
    docusign: 'Not available',
    savings: 'Start free',
  },
  {
    tier: 'Professional',
    spacesign: '$15/user/month',
    docusign: '$25-$40/user/month',
    savings: 'Save 40-60%',
  },
  {
    tier: 'Business',
    spacesign: '$30/user/month',
    docusign: '$65+/user/month',
    savings: 'Save 54%+',
  },
  {
    tier: 'Enterprise',
    spacesign: 'Custom (competitive)',
    docusign: 'Custom (premium)',
    savings: 'Negotiate better',
  },
];

const whySwitchReasons = [
  {
    icon: DollarSign,
    title: 'Save 40-60% on costs',
    description: 'Get more features at a fraction of DocuSign\'s price. No hidden fees, transparent pricing, and a generous free tier.',
    color: 'emerald',
  },
  {
    icon: Sparkles,
    title: 'Advanced AI built-in',
    description: 'Document chat, risk detection, and AI analysis included in every plan - not locked behind premium tiers.',
    color: 'indigo',
  },
  {
    icon: Clock,
    title: 'Deploy in minutes, not weeks',
    description: 'No complex IT setup required. Sign up, invite team, start signing. Onboarding is instant, not a project.',
    color: 'blue',
  },
  {
    icon: Users,
    title: 'Designed for modern teams',
    description: 'Intuitive interface your team will actually use. No extensive training required. Mobile-first experience.',
    color: 'purple',
  },
  {
    icon: Shield,
    title: 'Enterprise-grade security',
    description: 'Same compliance standards (HIPAA, SOC 2, eIDAS) without the enterprise complexity or price tag.',
    color: 'red',
  },
  {
    icon: TrendingDown,
    title: 'No vendor lock-in',
    description: 'Easy migration, export your data anytime, and switch back if needed. We earn your business every day.',
    color: 'orange',
  },
];

export default function DocuSignComparison(): JSX.Element {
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
              <span className="text-sm font-semibold text-white">The Smart DocuSign Alternative</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
              Space Sign vs DocuSign:<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Better AI, Lower Cost
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Get enterprise-grade e-signatures with advanced AI document intelligence at 40-60% less than DocuSign. 
              No hidden fees. No complex setup. Just powerful, affordable signing.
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

            {/* Social Proof */}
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
                <span>Setup in under 5 minutes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRICING COMPARISON */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pricing Comparison: Save 40-60%</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get more features for less money. No hidden fees, no surprises.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-800 to-indigo-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Plan</th>
                  <th className="px-6 py-4 text-left font-semibold">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Space Sign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left font-semibold">DocuSign</th>
                  <th className="px-6 py-4 text-left font-semibold">Your Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pricingComparison.map((row, idx) => (
                  <tr key={row.tier} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-5 font-semibold text-gray-900">{row.tier}</td>
                    <td className="px-6 py-5 text-emerald-700 font-semibold bg-emerald-50">{row.spacesign}</td>
                    <td className="px-6 py-5 text-gray-600">{row.docusign}</td>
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
            * DocuSign pricing based on publicly available rates as of January 2026. Actual costs may vary with add-ons and enterprise contracts.
          </p>
        </div>
      </section>

      {/* FEATURE COMPARISON TABLE */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Feature-by-Feature Comparison</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See exactly what you get with each platform. AI features highlighted.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-xl bg-white">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold">
                    <div className="flex items-center justify-center gap-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      Space Sign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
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
                      {typeof row.docusign === 'boolean' ? (
                        row.docusign ? (
                          <Check className="h-6 w-6 text-gray-600 mx-auto" />
                        ) : (
                          <X className="h-6 w-6 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-medium text-gray-600">{row.docusign}</span>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Teams Switch from DocuSign</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real reasons companies are making the move to Space Sign.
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
              DocuSign has basic AI features locked in premium tiers. Space Sign includes advanced AI in every plan.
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
                Ask questions about your contracts in plain English. What the termination clause? 
                When does this renew? Get instant, accurate answers.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Included</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <X className="h-5 w-5 text-red-600" />
                <span className="font-medium text-gray-600">DocuSign: Not available</span>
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
                <span className="h-5 w-5 text-orange-600 font-bold text-center">$</span>
                <span className="font-medium text-gray-600">DocuSign: Premium tier only</span>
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
                <span className="font-medium text-gray-600">DocuSign: Limited/CLM only</span>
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
                Find any contract or clause instantly with natural language search. Show me all NDAs expiring 
                in Q2 - done.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-emerald-600" />
                <span className="font-semibold text-emerald-700">Space Sign: Advanced AI search</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <Check className="h-5 w-5 text-gray-400" />
                <span className="font-medium text-gray-600">DocuSign: Basic keyword search</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MIGRATION SECTION */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Easy Migration from DocuSign</h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Worried about switching? We make it painless. Import your templates, migrate your documents, 
            and get your team up to speed in days, not months.
          </p>

          <div className="grid gap-6 md:grid-cols-3 text-left mb-12">
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Step 1</div>
              <h3 className="text-lg font-semibold mb-2">Export from DocuSign</h3>
              <p className="text-gray-300 text-sm">Download your templates and documents from DocuSign.</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Step 2</div>
              <h3 className="text-lg font-semibold mb-2">Import to Space Sign</h3>
              <p className="text-gray-300 text-sm">Use our migration tool or import manually in minutes.</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              <div className="text-3xl font-bold text-cyan-400 mb-2">Step 3</div>
              <h3 className="text-lg font-semibold mb-2">Train Your Team</h3>
              <p className="text-gray-300 text-sm">Intuitive UI means minimal training. Start signing immediately.</p>
            </div>
          </div>

          <Link
            href="/request-a-demo"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-lg font-semibold text-slate-900 hover:scale-105 transition-transform shadow-xl"
          >
            Get Migration Help
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-900">SpaceSign vs DocuSign: FAQs</h2>
          <div className="space-y-4">
            {[
              { q: 'How much cheaper is SpaceSign than DocuSign?', a: 'SpaceSign plans start at $15/user/month compared to DocuSign\'s $25-$40/user/month, representing 40-60% savings. A free tier is available for up to 5 documents.' },
              { q: 'Does SpaceSign have the same features as DocuSign?', a: 'SpaceSign includes all core e-signature features plus AI capabilities (document chat, risk detection, contract analysis) that DocuSign charges extra for or lacks entirely.' },
              { q: 'How long does it take to switch from DocuSign?', a: 'Most teams complete migration in under 5 minutes. SpaceSign provides direct DocuSign import tools and guided onboarding support.' },
              { q: 'Is SpaceSign legally compliant?', a: 'Yes. SpaceSign meets ESIGN, UETA, and eIDAS compliance standards with tamper-evident audit trails, ensuring legal validity in the US, EU, and 60+ countries.' },
            ].map((faq) => (
              <details key={faq.q} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                <summary className="font-semibold text-gray-900 cursor-pointer">{faq.q}</summary>
                <p className="text-gray-600 mt-4 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Save 40-60% on DocuSign?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join hundreds of teams who switched to Space Sign for better AI, lower costs, and happier users.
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
              <span>Migration support included</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
