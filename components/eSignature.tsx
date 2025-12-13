'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Signature,
  CheckCircle,
  Lock,
  Zap,
  FileText,
  Users,
  Sparkles,
  Clock,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import AILayerShowcase from '@/components/AILayerShowcase';

export default function ESignature() {
  const features = [
    {
      icon: Signature,
      title: 'Handwritten Signature Generator & PDF Signing',
      description:
        'Create digital signatures online with our advanced handwritten signature generator. Draw signatures and sign PDFs instantly — legally valid and audit-ready across all devices.',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: Lock,
      title: 'Enterprise-grade security',
      description:
        'Encryption, tamper-evident audit trails, and advanced signer authentication to protect every agreement.',
      color: 'from-sky-600 to-blue-700',
    },
    {
      icon: Zap,
      title: 'Automate approval workflows',
      description:
        'Create conditional routing, reminders, and automated steps so agreements move faster with less manual work.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: 'Templates & bulk sends',
      description:
        'Save templates for repeatable agreements and send to many recipients with a single action.',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const steps = [
    {
      title: 'Prepare',
      desc: 'Upload or build your agreement, add fields and recipients in seconds.',
      icon: FileText,
    },
    {
      title: 'Send',
      desc: 'Deliver via email, SMS or direct link — recipients sign on any device.',
      icon: Sparkles,
    },
    {
      title: 'Complete',
      desc: 'Receive signed, timestamped and auditable documents ready to store or process.',
      icon: CheckCircle,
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
                <Signature className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  SpaceSign eSignature
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Handwritten Signature Generator & PDF Signing Online — Secure e-Signatures Made Easy
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Create digital signatures with our advanced handwritten signature generator. Draw signatures and sign PDFs online instantly. Legal electronic signatures for modern businesses — fast, secure, and fully auditable.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Start for Free
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  View Plans & Pricing
                </Link>
              </div>

              {/* Replacement for numbered stats: benefit-driven micro-cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Zap className="h-6 w-6 text-emerald-500" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Automate approvals</div>
                      <div className="text-xs text-gray-500">Reduce manual steps with smart routing & reminders.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Try a template and send your first agreement in under 2 minutes.</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Lock className="h-6 w-6 text-sky-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Enterprise-grade security</div>
                      <div className="text-xs text-gray-500">Encryption, audit trails and signer verification.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Compliant for business and legal needs — configurable auth options.</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Users className="h-6 w-6 text-violet-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Plug into your stack</div>
                      <div className="text-xs text-gray-500">Integrate with CRM, storage and workflow tools.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Pre-built connectors and robust APIs to keep data flowing.</div>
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
                {/* placeholder hero image */}
                <Image
                  src="/images/esign1.png"
                  alt="People signing documents on mobile and desktop"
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
                  <Shield className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Signing insights & audit</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Receive tamper-evident audit trails, signer IP & device metadata, and downloadable certificates — keep every agreement verifiable.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 rounded-md bg-purple-600 px-3 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition"
                  >
                    View Plans
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Why choose SpaceSign eSignature?</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Everything your team needs to prepare, sign, and process agreements — secure,
              compliant, and easy to use.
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
            <h2 className="text-2xl font-bold text-gray-900">How eSignature works</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Simple steps to go from draft to signed agreement.
            </p>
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

      <AILayerShowcase
        title="SpacE-Sign AI for every signature packet"
        description="Launch Document Chat and Document Analysis directly from a signing workspace to interrogate term sheets, collect risk flags, and answer stakeholder questions before the document is routed."
        bullets={[
          'Chat-with-Analysis keeps approvers aligned without forwarding PDFs.',
          'Search Result Highlighting inside the agreement repository spots policy mismatches instantly.',
        ]}
        align="left"
        className="bg-gray-50"
      />

      {/* TRUST & INTEGRATIONS */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Trusted by teams and integrated with your tools</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Connect SpaceSign to the apps you already use to keep data flowing smoothly.
            </p>
          </div>

          <Integrations />
        </div>
      </section>

      {/* FINAL CTA / PRICING REDIRECT */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Ready to modernize how you sign agreements?</h3>
                <p className="mt-2 text-white/90">
                  Start a free trial or explore plans built for teams of all sizes. Move faster, save money,
                  and keep agreements secure and compliant.
                </p>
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
