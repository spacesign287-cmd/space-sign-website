'uese client';

import Link from 'next/link';
import {
  Calculator,
  Shield,
  ArrowRight,
  Sparkles,
  Zap,
  Lock,
  Globe,
  BarChart3,
  Fingerprint,
  Scale,
  GitCompare,
  ShieldAlert,
} from 'lucide-react';


const tools = [
  {
    icon: Calculator,
    title: 'E-Signature ROI Calculator',
    description:
      'Calculate your annual cost savings, time recovered, and ROI from switching to digital signatures. Download a PDF report for stakeholders.',
    href: '/tools/esign-roi-calculator',
    gradient: 'from-purple-50 to-purple-100/50',
    borderColor: 'border-purple-200/60',
    iconColor: 'text-purple-600',
    badge: 'Popular',
  },
  {
    icon: BarChart3,
    title: 'Document Workflow Benchmark',
    description:
      'Answer 8-10 questions about your document processes to receive a personalized efficiency score and industry benchmark comparison.',
    href: '/tools/workflow-benchmark',
    gradient: 'from-amber-50 to-yellow-100/50',
    borderColor: 'border-amber-200/60',
    iconColor: 'text-amber-600',
    badge: null,
  },
  {
    icon: Shield,
    title: 'Document Security Scanner',
    description:
      'Scan your documents for hidden metadata, sensitive information exposure, and security vulnerabilities with detailed reports.',
    href: '/tools/document-security-scanner',
    gradient: 'from-red-50 to-orange-100/50',
    borderColor: 'border-red-200/60',
    iconColor: 'text-red-600',
    badge: 'New',
  },
  {
    icon: Scale,
    title: 'Compliance Document Generator',
    description:
      'Generate ready-to-sign compliance checklists, audit trails, and regulatory adherence documents for HIPAA, GDPR, SOX, and more.',
    href: '/tools/compliance-document-generator',
    gradient: 'from-emerald-50 to-green-100/50',
    borderColor: 'border-emerald-200/60',
    iconColor: 'text-emerald-600',
    badge: 'New',
  },
  {
    icon: Fingerprint,
    title: 'Document Authentication Verifier',
    description:
      'Verify document signatures, certificate status, and tamper-evidence indicators for instant trust verification.',
    href: '/tools/document-authentication-verifier',
    gradient: 'from-indigo-50 to-violet-100/50',
    borderColor: 'border-indigo-200/60',
    iconColor: 'text-indigo-600',
    badge: 'New',
  },
  {
    icon: GitCompare,
    title: 'Contract Comparison',
    description:
      'Compare two contract versions to highlight added, removed, and modified clauses plus changes in payment terms.',
    href: '/tools/contract-comparison',
    gradient: 'from-indigo-50 to-fuchsia-100/50',
    borderColor: 'border-indigo-200/60',
    iconColor: 'text-indigo-600',
    badge: 'New',
  },
  {
    icon: ShieldAlert,
    title: 'Contract Risk Detector',
    description:
      'Flag common risky terms and missing clauses in contracts with a browser-based first-pass risk check.',
    href: '/tools/contract-risk-detector',
    gradient: 'from-red-50 to-orange-100/50',
    borderColor: 'border-red-200/60',
    iconColor: 'text-red-600',
    badge: 'New',
  },
];

const features = [
  {
    icon: Zap,
    title: 'Instant Results',
    description: 'Get immediate insights and calculations without waiting.',
  },
  {
    icon: Lock,
    title: 'Secure & Private',
    description: 'Your data stays private. We never store contract content.',
  },
  {
    icon: Globe,
    title: 'Global Compliance',
    description: 'Supports regulations across 50+ countries and jurisdictions.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description: 'Leverage advanced AI for risk analysis and document intelligence.',
  },
];

export default function FreeToolsPage() {
    return (
         <div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-24 pb-16">

          
          {/* HERO SECTION */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100/80 border border-purple-200/50 px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-800">
                100% Free Tools for Professionals
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              E-Signature Tools &{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Contract Calculators
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Streamline your document workflow with our free suite of
              e-signature tools. Calculate ROI, verify compliance, and
              automate your contract processes.
            </p>

          </div>

          {/* TOOLS GRID */}
          <div className="mb-24">

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.title}
                    href={tool.href}
                    className={`group relative overflow-hidden rounded-2xl border p-6 shadow-sm ${tool.borderColor} bg-gradient-to-br ${tool.gradient} hover:bg-opacity-75 transform transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg`}
                  >
                    {/* Badge */}
                    {tool.badge && (
                      <div className="absolute top-4 right-4">
                        <span className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-800">
                          {tool.badge}
                        </span>
                      </div>
                    )}

                    {/* Decorative gradient orb */}
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-200/20 to-blue-200/20 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

                    <div className="relative">
                      <div
                        className={`${tool.iconColor} mb-4 transform transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className="h-10 w-10" strokeWidth={1.5} />
                      </div>

                      <h3 className="mb-3 text-xl font-bold text-gray-900">
                        {tool.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-gray-600 mb-4">
                        {tool.description}
                      </p>

                      <div className="flex items-center text-sm font-semibold text-purple-600 group-hover:text-purple-700 transition-colors">
                        Use Tool
                        <ArrowRight className="ml-1 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* FEATURES SECTION */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Why Use Our Tools?
              </h2>
              <p className="text-lg text-gray-600 mt-2">
                Built for speed, security, and simplicity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-purple-100 text-purple-600 mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* HOW IT WORKS SECTION */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                How It Works
              </h2>
              <p className="text-lg text-gray-600 mt-2">
                Three simple steps to get started.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Choose a Tool',
                  description: 'Select the tool that fits your needs from our growing library.',
                },
                {
                  step: '02',
                  title: 'Input Your Data',
                  description: 'Enter your information or upload documents securely.',
                },
                {
                  step: '03',
                  title: 'Get Results',
                  description: 'Receive instant insights, scores, and actionable recommendations.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-white text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA SECTION */}
          <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                Ready to Transform Your Document Workflow?
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join thousands of businesses using SpaceSign for secure,
                AI-powered e-signatures and contract management.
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
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
    )
}
