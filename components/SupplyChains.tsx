'use client';
import RelatedIndustries from './RelatedIndustries';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Network,
  Brain,
  Shield,
  FileCheck,
  CheckCircle,
  Sparkles,
  Truck,
  ClipboardCheck,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function SupplyChains() {
  const aiFeatures = [
    {
      icon: Network,
      title: 'Supplier Onboarding at Scale',
      description:
        'Collect, verify, and sign supplier agreements, NDAs, and compliance forms in one automated flow.',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      icon: Brain,
      title: 'AI Contract Review',
      description:
        'Extract terms, flag risky clauses, and compare supplier contracts against your playbook before signing.',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Truck,
      title: 'Logistics Document Automation',
      description:
        'Digitize purchase orders, bills of lading, delivery confirmations, and carrier contracts across the chain.',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Compliance & Audit Trails',
      description:
        'Keep tamper-evident records of every signature, approval, and document version for audits and disputes.',
      color: 'from-green-500 to-emerald-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Procurement & Sourcing',
      items: [
        'Automated supplier qualification and onboarding packets',
        'AI review of purchase agreements and pricing terms',
        'Digital signatures for POs, amendments, and renewals',
        'Centralized status tracking across vendors',
      ],
    },
    {
      title: 'Logistics & Distribution',
      items: [
        'Electronic bills of lading and delivery receipts',
        'Carrier, warehouse, and freight forwarder agreements',
        'Mobile signing for drivers and field teams',
        'Instant notifications when documents are completed',
      ],
    },
    {
      title: 'Risk & Compliance',
      items: [
        'Expiring license and certificate reminders',
        'Clause-level risk flags on supplier contracts',
        'Immutable audit trails for regulatory reviews',
        'Role-based access across partners and regions',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5">
                <Network className="h-4 w-4 text-blue-700" />
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                  SpaceSign for Supply Chains
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                  Supply Chain Agreement Automation
                </span>{' '}
                | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Connect suppliers, logistics partners, and internal teams with AI-powered
                document signing. Automate onboarding, procurement contracts, and compliance
                records across every link in your supply chain.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-700 hover:to-orange-600 hover:shadow-lg"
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
                  src="/images/supply-chains.png"
                  alt="AI-powered supply chain document management"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-blue-700" />
              <span className="text-sm font-semibold text-blue-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Automate Agreements Across Your{' '}
              <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                Supply Chain
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Replace slow, paper-based supplier and logistics paperwork with intelligent
              workflows that keep every partner aligned.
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
                  className="cursor-pointer rounded-xl border border-blue-200 bg-white p-6 shadow-md transition-all hover:border-blue-300 hover:shadow-lg"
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
              <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                Across the Supply Chain
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign digitizes supplier, logistics, and compliance workflows from
              sourcing to delivery.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WORKFLOW CTA ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 p-8 md:p-10">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-3">
                  <ClipboardCheck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    One workflow from supplier to delivery
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-gray-600">
                    Build approval chains, set signing order, and connect every agreement to a
                    verifiable audit trail.
                  </p>
                </div>
              </div>
              <Link
                href="/request-a-demo"
                className="inline-flex flex-shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-700 hover:to-orange-600 hover:shadow-lg"
              >
                See It in Action
                <FileCheck className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={['transportation', 'procurement', 'oil-and-gas']} />
      <Integrations />
    </div>
  );
}
