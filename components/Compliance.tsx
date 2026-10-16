'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Scale,
  FileBadge,
  Globe,
  Activity,
  Award,
  ArrowRight,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

export default function Compliance(): React.JSX.Element {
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
              <ShieldCheck className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Trust & Compliance Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Compliance at Space Sign
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We align our product and operations with global standards for legal validity, compliance, and privacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CORE COMPLIANCE SECTIONS */}
      <section className="py-20">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <h2 className="sr-only">Compliance Standards & Certifications</h2>
          
          <div className="grid gap-8 md:grid-cols-2">
            
            {/* 1. E-signature law compliance */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between md:col-span-2">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 mb-4">
                  <Scale className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">E-Signature Law Compliance</h3>
                <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  Space Sign is designed to be compliant with major global e-signature laws and regulations, including ESIGN Act, UETA, and eIDAS, ensuring the legal validity and enforceability of your signed documents.
                </p>
              </div>
            </div>

            {/* 2. Security certifications */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 mb-4">
                  <FileBadge className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Security Certifications</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Product/Legal): Confirm SOC 2 status (certified/in-progress/not started) and ISO 27001 status before publishing any badge or claim */}
                  Information on our security certifications is being finalized for publication. Contact our team for current status.
                </p>
              </div>
            </div>

            {/* 3. Data protection (GDPR) */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 mb-4">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Data Protection (GDPR)</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Legal): Confirm GDPR compliance status and what it means concretely for Space Sign */}
                  Information on our security certifications is being finalized for publication. Contact our team for current status.
                </p>
              </div>
            </div>

            {/* 4. Healthcare compliance (HIPAA) */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between md:col-span-2">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 mb-4">
                  <Activity className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold mb-3">Healthcare Compliance (HIPAA)</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {/* TODO(Product/Legal): Confirm HIPAA claim accuracy — this is currently claimed elsewhere (DocuSignComparison.tsx) and needs verification */}
                  Information on our security certifications is being finalized for publication. Contact our team for current status.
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
          <div className="rounded-3xl border border-gray-200 dark:border-gray-855 bg-white dark:bg-gray-900 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Trust Documentation
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/compliance/eidas-vs-esign-vs-ueta" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                eIDAS vs ESIGN vs UETA — Validity by Country
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/how/upload-sign-analyze" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                How to Upload, Sign & Analyze (PDF)
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Source Attribution
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/security" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Security Reference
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
      <section className="py-16 bg-gray-50 dark:bg-gray-900/30">
        <div className="container mx-auto max-w-4xl px-4">
          <h2 className="text-3xl font-extrabold mb-8 text-center">Compliance FAQs</h2>
          <div className="space-y-4">
            {[
              { q: 'Is SpaceSign compliant with ESIGN and UETA?', a: 'Yes. SpaceSign is designed to comply with the ESIGN Act and UETA, ensuring electronic signatures are legally valid and enforceable across all US states.' },
              { q: 'Does SpaceSign comply with eIDAS?', a: 'Yes. SpaceSign meets eIDAS requirements for electronic signatures in the European Union, supporting both standard and advanced electronic signatures.' },
              { q: 'What encryption does SpaceSign use?', a: 'SpaceSign uses AES-256 encryption for data at rest and TLS 1.3 for data in transit, with tamper-evident audit trails for all document operations.' },
              { q: 'Is SpaceSign HIPAA compliant?', a: 'SpaceSign is designed to support HIPAA compliance for healthcare organizations. Contact our team for current certification status and BAA availability.' },
            ].map((faq) => (
              <details key={faq.q} className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm">
                <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">{faq.q}</summary>
                <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4">View Our Security Framework</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Interested in the technical systems supporting our platform? Learn about our encryption standards, hosting borders, and infrastructure controls.
          </p>
          <Link
            href="/security"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-semibold text-white hover:scale-102 transition-transform shadow-lg"
          >
            Review Security Controls
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
