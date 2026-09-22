'use client';

// TODO(Legal): Real contract templates needed. These must be drafted 
// or reviewed by qualified legal counsel before publishing — do not 
// auto-generate template legal language.

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FileText,
  Search,
  AlertCircle,
  ArrowRight,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

const mockTemplateCategories = ['All', 'NDA', 'Employment', 'Sales', 'Services'];

const mockTemplates = [
  {
    title: 'Mutual Non-Disclosure Agreement (NDA)',
    category: 'NDA',
    description: 'Standard agreement to protect proprietary information shared between two parties.',
    href: '/blog/why-open-source-e-signatures-matter',
  },
  {
    title: 'General Services Agreement',
    category: 'Services',
    description: 'Contract defining terms, scopes of work, and payments for professional service providers.',
    href: '/blog/workflow-automation-templates',
  },
  {
    title: 'Employment Offer Letter',
    category: 'Employment',
    description: 'Formal document outlining job positions, compensation, and onboarding terms.',
    href: '/blog/workflow-automation-templates',
  },
  {
    title: 'Sales Contract / Bill of Sale',
    category: 'Sales',
    description: 'Agreement specifying terms for transfer of ownership of goods or products.',
    href: '/blog/legal-validity-esignatures-construction',
  },
  {
    title: 'Independent Contractor Agreement',
    category: 'Employment',
    description: 'Contract defining terms for hiring freelance or contract-based workers.',
    href: '/blog/workflow-automation-templates',
  },
  {
    title: 'Software Licensing Agreement',
    category: 'Services',
    description: 'Legal terms mapping user rights and distribution rules for digital tools.',
    href: '/blog/api-integration-best-practices',
  },
];

export default function ContractTemplateLibrary(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTemplates = mockTemplates.filter((temp) => {
    const matchesCategory = activeCategory === 'All' || temp.category === activeCategory;
    const matchesSearch = temp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          temp.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
              <FileText className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Trust & Compliance Hub</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Contract Template Library
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Standard contract templates ready for e-signatures and AI analysis.
            </p>
          </motion.div>
        </div>
      </section>

      {/* TEMPLATE FILTER & SEARCH MOCKUP GRID */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          
          {/* Controls row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {mockTemplateCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-purple-650 text-white shadow-md shadow-purple-550/20'
                      : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-450 pointer-events-none" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-250 dark:border-gray-800 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-600 text-sm transition-all"
              />
            </div>

          </div>

          {/* Templates Grid Mockup */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((temp, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-gray-200 dark:border-gray-880 bg-white/60 dark:bg-gray-900/60 p-6 flex flex-col justify-between shadow-sm overflow-hidden"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                    {temp.category}
                  </span>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 leading-snug">
                    {temp.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {temp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-gray-855 flex justify-between items-center">
                  <span className="text-[10px] font-semibold text-gray-400">PDF Format</span>
                  <Link
                    href={temp.href}
                    className="flex items-center gap-1.5 text-xs font-bold text-purple-650 hover:text-purple-800 transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                    Read Guide
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* RELATED GUIDES SECTION */}
      <section className="py-12 bg-white dark:bg-gray-950 pb-0">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-855 bg-gray-50/50 dark:bg-gray-900/30 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BookOpen className="h-4 w-4 text-purple-600" />
              Related Guides
            </h4>
            <div className="grid gap-3 md:grid-cols-3">
              <Link href="/blog/workflow-automation-templates" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                10 E-Signature Workflow Templates
                <ChevronRight className="h-4 w-4 shrink-0 ml-2" />
              </Link>
              <Link href="/blog/legal-validity-esignatures-construction" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Legal Validity of E-Signatures in Construction
                <ChevronRight className="h-4 w-4 shrink-0 ml-2" />
              </Link>
              <Link href="/blog/eidas-esign-compliance-2026" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                eIDAS & ESIGN Compliance in 2026
                <ChevronRight className="h-4 w-4 shrink-0 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CROSS-LINKS SECTION */}
      <section className="py-12 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-855 bg-gray-50/50 dark:bg-gray-900/30 p-6 sm:p-8 shadow-sm">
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
              <Link href="/audit-trail-explained" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Audit Trail Explained
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/ai-trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                AI Claims & Trust
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/ai-systems-reference" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors col-span-1 sm:col-span-2">
                AI Systems Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/10">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Request Early Access</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Submit a query to request custom templates, check onboarding frameworks, or schedule a preview.
          </p>
          <Link
            href="/request-a-demo"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 font-semibold text-white hover:scale-102 transition-transform shadow-lg"
          >
            Get Early Access
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
