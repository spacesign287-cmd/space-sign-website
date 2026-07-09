'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileSignature,
  Shield,
  Clock,
  Users,
  Sparkles,
  CheckCircle,
  FolderSearch,
  Briefcase,
} from 'lucide-react';
import Integrations from './Integrations';

export default function AccountingTax() {
  const aiFeatures = [
    {
      icon: Clock,
      title: 'Achieve Essential Velocity When Time Is Critical',
      description:
        'Transmit your tax and financial documents for digital signature, eliminating time-consuming tasks and complications. Complete document turnarounds faster so you can prioritize client deliverables.',
      color: 'from-indigo-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Fulfill Security and Regulatory Obligations',
      description:
        'SpaceSign complies with rigorous international security frameworks, offering strong authentication, detailed audit trails, and built-in identity verification to ensure total compliance.',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      icon: Users,
      title: 'Provide a Modern Client Experience',
      description:
        'Standardize your client intake and signing workflows to focus more on advisory and client relationships while reducing administrative overhead.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: FolderSearch,
      title: 'AI-Powered Search and Analytics',
      description:
        'Leverage intelligent automation and AI insights to track, organize, and enhance your accounting and tax documents effortlessly.',
      color: 'from-indigo-500 to-violet-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Client Engagement',
      items: [
        'Engagement agreements',
        'Business continuity contracts',
        'Non-disclosure agreements',
        'Fee schedules',
      ],
    },
    {
      title: 'Client Services',
      items: [
        'Closing reports',
        'Audit acknowledgements',
        'Authorization documents',
        'Business entity formation',
        'Billing and payment processing',
      ],
    },
    {
      title: 'Recruitment & Team Onboarding',
      items: [
        'Employment proposals',
        'Freelancer contracts',
        'Background verification authorization',
        'Tax documentation',
        'Policy acknowledgements',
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
                  SpaceSign for Accounting & Tax
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                  AI eSignature
                </span>{' '}
                for Accounting & Tax | SpaceSign
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Streamline accounting and tax workflows with SpaceSign. Send, sign, and manage
                documents securely with AI-powered automation, analytics, and full compliance.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-indigo-700 hover:to-blue-700 hover:shadow-lg"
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
                  src="/images/accounting.png"
                  alt="AI-powered document signing for accounting and tax professionals"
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
              <FileSignature className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-semibold text-indigo-600">
                AI-ENHANCED FEATURES
              </span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Enhance Modern Workflows,{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Securely
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Eliminate bottlenecks, ensure compliance, and enhance productivity through automation
              and AI analytics.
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
              How Accounting and Tax Firms{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Utilize SpaceSign
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              From client onboarding to compliance reporting, SpaceSign empowers professionals to
              automate and optimize every step.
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
      <RelatedIndustries relatedSlugs={["legal","it-operations","insurance"]} />
      <Integrations />
    </div>
  );
}
