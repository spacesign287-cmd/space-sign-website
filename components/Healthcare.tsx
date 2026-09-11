'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Hospital,
  Brain,
  FileCheck,
  Zap,
  CheckCircle,
  Sparkles,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import IndustryFAQ from './IndustryFAQ';

export default function Healthcare() {
  const coreBenefits = [
    {
      icon: Heart,
      title: 'Enhance Patient Satisfaction',
      description:
        'Every touchpoint with patients strengthens trust. Provide a secure, mobile-optimized digital experience that modern patients demand.',
      color: 'from-teal-600 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Optimize Administrative Workflows',
      description:
        'Empower your staff to work more productively and minimize costs by automating patient registration, authorizations, and back-office agreements.',
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: FileCheck,
      title: 'Integrate and Automate EHR Processes',
      description:
        'Connect SpaceSign to your EHR to synchronize patient records and operational workflows—eliminating manual interventions.',
      color: 'from-cyan-600 to-blue-700',
    },
  ];

  const healthcareUseCases = [
    {
      title: 'Patient Registration and Authorizations',
      items: [
        'Convert patient documents into guided digital forms',
        'Auto-populate forms using prior patient data',
        'Enable completion via email, text, or portal access',
        'Ensure accessibility compliance and accuracy',
      ],
    },
    {
      title: 'Recruitment and Staff Integration',
      items: [
        'Accelerate hiring with digital onboarding agreements',
        'Automate credentialing and documentation verification',
        'Enable remote and secure signing processes',
        'Centralize HR workflows digitally',
      ],
    },
    {
      title: 'Regulatory Adherence: HIPAA, BAAs & CMS',
      items: [
        'Ensure tamper-evident audit trails for every signature',
        'Digitally enforce HIPAA, BAA, and CMS compliance',
        'Maintain accessible records for audits',
        'Minimize human error in sensitive compliance processes',
      ],
    },
    {
      title: 'Clinical Research',
      items: [
        'Maintain FDA 21 CFR Part 11 compliant records',
        'Digitally track consent forms and approvals',
        'Provide accessible documentation for audits',
        'Simplify regulatory workflows with eSign',
      ],
    },
    {
      title: 'Intelligent Workflows',
      items: [
        'Automate physician documentation and CME materials',
        'Digitize resident onboarding and internal forms',
        'Return valuable time to clinicians for patient care',
        'Enable seamless collaboration between departments',
      ],
    },
    {
      title: 'BAAs and Acquisitions',
      items: [
        'Digitize BAAs, contracts, and physician agreements',
        'Extract insights from contracts using AI',
        'Accelerate negotiations and reduce risk',
        'Automate approval workflows securely',
      ],
    },
    {
      title: 'Virtual Patient Access',
      items: [
        'Integrate with EHR for remote document collection',
        'Enable patients to sign intake forms digitally anywhere',
        'Eliminate clipboard paperwork upon arrival',
        'Auto-sync signed documents to patient EHR files',
      ],
    },
    {
      title: 'Auto-Populated Patient Documentation',
      items: [
        'Pre-fill forms with demographics, coverage, and allergies',
        'Reduce repetitive data entry for patients',
        'Simplify template creation for staff',
        'Improve documentation accuracy and speed',
      ],
    },
    {
      title: 'Innovative Care Approaches',
      items: [
        'Support bedside or remote digital signatures',
        'Facilitate virtual consultations and authorizations',
        'Reach underserved or remote patients easily',
        'Engage digitally-native Gen Z patients effectively',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* ================= HERO SECTION ================= */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5">
                <Hospital className="h-4 w-4 text-teal-700" />
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wide">
                  SpaceSign for Healthcare
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                  Transform Patient Care
                </span>{' '}
                Throughout the Healthcare Journey
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Prioritize patients and achieve sustainable growth with SpaceSign.  
                Maximize EHR efficiency, enhance coordination, and expand access with  
                AI-powered analytics, intelligent workflows, APIs, and seamless integrations.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-teal-700 hover:to-blue-700 hover:shadow-lg"
                >
                  Get Started Free
                  <Sparkles className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/healthcare.png"
                  alt="AI healthcare digital workflow"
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

      {/* ================= BENEFITS ================= */}
      <section className="py-10 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl mb-3">
              Expedite{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Healthcare Operations
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Improve patient experience and optimize administrative workflows across your healthcare ecosystem.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {coreBenefits.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl border border-teal-200 bg-white p-6 shadow-md hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HEALTHCARE USE CASES ================= */}
      <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              SpaceSign Throughout the{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Healthcare Ecosystem
              </span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              SpaceSign empowers healthcare organizations to optimize operations, digitize documentation, and expand care access securely.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {healthcareUseCases.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EHR CONNECTIVITY ================= */}
      <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-3 flex justify-center items-center gap-2">
            💻 SpaceSign EHR Connectivity
          </h3>
          <p className="text-gray-600 max-w-3xl mx-auto mb-6">
            Transform your patient and staff experience by implementing digital intake workflows 
            for both remote and in-clinic visitors. Automatically transmit patient forms from the EHR to 
            patients via SMS or email, collect eSignatures, and sync them back to patient records — 
            all without manual effort.
          </p>
        </div>
      </section>

      <IndustryFAQ industry="Healthcare" />
      <RelatedIndustries relatedSlugs={["life-sciences","insurance","legal"]} />
      <Integrations />
    </div>
  );
}
