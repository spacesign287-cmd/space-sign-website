'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Shield,
  Layers,
  Cpu,
  Lock,
  ArrowRight,
  FileText,
  Mail,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

export default function AISystemsReference(): React.JSX.Element {
  const sections = [
    { id: 'models-providers', name: 'Models & Providers', icon: Cpu },
    { id: 'security-compliance', name: 'Security & Compliance Boundary', icon: Shield },
    { id: 'data-isolation', name: 'Data Isolation & Retention', icon: Layers },
  ];

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
              <FileText className="h-4 w-4 text-cyan-400" />
              <span className="text-sm font-semibold text-white">Procurement & Specifications Reference</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
              AI Systems Reference
            </h1>

            <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Technical details and compliance boundaries for security reviewers and procurement teams.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DOCUMENT SECTION LAYOUT */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* STICKY SIDEBAR TABLE OF CONTENTS */}
            <aside className="lg:w-1/4 lg:sticky lg:top-28 h-fit">
              <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30 p-6">
                <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
                  Document Sections
                </h3>
                <nav className="space-y-1">
                  {sections.map((sec) => {
                    const Icon = sec.icon;
                    return (
                      <button
                        key={sec.id}
                        onClick={() => handleScroll(sec.id)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-950/20 hover:text-purple-700 dark:hover:text-purple-300 transition-all cursor-pointer"
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {sec.name}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* MAIN DOCUMENTATION CONTENT */}
            <div className="lg:w-3/4 space-y-12">
              
              {/* SECTION 1: Models & Providers */}
              <div
                id="models-providers"
                className="scroll-mt-28 rounded-3xl border border-gray-200 dark:border-gray-850 p-8 bg-white dark:bg-gray-900 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold">Models & Providers</h2>
                </div>
                <p className="text-gray-755 dark:text-gray-300 leading-relaxed font-medium">
                  Our AI model and infrastructure provider information is not yet publicly disclosed. For procurement or security review purposes, please contact our team directly to request this information under NDA or as part of a formal security review.
                </p>
              </div>

              {/* SECTION 2: Security & Compliance Boundary */}
              <div
                id="security-compliance"
                className="scroll-mt-28 rounded-3xl border border-gray-200 dark:border-gray-850 p-8 bg-white dark:bg-gray-900 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400">
                    <Shield className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold">Security & Compliance Boundary</h2>
                </div>
                <p className="text-gray-755 dark:text-gray-300 leading-relaxed font-medium">
                  Details on whether AI processing falls within our SOC 2 / eIDAS compliance boundary, and whether any subprocessors are involved, are being finalized for publication. Contact our team for current status ahead of a procurement decision.
                </p>
              </div>

              {/* SECTION 3: Data Isolation & Retention */}
              <div
                id="data-isolation"
                className="scroll-mt-28 rounded-3xl border border-gray-200 dark:border-gray-850 p-8 bg-white dark:bg-gray-900 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h2 className="text-2xl font-bold">Data Isolation & Retention</h2>
                </div>
                <p className="text-gray-755 dark:text-gray-300 leading-relaxed font-medium">
                  Information on multi-tenant data isolation, encryption key management, and AI-specific retention/deletion timelines is being prepared for publication. Contact our team directly for current details.
                </p>
              </div>

              {/* SECTION 4: CTA BLOCK */}
              <div className="rounded-3xl border border-purple-200/80 dark:border-purple-900/40 bg-purple-50/20 dark:bg-purple-950/10 p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 mx-auto mb-4">
                  <Lock className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Request Security Documentation
                </h3>
                <p className="text-sm text-gray-650 dark:text-gray-400 max-w-xl mx-auto mb-6">
                  Ready to proceed with a procurement review? Contact us to receive full system details under NDA.
                </p>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-102 transition-all shadow-md hover:shadow-lg"
                >
                  <Mail className="h-4 w-4" />
                  Request Security Verification
                </Link>
              </div>

              {/* RELATED TRUST LINKS */}
              <div className="rounded-3xl border border-gray-250 dark:border-gray-850 bg-gray-50/50 dark:bg-gray-900/30 p-6 sm:p-8 shadow-sm">
                <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-purple-600" />
                  Related Trust Documentation
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Link href="/security" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                    Security Reference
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
                  <Link href="/contract-template-library" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                    Contract Template Library
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
