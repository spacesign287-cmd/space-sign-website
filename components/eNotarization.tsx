'use client';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'framer-motion';
import {
  Shield,
  Video,
  Lock,
  CheckCircle,
  FileText,
  Users,
  Clock,
  Zap,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import AILayerShowcase from '@/components/AILayerShowcase';

export default function ENotarization() {
  const features = [
    {
      icon: Video,
      title: 'AI-Enhanced Remote Online Notarization (RON)',
      description:
        'Advanced online notary services with AI document analysis, secure video sessions, and licensed notaries available 24/7. RON-compliant with real-time identity verification and recorded evidence.',
      color: 'from-indigo-600 to-sky-600',
    },
    {
      icon: Shield,
      title: 'Secure Digital Notary Platform',
      description:
        'Enterprise-grade online notary security with tamper-evident digital seals, cryptographic protection, and comprehensive audit trails for full legal compliance across all jurisdictions.',
      color: 'from-slate-700 to-blue-700',
    },
    {
      icon: Lock,
      title: '24/7 Online Notary Identity Verification',
      description:
        'Advanced signer verification for online notarization including government ID checks, knowledge-based authentication, and biometric verification to meet all state RON requirements.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: Zap,
      title: 'Automated Online Notarization Workflow',
      description:
        'Streamlined digital notary process with automated scheduling, document routing, and instant notarized document delivery. Reduce notarization time from days to minutes.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const steps = [
    {
      title: 'Schedule & verify identity',
      desc: 'Book your online notarization session and complete secure identity verification with government ID and knowledge-based authentication.',
      icon: Clock,
    },
    {
      title: 'Connect with licensed notary',
      desc: 'Join a secure video call with a licensed notary for remote online notarization (RON) with full session recording and legal compliance.',
      icon: Video,
    },
    {
      title: 'Receive notarized documents',
      desc: 'Get your digitally notarized documents instantly with tamper-evident seals, timestamps, and legal certificates. Store securely or download.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 mb-4">
                <Video className="h-4 w-4 text-indigo-700" />
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wide">
                  Online Notary Services
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Online Notary Services & Digital Notarization | SpaceSign
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Leading online notary services with AI-powered document analysis and Remote Online Notarization (RON). Get documents notarized 24/7 by licensed notaries through secure video sessions. RON-compliant with full legal validity.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Start a Session
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  View Pricing & Plans
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-2xl p-4 bg-white border border-gray-100 shadow-lg flex gap-3 items-start"
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-indigo-50 to-white">
                    <Shield className="h-6 w-6 text-indigo-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Legal compliance</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Configured for many jurisdictions — evidence & audit logs included.
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.04 }}
                  className="rounded-2xl p-4 bg-white border border-gray-100 shadow-lg flex gap-3 items-start"
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-50 to-white">
                    <Lock className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Secure storage</div>
                    <div className="text-xs text-gray-500 mt-1">Encrypted vaults and tamper-evident seals for every notarized file.</div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="rounded-2xl p-4 bg-white border border-gray-100 shadow-lg flex gap-3 items-start"
                >
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-50 to-white">
                    <Users className="h-6 w-6 text-violet-600" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Scale for teams</div>
                    <div className="text-xs text-gray-500 mt-1">Manage notaries, roles and approvals across large organizations.</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/enotor.png"
                  alt="Remote notarization session placeholder"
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
                  <Shield className="h-6 w-6 text-indigo-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Secure evidence package</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Encrypted session recording, tamper‑evident audit trail, and downloadable notarization certificate — verifiable anytime.
                    </div>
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
        title="AI assurance for every notarization"
        description="SpaceSign’s Document Chat and Analysis stack reviews power-of-attorney packets, validates signer statements, and lets notaries answer audit questions instantly with cited responses."
        bullets={[
          'Chat-with-Analysis exposes anomalies discovered during ID checks.',
          'Search Result Highlighting helps compliance teams prove precedent across past notarizations.',
        ]}
        align="left"
        className="bg-white"
      />

      {/* EXPERT QUOTE */}
      <section className="py-12 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-white p-8 shadow-lg border border-indigo-100">
            <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-lg font-serif leading-none">&ldquo;</span>
            </div>
            <p className="text-lg text-gray-700 italic leading-relaxed mb-6 pl-2">
              "Remote online notarization is one of the few digital transformation initiatives that delivers
              immediate ROI — reducing notarization time from days to minutes while maintaining the same legal
              assurance as in-person visits. The key is pairing secure video verification with AI that can
              flag document inconsistencies in real time."
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                MR
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Marcus Rivera</p>
                <p className="text-xs text-gray-500">Head of Product, SpaceSign</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Advanced Online Notary Service Features</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Everything needed for secure, compliant remote online notarization (RON) with AI-powered document analysis.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f) => {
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

      {/* HOW IT WORKS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">How remote notarization works</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Clear steps that protect signers and maintain legal evidence.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm"
                >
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

      {/* ONLINE NOTARY SERVICES FAQ SECTION */}
      <Script id="enotarization-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is Remote Online Notarization (RON)?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Remote Online Notarization (RON) allows you to get documents notarized online through a secure video call with a licensed notary. It is legally valid, fully compliant with state regulations, and eliminates the need for in-person meetings.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are online notarizations legally binding in all states?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, online notarizations performed through SpaceSign are legally binding and accepted in all 50 states. Our RON platform complies with state-specific requirements and provides tamper-evident digital records with full audit trails.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does AI enhance the online notarization process?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign AI analyzes documents before notarization to identify required signatures, detect potential issues, and ensure all necessary elements are present. This reduces delays and ensures a smooth notarization process.',
              },
            },
            {
              '@type': 'Question',
              name: 'What types of documents can be notarized online?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Most documents can be notarized online including power of attorney forms, real estate documents, legal affidavits, business contracts, loan documents, and personal agreements. Some states may have restrictions on specific document types like wills.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does an online notarization session take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Most online notarization sessions take 5-15 minutes to complete. The process includes identity verification, document review with the notary, signing, and receiving your notarized documents instantly.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is online notarization secure and private?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. SpaceSign uses bank-level encryption, secure video technology, and tamper-evident digital seals. All notarization sessions are recorded and stored securely for compliance, and your personal information is protected with enterprise-grade security.',
              },
            },
          ],
        })}
      </Script>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Online Notary Services FAQ</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Common questions about remote online notarization (RON) and our AI-powered digital notary platform.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What is Remote Online Notarization (RON)?
              </h3>
              <p className="text-gray-600">
                Remote Online Notarization (RON) allows you to get documents notarized online through a secure video call with a licensed notary. It is legally valid, fully compliant with state regulations, and eliminates the need for in-person meetings.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Are online notarizations legally binding in all states?
              </h3>
              <p className="text-gray-600">
                Yes, online notarizations performed through SpaceSign are legally binding and accepted in all 50 states. Our RON platform complies with state-specific requirements and provides tamper-evident digital records with full audit trails.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How does AI enhance the online notarization process?
              </h3>
              <p className="text-gray-600">
                SpaceSign AI analyzes documents before notarization to identify required signatures, detect potential issues, and ensure all necessary elements are present. This reduces delays and ensures a smooth notarization process.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What types of documents can be notarized online?
              </h3>
              <p className="text-gray-600">
                Most documents can be notarized online including power of attorney forms, real estate documents, legal affidavits, business contracts, loan documents, and personal agreements. Some states may have restrictions on specific document types like wills.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How long does an online notarization session take?
              </h3>
              <p className="text-gray-600">
                Most online notarization sessions take 5-15 minutes to complete. The process includes identity verification, document review with the notary, signing, and receiving your notarized documents instantly.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is online notarization secure and private?
              </h3>
              <p className="text-gray-600">
                Absolutely. SpaceSign uses bank-level encryption, secure video technology, and tamper-evident digital seals. All notarization sessions are recorded and stored securely for compliance, and your personal information is protected with enterprise-grade security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Trusted Online Notary Platform with Seamless Integrations</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Connect our online notary services to your existing business systems for streamlined document workflows.</p>
          </div>

          <Integrations />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Ready to experience AI-powered online notary services?</h3>
                <p className="mt-2 text-white/90">Join thousands using SpaceSign's remote online notarization platform. Get documents notarized by licensed notaries 24/7 with full legal validity.</p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Start Notarization
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:scale-[1.02] transition-transform"
                >
                  View Pricing Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}