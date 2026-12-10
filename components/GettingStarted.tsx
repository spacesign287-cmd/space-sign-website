"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  UserPlus,
  FileSignature,
  Send,
  PenTool,
  Sparkles,
  FileText,
  PlayCircle,
  ArrowRight,
  BookOpen,
  Code2,
  ShieldCheck,
  Workflow,
  GitCompareArrows,
  Scale,
  Plug,
  Briefcase,
  Wrench,
  Video,
  HelpCircle,
  LifeBuoy,
  ChevronDown,
  ExternalLink,
  Compass,
  Layers,
} from "lucide-react";
import { FaLinkedin, FaGithub, FaStackOverflow, FaYoutube, FaTwitter } from "react-icons/fa";

export interface GettingStartedFaq {
  q: string;
  a: string;
}

interface GettingStartedProps {
  faqs: GettingStartedFaq[];
}

interface Resource {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  cta: string;
  external?: boolean;
  highlight?: boolean;
}

type TabKey = "start" | "improve";

const getStartedResources: Resource[] = [
  {
    title: "Create your free account",
    description:
      "Sign up in under a minute and start sending documents for signature on the Free plan.",
    href: "https://sign.pmspace.ai/signin",
    icon: UserPlus,
    cta: "Create account",
    external: true,
    highlight: true,
  },
  {
    title: "Getting started guide",
    description:
      "A step-by-step walkthrough of your first upload, AI review, and signature request.",
    href: "/help/docs/getting-started",
    icon: Rocket,
    cta: "Read guide",
  },
  {
    title: "Sign your first PDF",
    description:
      "No account needed. Upload a PDF, add your signature, and download a signed copy in seconds.",
    href: "/esign-pdf",
    icon: FileSignature,
    cta: "Open the tool",
  },
  {
    title: "Send a document for signature",
    description:
      "Add recipients, place fields, and send a request that is legally binding and fully tracked.",
    href: "/help/docs/sending-documents-for-signature",
    icon: Send,
    cta: "Read guide",
  },
  {
    title: "See the signing experience",
    description:
      "Understand exactly what your signers see, from the email invite to the completed audit trail.",
    href: "/help/docs/the-signing-experience",
    icon: PenTool,
    cta: "Read guide",
  },
  {
    title: "Try AI document intelligence",
    description:
      "Upload a contract and get clause extraction, risk highlighting, and document chat in seconds.",
    href: "/products/ai-document-intelligence",
    icon: Sparkles,
    cta: "Explore AI",
  },
  {
    title: "Start from a template",
    description:
      "Use ready-made agreement templates so you can skip the formatting and focus on the terms.",
    href: "/contract-template-library",
    icon: FileText,
    cta: "Browse templates",
  },
  {
    title: "Watch the product tour",
    description:
      "A one-minute tour from document upload to a completed, audit-ready signature.",
    href: "/videos",
    icon: PlayCircle,
    cta: "Watch videos",
  },
];

const improveResources: Resource[] = [
  {
    title: "Review a contract with AI",
    description:
      "A hands-on tutorial that takes you from upload to clause insights and a clear risk summary.",
    href: "/help/tutorials/review-your-first-contract-with-ai",
    icon: Sparkles,
    cta: "Start tutorial",
    highlight: true,
  },
  {
    title: "Build a workflow from a template",
    description:
      "Turn a reusable template into a repeatable signing workflow with fields and routing.",
    href: "/help/tutorials/build-a-signing-workflow-from-a-template",
    icon: Workflow,
    cta: "Start tutorial",
  },
  {
    title: "Compare two contract versions",
    description:
      "Spot changes between drafts and catch the clauses that moved before anything is signed.",
    href: "/help/tutorials/compare-two-contract-versions",
    icon: GitCompareArrows,
    cta: "Start tutorial",
  },
  {
    title: "AI contract analysis explained",
    description:
      "How clause extraction, risk detection, and document chat work together on the platform.",
    href: "/help/guides/ai-contract-analysis-explained",
    icon: BookOpen,
    cta: "Read guide",
  },
  {
    title: "Electronic signature legality",
    description:
      "What makes an e-signature legally binding, and how audit trails and consent fit together.",
    href: "/help/guides/electronic-signature-legality",
    icon: Scale,
    cta: "Read guide",
  },
  {
    title: "Connect through the API",
    description:
      "Move documents and signature requests into your own apps with the developer API.",
    href: "/help/api/api-overview",
    icon: Code2,
    cta: "Read API docs",
  },
  {
    title: "Integration capabilities",
    description:
      "Connect Space Sign to your ERP, CRM, storage, and the tools your team already uses.",
    href: "/features/integration-capabilities",
    icon: Plug,
    cta: "See integrations",
  },
  {
    title: "Security and compliance",
    description:
      "Review how documents and data are protected, and the standards the platform supports.",
    href: "/security",
    icon: ShieldCheck,
    cta: "Review security",
  },
];

