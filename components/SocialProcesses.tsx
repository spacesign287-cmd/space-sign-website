'use client';
import RelatedIndustries from './RelatedIndustries';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Users,
  Inbox,
  Brain,
  GitBranch,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  FileCheck,
  Search,
  PenLine,
  History,
  Layers,
  HeartHandshake,
  Landmark,
  Globe,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function SocialProcesses() {
  const aiFeatures = [
    {
      icon: Inbox,
      title: 'Consent & Intake Capture',
      description:
        'Collect consent forms, applications, and case documents from web, email, or in-person portals, then route each one to the right program team automatically.',
      color: 'from-rose-600 to-pink-600',
    },
    {
      icon: Brain,
      title: 'Eligibility & Privacy Review',
      description:
        'Let AI extract key data, flag missing consent, and check every document against your privacy and program policies before it moves forward.',
      color: 'from-pink-600 to-violet-600',
    },
    {
      icon: Users,
      title: 'Multi-Party Signatures',
      description:
        'Capture participant, guardian, caseworker, and agency approvals in the right order, even when signers are on different devices or offline.',
      color: 'from-violet-600 to-indigo-600',
    },
    {
      icon: ShieldCheck,
      title: 'Verifiable Audit Trails',
      description:
        'Keep a tamper-evident record of every consent, approval, and signature so any case or grant can be verified in seconds.',
      color: 'from-indigo-600 to-blue-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Social Services & Case Management',
      items: [
        'Intake forms, service agreements, and release of information',
        'Benefits and program enrollment packets',
        'Guardian and authorized-representative consents',
        'Caseworker sign-offs with instant status tracking',
      ],
    },
    {
      title: 'Nonprofits & Community Programs',
      items: [
        'Volunteer waivers and membership applications',
        'Scholarship, grant, and sponsorship agreements',
        'Donor pledges and gift acknowledgment letters',
        'Program participation and photo-release forms',
      ],
    },
    {
      title: 'Public Policy & Civic Engagement',
      items: [
        'Policy acknowledgements and public comment records',
        'Inter-agency and community partnership agreements',
        'Research consent and ethics approval forms',
        'Audit-ready records for funders and regulators',
      ],
    },
  ];

  const processSteps = [
    {
      icon: Search,
      title: 'Capture',
      description: 'Gather consent and program documents from any source into one inbox.',
    },
    {
      icon: GitBranch,
      title: 'Route',
      description: 'Send each case through the right reviewers and approvals automatically.',
    },
    {
      icon: Brain,
      title: 'Review',
      description: 'Let AI extract data, flag missing consent, and check policy compliance.',
    },
    {
      icon: PenLine,
      title: 'Sign',
      description: 'Collect binding signatures from every required party in order.',
    },
    {
      icon: History,
      title: 'Track',
      description: 'Monitor status and keep an immutable, shareable audit trail.',
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* ================= HERO SECTION ================= */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            {/* LEFT SIDE CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1.5">
                <HeartHandshake className="h-4 w-4 text-rose-700" />
                <span className="text-xs font-bold uppercase tracking-wide text-rose-700">
                  SpaceSign for Social Processes
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">
                  Social Process
                </span>{' '}
                Agreements | SpaceSign
              </h1>

              <p className="mb-5 max-w-xl text-lg leading-relaxed text-gray-600">
                Digitize the consents, applications, and case documents behind social programs.
                Capture participants, route approvals, review with AI, and collect signatures across
                social services, nonprofits, and public agencies — all in one auditable workflow.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.pmspace.ai/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-rose-700 hover:to-indigo-700 hover:shadow-lg"
                >
                  Start for Free
                  <Sparkles className="h-4 w-4" />
                </Link>
                <Link
                  href="/request-a-demo"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-lg"
                >
                  Request a Demo
                </Link>
              </div>
            </motion.div>

            {/* RIGHT SIDE PROCESS VISUAL */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl border border-rose-200 bg-white p-5 shadow-2xl">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-lg bg-gradient-to-br from-rose-600 to-indigo-600 p-2">
                      <HeartHandshake className="h-4 w-4 text-white" />
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      New Program Enrollment
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    In progress
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { icon: Inbox, label: 'Consent form received', meta: 'Intake' },
                    { icon: Brain, label: 'AI privacy check', meta: 'Done' },
                    { icon: GitBranch, label: 'Caseworker review', meta: 'Done' },
                    { icon: PenLine, label: 'Participant signature', meta: 'Awaiting' },
                    { icon: ShieldCheck, label: 'Audit trail locked', meta: 'Pending' },
                  ].map((step) => {
                    const Icon = step.icon;
                    return (
                      <div
                        key={step.label}
                        className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/70 px-3.5 py-3"
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex rounded-lg border border-rose-100 bg-white p-2 text-rose-600">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-medium text-gray-800">{step.label}</span>
                        </div>
                        <span className="text-xs font-semibold text-gray-400">{step.meta}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= WHY IT MATTERS ================= */}
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5">
            <HeartHandshake className="h-4 w-4 text-rose-700" />
            <span className="text-sm font-semibold text-rose-700">WHY DIGITIZE SOCIAL PROCESSES</span>
          </div>
          <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
            Serve People Faster, with{' '}
            <span className="bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">
              Every Consent Verified
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-600">
            Social programs run on paperwork — intake forms, consent releases, eligibility checks, and
            signatures from participants, guardians, and caseworkers. When those documents live in
            inboxes and filing cabinets, people wait longer and funders lose confidence. SpaceSign
            turns those paper-heavy processes into a single, auditable digital workflow.
          </p>
        </div>
      </section>

      {/* ================= AI FEATURES ================= */}
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-violet-700" />
              <span className="text-sm font-semibold text-violet-700">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Automate Every Step of the{' '}
              <span className="bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">
                Process
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Replace manual handoffs and paper consent chasing with intelligent workflows that keep
              every participant and program document moving and verifiable.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03, y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer rounded-xl border border-rose-200 bg-white p-6 shadow-md transition-all hover:border-rose-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PROCESS STEPS ================= */}
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5">
              <Layers className="h-4 w-4 text-indigo-700" />
              <span className="text-sm font-semibold text-indigo-700">HOW IT WORKS</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              One Workflow from{' '}
              <span className="bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">
                Intake to Record
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Design a repeatable process once, then let SpaceSign capture, review, sign, and track
              every consent and program document that moves through it.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md"
                >
                  <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-600 to-indigo-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div className="mb-2 flex items-center gap-2">
                    <Icon className="h-5 w-5 text-rose-600" />
                    <h3 className="text-base font-bold text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-600">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= AI IN ACTION ================= */}
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5">
              <Users className="h-4 w-4 text-rose-700" />
              <span className="text-sm font-semibold text-rose-700">USE CASES</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI in Action{' '}
              <span className="bg-gradient-to-r from-rose-600 to-indigo-600 bg-clip-text text-transparent">
                Across Social Programs
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              See how SpaceSign turns everyday consent and program documents into fast, consistent,
              and auditable social processes.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {aiInAction.map((section, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
              >
                <h3 className="mb-4 text-lg font-semibold text-gray-900">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-rose-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRUST / SECTORS ================= */}
      <section className="border-t border-gray-100 bg-white py-10 grid-pattern-bg">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: HeartHandshake,
                title: 'Social Services',
                description:
                  'Case intake, release of information, and service agreements that respect participant privacy and program rules.',
              },
              {
                icon: Landmark,
                title: 'Public Agencies',
                description:
                  'Policy acknowledgements, inter-agency agreements, and public records with verifiable audit trails.',
              },
              {
                icon: Globe,
                title: 'Community & Nonprofits',
                description:
                  'Volunteer waivers, grant agreements, and donor pledges signed in minutes from any device.',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md"
                >
                  <div className="mb-3 inline-flex rounded-lg bg-gradient-to-br from-rose-600 to-indigo-600 p-2.5">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA BAND ================= */}
      <section className="border-t border-gray-100 bg-gradient-to-br from-rose-50 via-pink-50 to-indigo-50 py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-rose-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:p-8">
            <div className="flex items-start gap-4">
              <div className="inline-flex rounded-xl bg-gradient-to-br from-rose-600 to-indigo-600 p-3">
                <FileCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 md:text-2xl">
                  Run every social process on one platform
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-gray-600">
                  Digitize consents, automate intake and routing, and connect every signature to a
                  verifiable audit trail — without switching tools.
                </p>
              </div>
            </div>
            <Link
              href="/request-a-demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-rose-700 hover:to-indigo-700 hover:shadow-lg"
            >
              See It in Action
              <Sparkles className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <RelatedIndustries relatedSlugs={['government', 'nonprofit', 'healthcare']} />
      <Integrations />
    </div>
  );
}
