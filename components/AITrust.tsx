'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  HelpCircle,
  FileText,
  Search,
  MessageSquare,
  Sparkles,
  Award,
  ArrowRight,
  CheckCircle,
  Users,
  Database,
  BookOpen,
  ChevronRight,
} from 'lucide-react';

const currentCapabilities = [
  {
    icon: MessageSquare,
    title: 'Document Chat',
    description: 'Ask natural language questions about a contract to locate information or clarify details.',
  },
  {
    icon: FileText,
    title: 'AI Document Analysis',
    description: 'Automatic identification and classification of key information in uploaded contracts.',
  },
  {
    icon: ShieldAlert,
    title: 'Risk Flagging',
    description: 'AI highlights potential risks, unusual terms, and liability exposures within agreements.',
  },
  {
    icon: Sparkles,
    title: 'Clause Extraction',
    description: 'Automatically identifies and tags Confidentiality, Termination, Payment, Liability, Governing Law, and Force Majeure clauses.',
  },
  {
    icon: BookOpen,
    title: 'Executive Summaries',
    description: 'Produces condensed, readable summaries of lengthy and complex legal contracts.',
  },
  {
    icon: Search,
    title: 'AI Search',
    description: 'Enables semantic, natural-language search across your entire agreement repository, not just keyword matching.',
  },
];

const limitations = [
  'AI does not replace qualified legal counsel',
  'AI-generated summaries should be reviewed before relying on them',
  'Complex legal interpretation may require professional review',
  'AI may not identify every contractual risk',
  'Industry-specific regulations may require additional human assessment',
  'AI outputs depend on document quality and formatting',
  'Scanned or poor-quality documents may reduce extraction accuracy',
  'Customers should validate AI recommendations before executing legally binding agreements',
];

export default function AITrust(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      
      {/* SECTION 1: HERO */}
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
              <Award className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Security & Transparency First</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              How Space Sign's AI Works —<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                and How We Validate It
              </span>
            </h1>

            <p className="text-base text-gray-300/80 max-w-3xl mx-auto leading-relaxed mb-4">
              AI trust means understanding how an AI system makes decisions, how its outputs are validated, and where human oversight is required. At SpaceSign, our AI analyzes contracts, extracts clauses, detects risks, and answers document questions — but it is designed as an assistive tool that augments, not replaces, professional judgment.
            </p>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Transparency about what our AI does, how it's reviewed, and where it still needs human judgment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: WHAT OUR AI DOES TODAY */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What Our AI Does Today
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
              Our core AI capabilities helper features integrated directly into document signing.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {currentCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: ACCURACY & VALIDATION */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900/40">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-purple-200/80 dark:border-purple-900/40 bg-white dark:bg-gray-900 p-8 shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100/50 dark:bg-purple-950/20 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 shrink-0">
                <HelpCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Accuracy & Validation
                </h2>
                <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  We have not publicly published benchmark or validation statistics for our AI analysis. Accuracy testing is currently in progress and we do not yet publish quantitative performance metrics. We will update this page as soon as validated results are available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHERE HUMANS STAY IN THE LOOP */}
      <section className="py-16 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 mx-auto mb-6">
            <Users className="h-6 w-6" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Where Humans Stay in the Loop
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto font-medium">
            AI assists users by identifying clauses, generating summaries, and highlighting potential risks. Customers remain responsible for reviewing agreements before execution. Space Sign's AI does not automatically approve or finalize contracts.
          </p>
        </div>
      </section>

      {/* SECTION 5: KNOWN LIMITATIONS */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/30 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Known Limitations & Responsibilities
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
              Please review these boundaries to ensure correct use of Space Sign AI.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-850 p-6 sm:p-8 shadow-sm">
            <ul className="grid gap-4 sm:grid-cols-2">
              {limitations.map((limit, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle className="h-4.5 w-4.5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <span className="leading-normal">{limit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 6: DATA HANDLING FOR AI PROCESSING */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 shrink-0">
                <Database className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Data Handling for AI Processing
                </h2>
                <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                  We are currently finalizing and publishing detailed documentation on AI data handling, including model training policies, prompt retention, and deletion timelines. This section will be updated as that information becomes available. For specific data handling questions, contact our team directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED TRUST LINKS */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900/30 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Trust Documentation
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/security" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Security Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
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
              <Link href="/contract-template-library" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Contract Template Library
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA CARD */}
      <section className="pb-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">
                Procurement & Technical Verification
              </h3>
              <p className="text-base text-white/90 mb-6 max-w-xl mx-auto">
                Need technical or security documentation for procurement? View our AI Systems Reference for specifications.
              </p>
              <Link
                href="/ai-systems-reference"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 hover:scale-102 transition-transform shadow-md"
              >
                View AI Systems Reference
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