const capabilityGroups: {
  title: string;
  description: string;
  icon: React.ElementType;
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Signing basics",
    description: "Everything you need to send, sign, and track a document.",
    icon: FileSignature,
    links: [
      { label: "Sending documents for signature", href: "/help/docs/sending-documents-for-signature" },
      { label: "The signing experience", href: "/help/docs/the-signing-experience" },
      { label: "Templates and reusable workflows", href: "/help/docs/templates-and-reusable-workflows" },
      { label: "Audit trails and signing certificates", href: "/help/docs/audit-trails-and-signing-certificates" },
      { label: "eSign PDF tool", href: "/esign-pdf" },
    ],
  },
  {
    title: "AI & automation",
    description: "Turn dense agreements into clear, actionable insight.",
    icon: Sparkles,
    links: [
      { label: "Uploading and analyzing documents", href: "/help/docs/uploading-and-analyzing-documents" },
      { label: "Review your first contract with AI", href: "/help/tutorials/review-your-first-contract-with-ai" },
      { label: "AI contract analysis explained", href: "/help/guides/ai-contract-analysis-explained" },
      { label: "AI Document Intelligence", href: "/products/ai-document-intelligence" },
      { label: "Artificial Intelligence features", href: "/features/artificial-intelligence" },
    ],
  },
  {
    title: "Integrations & API",
    description: "Bring signing and analysis into the tools you already use.",
    icon: Code2,
    links: [
      { label: "API overview", href: "/help/api/api-overview" },
      { label: "Authentication and access", href: "/help/api/authentication-and-access" },
      { label: "Signature requests", href: "/help/api/signature-requests" },
      { label: "Audit and events", href: "/help/api/audit-and-events" },
      { label: "Integration capabilities", href: "/features/integration-capabilities" },
    ],
  },
  {
    title: "Compliance & security",
    description: "Understand the legal and security foundations of signing.",
    icon: ShieldCheck,
    links: [
      { label: "Electronic signature legality", href: "/help/guides/electronic-signature-legality" },
      { label: "Security and data protection", href: "/help/docs/security-and-data-protection" },
      { label: "Contract lifecycle management basics", href: "/help/guides/contract-lifecycle-management-basics" },
      { label: "Online notarization explained", href: "/help/guides/online-notarization-explained" },
      { label: "Compliance overview", href: "/compliance" },
    ],
  },
];

const helpfulResources: { label: string; href: string; icon: React.ElementType }[] = [
  { label: "Case studies", href: "/case-studies", icon: Briefcase },
  { label: "Blog", href: "/blog", icon: BookOpen },
  { label: "Videos", href: "/videos", icon: Video },
  { label: "Help center", href: "/help", icon: HelpCircle },
  { label: "Free tools", href: "/tools", icon: Wrench },
  { label: "Contract templates", href: "/contract-template-library", icon: FileText },
  { label: "Training & events", href: "/resources/training-events", icon: Layers },
  { label: "Articles", href: "/resources/articles", icon: BookOpen },
];

const communities = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/space-sign-ai/",
    icon: FaLinkedin,
    description: "Connect with the Space Sign team and other professionals using the platform.",
  },
  {
    name: "GitHub",
    href: "https://github.com/pmspaceai7-wq/space-sign",
    icon: FaGithub,
    description: "Explore our open-source projects and contribute to the community.",
  },
  {
    name: "Stack Overflow",
    href: "https://stackoverflow.com/search?q=spacesign",
    icon: FaStackOverflow,
    description: "Ask and answer technical questions about Space Sign integrations and APIs.",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@spacesign-u4h",
    icon: FaYoutube,
    description: "Watch tutorials, product walkthroughs, and feature deep dives.",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/SpaceSign77",
    icon: FaTwitter,
    description: "Follow for product news, tips, and announcements.",
  },
];

const tabs: { key: TabKey; label: string; blurb: string }[] = [
  {
    key: "start",
    label: "Get started",
    blurb: "New to Space Sign? Begin with the essentials and sign your first document.",
  },
  {
    key: "improve",
    label: "Improve your skills",
    blurb: "Already signing? Go deeper with AI review, workflows, the API, and compliance.",
  },
];

