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

export default function Construction() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'AI-Driven Contract Automation',
      description:
        'Generate, review, and route construction agreements with AI—reducing manual drafting and administrative effort by up to 80%.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: ShieldCheck,
      title: 'Compliance and Risk Management',
      description:
        'Ensure all contracts comply with regional regulations and project standards with AI-powered audit trails and version control.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Clock,
      title: 'Accelerated Approvals',
      description:
        'Streamline multi-stakeholder approvals, accelerating project timelines and reducing costly administrative delays.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: Layers,
      title: 'Seamless Document Collaboration',
      description:
        'Unify architects, engineers, and contractors in a single secure platform for efficient collaboration and data transparency.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const aiInAction = [
    {
      title: 'Bid & Preconstruction',
      items: [
        'AI-based bid proposal generation',
        'Contractor onboarding and NDA automation',
        'Digital RFP review and compliance verification',
        'Real-time collaboration on tender documents',
      ],
    },
    {
      title: 'Project Execution',
      items: [
        'Subcontractor agreements and safety checklists',
        'Change order tracking and e-signatures',
        'Progress billing and invoice validation',
        'Incident reporting and insurance compliance',
      ],
    },
    {
      title: 'Closeout & Handover',
      items: [
        'AI-driven document archival',
        'Warranty and maintenance documentation',
        'Performance report automation',
        'Regulatory audit preparation',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-orange-600" />
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">
                  SpaceSign for Construction
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                  AI Agreement Platform
                </span>{' '}
                 for Construction | SpaceSign
              </h1>

              <p className="text-base text-gray-600 leading-relaxed max-w-xl mb-3">
                AI-powered contract management for construction digitizes how architecture, engineering, and construction teams create, review, approve, and sign project documents. It replaces paper-based change orders, submittals, and contracts with automated workflows that reduce delays, prevent document errors, and ensure compliance from bid to closeout.
              </p>
              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                SPACESIGN digitizes contracts, speeds approvals, and ensures compliance across
                architecture, engineering, and construction workflows—from bid to project closeout.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-orange-700 hover:to-red-600 hover:shadow-lg"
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
                  src="/images/construction.png"
                  alt="AI-powered contract automation for construction"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-600">AI-ENHANCED FEATURES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Enhance Modern Workflows,{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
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
                  className="cursor-pointer rounded-xl border border-orange-200 bg-white p-6 shadow-md transition-all hover:border-orange-300 hover:shadow-lg"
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
              How Construction Teams Use{' '}
              <span className="bg-gradient-to-r from-orange-600 to-red-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Discover how AEC organizations accelerate operations with SpaceSign’s intelligent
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-orange-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Construction Industry Resources
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert insights on e-signatures, change orders, and construction technology
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Link href="/blog/legal-validity-esignatures-construction" className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-100">
                    <ShieldCheck className="h-8 w-8 text-amber-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      Legal Validity of E-Signatures in Construction
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Complete 2026 guide covering ESIGN Act, UETA, change orders, lien waivers, and state-specific regulations.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-semibold">
                      Read Article →
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>

            <Link href="/blog/automating-change-orders-construction" className="group">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-100">
                    <Clock className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      Automating Change Orders: Save 80% of Admin Time
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Cut change order approval from days to hours with automated workflows and AI-powered e-signatures.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-orange-600 font-semibold">
                      Read Article →
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={["real-estate","infrastructure","procurement"]} />
      <Integrations />
    </div>
  );
}
