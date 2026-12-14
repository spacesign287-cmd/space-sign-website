'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import RelatedIndustries from '@/components/RelatedIndustries';

const capabilities = [
  {
    icon: Workflow,
    title: 'Connect everyday workflows',
    description:
      'Route requests, approvals, and agreements through a consistent process instead of scattered email threads.',
  },
  {
    icon: FileCheck2,
    title: 'Review agreements faster',
    description:
      'Keep contracts and supporting documents together, with AI-assisted review to help teams find important terms.',
  },
  {
    icon: Users,
    title: 'Keep teams aligned',
    description:
      'Coordinate stakeholders, signing order, and status updates across departments and external partners.',
  },
  {
    icon: ShieldCheck,
    title: 'Maintain clear records',
    description:
      'Keep completed agreements and their signing activity organized for later reference.',
  },
];

const workflowStages = [
  {
    title: 'Intake and preparation',
    items: ['Collect requests and supporting documents', 'Start from a template or upload an agreement'],
  },
  {
    title: 'Review and approval',
    items: ['Share documents with the right reviewers', 'Track decisions and outstanding approvals'],
  },
  {
    title: 'Signing and recordkeeping',
    items: ['Send agreements to the required signers', 'Keep completed documents and activity together'],
  },
];

export default function BusinessProcesses() {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      <section className="pb-12 pt-28 md:pb-16 md:pt-32">
        <div className="container mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5">
              <Building2 className="h-4 w-4 text-indigo-700" />
              <span className="text-xs font-bold uppercase tracking-wide text-indigo-700">
                SpaceSign for Business Processes
              </span>
            </div>
            <h1 className="mb-5 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl">
              <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                Business Process Automation
              </span>{' '}
              with eSignatures
            </h1>
            <p className="mb-7 max-w-xl text-lg leading-relaxed text-gray-600">
              Bring document intake, review, approvals, and signing into a more organized
              workflow. SpaceSign helps teams keep agreements moving and completed records easy
              to find.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://sign.pmspace.ai/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:from-indigo-700 hover:to-blue-700 hover:shadow-lg"
              >
                Get started
                <Sparkles className="h-4 w-4" />
              </Link>
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
              >
                Request a demo
              </Link>
            </div>
          </motion.div>

          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-600 p-3 text-white">
                <Workflow className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-indigo-700">A clearer path forward</p>
                <h2 className="text-xl font-bold text-gray-900">From request to signed record</h2>
              </div>
            </div>
            <ol className="space-y-3">
              {['Collect documents', 'Review and approve', 'Sign and store'].map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-4 rounded-xl border border-white bg-white/80 p-4 shadow-sm"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-gray-800">{step}</span>
                  <CheckCircle2 className="ml-auto h-5 w-5 text-indigo-500" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-white py-14">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Put business agreements in motion
            </h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              Give teams a shared way to manage the documents and decisions behind everyday work.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <motion.article
                  key={capability.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-indigo-50 p-3 text-indigo-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{capability.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {capability.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-100 bg-gray-50 py-14">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-9 max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              One workflow across every stage
            </h2>
            <p className="mt-3 text-gray-600">
              See where document work can move from manual handoffs to a visible, repeatable process.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {workflowStages.map((stage) => (
              <article key={stage.title} className="rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="mb-4 text-lg font-bold text-gray-900">{stage.title}</h3>
                <ul className="space-y-3">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-gray-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-indigo-700 to-blue-700 p-7 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">Make the next agreement easier to manage</h2>
              <p className="mt-1 text-sm text-white/85">
                Explore how SpaceSign can fit into your team&apos;s document workflows.
              </p>
            </div>
            <Link
              href="/request-a-demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={['procurement', 'it-operations', 'accounting-and-tax']} />
      <Integrations />
    </div>
  );
}
