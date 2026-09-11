'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Building2,
  FileCheck,
  Shield,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
  KeyRound,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import IndustryFAQ from './IndustryFAQ';

export default function RealEstate() {
  const aiFeatures = [
    {
      icon: Building2,
      title: 'Smart Contract Automation',
      description:
        'AI auto-generates property agreements and lease documents, reducing drafting time by 80%.',
      color: 'from-amber-500 to-amber-600',
    },
    {
      icon: Brain,
      title: 'AI-Powered Document Verification',
      description:
        'Detects mismatched property details and missing clauses, ensuring every contract meets legal standards.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Compliance & Data Security',
      description:
        'Ensure RERA compliance, track eSign trails, and protect sensitive buyer/seller data with AI-driven encryption.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Zap,
      title: 'Automated Deal Workflow',
      description:
        'Automatically route sale, rent, and agreement documents to agents, clients, and legal teams for fast approvals.',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Property Sales & Leasing',
      items: [
        'Auto-generate agreements with AI templates',
        'Instant client eSign and approval notifications',
        'Smart compliance and clause checks',
        'AI suggests missing legal sections before signing',
      ],
    },
    {
      title: 'Agent & Broker Workflows',
      items: [
        'Centralized dashboard for document tracking',
        'AI verifies ID and proof documents instantly',
        'Digital signatures streamline client onboarding',
        'Automated reminders for renewals and deadlines',
      ],
    },
    {
      title: 'Corporate & Legal Operations',
      items: [
        'AI organizes property contracts by project and client',
        'Auto-flag outdated or unsigned agreements',
        'Smart audit trails for every transaction',
        'Integrates seamlessly with CRMs and ERP systems',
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
                <KeyRound className="h-4 w-4 text-amber-600" />
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wide">
                  SpaceSign for Real Estate
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-amber-600 to-blue-600 bg-clip-text text-transparent">
                  Smart eSign & AI Automation
                </span>{' '}
                for Real Estate
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Close deals faster, simplify documentation, and ensure legal accuracy
                with SpaceSign’s AI-powered contract and eSign management system.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-amber-700 hover:to-blue-700 hover:shadow-lg"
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
                  src="/images/real-estate.png"
                  alt="AI document signing in real estate"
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
              <Brain className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-600">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Revolutionize Real Estate with{' '}
              <span className="bg-gradient-to-r from-amber-600 to-blue-600 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate contracts, streamline workflows, and enhance transparency with
              intelligent document processing.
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
              <span className="bg-gradient-to-r from-amber-600 to-blue-600 bg-clip-text text-transparent">
                Across Real Estate
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Explore how SpaceSign helps agents, firms, and clients close deals with ease.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-amber-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <IndustryFAQ industry="Real Estate" />
      <RelatedIndustries relatedSlugs={["construction","infrastructure","hospitality"]} />
      <Integrations />
    </div>
  );
}
