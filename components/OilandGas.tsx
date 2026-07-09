'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Flame,
  Shield,
  FileCheck,
  Brain,
  Zap,
  CheckCircle,
  Sparkles,
  HardHat,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function OilAndGas() {
  const aiFeatures = [
    {
      icon: Flame,
      title: 'AI-Powered Operations Documentation',
      description:
        'Automate drilling reports, maintenance logs, and inspection records with AI-driven validation and storage.',
      color: 'from-amber-600 to-orange-600',
    },
    {
      icon: Brain,
      title: 'Smart Compliance & Audit Automation',
      description:
        'AI ensures HSE and ISO standards compliance by verifying safety documents and alerting on missing records.',
      color: 'from-gray-700 to-amber-600',
    },
    {
      icon: Shield,
      title: 'Secure Contract & Vendor Management',
      description:
        'Digitally sign and manage procurement, safety, and vendor contracts with end-to-end encryption.',
      color: 'from-amber-700 to-gray-800',
    },
    {
      icon: Zap,
      title: 'Workflow Automation for Energy Operations',
      description:
        'Streamline document routing between engineering, safety, and logistics departments with intelligent AI workflows.',
      color: 'from-gray-800 to-amber-700',
    },
  ];

  const aiInAction = [
    {
      title: 'Field Operations & Maintenance',
      items: [
        'AI auto-generates inspection and incident reports',
        'Smart eSign routing for maintenance teams',
        'Compliance validation for HSE standards',
        'Digital audit logs with traceable signatures',
      ],
    },
    {
      title: 'Procurement & Supply Chain',
      items: [
        'AI validates vendor certificates and safety records',
        'Smart approval flows for tenders and contracts',
        'Instant digital signatures for procurement forms',
        'Automated document renewals and expiry alerts',
      ],
    },
    {
      title: 'Safety & Environmental Compliance',
      items: [
        'AI detects missing or outdated compliance forms',
        'Auto-checks emission and safety reports',
        'Centralized compliance dashboards',
        'Automated storage and access for inspectors',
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
                <HardHat className="h-4 w-4 text-amber-700" />
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                  SpaceSign for Oil & Gas
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-amber-700 to-gray-800 bg-clip-text text-transparent">
                  Smart eSign & AI Automation
                </span>{' '}
                for Oil and Gas Operations
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Streamline compliance, automate safety workflows, and digitally transform
                your operations with SpaceSign’s secure, AI-powered document management system.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-700 to-gray-800 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-800 hover:to-gray-900 hover:shadow-lg"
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
                  src="/images/oil-and-gas.png"
                  alt="AI-powered document management for oil and gas"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-amber-700" />
              <span className="text-sm font-semibold text-amber-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Transform Energy Workflows with{' '}
              <span className="bg-gradient-to-r from-amber-700 to-gray-800 bg-clip-text text-transparent">
                AI Intelligence
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Digitize every process — from field operations to compliance reporting — using intelligent document automation.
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
              <span className="bg-gradient-to-r from-amber-700 to-gray-800 bg-clip-text text-transparent">
                Across Oil & Gas Operations
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign simplifies documentation, compliance, and logistics across your entire energy ecosystem.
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

      <RelatedIndustries relatedSlugs={["infrastructure","marine","procurement"]} />
      <Integrations />
    </div>
  );
}
