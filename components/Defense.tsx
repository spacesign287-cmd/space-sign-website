'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  FileCheck,
  Brain,
  Radar,
  Lock,
  CheckCircle,
  Sparkles,
  Zap,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function Defense() {
  const aiFeatures = [
    {
      icon: Shield,
      title: 'End-to-End Secure Document Signing',
      description:
        'Military-grade encryption and AI verification safeguard classified documents, ensuring zero data leakage.',
      color: 'from-slate-800 to-blue-900',
    },
    {
      icon: Brain,
      title: 'AI Threat Detection in Workflows',
      description:
        'AI monitors document flow for anomalies, unauthorized access, and potential cyber threats in real time.',
      color: 'from-blue-700 to-slate-900',
    },
    {
      icon: Lock,
      title: 'Access Control & Clearance Automation',
      description:
        'Smart access systems ensure only authorized personnel can view, sign, or approve defense-related files.',
      color: 'from-gray-700 to-blue-700',
    },
    {
      icon: Zap,
      title: 'Intelligent Mission Workflow Automation',
      description:
        'Streamline approvals, maintenance logs, and procurement with AI-driven routing and decision automation.',
      color: 'from-blue-900 to-slate-800',
    },
  ];

  const aiInAction = [
    {
      title: 'Secure Operations & Mission Docs',
      items: [
        'AI verifies classified clearance levels before access',
        'Smart routing for operational directives and mission plans',
        'Digital signature verification for field orders',
        'Automatic tracking of document revisions and security logs',
      ],
    },
    {
      title: 'Procurement & Defense Logistics',
      items: [
        'AI-driven audit trails for vendor approvals',
        'Automated workflow for RFPs, RFQs, and tenders',
        'Real-time visibility across supply chains',
        'Smart alerts for compliance and procurement deadlines',
      ],
    },
    {
      title: 'Compliance & Intelligence',
      items: [
        'AI scans documents for sensitive data exposure',
        'Automated NDA and compliance verification',
        'Secure archival with immutable blockchain records',
        'Defense-grade policy enforcement powered by AI',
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
                <Radar className="h-4 w-4 text-blue-800" />
                <span className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                  SpaceSign for Defense
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                  Secure eSign & AI Automation
                </span>{' '}
                for Defense Operations
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Protect, automate, and accelerate defense documentation with SpaceSign’s
                AI-powered platform — designed for security, precision, and compliance.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-900 to-slate-700 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-950 hover:to-slate-800 hover:shadow-lg"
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
                  src="/images/defense.png"
                  alt="AI-powered secure document management for defense"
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
              <Brain className="h-4 w-4 text-blue-800" />
              <span className="text-sm font-semibold text-blue-800">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Strengthen National Security with{' '}
              <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                AI Intelligence
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate and secure defense documentation while maintaining full control
              over classified data and operational integrity.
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
              <span className="bg-gradient-to-r from-blue-900 to-slate-700 bg-clip-text text-transparent">
                Across Defense Systems
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign enhances security, precision, and collaboration across defense organizations.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-blue-800" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={["government","legal","it-operations"]} />
      <Integrations />
    </div>
  );
}
