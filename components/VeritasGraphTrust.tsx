'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Network,
  ArrowRight,
  Database,
  GitBranch,
  Eye,
  CheckCircle,
  Layers,
  Search,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  MapPin,
  Users,
  BarChart3,
  Github,
  BookOpen,
} from 'lucide-react';

const reasoningSteps = [
  {
    step: '01',
    title: 'Data Ingest',
    description: 'Location signals, foot traffic counts, demographic overlays, and real-time environmental data enter the pipeline.',
    icon: Database,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    step: '02',
    title: 'Knowledge Graph Assembly',
    description: 'Entities and relationships are mapped. Signage locations, audience segments, and performance signals become connected nodes.',
    icon: Network,
    color: 'from-purple-500 to-indigo-500',
  },
  {
    step: '03',
    title: 'Model Processing',
    description: 'The AI signage analytics engine processes the knowledge graph — pattern detection, anomaly flagging, and optimization scoring against historical benchmarks.',
    icon: Sparkles,
    color: 'from-amber-500 to-orange-500',
  },
  {
    step: '04',
    title: 'Attributed Output',
    description: 'Every recommendation ships with its source chain: which nodes contributed, which edges mattered, and the confidence score.',
    icon: CheckCircle,
    color: 'from-emerald-500 to-green-500',
  },
  {
    step: '05',
    title: 'User Verification',
    description: 'Click through any insight to trace the full reasoning path — from raw data point to the final recommendation on your screen.',
    icon: Search,
    color: 'from-rose-500 to-pink-500',
  },
];

const trustPillars = [
  {
    title: 'Transparency',
    description: 'No black-box AI — every output traces to input.',
    icon: Eye,
  },
  {
    title: 'Attribution',
    description: 'Source data linked at the insight level.',
    icon: GitBranch,
  },
  {
    title: 'Verifiability',
    description: 'Users can follow the reasoning path end-to-end.',
    icon: ShieldCheck,
  },
  {
    title: 'Knowledge Graph',
    description: 'Structured relationships, not isolated predictions.',
    icon: Network,
  },
];

