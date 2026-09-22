'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileText,
  Send,
  Eye,
  PenTool,
  CheckCircle,
  Database,
  ArrowRight,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

const timelineSteps = [
  {
    icon: Send,
    title: 'Document Sent',
    description: 'The sender initiates the request, and the system delivers secure sign links to recipients.',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
  },
  {
    icon: Eye,
    title: 'Opened & Viewed',
    description: 'The recipient accesses the document link, triggering verification checks and display rendering.',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
  },
  {
    icon: PenTool,
    title: 'Signed',
    description: 'The recipient places their signature credentials and confirms compliance verification.',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
  },
  {
    icon: CheckCircle,
    title: 'Completed',
    description: 'All parties sign, generating the final tamper-evident PDF along with the audit certificate.',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
];

export default function AuditTrailExplained(): React.JSX.Element {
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
              <Database className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Trust & Compliance Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Space Sign Audit Trail
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Every document signed on Space Sign generates a legally binding audit trail mapping core transaction events.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TIMELINE VISUAL SECTION */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Lifecycle of a Signed Document
            </h2>
            <p className="text-lg text-gray-655 dark:text-gray-400 mt-2">
              Visual overview of the generic transaction lifecycle tracked for legally binding signatures.
            </p>
          </div>

          {/* Timeline UI Chain */}
          <div className="relative border-l-2 border-purple-100 dark:border-purple-950 ml-4 md:ml-32 space-y-12">
            {timelineSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="relative pl-8 sm:pl-10">
                  
                  {/* Step Icon Indicator */}
                  <div className={`absolute -left-[21px] top-1 flex h-10 w-10 items-center justify-center rounded-full ${step.bgColor} ${step.color} border-4 border-white dark:border-gray-950 shadow-sm`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>

                  {/* Left-side Step Label for Desktop */}
                  <div className="hidden md:block absolute -left-32 top-2 text-right w-24 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Step {idx + 1}
                  </div>

                  {/* Step Card */}
                  <div className="rounded-2xl border border-gray-150 dark:border-gray-850 p-6 bg-white/60 dark:bg-gray-900/60 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHATS CAPTURED SECTION */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/40 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 shrink-0">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  What's Captured in the Trail
                </h2>
                <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  {/* TODO(Engineering): Confirm exact data points captured (IP address? Timestamp precision? Signer identity verification method? Document hash/tamper-evidence?) */}
                  Detailed documentation of what our audit trail captures is being finalized. Contact our team for current details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CROSS-LINKS SECTION */}
      <section className="py-12 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-850 bg-gray-50/50 dark:bg-gray-900/30 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Trust Documentation
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Source Attribution
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/security" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Security Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/compliance" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Compliance Reference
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

      {/* CTA SECTION */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/10">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4">See Space Sign in Action</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Want to see how document tracking, sign parameters, and compliance logs generate in real-time?
          </p>
          <Link
            href="/request-a-demo"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-semibold text-white hover:scale-102 transition-transform shadow-lg"
          >
            Request a Live Demo
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
