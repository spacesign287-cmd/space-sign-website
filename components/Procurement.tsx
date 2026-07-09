'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileText,
  ShieldCheck,
  Clock,
  Briefcase,
  Sparkles,
  CheckCircle,
  Layers,
  ClipboardList,
} from 'lucide-react';
import Integrations from './Integrations';

export default function Procurement() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'AI-Driven Procurement Contracts',
      description:
        'Generate, review, and route procurement agreements with AI—reducing manual drafting and administrative effort by up to 80%.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: ShieldCheck,
      title: 'Compliance and Vendor Management',
      description:
        'Ensure all contracts comply with procurement standards with AI-powered audit trails and version control.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Clock,
      title: 'Accelerated Sourcing',
      description:
        'Streamline vendor selection and contract approvals, accelerating procurement timelines and reducing costs.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Layers,
      title: 'Seamless Supply Chain Collaboration',
      description:
        'Unify procurement teams and suppliers in a single secure platform for efficient collaboration and data transparency.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const aiInAction = [
    {
      title: 'Sourcing & Selection',
      items: [
        'AI-based RFP and vendor proposal analysis',
        'Automated supplier qualification and scoring',
        'Contract negotiation and digital signatures',
        'Real-time collaboration on procurement documents',
      ],
    },
    {
      title: 'Contract Management',
      items: [
        'Supplier agreement and SLA monitoring',
        'AI-powered performance tracking and compliance',
        'Change order and amendment processing',
        'Risk assessment and audit trails',
      ],
    },
    {
      title: 'Operations',
      items: [
        'AI-driven renewal and extension agreements',
        'Invoice validation and payment automation',
        'Supplier diversity and compliance reporting',
        'Analytics and cost optimization',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-indigo-600" />
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                  SpaceSign for Procurement
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                  AI-Driven Contracts
                </span>{' '}
                for Procurement | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                SPACESIGN digitizes procurement contracts, speeds sourcing, and ensures compliance across
                procurement workflows—from selection to operations.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-indigo-700 hover:to-blue-600 hover:shadow-lg"
                >
                  Get Started Free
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
                  src="/images/procurement.png"
                  alt="AI-powered procurement contract automation"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-semibold text-indigo-600">AI-ENHANCED FEATURES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Enhance Modern Workflows,{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                Securely
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Speed up agreements, strengthen compliance, and optimize collaboration—all powered by
              AI.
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
                  className="cursor-pointer rounded-xl border border-indigo-200 bg-white p-6 shadow-md transition-all hover:border-indigo-300 hover:shadow-lg"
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
              How Procurement Teams Use{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Discover how procurement organizations accelerate operations with SpaceSign’s intelligent
              agreement automation.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <RelatedIndustries relatedSlugs={["it-operations","construction","accounting-and-tax"]} />
      <Integrations />

    </div>
  );
}