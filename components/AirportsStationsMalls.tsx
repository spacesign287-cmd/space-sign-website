'use client';
import RelatedIndustries from './RelatedIndustries';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plane,
  Store,
  Shield,
  FileCheck,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function AirportsStationsMalls() {
  const aiFeatures = [
    {
      icon: FileCheck,
      title: 'Concession & Lease Signing',
      description:
        'Draft, route, and sign concession agreements, tenant leases, and renewal addenda with AI clause checks and tamper-evident audit trails.',
      color: 'from-sky-600 to-indigo-700',
    },
    {
      icon: Users,
      title: 'Tenant & Vendor Onboarding',
      description:
        'Collect KYC documents, NDAs, and service agreements from tenants, airlines, and contractors through guided signing workflows.',
      color: 'from-indigo-500 to-violet-600',
    },
    {
      icon: Shield,
      title: 'Permit & Compliance Paperwork',
      description:
        'Manage fire-safety certificates, inspection reports, operating permits, and emergency acknowledgements with automated renewal reminders.',
      color: 'from-cyan-500 to-sky-600',
    },
    {
      icon: Zap,
      title: 'High-Volume Frontline Signing',
      description:
        'Equip duty managers, store staff, and field teams to sign from any device — no printers, scans, or in-person handoffs.',
      color: 'from-sky-500 to-blue-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Airport & Transit Operations',
      items: [
        'Airline, ground-handler, and concession agreements',
        'Staff badges, NDAs, and shift contracts signed digitally',
        'Service-level and maintenance contracting with vendors',
        'Permit, inspection, and operating-license renewals',
      ],
    },
    {
      title: 'Shopping Mall & Retail',
      items: [
        'Tenant leases, renewals, and fit-out approvals',
        'CAM reconciliation and landlord consent documents',
        'Vendor, marketing, and sponsorship agreements',
        'Pop-up, event, and seasonal licence sign-off',
      ],
    },
    {
      title: 'Compliance & Administration',
      items: [
        'Centralized repository for leases, permits, and certificates',
        'AI extracts renewal dates, obligations, and risk clauses',
        'Role-based access for legal, operations, and finance teams',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1.5">
                <Plane className="h-4 w-4 text-sky-700" />
                <span className="text-xs font-bold uppercase tracking-wide text-sky-700">
                  SpaceSign for Airports, Stations & Malls
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                  AI eSignature
                </span>{' '}
                for Airports, Stations & Shopping Malls
              </h1>

              <p className="mb-5 max-w-xl text-lg leading-relaxed text-gray-600">
                Digitize concession agreements, retail leases, vendor contracts, staff
                onboarding, and compliance documents across passenger terminals and retail
                venues with secure eSignatures and AI-assisted review.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-sky-700 hover:to-indigo-700 hover:shadow-lg"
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
                  src="/images/airports-stations-shopping-malls.png"
                  alt="eSignature and agreement automation for airports, stations, and shopping malls"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-sky-700" />
              <span className="text-sm font-semibold text-sky-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Streamline Terminal & Retail Agreements with{' '}
              <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate lease, concession, and vendor paperwork while keeping every signature
              auditable across high-traffic facilities.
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
                  className="cursor-pointer rounded-xl border border-sky-200 bg-white p-6 shadow-md transition-all hover:border-sky-300 hover:shadow-lg"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5">
              <Store className="h-4 w-4 text-indigo-700" />
              <span className="text-sm font-semibold text-indigo-700">USE CASES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI in Action{' '}
              <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                Across Passenger Terminals & Retail
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign digitizes the agreement workflows behind airports, railway
              stations, metro hubs, and shopping centres.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-sky-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={['transportation', 'real-estate', 'hospitality']} />
      <Integrations />
    </div>
  );
}
