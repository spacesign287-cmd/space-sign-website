'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { motion, AnimatePresence } from 'framer-motion';
import AILayerShowcase from '@/components/AILayerShowcase';
import {
  Brain,
  Zap,
  FileText,
  Shield,
  CheckCircle,
  ChevronDown,
  Clock,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function IntelligentAgreementManagement() {
  const features = [
    {
      icon: Brain,
      title: 'AI-powered document intelligence',
      description:
        'Extract clauses, obligations, dates and risks automatically so teams spend time acting on insights instead of searching for them.',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Zap,
      title: 'Automated lifecycle orchestration',
      description:
        'Turn discoveries into actions: route approvals, trigger renewals, and create tasks — all automated and audit-ready.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: 'Template & clause libraries',
      description:
        'Standardize language with reusable templates and clause snippets to reduce risk and speed authoring.',
      color: 'from-purple-600 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Governance & compliance',
      description:
        'Apply retention rules, approval gates and redline controls so agreements follow internal and regulatory policies.',
      color: 'from-slate-700 to-blue-700',
    },
  ];

  const benefits = [
    {
      title: 'Faster reviews',
      text: 'Reduce review times with AI highlights and role-based work queues — get agreements signed sooner.',
      icon: CheckCircle,
    },
    {
      title: 'Lower risk',
      text: 'Detect non-standard clauses, hidden obligations, and missing approvals before they become problems.',
      icon: Shield,
    },
    {
      title: 'Reduced cost',
      text: 'Automate repetitive tasks, reminders and renewals to cut manual effort and administrative spend.',
      icon: Zap,
    },
  ];

  const steps = [
    {
      title: 'Ingest',
      desc: 'Import contracts from repositories, email or upload — the system normalizes and indexes them.',
      icon: FileText,
    },
    {
      title: 'Analyze',
      desc: 'AI reads obligations, dates and risks and surfaces the most important items for reviewers.',
      icon: Brain,
    },
    {
      title: 'Act & Automate',
      desc: 'Create approval flows, renewals and obligations as automated tasks and notifications.',
      icon: Zap,
    },
  ];

  const faq = [
    {
      q: 'What is Intelligent Agreement Management (IAM)?',
      a: 'IAM combines AI, automation and governance to manage the full contract lifecycle — from authoring and review to signature, storage and renewal. It turns agreements from static files into actionable business workflows.',
    },
    {
      q: 'How does AI improve contract reviews?',
      a: 'AI highlights key clauses, extracts dates and obligations, flags risky language and suggests standard replacements so reviewers focus on decisions, not searching documents.',
    },
    {
      q: 'Is IAM secure and compliant?',
      a: 'Yes. SpaceSign applies encryption in transit and at rest, role-based access controls, tamper-evident audit trails and configurable retention policies to meet legal and regulatory requirements.',
    },
    {
      q: 'Can IAM connect to our systems?',
      a: 'SpaceSign integrates with CRM, document stores, and workflow platforms. You can sync metadata, push signed PDFs, and trigger business processes via pre-built connectors or our API.',
    },
    {
      q: 'How does IAM handle contract renewals and expirations?',
      a: 'IAM automatically tracks contract end dates, sends renewal reminders, and can trigger approval workflows for renewals. You can configure automated renegotiation prompts and keep a full history of each contract across renewal cycles.',
    },
    {
      q: 'What types of contracts can I manage with IAM?',
      a: 'IAM supports all common contract types including NDAs, service agreements, employment contracts, vendor agreements, SaaS terms, procurement contracts, and partnership agreements. Custom contract types can be configured to match your business needs.',
    },
    {
      q: 'Can teams collaborate on contract reviews within IAM?',
      a: 'Yes. IAM supports real-time collaboration with role-based commenting, approval workflows, and version tracking. Legal, finance, and operations teams can review clauses side by side, leave feedback, and track review status in one place.',
    },
  ];

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Brain className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">SpaceSign IAM</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Intelligent Agreement Management — turn contracts into outcomes
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Use AI to find what matters, automation to act at scale, and governance to reduce risk. SpaceSign IAM speeds deals, cuts cost, and keeps legal teams in control.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Try IAM Free
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  Plans & Pricing
                </Link>
              </div>

              {/* benefit micro-cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {benefits.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <motion.div
                      key={b.title}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: i * 0.06 }}
                      className="rounded-2xl p-4 bg-white border border-gray-100 shadow-sm flex gap-3 items-start"
                    >
                      <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-50 to-white">
                        <Icon className="h-5 w-5 text-indigo-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{b.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{b.text}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/iam2.png"
                  alt="Intelligent agreement management dashboard showing contract analytics and AI insights"
                  width={900}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <motion.div
                className="absolute -bottom-8 left-6 right-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.45 }}
              >
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-indigo-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">AI highlights in seconds</div>
                    <div className="text-xs text-gray-500 mt-1">Auto-extract clauses, obligations and renewal dates so teams act faster.</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    View Plans
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="Document intelligence that answers back"
        description="Run Document Analysis the moment contracts land, explore every insight through Document Chat, keep drilling in with Chat-with-Analysis, and surface results in global search with AI highlights."
        variant="dark"
        align="left"
        bullets={[
          'Security inherits IAM access controls and immutable audit trails.',
          'Responses cite underlying clauses so legal can trust every summary.',
        ]}
        className="mt-0"
      />

      {/* SHOWCASE SECTION */}
      <section className="py-12 bg-gradient-to-br from-indigo-50 to-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">Real AI Interaction</span>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Experience the Power of AI-Driven Document Intelligence
              </h2>

              <p className="text-lg text-gray-600 mb-6">
                Imagine chatting with your contracts like you would with a legal expert. Our AI analyzes documents in real-time, extracting key clauses, obligations, and risks while answering your questions instantly. This screenshot shows a live interaction where the AI identifies critical renewal dates, flags potential issues, and provides actionable insights—all from a simple conversation.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Instant Insights</div>
                    <div className="text-sm text-gray-600">Get answers to complex questions without manual review.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Risk Detection</div>
                    <div className="text-sm text-gray-600">Automatically highlight non-standard clauses and hidden obligations.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Efficiency Boost</div>
                    <div className="text-sm text-gray-600">Reduce review time from hours to minutes with AI assistance.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <Image
                  src="/images/showcase.jpg"
                  alt="AI chatting with contract document - showcasing Intelligent Agreement Management effectiveness"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VIDEO SHOWCASE (Fixed) */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Experience the Workflow</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Watch how our intelligent forms streamline document processing and automation.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl max-w-4xl border border-gray-100">
              {/* Replaced img with video tag for correct mp4 playback */}
              <video
                className="w-full h-auto object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/gifs/sign.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-10 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">What IAM does for your business</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Combine intelligence, process automation and governance to remove manual bottlenecks and reduce legal risk.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="flex cursor-pointer gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm"
                >
                  <div className={`rounded-lg p-2.5 bg-gradient-to-br ${f.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-gray-600 text-sm mt-1 max-w-lg">{f.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* IAM IN ACTION */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">How Intelligent Agreement Management works in 3 steps</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">From ingestion to action — a simple, auditable flow.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} whileHover={{ scale: 1.02 }} transition={{ duration: 0.25 }} className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
                  <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-indigo-50 p-2.5">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">{s.title}</h4>
                  <p className="text-gray-600 mt-2 text-sm">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Script id="iam-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is Intelligent Agreement Management (IAM)?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'IAM combines AI, automation and governance to manage the full contract lifecycle — from authoring and review to signature, storage and renewal. It turns agreements from static files into actionable business workflows.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does AI improve contract reviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AI highlights key clauses, extracts dates and obligations, flags risky language and suggests standard replacements so reviewers focus on decisions, not searching documents.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is IAM secure and compliant?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. SpaceSign applies encryption in transit and at rest, role-based access controls, tamper-evident audit trails and configurable retention policies to meet legal and regulatory requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can IAM connect to our systems?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign integrates with CRM, document stores, and workflow platforms. You can sync metadata, push signed PDFs, and trigger business processes via pre-built connectors or our API.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does IAM handle contract renewals and expirations?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'IAM automatically tracks contract end dates, sends renewal reminders, and can trigger approval workflows for renewals. You can configure automated renegotiation prompts and keep a full history of each contract across renewal cycles.',
              },
            },
            {
              '@type': 'Question',
              name: 'What types of contracts can I manage with IAM?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'IAM supports all common contract types including NDAs, service agreements, employment contracts, vendor agreements, SaaS terms, procurement contracts, and partnership agreements. Custom contract types can be configured to match your business needs.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can teams collaborate on contract reviews within IAM?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. IAM supports real-time collaboration with role-based commenting, approval workflows, and version tracking. Legal, finance, and operations teams can review clauses side by side, leave feedback, and track review status in one place.',
              },
            },
          ],
        })}
      </Script>
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Frequently asked questions</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Common questions about Intelligent Agreement Management.</p>
          </div>

          <div className="space-y-3">
            {faq.map((f, i) => (
              // outer motion.div uses layout to animate height/position smoothly
              <motion.div
                layout
                transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                key={f.q}
                className="rounded-lg border border-gray-100 bg-white shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-content-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-4 text-left"
                >
                  <div>
                    <div className="text-sm font-semibold text-gray-900">{f.q}</div>
                  </div>

                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    className="text-gray-400"
                    aria-hidden
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                {/* content uses AnimatePresence for fade/slide only — outer layout handles height */}
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      id={`faq-content-${i}`}
                      key={`content-${i}`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                      className="px-4 pb-4 text-gray-600 text-sm"
                    >
                      <div className="pt-2">{f.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRATIONS & TRUST */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Integrations & trust</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Connect IAM to your systems and keep governance intact.</p>
          </div>

          <Integrations />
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
              "Intelligent agreement management is the missing layer between signing and actually getting work done.
              When every contract becomes searchable, analyzable, and actionable — with automated renewals,
              obligation tracking, and risk alerts — legal teams shift from being bottlenecks to being
              strategic enablers of business velocity."
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                EV
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Dr. Elena Vasquez</p>
                <p className="text-xs text-gray-500">Chief Technology Officer, SpaceSign</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Ready to make contracts work for your business?</h3>
                <p className="mt-2 text-white/90">Start a free trial, book a demo, or explore plans to see how IAM accelerates your agreements.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Start for Free
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:scale-[1.02] transition-transform"
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}