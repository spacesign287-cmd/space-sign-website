'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { AudioLines, ScanText, Sparkles } from 'lucide-react';

function AIMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 4.5 19 19.5" stroke="#6366f1" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M19 4.5 5 19.5" stroke="#22d3ee" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

const contractQuestions = [
  {
    question: 'What is the payment term for the vendor?',
    options: ['Net 30', 'Net 45', 'Net 60'],
  },
  {
    question: 'How long should the agreement remain in effect?',
    options: ['6 mo', '1 yr', '2 yr'],
  },
  {
    question: 'Which law should govern this agreement?',
    options: ['Delaware', 'New York', 'California'],
  },
  {
    question: 'What is the liability cap for the vendor?',
    options: ['1x fees', '2x fees', '3x fees'],
  },
];

export default function DeeperInsightsShowcase() {
  return (
    <section
      id="deeper-insights"
      aria-labelledby="deeper-insights-heading"
      className="bg-white py-16 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2
            id="deeper-insights-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-tight"
          >
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Deeper Insights,
            </span>
            <span className="block text-gray-900">Personalized Experiences</span>
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Card 1 — prompt to contract */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 pb-12 shadow-sm sm:p-8 sm:pb-14"
          >
            <h3 className="text-center text-2xl font-semibold text-gray-900 sm:text-[1.75rem]">
              Draft smarter Contracts
            </h3>
            <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-gray-600">
              Generate personalized agreements with 20+ clause types, complex approval logic and multi-language
              support from a single prompt.
            </p>

            <div className="mt-8 flex items-start justify-end gap-3">
              <p className="max-w-sm text-right text-sm text-gray-800">
                I need a vendor service agreement for the marketing team for this quarter.
              </p>
              <AudioLines className="mt-0.5 h-7 w-7 shrink-0 text-gray-900" aria-hidden="true" />
            </div>

            <div className="mt-6 flex items-center gap-2">
              <AIMark />
              <p className="text-sm text-blue-600">
                Here&apos;s a vendor service agreement for the marketing team.
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-indigo-300 bg-white p-4 sm:p-5">
              <ol className="space-y-5">
                {contractQuestions.map((item, index) => (
                  <li key={item.question}>
                    <p className="text-sm text-gray-700">
                      <span className="mr-1 text-gray-500">{index + 1}.</span>
                      {item.question}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {item.options.map((option) => (
                        <span
                          key={option}
                          className="rounded-md bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                        >
                          {option}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <Link
              href="/request-a-demo"
              className="absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 translate-y-1/3 items-center gap-2 whitespace-nowrap rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-700"
            >
              Generate Contract
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Card 2 — insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-center text-2xl font-semibold text-gray-900 sm:text-[1.75rem]">
                Get action-ready Insights
              </h3>
              <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-gray-600">
                Ask questions and get powerful insights into your contract risk, obligations and deadlines,
                powered by AI.
              </p>

              <div className="mt-8 flex items-start justify-end gap-3">
                <p className="max-w-sm text-right text-sm text-gray-800">
                  Why is my contract risk <span className="text-red-500">HIGH</span> this quarter compared to
                  last quarter and how can I improve it?
                </p>
                <AudioLines className="mt-0.5 h-7 w-7 shrink-0 text-gray-900" aria-hidden="true" />
              </div>

              <div className="mt-5 flex items-center gap-1.5">
                <AIMark />
                <span className="flex items-center gap-1 pl-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:0s] motion-reduce:animate-none" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-400 [animation-delay:0.15s] motion-reduce:animate-none" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400 [animation-delay:0.3s] motion-reduce:animate-none" />
                </span>
              </div>

              <div className="mt-4 rounded-lg border border-gray-200 bg-gray-100/80 px-4 py-3 text-sm text-gray-500">
                <span className="mr-2 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-gray-400 motion-reduce:animate-none" />
                ask for insights
              </div>
            </motion.div>

            {/* Card 3 — scan to text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-1 flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-center text-2xl font-semibold text-gray-900 sm:text-[1.75rem]">
                Scan to Text
              </h3>
              <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-gray-600">
                Upload scanned agreements and get searchable, structured text with clause and risk analysis.
              </p>

              <div className="mt-6 flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-3">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-white">
                  <ScanText className="h-8 w-8 text-indigo-500" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-gray-900">Vendor_Agreement_2026.pdf</p>
                  <p className="mt-0.5 text-xs text-gray-500">12 pages scanned · OCR complete</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                      Payment terms
                    </span>
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                      Termination
                    </span>
                    <span className="rounded bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-600">
                      2 risks found
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
