'use client';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Zap,
  FileSearch,
  FileText,
  CheckCircle,
  Clock,
  Brain,
  MessageSquare,
  GitCompare,
  Shield,
  Users,
  TrendingUp,
  Database,
  Eye,
  BarChart3,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import DeeperInsightsShowcase from '@/components/DeeperInsightsShowcase';

export default function AIDocumentIntelligence() {
  const features = [
    {
      icon: Database,
      title: 'Automatic Metadata Extraction',
      description:
        'Upload any document and AI instantly extracts structured metadata — article sections, certification dates, executive names, key clauses, and more.',
      color: 'from-purple-600 to-indigo-600',
      // zapeire.png shows the metadata/tagging extraction UI
      screenshot: '/screenshots/extracted-metadata.png',
    },
    {
      icon: FileSearch,
      title: 'AI Document Analysis',
      description:
        'Deep document intelligence in seconds. AI analyzes clauses, identifies risks, extracts obligations, dates, and generates executive summaries automatically.',
      color: 'from-blue-600 to-cyan-600',
      // document-anlysis.png is the AI analysis results screen
      screenshot: '/screenshots/document-anlysis.png',
    },
    {
      icon: MessageSquare,
      title: 'Chat with Document',
      description:
        'Ask your documents anything. "Who needs to sign this?" "What\'s the termination clause?" Get instant, cited answers from your contracts.',
      color: 'from-emerald-500 to-teal-500',
      // single-document-chat.png shows the chat interface
      screenshot: '/screenshots/single-document-chat.png',
    },
    {
      icon: GitCompare,
      title: 'AI Document Comparison',
      description:
        'Compare two versions and review major and minor changes, confidence indicators, and highlighted differences. Confidence indicators are not independently validated accuracy benchmarks.',
      color: 'from-pink-500 to-rose-500',
      // ai-compare.png shows the AI comparison result screen
      screenshot: '/screenshots/ai-compare.png',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Make agreements easier to navigate',
      text: 'Use summaries and extracted key points to guide a closer review of the original agreement.',
    },
    {
      icon: CheckCircle,
      title: 'Keep human review in the loop',
      text: 'AI can miss or misread terms. Check each finding against the full agreement before making a decision.',
    },
    {
      icon: Shield,
      title: 'Prioritize clauses for review',
      text: 'Use potential risk flags to focus attention, not as a complete assessment of an agreement.',
    },
    {
      icon: TrendingUp,
      title: 'Give reviewers useful context',
      text: 'Document chat can help teams locate information, while reviewers remain responsible for the interpretation and decision.',
    },
  ];

  const howItWorks = [
    {
      step: '1',
      title: 'Upload your document',
      desc: 'Drag and drop any PDF, Word, or contract file. AI immediately begins extracting metadata and indexing content.',
      icon: FileText,
    },
    {
      step: '2',
      title: 'AI analyzes automatically',
      desc: 'PACE AI reads the document, extracts clauses, dates, parties, obligations, and generates structured metadata tags.',
      icon: Brain,
    },
    {
      step: '3',
      title: 'Chat or compare',
      desc: 'Ask questions via Document Chat, run AI Analysis for risk assessment, or compare versions to see exactly what changed.',
      icon: MessageSquare,
    },
    {
      step: '4',
      title: 'Act on insights',
      desc: 'Use AI-extracted insights to approve faster, negotiate smarter, or flag issues before signing. Export analysis for stakeholders.',
      icon: CheckCircle,
    },
  ];

  const useCases = [
    {
      title: 'Legal contract review',
      description: 'Upload vendor contracts and instantly extract indemnification clauses, liability caps, termination rights, and renewal dates. Chat to verify terms before approval.',
      icon: Shield,
    },
    {
      title: 'M&A due diligence',
      description: 'Compare purchase agreement versions side-by-side with AI highlighting every change. Spot added obligations or removed protections instantly.',
      icon: GitCompare,
    },
    {
      title: 'Compliance & risk assessment',
      description: 'AI flags non-standard clauses, missing approvals, and regulatory risks. Generate executive summaries for stakeholder reviews.',
      icon: BarChart3,
    },
    {
      title: 'Sales & procurement',
      description: 'Chat with customer agreements to answer "What\'s our payment term?" or "Can we terminate early?" without reading 50-page PDFs.',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  Powered by PACE AI
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                AI Document Intelligence Powered by PACE AI
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Use AI to extract metadata, analyze clauses, answer questions, and compare versions.
                Treat summaries and potential risk flags as prompts for human review, not as final decisions.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Try PACE AI Free
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  Watch Demo
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-purple-600">AI</div>
                  <div className="text-xs text-gray-600">Surfaces information for review</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="rounded-xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-indigo-600">Human</div>
                  <div className="text-xs text-gray-600">Checks findings against the source</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-emerald-600">No benchmark</div>
                  <div className="text-xs text-gray-600">Quantitative accuracy not published</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Hero Screenshot — AI Comparison result (ai-compare.png) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-2xl blur-2xl opacity-30"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xl">
                <Image
                  src="/screenshots/ai-compare.png"
                  alt="Illustrative PACE AI document comparison interface with sample confidence values"
                  width={700}
                  height={480}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Illustrative interface with sample data. Confidence indicators are not independently validated accuracy benchmarks.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              4 Powerful AI Features in One Platform
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              PACE AI combines metadata extraction, deep analysis, conversational chat, and version comparison 
              to give you complete document intelligence
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{feature.description}</p>

                  {/* Real Product Screenshot */}
                  <div className="mt-4 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                    <Image
                      src={feature.screenshot}
                      alt={feature.title}
                      width={600}
                      height={360}
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEEPER INSIGHTS SHOWCASE */}
      <DeeperInsightsShowcase />

      {/* REAL PRODUCT SHOWCASE */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              See PACE AI in Action
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real features from the Space Sign platform — extract metadata, chat with documents, 
              analyze PDFs, and compare versions with AI precision
            </p>
          </div>

          <div className="space-y-20">

            {/* 1. Metadata Extraction — zapeire.png */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-purple-100 px-3 py-1 rounded-full mb-4">
                  <Database className="h-4 w-4 text-purple-600" />
                  <span className="text-xs font-semibold text-purple-600">METADATA EXTRACTION</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Automatic Structured Data Extraction
                </h3>
                <p className="text-gray-600 mb-4">
                  Upload any document and AI instantly extracts structured metadata — article sections, 
                  certification dates, executive names, corporate records, and key clauses. 
                  No manual tagging required.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Extracts: articleVII_corporateRecords, certification dates, executive management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Displayed in structured format with sections and adoption dates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Searchable and exportable for compliance tracking</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                <Image
                  src="/screenshots/extracted-metadata.png"
                  alt="PACE AI automatic metadata extraction — structured tags from document"
                  width={700}
                  height={500}
                  className="w-full h-auto object-cover object-top"
                />
              </div>
            </motion.div>

            {/* 2. Document Chat — document chat.jpeg + single-document-chat.png */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              <div className="order-2 md:order-1 space-y-4">
                {/* Primary: full chat panel */}
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                  <Image
                    src="/screenshots/document chat.jpeg"
                    alt="Chat with Document — ask questions and get instant cited answers"
                    width={700}
                    height={460}
                    className="w-full h-auto object-cover object-top"
                  />
                </div>
                {/* Secondary: single focused chat view */}
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-md">
                  <Image
                    src="/screenshots/single-document-chat.png"
                    alt="Single document chat interface — natural language Q&A on contracts"
                    width={700}
                    height={300}
                    className="w-full h-auto object-cover object-top"
                  />
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 bg-blue-100 px-3 py-1 rounded-full mb-4">
                  <MessageSquare className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-semibold text-blue-600">DOCUMENT CHAT</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Ask Your Documents Anything
                </h3>
                <p className="text-gray-600 mb-4">
                  Chat with your contracts like talking to a co-worker. Ask "Who needs to sign this?" or 
                  "What's the termination clause?" and get instant, cited answers from your documents.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Natural language queries — no legal jargon needed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Cited answers with source references</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Works on any document — contracts, bylaws, agreements</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* 3. AI Document Analysis — document-anlysis.png */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-cyan-100 px-3 py-1 rounded-full mb-4">
                  <FileSearch className="h-4 w-4 text-cyan-600" />
                  <span className="text-xs font-semibold text-cyan-600">AI DOCUMENT ANALYSIS</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Deep Document Intelligence in Seconds
                </h3>
                <p className="text-gray-600 mb-4">
                  AI analyzes clauses, identifies risks, extracts obligations, dates, and generates 
                  executive summaries automatically. Understand any contract without reading it line by line.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Clause-level risk flagging with explanations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Executive summary generated automatically</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Obligations, dates, and parties extracted instantly</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
                <Image
                  src="/screenshots/document-anlysis.png"
                  alt="AI Document Analysis — clause extraction, risk identification and executive summary"
                  width={700}
                  height={500}
                  className="w-full h-auto object-cover object-top"
                />
              </div>
            </motion.div>

            {/* 4. AI Document Comparison — all 4 comparison screenshots */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-10 items-center"
            >
              {/* Left: 2x2 grid of all comparison screens */}
              <div className="order-2 md:order-1 grid grid-cols-2 gap-3">
                <div className="rounded-lg overflow-hidden border border-gray-200 shadow-md">
                  <Image
                    src="/screenshots/ai-compare.png"
                    alt="AI comparison results — confidence score and change summary"
                    width={350}
                    height={240}
                    className="w-full h-auto object-cover object-top"
                  />
                  <div className="bg-gray-50 px-2 py-1 text-center">
                    <span className="text-xs text-gray-500 font-medium">AI Analysis View</span>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 shadow-md">
                  <Image
                    src="/screenshots/2-document-comparing.png"
                    alt="Two document comparison mode"
                    width={350}
                    height={240}
                    className="w-full h-auto object-cover object-top"
                  />
                  <div className="bg-gray-50 px-2 py-1 text-center">
                    <span className="text-xs text-gray-500 font-medium">Compare Mode</span>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 shadow-md">
                  <Image
                    src="/screenshots/satanded-compare-sidebyside.png"
                    alt="Side-by-side document comparison view"
                    width={350}
                    height={240}
                    className="w-full h-auto object-cover object-top"
                  />
                  <div className="bg-gray-50 px-2 py-1 text-center">
                    <span className="text-xs text-gray-500 font-medium">Side-by-Side View</span>
                  </div>
                </div>
                <div className="rounded-lg overflow-hidden border border-gray-200 shadow-md">
                  <Image
                    src="/screenshots/staned-compare-overly.png"
                    alt="Document overlay comparison view"
                    width={350}
                    height={240}
                    className="w-full h-auto object-cover object-top"
                  />
                  <div className="bg-gray-50 px-2 py-1 text-center">
                    <span className="text-xs text-gray-500 font-medium">Overlay View</span>
                  </div>
                </div>
              </div>

              <div className="order-1 md:order-2">
                <div className="inline-flex items-center gap-2 bg-pink-100 px-3 py-1 rounded-full mb-4">
                  <GitCompare className="h-4 w-4 text-pink-600" />
                  <span className="text-xs font-semibold text-pink-600">AI COMPARISON</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Compare Versions with AI Precision
                </h3>
                <p className="text-gray-600 mb-4">
                  Upload two document versions and AI highlights every change — major structural modifications 
                  and minor detail adjustments. Choose from Side-by-Side, Overlay, or AI Analysis view with confidence scores.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">No quantitative accuracy benchmark has been published</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Detects major changes (33) and minor adjustments (33)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">3 view modes: Side-by-Side, Overlay, Highlight Differences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Executive Summary with key insights and impact assessment</span>
                  </li>
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              From Upload to Insights in 4 Steps
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              PACE AI works automatically — no configuration needed
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="relative"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {step.step}
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 pt-8 border border-gray-200 h-full">
                    <Icon className="h-8 w-8 text-purple-600 mb-3" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Legal & Business Teams Choose PACE AI
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From contract review to compliance, AI accelerates every document workflow
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <Icon className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{benefit.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Perfect for Every Industry
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From HR to legal, sales to real estate — auto-tagging saves time across all use cases
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {useCases.map((useCase, idx) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-purple-300 transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{useCase.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERT QUOTE */}
      <section className="py-12 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-white p-8 shadow-lg border border-indigo-100">
            <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-lg font-serif leading-none">&ldquo;</span>
            </div>
            <p className="text-lg text-gray-700 italic leading-relaxed mb-6 pl-2">
              "AI document intelligence can help organize contract information, surface clauses for closer review,
              and answer questions about document text. Reviewers should verify each result against the source
              agreement and retain responsibility for legal and business decisions."
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                JL
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Dr. James Liu</p>
                <p className="text-xs text-gray-500">AI Research Lead, SpaceSign</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            See AI Document Intelligence in Action
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Explore AI-assisted document analysis and keep your team in control of every review decision.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:bg-gray-50 hover:scale-105 transition-transform"
            >
              Try PACE AI Free
              <Sparkles className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              View Plans & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <Script id="aidoc-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is AI document intelligence?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AI document intelligence uses machine learning to help organize information from contracts and documents. It can support clause review, document questions, and version comparison, but people should verify its output against the source.',
              },
            },
            {
              '@type': 'Question',
              name: 'How accurate is SpaceSign AI document analysis?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign has not published a quantitative accuracy benchmark for its AI analysis. Results can vary by document; verify findings against the original and consult qualified reviewers for legal decisions.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can AI analyze scanned documents and PDFs?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. SpaceSign AI processes both native PDFs and scanned documents using optical character recognition (OCR). It extracts text, identifies clauses, and makes documents searchable regardless of their original format.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does AI document intelligence replace lawyers?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. AI document intelligence assists by identifying clauses, generating summaries, and highlighting risks, but it does not replace qualified legal counsel. Customers remain responsible for reviewing agreements before execution.',
              },
            },
            {
              '@type': 'Question',
              name: 'What types of clauses can the AI identify?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign AI can identify and extract key clause types including confidentiality, termination, payment, liability, governing law, force majeure, indemnification, and non-compete clauses, helping you quickly locate critical contract terms.',
              },
            },
          ],
        })}
      </Script>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">AI Document Intelligence FAQ</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Common questions about AI-powered contract analysis and intelligent document processing.
            </p>
          </div>
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What is AI document intelligence?</h3>
              <p className="text-gray-600">AI document intelligence uses machine learning to help organize information from contracts and documents. It can support clause review, document questions, and version comparison, but people should verify its output against the source.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How accurate is SpaceSign AI document analysis?</h3>
              <p className="text-gray-600">SpaceSign has not published a quantitative accuracy benchmark for its AI analysis. Results can vary by document; verify findings against the original and consult qualified reviewers for legal decisions.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Can AI analyze scanned documents and PDFs?</h3>
              <p className="text-gray-600">Yes. SpaceSign AI processes both native PDFs and scanned documents using optical character recognition (OCR). It extracts text, identifies clauses, and makes documents searchable regardless of their original format.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Does AI document intelligence replace lawyers?</h3>
              <p className="text-gray-600">No. AI document intelligence assists by identifying clauses, generating summaries, and highlighting risks, but it does not replace qualified legal counsel. Customers remain responsible for reviewing agreements before execution.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">What types of clauses can the AI identify?</h3>
              <p className="text-gray-600">SpaceSign AI can identify and extract key clause types including confidentiality, termination, payment, liability, governing law, force majeure, indemnification, and non-compete clauses, helping you quickly locate critical contract terms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <Integrations />
    </div>
  );
}