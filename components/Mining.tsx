'use client';
import RelatedIndustries from './RelatedIndustries';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Pickaxe,
  Mountain,
  Truck,
  ShieldCheck,
  FileCheck,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Mining() {
  const aiFeatures = [
    {
      icon: FileCheck,
      title: 'Site & Field Documentation',
      description:
        'Sign drill reports, shift logs, haulage tickets, blast records, and survey sheets on rugged tablets and phones — no paper handoffs between the pit and the office.',
      color: 'from-amber-600 to-stone-700',
    },
    {
      icon: Users,
      title: 'Contracts & Procurement',
      description:
        'Route supplier, contractor, equipment lease, and offtake agreements through AI-assisted review, approvals, and guided signature workflows.',
      color: 'from-stone-600 to-amber-600',
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Compliance Records',
      description:
        'Capture safety acknowledgements, incident reports, inspections, permits, and environmental records with automated renewal reminders and audit trails.',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Zap,
      title: 'Low-Connectivity Field Signing',
      description:
        'Equip crews at remote sites to collect signatures quickly, then sync tamper-evident records into one auditable workspace when connectivity returns.',
      color: 'from-stone-700 to-amber-700',
    },
  ];

  const aiInAction = [
    {
      title: 'Mine Site Operations',
      items: [
        'Daily drill, blast, and production reports',
        'Shift handover and equipment inspection logs',
        'Haulage, dispatch, and weighbridge documentation',
        'Contractor inductions and site access forms',
      ],
    },
    {
      title: 'Procurement & Logistics',
      items: [
        'Supplier, vendor, and contractor agreements',
        'Equipment lease and maintenance contracts',
        'Mineral transport, freight, and offtake documents',
        'Delivery confirmations and customs paperwork',
      ],
    },
    {
      title: 'Safety, Environment & Compliance',
      items: [
        'HSE acknowledgements and incident reports',
        'Permit applications and renewal tracking',
        'Environmental monitoring and rehabilitation records',
        'Audit-ready evidence for regulators and internal reviews',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5">
                <Pickaxe className="h-4 w-4 text-amber-700" />
                <span className="text-xs font-bold uppercase tracking-wide text-amber-700">
                  SpaceSign for Mining & Metals
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-amber-700 to-stone-700 bg-clip-text text-transparent">
                  AI eSignature
                </span>{' '}
                for Mining & Metals
              </h1>

              <p className="mb-5 max-w-xl text-lg leading-relaxed text-gray-600">
                Digitize drill reports, haulage and logistics documents, supplier contracts,
                safety records, and environmental compliance across mine sites, processing
                plants, and corporate offices — with secure eSignatures and AI-assisted review.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-700 to-stone-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-800 hover:to-stone-800 hover:shadow-lg"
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
                  src="/images/mining.png"
                  alt="eSignature and AI document automation for mining and metals operations"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-amber-700" />
              <span className="text-sm font-semibold text-amber-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Streamline Mining Paperwork with{' '}
              <span className="bg-gradient-to-r from-amber-700 to-stone-700 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate field, supplier, and compliance documents while keeping every signature
              auditable across remote sites and corporate teams.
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
                  className="cursor-pointer rounded-xl border border-amber-200 bg-white p-6 shadow-md transition-all hover:border-amber-300 hover:shadow-lg"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-stone-100 px-4 py-1.5">
              <Mountain className="h-4 w-4 text-stone-700" />
              <span className="text-sm font-semibold text-stone-700">USE CASES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI in Action{' '}
              <span className="bg-gradient-to-r from-amber-700 to-stone-700 bg-clip-text text-transparent">
                Across Mine Sites & Processing Plants
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign digitizes the agreement workflows behind pits, plants,
              warehouses, and mining supply chains.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-amber-700" />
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
      <section className="border-t border-gray-100 bg-gradient-to-br from-amber-50 via-stone-50 to-white py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-amber-200 bg-white p-6 shadow-sm md:flex-row md:p-8">
            <div className="flex items-start gap-4">
              <div className="inline-flex rounded-xl bg-gradient-to-br from-amber-700 to-stone-700 p-3">
                <Truck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                  Keep site documentation moving — even offline
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-600">
                  Sign production, haulage, and safety records in the field, then find every
                  signed document instantly from one auditable workspace.
                </p>
              </div>
            </div>
            <Link
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-amber-700 to-stone-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-800 hover:to-stone-800 hover:shadow-lg"
            >
              Start for Free
              <Sparkles className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={['oil-and-gas', 'infrastructure', 'supply-chains']} />
      <Integrations />
    </div>
  );
}
