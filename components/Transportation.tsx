'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Truck,
  Shield,
  FileCheck,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  Navigation,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Transportation() {
  const aiFeatures = [
    {
      icon: Truck,
      title: 'Smart Logistics Documentation',
      description:
        'AI automates waybills, manifests, and freight agreements — reducing manual paperwork across logistics chains.',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: Brain,
      title: 'AI-Powered Route & Fleet Insights',
      description:
        'Analyze delivery data, detect delays, and optimize routes using AI-driven analytics and automation.',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Shield,
      title: 'Compliance & Data Security',
      description:
        'Ensure transport regulation compliance and secure digital trails for drivers, vehicles, and cargo.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FileCheck,
      title: 'Automated Workflow Approvals',
      description:
        'Automatically route shipment documents, approvals, and reports between logistics, warehouse, and finance teams.',
      color: 'from-blue-500 to-orange-500',
    },
  ];

  const aiInAction = [
    {
      title: 'Fleet & Logistics Management',
      items: [
        'Digital signing for shipment documents and waybills',
        'Smart tracking of document status and approvals',
        'AI predicts delivery delays and compliance issues',
        'Centralized document access for drivers and managers',
      ],
    },
    {
      title: 'Transport Operations',
      items: [
        'Automated generation of maintenance and route reports',
        'AI validates vehicle and cargo compliance records',
        'Instant approval workflows for transport requests',
        'Integrated dashboard for performance visibility',
      ],
    },
    {
      title: 'Supply Chain Coordination',
      items: [
        'AI analyzes supplier and client document flow',
        'Automatic reminders for expiring licenses and permits',
        'Cross-department approval automation',
        'Smart insights into shipping and cost trends',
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
                <Navigation className="h-4 w-4 text-blue-700" />
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                  SpaceSign for Transportation
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                  AI Document Signing
                </span>{' '}
                for Transportation | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Digitize transport documents, automate approvals, and get AI-powered
                insights for efficient fleet, logistics, and supply chain operations.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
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
                  src="/images/transportation.png"
                  alt="AI-powered transportation document management"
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
              Drive Transport Efficiency with{' '}
              <span className="bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate logistics operations, enhance compliance, and boost fleet productivity
              with intelligent document management.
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
                Across Transport Operations
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Discover how SpaceSign automates transport, logistics, and fleet workflows
              with AI-powered signing and compliance.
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

      <RelatedIndustries relatedSlugs={["marine","procurement","oil-and-gas"]} />
      <Integrations />
    </div>
  );
}
