'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FileText,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Loader2,
  Lock,
} from 'lucide-react';

const pendingTemplates = [
  {
    title: 'Basic Service Agreement',
    status: 'TEMPLATE PENDING',
    description: 'General contract template detailing services, payments, and schedules.',
  },
  {
    title: 'Mutual NDA',
    status: 'TEMPLATE PENDING',
    description: 'Non-disclosure agreement ensuring mutual confidentiality for shared details.',
  },
  {
    title: 'Vendor Agreement',
    status: 'TEMPLATE PENDING',
    description: 'Contract outline governing supplier provisions and operations guidelines.',
  },
  {
    title: 'Employment Offer Letter',
    status: 'TEMPLATE PENDING',
    description: 'Standard document specifying candidate offers, compensation, and titles.',
  },
  {
    title: 'Independent Contractor Agreement',
    category: 'Employment',
    status: 'TEMPLATE PENDING',
    description: 'Agreement for freelance or temporary consultant hires.',
  },
];

export default function ContractStarterKit(): React.JSX.Element {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [botField, setBotField] = useState(''); // Honeypot spam protection field
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Client-side validations
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/template-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, botField }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Something went wrong');
      }

      // Success redirect
      router.push('/contract-starter-kit/thank-you');
    } catch (err: any) {
      setError(err.message || 'Submission failed. Please try again.');
      setLoading(false);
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
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 mb-6">
              <FileText className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">Pre-Launch Early Access</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Get the Contract Starter Kit
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              A free pack of contract templates to help you get agreements moving faster.
            </p>

            <button
              onClick={handleScrollToForm}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-102 transition-transform shadow-lg cursor-pointer"
            >
              Get Early Access
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* WHATS INCLUDED SECTION */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              What's Included
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
              Review the templates currently undergoing legal preparation.
            </p>
          </div>

          {/* TODO(Legal): */}
          {/* Replace placeholder templates after legal review. */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pendingTemplates.map((temp) => (
              <div
                key={temp.title}
                className="relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 p-6 flex flex-col justify-between shadow-sm overflow-hidden"
              >
                {/* Pending Status Badge */}
                <div className="absolute top-3 right-3 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wider border border-amber-200/50 dark:border-amber-900/40">
                  {temp.status}
                </div>

                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 leading-snug pr-28">
                    {temp.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {temp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD FORM FORM SECTION */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/30 border-t border-gray-150 dark:border-gray-900" ref={formRef}>
        <div className="container mx-auto max-w-md px-4">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm">
            <div className="text-center mb-6">
              <Lock className="h-6 w-6 text-purple-655 mx-auto mb-2" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Join the Waitlist
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Secure your spot. We will email instructions once templates are legally approved.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name Input */}
              <div>
                <label htmlFor="name-input" className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    id="name-input"
                    type="text"
                    required
                    disabled={loading}
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-250 dark:border-gray-850 bg-white dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-600 text-sm transition-all"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email-input" className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    id="email-input"
                    type="email"
                    required
                    disabled={loading}
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-250 dark:border-gray-855 bg-white dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-purple-200 focus:border-purple-600 text-sm transition-all"
                  />
                </div>
              </div>

              {/* Honeypot Spam Protection Field - Visually Hidden */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="bot-confirm">Do not fill this out if you are human</label>
                <input
                  id="bot-confirm"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botField}
                  onChange={(e) => setBotField(e.target.value)}
                />
              </div>

              {/* Error Alert */}
              {error && (
                <div className="flex items-start gap-2 rounded-xl bg-red-50 dark:bg-red-950/20 border border-red-200/50 p-3 text-xs text-red-700 dark:text-red-400">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-95 disabled:scale-100 disabled:opacity-50 transition-all cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Join Waitlist
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* DISCLOSURE FOOTNOTE */}
      <section className="py-8 bg-white dark:bg-gray-950 text-center">
        <div className="container mx-auto max-w-xl px-4 text-[10px] text-gray-400 font-semibold flex items-center justify-center gap-1">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Factual templates and CRM integration pending final approval.</span>
        </div>
      </section>

    </div>
  );
}
