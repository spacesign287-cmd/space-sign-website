'use client';
import Image from 'next/image';
import Link from 'next/link';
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

export default function AIDocumentIntelligence() {
  const features = [
    {
      icon: Database,
      title: 'Automatic Metadata Extraction',
      description:
        'Upload any document and AI instantly extracts structured metadata — article sections, certification dates, executive names, key clauses, and more.',
      color: 'from-purple-600 to-indigo-600',
      screenshot: '/images/metadata-extraction.png',
    },
    {
      icon: FileSearch,
      title: 'AI Document Analysis',
      description:
        'Deep document intelligence in seconds. AI analyzes clauses, identifies risks, extracts obligations, dates, and generates executive summaries automatically.',
      color: 'from-blue-600 to-cyan-600',
      screenshot: '/images/ai-analysis.png',
    },
    {
      icon: MessageSquare,
      title: 'Chat with Document',
      description:
        'Ask your documents anything. "Who needs to sign this?" "What\'s the termination clause?" Get instant, cited answers from your contracts.',
      color: 'from-emerald-500 to-teal-500',
      screenshot: '/images/document-chat.png',
    },
    {
      icon: GitCompare,
      title: 'AI Document Comparison',
      description:
        'Compare two versions with AI precision. See major changes, minor edits, confidence scores, and highlighted differences with 95%+ accuracy.',
      color: 'from-pink-500 to-rose-500',
      screenshot: '/images/ai-comparison.png',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Review documents in seconds',
      text: 'AI reads and analyzes multi-page contracts faster than humanly possible. Get summaries, risks, and key points instantly.',
    },
    {
      icon: CheckCircle,
      title: '95%+ accuracy on analysis',
      text: 'AI-powered comparison detects major and minor changes with confidence scores. Never miss a critical clause modification.',
    },
    {
      icon: Shield,
      title: 'Spot risks before signing',
      text: 'AI flags risky clauses, unusual obligations, and missing approvals — protecting your business from hidden liabilities.',
    },
    {
      icon: TrendingUp,
      title: 'Scale your legal team',
      text: 'One lawyer can review 10x more contracts with AI assistance. Document chat answers stakeholder questions without forwarding PDFs.',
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
                Upload any document and let AI extract metadata, analyze clauses, answer questions, 
                and compare versions. See obligations, risks, and changes instantly — with 95%+ accuracy.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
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
                  <div className="text-2xl font-bold text-purple-600">&lt;30s</div>
                  <div className="text-xs text-gray-600">Average analysis time</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="rounded-xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-indigo-600">95%+</div>
                  <div className="text-xs text-gray-600">AI comparison accuracy</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="rounded-xl p-4 bg-white border border-gray-100 shadow-sm"
                >
                  <div className="text-2xl font-bold text-emerald-600">10x</div>
                  <div className="text-xs text-gray-600">Faster contract reviews</div>
                </motion.div>
              </div>
            </motion.div>

            {/* Visual Demo - Real Product Screenshot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-indigo-200 rounded-2xl blur-2xl opacity-30"></div>
              <div className="relative rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-2xl">
                {/* Simulated AI Comparison Interface */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">AI Document Comparison</span>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">Analysis Complete!</span>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-6">
                    Confidence Score: 95% | Major Changes: 33 | Minor Changes: 33
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <div className="text-2xl font-bold text-purple-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">Major Changes</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <div className="text-2xl font-bold text-green-600 mb-1">33</div>
                      <div className="text-xs text-gray-600">Minor Changes</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-600 mb-1">95%</div>
                      <div className="text-xs text-gray-600">Accuracy</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <Brain className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">Extracted Metadata</div>
                        <div className="text-xs text-gray-600 mt-1">articleVII_corporateRecords, certification dates, executive names</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <MessageSquare className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-semibold text-sm text-gray-900">Document Chat Ready</div>
                        <div className="text-xs text-gray-600 mt-1">Ask questions about clauses, obligations, or signers</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
                  
                  {/* Product Screenshot Placeholder */}
                  <div className="mt-4 rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 p-8 text-center">
                    <Icon className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-xs text-gray-400">Real product screenshot</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL PRODUCT SHOWCASE - Using actual Space Sign features */}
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

          {/* Feature Showcase Grid */}
          <div className="space-y-16">
            {/* 1. Metadata Extraction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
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
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-gray-900">Extracted Metadata</span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="bg-purple-50 rounded p-3">
                      <div className="font-medium text-purple-900">articleVII_corporateRecords</div>
                      <div className="text-purple-700 mt-1">Articles, Bylaws, minutes, stock ledger, accountin...</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3">
                      <div className="font-medium text-blue-900">certification - adoptedBy</div>
                      <div className="text-blue-700 mt-1">Board of Directors of SpacE-Sign, Inc....</div>
                    </div>
                    <div className="bg-green-50 rounded p-3">
                      <div className="font-medium text-green-900">certification - adoptionDate</div>
                      <div className="text-green-700 mt-1">November 23, 2025...</div>
                    </div>
                    <div className="bg-orange-50 rounded p-3">
                      <div className="font-medium text-orange-900">certification - executiveManagement</div>
                      <div className="text-orange-700 mt-1">including finances, books, and records...</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 2. Document Chat */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div className="order-2 md:order-1 bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold text-gray-900">Chat with Document</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <div className="bg-purple-600 text-white rounded-lg px-4 py-2 text-sm max-w-[80%]">
                        who need to sign this doc ?
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg px-4 py-2 text-sm max-w-[85%]">
                        <div className="flex items-start gap-2">
                          <Brain className="h-4 w-4 text-gray-600 mt-0.5" />
                          <div>
                            <div className="text-gray-900">
                              The Secretary, CEO, and Board President need to sign the document certifying that 
                              the Bylaws were adopted by the Board of Directors of SpacE-Sign, Inc.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t">
                    <input
                      type="text"
                      placeholder="Ask a question about the document..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>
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

            {/* 3. AI Document Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div>
                <div className="inline-flex items-center gap-2 bg-pink-100 px-3 py-1 rounded-full mb-4">
                  <GitCompare className="h-4 w-4 text-pink-600" />
                  <span className="text-xs font-semibold text-pink-600">AI COMPARISON</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Compare Versions with AI Precision
                </h3>
                <p className="text-gray-600 mb-4">
                  Upload two document versions and AI highlights every change — major structural modifications 
                  and minor detail adjustments. See side-by-side, overlay, or AI analysis with confidence scores.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">95% confidence score on analysis accuracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Detects major changes (33) and minor adjustments (33)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Multiple view modes: Side-by-Side, Overlay, Highlight Differences</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <span className="text-sm text-gray-600">Executive Summary with key insights and impact assessment</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg p-4">
                  <div className="flex items-center gap-2">
                    <GitCompare className="h-5 w-5" />
                    <span className="font-bold">AI Document Comparison</span>
                  </div>
                </div>
                <div className="bg-white p-4">
                  <div className="flex items-center gap-2 mb-3 pb-3 border-b">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-gray-900">Analysis Complete!</span>
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Confidence Score: 95% | Major Changes: 33 | Minor Changes: 33
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-purple-50 rounded p-3 border border-purple-200">
                      <div className="text-xl font-bold text-purple-600">33</div>
                      <div className="text-xs text-gray-600">Major</div>
                    </div>
                    <div className="bg-green-50 rounded p-3 border border-green-200">
                      <div className="text-xl font-bold text-green-600">33</div>
                      <div className="text-xs text-gray-600">Minor</div>
                    </div>
                    <div className="bg-blue-50 rounded p-3 border border-blue-200">
                      <div className="text-xl font-bold text-blue-600">95%</div>
                      <div className="text-xs text-gray-600">Accuracy</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 bg-orange-50 rounded p-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                      <span className="font-medium">Overall Impact: <span className="text-orange-700">Significant</span></span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 rounded p-2">
                      <BarChart3 className="h-3 w-3 text-gray-600" />
                      <span className="text-gray-700">Content enhancement detected</span>
                    </div>
                  </div>
                </div>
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

      {/* AI LAYER SHOWCASE - Removed, not needed */}

      {/* CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            See AI Document Intelligence in Action
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Upload a contract and watch PACE AI extract metadata, analyze clauses, and answer your questions in seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="https://sign.spaceaiapp.com/signin"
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

      {/* INTEGRATIONS */}
      <Integrations />
    </div>
  );
}
