'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Server,
  Lock,
  UserCheck,
  DatabaseBackup,
  Award,
  ArrowRight,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import WorldDataMap from '@/components/WorldDataMap';

export default function Security(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 pt-24 pb-20 text-white">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
              <Shield className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Trust & Compliance Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Security at Space Sign
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We design security into every layer of our signature and document intelligence platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DATA RESIDENCY & CONFIDENTIALITY */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold leading-tight sm:text-3xl">
            <span className="text-blue-600 dark:text-blue-400">Safeguarding Your Data,</span>
            <br />
            <span className="text-gray-900 dark:text-gray-100">Ensuring Confidentiality</span>
          </h2>

          <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
            {/* Local Data Servers */}
            <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900/60">
              <h3 className="text-center text-xl font-semibold text-gray-900 dark:text-gray-100 sm:text-2xl">
                Local Data Servers
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                Customer data is locally hosted in Saudi Arabia, UAE, United States of America,
                Singapore &amp; India.
              </p>
              <div className="mt-6 flex flex-1 items-center">
                <WorldDataMap />
              </div>
            </div>

            {/* Supporting capabilities */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900/60">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 sm:text-2xl">
                  On-premise Setup
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Take control of your data with enterprise on-premise setup ensuring your data
                  stays only on your network.
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900/60">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 sm:text-2xl">
                  PII Tokenization
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Send messages and conduct surveys without sharing personal data &amp; enable
                  secure sharing across organization with token access.
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-gray-800 dark:bg-gray-900/60">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 sm:text-2xl">
                  24/7 Local Support
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  Get 24/7 localised support for any platform related queries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE SECURITY SECTIONS */}
      <section className="py-20">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-8 md:grid-cols-2">
            
            {/* 1. Infrastructure */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 mb-4">
                  <Server className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Infrastructure</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Engineering): Confirm cloud provider, hosting region(s) */}
                  We are finalizing detailed infrastructure documentation. Contact our team for current details.
                </p>
              </div>
            </div>

            {/* 2. Encryption */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 mb-4">
                  <Lock className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Encryption</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Engineering): Confirm encryption at rest standard, TLS version for encryption in transit */}
                  We are finalizing detailed infrastructure documentation. Contact our team for current details.
                </p>
              </div>
            </div>

            {/* 3. Account Security */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 mb-4">
                  <UserCheck className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Account Security</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Engineering): Confirm MFA/2FA availability */}
                  We are finalizing detailed infrastructure documentation. Contact our team for current details.
                </p>
              </div>
            </div>

            {/* 4. Backups & Disaster Recovery */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 mb-4">
                  <DatabaseBackup className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Backups & Disaster Recovery</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Engineering): Confirm backup frequency, DR plan existence */}
                  We are finalizing detailed infrastructure documentation. Contact our team for current details.
                </p>
              </div>
            </div>

          </div>

          {/* CERTIFICATION BADGES PLACEHOLDER */}
          <div className="mt-16 text-center">
            {/* TODO: Add real certification badges here once verified */}
            <div className="inline-flex items-center gap-2 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
              <Award className="h-4 w-4 text-gray-400" />
              <span>Factual certifications verification pending engineering audit completion.</span>
            </div>
          </div>

        </div>
      </section>

      {/* CROSS-LINKS SECTION */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900/30 border-t border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Trust Documentation
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Source Attribution
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/compliance" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Compliance Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/audit-trail-explained" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Audit Trail Explained
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/ai-trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                AI Claims & Trust
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/ai-systems-reference" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                AI Systems Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/contract-template-library" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors col-span-1 sm:col-span-2">
                Contract Template Library
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FAQSection
        id="security"
        title="Security FAQ"
        subtitle="Common questions about SpaceSign's security practices and infrastructure."
        className="bg-white "
        faqs={[
          {
            question: 'How does SpaceSign protect my documents?',
            answer:
              'SpaceSign uses end-to-end encryption for all documents in transit and at rest. Signed documents include tamper-evident seals, and all platform access is logged in immutable audit trails.',
          },
          {
            question: 'What compliance standards does SpaceSign meet?',
            answer:
              'SpaceSign is designed to comply with SOC 2, HIPAA, eIDAS, ESIGN Act, and UETA requirements. Contact our team for detailed compliance documentation and SOC 2 reports under NDA.',
          },
          {
            question: 'Does SpaceSign use multi-factor authentication (MFA)?',
            answer:
              'Yes, SpaceSign supports multi-factor authentication for account security. Contact our team for details on available authentication methods and enterprise SSO options.',
          },
          {
            question: 'How are backups and disaster recovery handled?',
            answer:
              'SpaceSign maintains automated backup systems and disaster recovery procedures. For detailed information about backup frequency and recovery time objectives, contact our engineering team.',
          },
          {
            question: 'Can I request a security audit or SOC 2 report?',
            answer:
              'Yes. Contact us to request detailed security documentation, SOC 2 reports, and architectural specifications. Enterprise customers can request these under NDA.',
          },
          {
            question: 'Is my data used to train AI models?',
            answer:
              'No. SpaceSign does not use customer document data to train AI models. Your contracts and signed documents remain confidential and are not used for model training purposes.',
          },
        ]}
      />

      {/* CTA SECTION */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Need Procurement Verification?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Contact us to request detailed security documents, SOC 2 reports, and architectural specifications under NDA.
          </p>
          <Link
            href="/request-a-demo"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-semibold text-white hover:scale-102 transition-transform shadow-lg"
          >
            Request Security Documentation
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
