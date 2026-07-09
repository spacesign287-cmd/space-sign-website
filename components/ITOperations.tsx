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

export default function ITOperations() {
  const aiFeatures = [
    {
      icon: FileText,
      title: 'AI-Driven Service Agreements',
      description:
        'Generate, review, and route IT service contracts with AI—reducing manual drafting and administrative effort by up to 80%.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: ShieldCheck,
      title: 'Compliance and Data Security',
      description:
        'Ensure all agreements comply with IT standards and regulations with AI-powered audit trails and version control.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: Clock,
      title: 'Accelerated Procurement',
      description:
        'Streamline vendor onboarding and contract approvals, accelerating IT project timelines and reducing delays.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Layers,
      title: 'Seamless IT Collaboration',
      description:
        'Unify IT teams, vendors, and stakeholders in a single secure platform for efficient collaboration and data transparency.',
      color: 'from-orange-500 to-red-500',
    },
  ];

  const aiInAction = [
    {
      title: 'Vendor Management',
      items: [
        'AI-based vendor agreement generation',
        'Automated compliance and SLA monitoring',
        'Contract negotiation and digital signatures',
        'Real-time collaboration on service documents',
      ],
    },
    {
      title: 'Project Execution',
      items: [
        'IT project contracts and milestone tracking',
        'Change request processing and approvals',
        'Invoice validation and payment automation',
        'Security audit and compliance reporting',
      ],
    },
    {
      title: 'Maintenance & Support',
      items: [
        'AI-driven support agreement renewal',
        'Incident response and documentation',
        'Performance report automation',
        'Regulatory compliance preparation',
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
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5">
                <Briefcase className="h-4 w-4 text-green-600" />
                <span className="text-xs font-bold text-green-600 uppercase tracking-wide">
                  SpaceSign for IT/Operations
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
                  Smart Contracts
                </span>{' '}
                for IT Operations | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                SPACESIGN digitizes IT contracts, speeds vendor management, and ensures compliance across
                IT workflows—from procurement to maintenance.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-green-600 to-teal-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-green-700 hover:to-teal-600 hover:shadow-lg"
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
                  src="/images/it-operations.png"
                  alt="AI-powered service agreement automation for IT operations"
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
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-1.5">
              <ClipboardList className="h-4 w-4 text-green-600" />
              <span className="text-sm font-semibold text-green-600">AI-ENHANCED FEATURES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Enhance Modern Workflows,{' '}
              <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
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
                  className="cursor-pointer rounded-xl border border-green-200 bg-white p-6 shadow-md transition-all hover:border-green-300 hover:shadow-lg"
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
              How IT Teams Use{' '}
              <span className="bg-gradient-to-r from-green-600 to-teal-500 bg-clip-text text-transparent">
                SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Discover how IT organizations accelerate operations with SpaceSign’s intelligent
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-green-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <RelatedIndustries relatedSlugs={["procurement","legal","accounting-and-tax"]} />
      <Integrations />

    </div>
  );
}