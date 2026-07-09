'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Hotel,
  Shield,
  FileCheck,
  Brain,
  Zap,
  CheckCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Hospitality() {
  const aiFeatures = [
    {
      icon: Users,
      title: 'Smart Guest Onboarding',
      description:
        'AI simplifies guest registration, identity verification, and form signing for a seamless check-in experience.',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Brain,
      title: 'AI-Powered Operations Management',
      description:
        'Automate booking confirmations, agreements, and service approvals across multiple departments in real time.',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: Shield,
      title: 'Secure Vendor & HR Documentation',
      description:
        'Digitally manage staff contracts, vendor agreements, and compliance forms with full data security.',
      color: 'from-yellow-600 to-orange-600',
    },
    {
      icon: Zap,
      title: 'Workflow Automation for Hospitality',
      description:
        'Route approvals for procurement, maintenance, and guest requests automatically with AI-driven efficiency.',
      color: 'from-orange-600 to-yellow-500',
    },
  ];

  const aiInAction = [
    {
      title: 'Guest Services & Operations',
      items: [
        'AI validates guest forms and identification instantly',
        'Automated room booking and consent form management',
        'Instant eSign for check-in, spa, or tour bookings',
        'AI-driven insights on guest document trends',
      ],
    },
    {
      title: 'Staff & Vendor Management',
      items: [
        'Automated onboarding workflows for new staff',
        'Smart document routing for HR approvals',
        'Digital contract management for vendors and partners',
        'AI reminders for renewals and compliance certifications',
      ],
    },
    {
      title: 'Compliance & Administration',
      items: [
        'AI checks safety and hygiene documentation',
        'Centralized repository for all licenses and permits',
        'Smart alerts for upcoming inspections or renewals',
        'Full audit trails for legal and operational compliance',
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
                <Hotel className="h-4 w-4 text-amber-700" />
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wide">
                  SpaceSign for Hospitality
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  AI eSign & Workflow Automation
                </span>{' '}
                for Hospitality
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Digitize guest services, automate back-office operations, and ensure
                compliance across all departments with SpaceSign’s AI-powered document management platform.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-700 hover:to-orange-700 hover:shadow-lg"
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
                  src="/images/hospitality.png"
                  alt="AI document signing for hospitality industry"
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
              Enhance Hospitality Efficiency with{' '}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate guest services, manage staff workflows, and streamline compliance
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
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Across Hospitality Operations
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Discover how SpaceSign helps hotels and resorts deliver seamless, paperless experiences for staff and guests alike.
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

      <RelatedIndustries relatedSlugs={["real-estate","transportation","nonprofit"]} />
      <Integrations />
    </div>
  );
}
