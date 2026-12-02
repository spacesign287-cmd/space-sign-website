'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Braces,
  Building2,
  Cloud,
  Code2,
  FileJson,
  Globe2,
  Layers,
  Lock,
  Plug,
  Radio,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

export interface IntegrationCapabilitiesFAQ {
  question: string;
  answer: string;
}

interface IntegrationCapabilitiesProps {
  faqs: IntegrationCapabilitiesFAQ[];
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const whyItems = [
  {
    title: 'Connect signing to enterprise systems',
    description:
      'Embed SpaceSign into ERP, CRM, MRP, and BI tools so agreements become a native step in your operational workflow, not a side process.',
    icon: Building2,
  },
  {
    title: 'Use real-time data',
    description:
      'Pull live customer, product, and pricing data into templates and route completed agreements back to the systems that run your business.',
    icon: Radio,
  },
  {
    title: 'Automate experimentation and decisions',
    description:
      'Trigger approvals, notifications, and downstream actions the moment a document is signed, reducing time-to-close and manual hand-offs.',
    icon: Zap,
  },
  {
    title: 'Integrate AI into agreement workflows',
    description:
      'Feed AI review findings into routing, signature, notarization, and audit so intelligence flows from analysis to execution in one platform.',
    icon: Sparkles,
  },
];

const capabilityGroups = [
  {
    icon: Building2,
    title: 'Enterprise & External Data Sources',
    items: [
      {
        heading: 'Enterprise system integration',
        text: 'Connect with ERP, CRM, MRP, and BI systems so signed agreements update records, trigger workflows, and feed reporting automatically.',
      },
      {
        heading: 'Live data import and export',
        text: 'Populate templates from live feeds or static formats such as CSV, Excel, JSON, and XML, and export signed data back to your stack.',
      },
      {
        heading: 'Database integration',
        text: 'Read and write to SQL and NoSQL databases to keep agreement data synchronized with your source of truth.',
      },
      {
        heading: 'RESTful APIs',
        text: 'Exchange data with web applications, internal services, and IoT platforms through a documented REST API.',
      },
    ],
  },
  {
    icon: Braces,
    title: 'SpaceSign Cloud API',
    items: [
      {
        heading: 'Automate simulation-free runs',
        text: 'Create envelopes, send for signature, check status, and download completed documents programmatically.',
      },
      {
        heading: 'Pass parameters and retrieve results',
        text: 'Supply signer, field, and document data at runtime and receive signed artifacts and audit trails in response.',
      },
      {
        heading: 'Embedded signing',
        text: 'Embed signing ceremonies inside your own dashboards, portals, and SaaS products with a branded, seamless experience.',
      },
    ],
  },
  {
    icon: Code2,
    title: 'SDKs and Developer Tooling',
    items: [
      {
        heading: 'Language SDKs',
        text: 'Client libraries for JavaScript, Python, and .NET to accelerate integration and reduce boilerplate.',
      },
      {
        heading: 'Webhooks and events',
        text: 'Subscribe to envelope, signer, and document events to drive real-time automations in your systems.',
      },
      {
        heading: 'Sandbox and test mode',
        text: 'Develop and validate integrations safely with test credentials and sample data before going live.',
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Identity, Security, and Compliance',
    items: [
      {
        heading: 'SSO and identity providers',
        text: 'Integrate with SAML and OIDC identity providers to manage access and centralize authentication.',
      },
      {
        heading: 'Audit trails and evidence',
        text: 'Export tamper-evident audit records and signed documents to your compliance and records systems.',
      },
      {
        heading: 'Encryption and data residency',
        text: 'Protect data in transit and at rest and align with your residency and retention requirements.',
      },
    ],
  },
  {
    icon: Sparkles,
    title: 'AI and Automation',
    items: [
      {
        heading: 'AI review results',
        text: 'Route clause extraction, risk flags, and summaries into approvals and signature requests automatically.',
      },
      {
        heading: 'Workflow orchestration',
        text: 'Connect SpaceSign to optimizers, rules engines, and business logic to explore best-case outcomes.',
      },
      {
        heading: 'Synthetic and test data',
        text: 'Generate representative agreement data for testing integrations and training internal models.',
      },
    ],
  },
  {
    icon: Globe2,
    title: '3D, Maps, and Visualization',
    items: [
      {
        heading: 'Embedded document viewers',
        text: 'Render signed documents and audit evidence inside your own applications and BI dashboards.',
      },
      {
        heading: 'Geographic and location data',
        text: 'Attach location, jurisdiction, and region context to agreements for compliance and routing.',
      },
      {
        heading: 'Version control',
        text: 'Track changes to templates and workflows with Git-friendly exports for distributed teams.',
      },
    ],
  },
];

const caseStudies = [
  {
    company: 'Acme Corp',
    title: 'CRM-driven agreement automation cuts cycle time by 60%',
    description:
      'SpaceSign connected to Salesforce and NetSuite to auto-generate, route, and archive contracts from a single trigger.',
    href: '/case-studies',
  },
  {
    company: 'Globex',
    title: 'Embedded signing inside a customer portal',
    description:
      'White-labeled signing ceremonies increased completion rates and kept users inside the product experience.',
    href: '/case-studies',
  },
  {
    company: 'Initech',
    title: 'AI review results feed approval workflows',
    description:
      'Clause extraction and risk flags route directly into legal review and signature, shrinking review time.',
    href: '/case-studies',
  },
];

const developerResources = [
  { title: 'Documentation', description: 'Access SpaceSign Help', href: '/help', icon: BookOpen },
  { title: 'Tutorials and videos', description: 'Watch how-to videos', href: '/videos', icon: Terminal },
  { title: 'API reference', description: 'Read the API docs', href: '/api', icon: FileJson },
  { title: 'Cloud API', description: 'Learn the Cloud API', href: '/help', icon: Cloud },
  { title: 'SDKs', description: 'JavaScript, Python, .NET', href: '/help', icon: Code2 },
  { title: 'Webhooks', description: 'Event reference', href: '/help', icon: Radio },
  { title: 'Embedded signing', description: 'Integration guide', href: '/help', icon: Layers },
  { title: 'Security', description: 'Security overview', href: '/security', icon: Lock },
];

export default function IntegrationCapabilities({ faqs }: IntegrationCapabilitiesProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-16 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100 backdrop-blur"
            >
              <Plug className="h-4 w-4" />
              Integration Capabilities
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Integration Capabilities{' '}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent">
                in SpaceSign
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300"
            >
              Leverage the full power of agreement automation by integrating SpaceSign with your
              existing tech stack, data sources, and enterprise systems.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.19 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="https://sign.pmspace.ai"
                className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-slate-900 shadow-[0_12px_32px_-12px_rgba(139,92,246,0.7)] ring-1 ring-white/60 transition-all duration-300 hover:-translate-y-0.5 sm:w-auto"
              >
                <span className="relative">Start free trial</span>
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
              <Link
                href="/request-a-demo"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                Talk to an expert
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-violet-950/50 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-xs font-medium text-slate-400">Integration hub</span>
              </div>
              <div className="mt-4 space-y-3">
                {['ERP connected', 'CRM synced', 'Webhooks live', 'Audit exported'].map(
                  (item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.12 }}
                      className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.04] px-3 py-2.5"
                    >
                      <span className="text-sm text-slate-300">{item}</span>
                      <span className="text-xs font-semibold text-emerald-300">Active</span>
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Integration Matters */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Why Integration Matters
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              In a modern enterprise, systems do not operate in isolation. They rely on dynamic
              data, real-time communication, and seamless process alignment. Unlock the full
              potential of agreement automation by integrating SpaceSign into your infrastructure.
            </p>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Integration Capabilities */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Key Integration Capabilities
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Integration capabilities let you embed SpaceSign into larger enterprise ecosystems,
              connect to real-world data sources, and use powerful tools to support smarter
              decisions.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {capabilityGroups.map((group, gIndex) => {
              const GroupIcon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: gIndex * 0.06 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md">
                      <GroupIcon className="h-6 w-6" />
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{group.title}</h3>
                  </div>
                  <div className="space-y-4">
                    {group.items.map((item) => (
                      <div key={item.heading} className="rounded-xl border border-gray-100 bg-slate-50/60 p-4">
                        <h4 className="mb-1 text-sm font-bold text-gray-900">{item.heading}</h4>
                        <p className="text-sm leading-relaxed text-gray-600">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How Companies Use Integration */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              How Companies Use Integration in Real Life
            </h2>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {caseStudies.map((cs, index) => (
              <motion.div
                key={cs.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-lg"
              >
                <span className="mb-3 inline-block rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                  {cs.company}
                </span>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{cs.title}</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">{cs.description}</p>
                <Link
                  href={cs.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600"
                >
                  Read case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/case-studies"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-gray-200/80 bg-white px-8 py-4 text-base font-semibold text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-purple-50/50 hover:text-purple-700"
            >
              More case studies
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Developer Resources */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Developer Resources
            </h2>
          </motion.div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {developerResources.map((res, index) => {
              const Icon = res.icon;
              return (
                <motion.div
                  key={res.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                >
                  <Link
                    href={res.href}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-lg"
                  >
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-purple-700">
                        {res.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">{res.description}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f] px-6 py-14 text-center shadow-2xl md:px-12"
          >
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-purple-400/20 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
                Need Help With Integration? Talk to Our Team
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
                Our specialists can help you connect SpaceSign to your systems, data, and workflows.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/request-a-demo"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1"
                >
                  Contact us
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/pricing"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:bg-white/20"
                >
                  View pricing
                </Link>
              </div>
            </div>
            <br />
          </motion.div>
        </div>
      </section>
      

      {/* FAQ */}
      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[900px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              FAQs About SpaceSign Integrations
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about connecting SpaceSign to your systems.
            </p>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.details
                key={faq.question}
                {...fadeUp}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  {faq.question}
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
