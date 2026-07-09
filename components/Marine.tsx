'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Anchor,
  Shield,
  FileCheck,
  Brain,
  Waves,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Marine() {
  const aiFeatures = [
    {
      icon: Anchor,
      title: 'Digital Vessel Documentation',
      description:
        'AI automates voyage reports, certificates, and compliance forms — streamlining port clearances and inspections.',
      color: 'from-blue-800 to-cyan-700',
    },
    {
      icon: Brain,
      title: 'AI-Powered Compliance Checks',
      description:
        'Automatically detect missing data, expired permits, or non-compliant vessel records before audits.',
      color: 'from-cyan-600 to-blue-700',
    },
    {
      icon: Shield,
      title: 'Maritime Security & Data Integrity',
      description:
        'End-to-end encrypted document management ensures safety, authenticity, and traceability across fleets.',
      color: 'from-blue-700 to-slate-800',
    },
    {
      icon: Zap,
      title: 'Smart Workflow Automation',
      description:
        'Route cargo manifests, crew documents, and approvals automatically to the right authorities in real time.',
      color: 'from-cyan-700 to-blue-800',
    },
  ];

  const aiInAction = [
    {
      title: 'Fleet Operations',
      items: [
        'AI organizes and tracks vessel documentation',
        'Smart approvals for crew onboarding and permits',
        'Predictive alerts for certificate renewals',
        'Automated compliance validation before voyages',
      ],
    },
    {
      title: 'Port & Logistics',
      items: [
        'Digital submission of port entry clearances',
        'AI verifies cargo and customs forms automatically',
        'eSign approvals for manifests and delivery orders',
        'Real-time status tracking across global routes',
      ],
    },
    {
      title: 'Marine Compliance & Safety',
      items: [
        'AI audits safety inspection and maintenance records',
        'Auto-detects outdated licenses and expired logs',
        'Centralized storage for vessel documents',
        'Automated digital signatures for authorities and inspectors',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* ================= HERO SECTION ================= */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* LEFT SIDE CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-1.5">
                <Waves className="h-4 w-4 text-cyan-700" />
                <span className="text-xs font-bold text-cyan-700 uppercase tracking-wide">
                  SpaceSign for Marine Industry
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                  AI Document Signing
                </span>{' '}
                for Marine Industry | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Simplify maritime workflows, automate vessel documentation, and ensure
                regulatory compliance with SpaceSign’s AI-powered digital signing platform.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-800 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-900 hover:to-cyan-700 hover:shadow-lg"
                >
                  Start for Free
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-lg"
                >
                  Request a Demo
                </Link>
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/marine.png"
                  alt="AI-powered maritime document management"
                  width={700}
                  height={500}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= AI FEATURES ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-cyan-700" />
              <span className="text-sm font-semibold text-cyan-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Revolutionize Marine Operations with{' '}
              <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                AI Intelligence
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate fleet, port, and cargo workflows with secure AI-driven document management.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer rounded-xl border border-cyan-200 bg-white p-6 shadow-md transition-all hover:border-cyan-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= AI IN ACTION ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI in Action{' '}
              <span className="bg-gradient-to-r from-blue-800 to-cyan-600 bg-clip-text text-transparent">
                Across Marine Operations
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Discover how SpaceSign brings automation and compliance to every level of
              marine operations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {aiInAction.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-cyan-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={["transportation","oil-and-gas","procurement"]} />
      <Integrations />
    </div>
  );
}
