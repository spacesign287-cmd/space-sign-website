'use client';
import RelatedIndustries from './RelatedIndustries';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Ship,
  Anchor,
  FileCheck,
  ShieldCheck,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Ports() {
  const aiFeatures = [
    {
      icon: Anchor,
      title: 'Berth & Terminal Agreements',
      description:
        'Route and sign berth reservations, terminal handling agreements, stevedoring contracts, and slot charters with AI clause checks and tamper-evident audit trails.',
      color: 'from-teal-600 to-cyan-700',
    },
    {
      icon: FileCheck,
      title: 'Cargo & Customs Documentation',
      description:
        'Sign bills of lading, cargo manifests, delivery orders, and customs filings on any device, with every signature captured in an auditable record.',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Users,
      title: 'Vendor & Concession Contracts',
      description:
        'Move terminal leases, concessions, maintenance contracts, and 3PL service agreements through AI-assisted review and guided signing workflows.',
      color: 'from-teal-500 to-emerald-600',
    },
    {
      icon: ShieldCheck,
      title: 'Safety, Permits & Compliance',
      description:
        'Capture inspection reports, safety acknowledgements, operating permits, and environmental records with automated renewal reminders and audit trails.',
      color: 'from-sky-500 to-cyan-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Terminal & Berth Operations',
      items: [
        'Berth requests, confirmations, and allocation notices',
        'Terminal handling, stevedoring, and crane-service agreements',
        'Vessel arrival and departure notices signed digitally',
        'Shift, gate, and equipment handover sign-offs',
      ],
    },
    {
      title: 'Cargo, Customs & Logistics',
      items: [
        'Bills of lading, manifests, and delivery orders',
        'Customs, port-authority, and clearance filings',
        'Draught surveys, damage, and discrepancy reports',
        'Multimodal transfer confirmations between rail, road, and sea',
      ],
    },
    {
      title: 'Commercial & Compliance',
      items: [
        'Terminal leases, concessions, and vendor contracts',
        'Centralized repository for permits and inspection records',
        'AI extracts renewal dates, obligations, and risk clauses',
        'Full audit trails for regulators and internal reviews',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5">
                <Ship className="h-4 w-4 text-teal-700" />
                <span className="text-xs font-bold uppercase tracking-wide text-teal-700">
                  SpaceSign for Ports &amp; Terminals
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  AI eSignature
                </span>{' '}
                for Ports &amp; Terminals
              </h1>

              <p className="mb-5 max-w-xl text-lg leading-relaxed text-gray-600">
                Digitize berth requests, cargo manifests, terminal leases, vendor contracts,
                customs filings, and safety records across container, bulk, and LNG terminals
                with secure eSignatures and AI-assisted review.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-teal-700 hover:to-cyan-700 hover:shadow-lg"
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
                  src="/images/ports.png"
                  alt="eSignature and agreement automation for ports and container terminals"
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
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-teal-700" />
              <span className="text-sm font-semibold text-teal-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Streamline Port &amp; Terminal Paperwork with{' '}
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate berth, cargo, and compliance documents while keeping every signature
              auditable across high-volume maritime operations.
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
                  className="cursor-pointer rounded-xl border border-teal-200 bg-white p-6 shadow-md transition-all hover:border-teal-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= AI IN ACTION ================= */}
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyan-100 px-4 py-1.5">
              <Anchor className="h-4 w-4 text-cyan-700" />
              <span className="text-sm font-semibold text-cyan-700">USE CASES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI in Action{' '}
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Across Ports &amp; Terminals
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign digitizes the agreement workflows behind container terminals,
              bulk cargo ports, and LNG facilities.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= OPERATIONS BAND ================= */}
      <section className="border-t border-gray-100 bg-gradient-to-br from-teal-50 via-cyan-50 to-white py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm md:flex-row md:p-8">
            <div className="flex items-start gap-4">
              <div className="inline-flex rounded-xl bg-gradient-to-br from-teal-600 to-cyan-600 p-3">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                  Keep cargo moving without the paper
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-600">
                  Sign berth, cargo, and customs documents in seconds, then find every signed
                  record instantly from one auditable workspace.
                </p>
              </div>
            </div>
            <Link
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-teal-700 hover:to-cyan-700 hover:shadow-lg"
            >
              Start for Free
              <Sparkles className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={['marine', 'transportation', 'oil-and-gas']} />
      <Integrations />
    </div>
  );
}