export default function VeritasGraphTrust(): React.JSX.Element {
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
              <Network className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-semibold text-white">VeritasGraph — Source Attribution</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Trust Every Sign Decision —<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                See the Source
              </span>
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
              Every recommendation shows its source.
            </p>

            <Link
              href="#reasoning-path"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 hover:scale-102 transition-transform shadow-md"
            >
              Explore the VeritasGraph
              <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: AI SIGNAGE INTELLIGENCE */}
      <section className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              AI Signage Intelligence
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
              How attributed AI insights replace black-box predictions with traceable, source-linked intelligence.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Location & Traffic Processing */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Location &amp; Traffic Signals
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                AI signage analytics processes location signals, foot traffic counts, and environmental data
                to understand where signs perform and why. Every data point is ingested with its origin timestamp
                and source ID.
              </p>
            </div>

            {/* Card 2: Audience & Demographics */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 mb-4">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Audience &amp; Demographics
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Demographic overlays and audience segmentation data connect to location nodes. The knowledge
                graph maps who passes by, when, and how that correlates with signage engagement metrics.
              </p>
            </div>

            {/* Card 3: Knowledge-Graph Signage */}
            <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 mb-4">
                <Network className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Knowledge-Graph Signage
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Nodes represent signals — locations, audiences, performance metrics. Edges represent
                relationships — correlations, causations, temporal links. The graph structure means
                every recommendation carries its full context.
              </p>
            </div>
          </div>

          {/* Attributed AI Insights callout */}
          <div className="mt-12 rounded-2xl border border-purple-200/80 dark:border-purple-900/40 bg-purple-50/50 dark:bg-purple-950/20 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 shrink-0">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Attributed AI Insights — Not Black-Box Predictions
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  Every output from the AI signage analytics engine carries its source chain. You see which
                  data points contributed, which knowledge-graph edges carried weight, and the confidence
                  score behind the recommendation. Attribution is not an afterthought — it&apos;s the architecture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EVERY RECOMMENDATION SHOWS ITS SOURCE — CALLOUT */}
      <section id="source-attribution" className="py-12 bg-gray-50 dark:bg-gray-900/40">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border-2 border-purple-300 dark:border-purple-700 bg-white dark:bg-gray-900 p-8 sm:p-10 shadow-md">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-100/50 dark:bg-purple-950/20 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
                Every Recommendation Shows Its Source
              </h2>
              <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium max-w-2xl mx-auto mb-6">
                Click any insight → see the data point, the model that used it, and the reasoning path
                from raw signal to recommendation.
              </p>
              <Link
                href="#reasoning-path"
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700 transition-colors shadow-md"
              >
                Explore the VeritasGraph
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: VERITASGRAPH REASONING PATH */}
      <section id="reasoning-path" className="py-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              The VeritasGraph Reasoning Path
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
              From raw data ingestion to user verification — every step is transparent and auditable.
            </p>
          </div>

          <div className="relative">
            {/* Vertical line connecting steps */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500 hidden lg:block" />

            <div className="space-y-8">
              {reasoningSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative flex items-start gap-6"
                  >
                    {/* Step number circle */}
                    <div className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${step.color} text-white font-bold text-sm shrink-0 shadow-lg`}>
                      {step.step}
                    </div>

                    <div className="flex-1 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white/60 dark:bg-gray-900/60 p-6 shadow-sm">
                      <div className="flex items-center gap-3 mb-2">
                        <Icon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: TRUST PILLARS */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/30 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Trust Pillars
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
              The four commitments that make knowledge-graph signage trustworthy.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 text-center shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 mx-auto mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: RELATED TRUST LINKS */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900/30 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-900 p-6 sm:p-8 shadow-sm">
            <h4 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-purple-600" />
              Related Documentation
            </h4>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="/ai-trust" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                AI Claims &amp; Trust
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/security" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Security Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Pricing
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/blog" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Blog
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/case-studies" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Case Studies
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/ai-systems-reference" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                AI Systems Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
              <Link href="/compliance" className="flex items-center justify-between p-3 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-950/20 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 transition-colors">
                Compliance Reference
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: POWERED BY VERITASGRAPH */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 p-8 sm:p-10 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 dark:bg-purple-900/40 px-4 py-2 mb-6">
              <Network className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-bold text-purple-700 dark:text-purple-700 ">Powered by VeritasGraph</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
              Every Insight. Every Source. Every Time.
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto mb-6">
              VeritasGraph is the knowledge-graph framework behind Space Sign&apos;s AI signage analytics.
              It assembles entities, relationships, and signals into a structured graph — so every
              recommendation carries its full context and source chain. No black boxes. No hidden logic.
              Every recommendation shows its source.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <span className="rounded-full bg-purple-100 dark:bg-purple-900/30 px-4 py-1.5 font-medium text-white-700 ">
                Knowledge-Graph Architecture
              </span>
              <span className="rounded-full bg-blue-100 dark:bg-blue-900/30 px-4 py-1.5 font-medium text-blue-700 dark:text-blue-300">
                Full Data Lineage
              </span>
              <span className="rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-4 py-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                Attributed AI Insights
              </span>
              <span className="rounded-full bg-amber-100 dark:bg-amber-900/30 px-4 py-1.5 font-medium text-amber-700 dark:text-amber-300">
                Auditable Reasoning Paths
              </span>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="https://github.com/bibinprathap/VeritasGraph"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-gray-900 hover:opacity-90 transition-opacity"
              >
                <Github className="h-4 w-4" />
                VeritasGraph on GitHub
              </Link>
              <Link
                href="https://bibinprathap.github.io/VeritasGraph/index.html"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-gray-300 dark:border-gray-700 px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:border-purple-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                VeritasGraph Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FAQ */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900/30 border-t border-b border-gray-150 dark:border-gray-900">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
              How VeritasGraph makes every AI insight traceable and verifiable.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'How does VeritasGraph source attribution work?',
                answer:
                  'VeritasGraph assembles data points into a knowledge graph where each entity and relationship is tracked. When the AI generates a recommendation, the full chain — from raw data ingest through knowledge-graph assembly to the final output — is preserved. Every recommendation carries a source ID, timestamp, and data-origin record so you can trace it back to its originating data.',
              },
              {
                question: 'What is knowledge-graph signage?',
                answer:
                  'Knowledge-graph signage is an approach where signals (locations, audiences, performance metrics) are represented as nodes and their relationships as edges. Unlike traditional analytics that treats each data point in isolation, a knowledge graph preserves context — so every recommendation carries its full relational structure. This means you see not just what the AI recommended, but why.',
              },
              {
                question: 'How does the website verify AI answers?',
                answer:
                  'Every AI output from Space Sign goes through the VeritasGraph pipeline: data is ingested with its source timestamp, assembled into a knowledge graph, processed by the analytics engine, and delivered as an attributed output. Users can click through any insight to see the original data point, the model that used it, and the reasoning path from raw signal to recommendation.',
              },
              {
                question: 'What are attributed AI insights?',
                answer:
                  'Attributed AI insights are recommendations that carry their full source chain. Instead of a black-box "the AI said so," you see which data points contributed, which knowledge-graph edges carried weight, and the confidence score behind the recommendation. Attribution is built into the architecture — not added after the fact.',
              },
              {
                question: 'Can I see the reasoning path behind a recommendation?',
                answer:
                  'Yes. The VeritasGraph reasoning path is a 5-step flow: Data Ingest → Knowledge Graph Assembly → Model Processing → Attributed Output → User Verification. Click any insight in the dashboard to trace the full path from raw data point to the recommendation on your screen.',
              },
              {
                question: 'How is VeritasGraph different from black-box AI?',
                answer:
                  'Black-box AI delivers outputs without exposing how they were derived. VeritasGraph does the opposite: every transformation step is logged, every entity and relationship in the graph is visible, and every recommendation links back to its source data. Transparency, attribution, and verifiability are architectural commitments — not optional features.',
              },
            ].map((faq) => (
              <details
                key={faq.question}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm"
              >
                <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer list-none flex items-center justify-between">
                  {faq.question}
                  <span className="text-purple-600 dark:text-purple-400 text-xl ml-4 shrink-0">+</span>
                </summary>
                <p className="text-gray-600 dark:text-gray-400 mt-4 leading-relaxed text-sm">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA */}
      <section className="pb-20 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">
                See Attributed AI Insights in Action
              </h3>
              <p className="text-base text-white/90 mb-6 max-w-xl mx-auto">
                Experience how every signage recommendation traces back to its source data. Explore the VeritasGraph reasoning path yourself.
              </p>
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 hover:scale-102 transition-transform shadow-md"
              >
                Request a Demo
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
