'use client';

import React from 'react';
import { Sparkles, CheckCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import claimsData from '@/data/efficiency-claims.json';

interface ClaimItem {
  workflow: string;
  claim: string;
  qualitativeFallback: string;
  methodology: string;
  verified: boolean;
}

export default function EfficiencyClaims(): React.JSX.Element {
  const claims = claimsData as ClaimItem[];
  const hasVerifiedClaims = claims.some((c) => c.verified);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-950/40">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Workflow Optimization & Value
          </h2>
          <p className="text-lg text-gray-650 dark:text-gray-400 mt-3">
            How Space Sign automates agreement lifecycles and simplifies document operations.
          </p>
        </div>

        {/* Claims Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {claims.map((item, idx) => (
            <motion.div
              key={item.workflow}
              whileHover={{ y: -6, scale: 1.01 }}
              className="flex flex-col justify-between h-full bg-white dark:bg-gray-900 border border-gray-200/60 dark:border-gray-800/80 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {item.verified ? (
                // Quantified Metric Layout
                <div>
                  <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-3">
                    {item.claim}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {item.workflow}
                  </h3>
                  <p className="text-sm text-gray-650 dark:text-gray-400 leading-relaxed">
                    {item.qualitativeFallback}
                  </p>
                </div>
              ) : (
                // Qualitative Fallback Layout
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 dark:bg-purple-950/20 px-3 py-1 text-xs font-semibold text-purple-700 dark:text-purple-300 mb-4">
                    <Sparkles className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                    {item.workflow}
                  </div>
                  <p className="text-base text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
                    {item.qualitativeFallback}
                  </p>
                </div>
              )}

              {/* Verified Methodology Indicator / Footnote Label */}
              {item.verified && (
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-850 flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Verified study metric. See footnote [{idx + 1}].
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footnotes Block */}
        {hasVerifiedClaims && (
          <div className="mt-12 p-5 rounded-2xl bg-gray-50 dark:bg-gray-950/30 border border-gray-200/50 dark:border-gray-850/80 text-xs text-gray-500 dark:text-gray-400 space-y-2">
            <div className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1 mb-2">
              <ShieldAlert className="h-3.5 w-3.5 text-gray-400" />
              Methodology Footnotes:
            </div>
            {claims.map((item, idx) => {
              if (item.verified) {
                return (
                  <div key={idx} className="leading-relaxed">
                    [{idx + 1}] <strong>{item.workflow} methodology:</strong> {item.methodology}
                  </div>
                );
              }
              return null;
            })}
          </div>
        )}

      </div>
    </section>
  );
}