function ResourceCard({ resource, index }: { resource: Resource; index: number }) {
  const Icon = resource.icon;
  const className = `group flex h-full flex-col rounded-2xl border p-6 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
    resource.highlight
      ? "border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50"
      : "border-gray-100 bg-white"
  }`;

  const inner = (
    <>
      <span
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
          resource.highlight
            ? "bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-md shadow-purple-500/30"
            : "bg-purple-50 text-purple-700 group-hover:bg-purple-100"
        }`}
      >
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="text-base font-bold text-gray-900 group-hover:text-purple-700">
        {resource.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
        {resource.description}
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 group-hover:text-purple-700">
        {resource.cta}
        {resource.external ? (
          <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        ) : (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        )}
      </span>
    </>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="h-full"
    >
      {resource.external ? (
        <a
          href={resource.href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {inner}
        </a>
      ) : (
        <Link href={resource.href} className={className}>
          {inner}
        </Link>
      )}
    </motion.div>
  );
}

export default function GettingStarted({ faqs }: GettingStartedProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("start");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeResources = activeTab === "start" ? getStartedResources : improveResources;
  const activeTabMeta = tabs.find((tab) => tab.key === activeTab) ?? tabs[0];

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-blue-950 pb-20 pt-28 md:pb-24 md:pt-32">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <div className="absolute -left-16 top-10 h-72 w-72 rounded-full bg-purple-500 mix-blend-multiply blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-blue-500 mix-blend-multiply blur-3xl" />
        </div>

        <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-purple-200 backdrop-blur-sm">
              <Compass className="h-4 w-4" />
              Resources / Get Started
            </div>

            <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              How to get started with Space&nbsp;Sign
            </h1>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-blue-100/80 sm:text-lg">
              Space Sign is not hard to learn when you know where to start. Pick the
              resources that match your level: from signing your first PDF to reviewing
              contracts with AI, building workflows, and connecting the API.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="https://sign.pmspace.ai/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:from-purple-700 hover:to-blue-700"
              >
                Create a free account
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/help/docs/getting-started"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                Read the getting started guide
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
              <Link href="/videos" className="inline-flex items-center gap-1.5 hover:text-white">
                <PlayCircle className="h-4 w-4" /> Watch the product tour
              </Link>
              <Link href="/help" className="inline-flex items-center gap-1.5 hover:text-white">
                <BookOpen className="h-4 w-4" /> Browse the help center
              </Link>
              <Link href="/resources/support" className="inline-flex items-center gap-1.5 hover:text-white">
                <LifeBuoy className="h-4 w-4" /> Contact support
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Choose your level */}
      <section className="bg-gradient-to-b from-gray-50 to-white pb-16 pt-14 dark:from-gray-950 dark:to-gray-900">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Choose your level
            </h2>
            <p className="mt-2 text-gray-600">
              Check the resources we recommend, then work through them at your own pace.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Learning levels"
            className="mx-auto mb-8 flex max-w-xl items-center justify-center gap-2 rounded-2xl border border-gray-200/70 bg-white p-2 shadow-sm"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  aria-controls={`panel-${tab.key}`}
                  id={`tab-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-500/30"
                      : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-gray-500">
            {activeTabMeta.blurb}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id={`panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {activeResources.map((resource, index) => (
                <ResourceCard key={resource.title} resource={resource} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Materials by capability */}
      <section className="border-y border-gray-100 bg-white/70 px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Materials by capability
            </h2>
            <p className="mt-2 text-gray-600">
              Go deeper on a specific part of the platform. Each group links to the
              guides, tutorials, and reference pages that cover it.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilityGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{group.title}</h3>
                      <p className="mt-1 text-sm text-gray-600">{group.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group flex items-start gap-2 text-sm text-gray-600 transition hover:text-purple-700"
                        >
                          <ArrowRight className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-purple-400 transition-transform group-hover:translate-x-0.5" />
                          <span className="group-hover:underline">{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other helpful resources */}
      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Other helpful resources
          </h2>
          <p className="mt-2 text-gray-600">
            Expand your knowledge with proof points, practical tools, and reference material.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {helpfulResources.map((resource) => {
              const Icon = resource.icon;
              return (
                <Link
                  key={resource.href}
                  href={resource.href}
                  className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-md"
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-600 group-hover:bg-purple-50 group-hover:text-purple-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-purple-700">
                    {resource.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Communities */}
      <section className="border-y border-gray-100 bg-white/70 px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Find answers and get support
            </h2>
            <p className="mt-2 text-gray-600">
              There are Space Sign users around the world. Connect with other teams, share
              what you have learned, and get peer support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((community) => {
              const Icon = community.icon;
              return (
                <a
                  key={community.name}
                  href={community.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-md"
                >
                  <Icon className="h-8 w-8 flex-shrink-0 text-purple-600" />
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-purple-700">
                      {community.name}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">{community.description}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-gray-600">
              Quick answers before you dive in.
            </p>
          </div>

          <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-gray-50"
                  >
                    <span className="text-base font-semibold text-gray-900">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 flex-shrink-0 text-purple-500 transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-gray-600">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="container mx-auto max-w-4xl rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-blue-50 p-8 text-center sm:p-10">
          <Rocket className="mx-auto h-8 w-8 text-purple-600" />
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            Ready to sign and review in minutes?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-gray-600">
            Create a free account and start with a single document, or book a demo to see
            how Space Sign fits your team.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:from-purple-700 hover:to-blue-700"
            >
              Start free <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/request-a-demo"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-900 transition hover:bg-gray-50"
            >
              Book a demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
