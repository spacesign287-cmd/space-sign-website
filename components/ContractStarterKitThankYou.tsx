'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Video, Calendar, Sparkles } from 'lucide-react';

export default function ContractStarterKitThankYou(): React.JSX.Element {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full text-center space-y-8">
        
        {/* Visual Confirmation Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 mx-auto border border-emerald-200/50"
        >
          <CheckCircle2 className="h-10 w-10 animate-pulse" />
        </motion.div>

        {/* Heading & Subtext */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Thanks! Your starter kit is on its way.
          </h1>
          <p className="text-lg text-gray-655 dark:text-gray-400 leading-relaxed max-w-lg mx-auto">
            We're finalizing the starter kit. Once the templates are available we'll send download instructions to your email.
          </p>
        </div>

        {/* TODO(Product): */}
        {/* Replace this placeholder with either: */}
        {/* */}
        {/* 1. Automated email delivery */}
        {/* */}
        {/* OR */}
        {/* */}
        {/* 2. Direct downloads */}
        {/* */}
        {/* once templates are approved. */}
        <div className="inline-flex items-center gap-1.5 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-250 dark:border-gray-800 p-4 text-[10px] font-bold text-gray-450 dark:text-gray-400 max-w-sm mx-auto">
          <Sparkles className="h-3.5 w-3.5 text-gray-400 shrink-0" />
          <span>Waitlist confirmed. Templates deliverability setup is currently pending product review.</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          
          {/* Primary: Book a Walkthrough */}
          <Link
            href="/request-a-demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white hover:scale-102 transition-all shadow-md hover:shadow-lg"
          >
            <Calendar className="h-4.5 w-4.5" />
            Book a Walkthrough
          </Link>

          {/* Secondary: Try Space Sign Free */}
          <a
            href="https://sign.spaceaiapp.com/signin"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-800 bg-white dark:bg-gray-900 px-6 py-3 font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:scale-102 transition-all"
          >
            <Video className="h-4.5 w-4.5" />
            Try Space Sign Free
            <ArrowRight className="h-4 w-4" />
          </a>

        </div>

      </div>
    </div>
  );
}
