'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  Clock,
  FileSignature,
  Globe2,
  History,
  KeyRound,
  Landmark,
  Lock,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export interface TimelineFAQ {
  question: string;
  answer: string;
}

interface FeatureTimelineProps {
  faqs: TimelineFAQ[];
}

interface Milestone {
  year: string;
  title: string;
  description: string;
}

interface Era {
  id: string;
  range: string;
  title: string;
  icon: typeof History;
  tagline: string;
  intro: string;
  accent: string;
  tint: string;
  dot: string;
  milestones: Milestone[];
  whyItMatters: string;
}

const eras: Era[] = [
  {
    id: 'cryptographic-foundations',
    range: '1976 – 1991',
    title: 'The Cryptographic Foundations',
    icon: KeyRound,
    tagline: 'Before there were e-signatures, there were the keys and math that make them possible.',
    intro:
      'Electronic signatures rest on decades of cryptography research. The breakthroughs of the 1970s and early 1980s made it possible to prove who sent a document and that it had not been altered — the two guarantees every modern signature depends on.',
    accent: 'from-slate-700 to-slate-500',
    tint: 'bg-slate-100 text-slate-700',
    dot: 'bg-slate-500',
    milestones: [
      {
        year: '1976',
        title: 'Diffie–Hellman key exchange',
        description:
          'Whitfield Diffie and Martin Hellman publish the first public method for two parties to agree on a shared secret over an insecure channel, launching public-key cryptography.',
      },
      {
        year: '1977',
        title: 'The RSA algorithm',
        description:
          'Rivest, Shamir, and Adleman introduce a practical public-key cryptosystem. RSA signatures later become the backbone of many digital signature standards and certificate authorities.',
      },
      {
        year: '1991',
        title: 'Pretty Good Privacy (PGP)',
        description:
          'Phil Zimmermann releases PGP, bringing public-key encryption and signing to the public and demonstrating that verifiable digital signatures could work outside research labs.',
      },
    ],
    whyItMatters:
      'Every signature you collect today is backed by this math: a private key creates a signature, and a public key proves it belongs to the signer.',
  },
  {
    id: 'legal-recognition',
    range: '1995 – 2000',
    title: 'Legal Recognition Arrives',
    icon: Landmark,
    tagline: 'Laws catch up — and electronic signatures become enforceable agreements.',
    intro:
      'Cryptography could prove a signature, but courts still needed rules. A wave of legislation in the late 1990s and 2000 established that an electronic record and signature can carry the same legal weight as ink on paper.',
    accent: 'from-blue-600 to-cyan-500',
    tint: 'bg-blue-50 text-blue-600',
    dot: 'bg-blue-500',
    milestones: [
      {
        year: '1995',
        title: 'Utah Digital Signature Act',
        description:
          'Utah enacts the first US state law to give legal effect to digital signatures, setting an early blueprint for recognizing cryptography-based signing.',
      },
      {
        year: '1999',
        title: 'Uniform Electronic Transactions Act (UETA)',
        description:
          'The National Conference of Commissioners on Uniform State Laws approves UETA, giving states a shared model for treating electronic records and signatures as valid.',
      },
      {
        year: '1999',
        title: 'EU Directive on electronic signatures',
        description:
          'Directive 1999/93/EC establishes a European framework for electronic signatures, laying the groundwork for the eIDAS Regulation that would follow.',
      },
      {
        year: '2000',
        title: 'The US ESIGN Act',
        description:
          'Signed into law on June 30, 2000 and effective October 1, 2000, ESIGN confirms that a signature cannot be denied legal effect solely because it is electronic.',
      },
    ],
    whyItMatters:
      'Legal recognition turned a technical capability into a business tool. Without UETA and ESIGN, no e-signature workflow would be enforceable.',
  },
  {
    id: 'remote-mainstream',
    range: '2011 – 2020',
    title: 'Remote, Mobile, and Mainstream',
    icon: Globe2,
    tagline: 'Signing moves online, onto phones, and into the cloud — and the law keeps pace.',
    intro:
      'As software matured, signing moved from the edge of a process to a constant, everyday activity. Remote video notarization, cloud platforms, and privacy regulation reshaped what people expect from a signing experience.',
    accent: 'from-emerald-600 to-teal-500',
    tint: 'bg-emerald-50 text-emerald-600',
    dot: 'bg-emerald-500',
    milestones: [
      {
        year: '2011',
        title: 'First remote online notarization (RON) law',
        description:
          'Virginia enacts the first US statute allowing notarization over live audio-video, pioneering the remote notarization model now used across many states.',
      },
      {
        year: '2014',
        title: 'eIDAS Regulation adopted',
        description:
          'Regulation (EU) No 910/2014 is adopted on July 23, 2014, defining simple, advanced, and qualified electronic signatures for the European single market.',
      },
      {
        year: '2016',
        title: 'eIDAS takes effect',
        description:
          'From July 1, 2016, qualified electronic signatures carry the same legal effect as handwritten signatures across the EU — a milestone for cross-border signing.',
      },
      {
        year: '2017',
        title: 'E-signature goes enterprise',
        description:
          'DocuSign’s April 2017 IPO signals that electronic signatures have become core business infrastructure rather than a niche technical tool.',
      },
      {
        year: '2018',
        title: 'GDPR raises the bar on data',
        description:
          'The EU’s General Data Protection Regulation applies from May 25, 2018, changing how agreement data, consent, and audit records must be handled.',
      },
      {
        year: '2020',
        title: 'Remote work accelerates adoption',
        description:
          'The pandemic pushes signing online overnight. The US SECURE Notarization Act is introduced to support interstate remote notarization.',
      },
    ],
    whyItMatters:
      'This era is why signing now works from a phone in seconds. It also made compliance, identity, and audit evidence table stakes.',
  },
  {
    id: 'ai-digital-identity',
    range: '2021 – Today',
    title: 'AI, Digital Identity, and Post-Quantum Security',
    icon: BrainCircuit,
    tagline: 'Agreements stop being static files and start becoming intelligent, verifiable records.',
    intro:
      'The next chapter is no longer just about capturing a signature. Digital identity wallets, AI document intelligence, and post-quantum cryptography are turning agreements into verifiable data that can be reviewed, connected, and defended.',
    accent: 'from-purple-600 to-fuchsia-600',
    tint: 'bg-purple-50 text-purple-600',
    dot: 'bg-purple-500',
    milestones: [
      {
        year: '2021',
        title: 'eIDAS 2.0 proposed',
        description:
          'The European Commission proposes a revised eIDAS Regulation that would introduce the EU Digital Identity Wallet and broaden electronic identification.',
      },
      {
        year: '2023',
        title: 'AI document intelligence emerges',
        description:
          'Large language models bring clause extraction, risk review, version comparison, and conversational document chat into everyday signing workflows.',
      },
      {
        year: '2024',
        title: 'eIDAS 2 enters into force',
        description:
          'Regulation (EU) 2024/1183 enters into force, with Digital Identity Wallet provisions phased in for member states and service providers.',
      },
      {
        year: '2024',
        title: 'Post-quantum standards published',
        description:
          'NIST publishes FIPS 203, 204, and 205 in August 2024, including ML-DSA — guidance the industry will use to future-proof digital signatures.',
      },
      {
        year: '2025',
        title: 'Agreements become living records',
        description:
          'Teams connect signature data to obligations, renewals, risk, and downstream systems — moving from storing documents to modeling agreements.',
      },
    ],
    whyItMatters:
      'E-signatures are becoming part of a broader agreement intelligence layer, where identity, content, and evidence are verified together.',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const highlights = [
  { value: '1976', label: 'Public-key cryptography begins' },
  { value: '2000', label: 'ESIGN Act signed in the US' },
  { value: '2016', label: 'eIDAS effective in the EU' },
  { value: '2024', label: 'Post-quantum standards arrive' },
];

const timelinePosts = [
  {
    title: 'The History of Electronic Signatures: From Cryptography to the Cloud',
    description:
      'A narrative walk through five decades of cryptography, law, and software - and why it shapes how you sign today.',
    href: '/blog/history-of-electronic-signatures',
    tag: 'E-Signature History',
    readTime: '11 min read',
  },
  {
    title: 'ESIGN, UETA, and eIDAS Explained',
    description:
      'What makes an electronic signature legally binding, the requirements each framework shares, and how to stay compliant.',
    href: '/blog/esign-ueta-eidas-explained',
    tag: 'Compliance',
    readTime: '10 min read',
  },
  {
    title: 'How AI Is Quietly Changing Contract Review and E-Signature Workflows',
    description:
      'Clause extraction, risk flagging, and version comparison in minutes - plus where human review still matters.',
    href: '/blog/ai-contract-review-evolution',
    tag: 'AI & Technology',
    readTime: '9 min read',
  },
];

export default function FeatureTimeline({ faqs }: FeatureTimelineProps) {
  const [activeId, setActiveId] = useState(eras[0].id);

  useEffect(() => {
    const sections = eras
      .map((era) => document.getElementById(era.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="px-4 pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.5 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2"
              >
                <History className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">E-SIGNATURE HISTORY</span>
              </motion.div>
              <motion.h1
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mb-5 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl"
              >
                The SpaceSign{' '}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Timeline
                </span>
              </motion.h1>
              <motion.p
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-8 max-w-xl text-lg leading-relaxed text-gray-600"
              >
                From the first public-key exchange to AI-reviewed, digitally identified agreements —
                trace the laws and technologies that made electronic signatures trustworthy,
                enforceable, and everyday.
              </motion.p>
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <a
                  href={`#${eras[0].id}`}
                  aria-label="Start reading the timeline"
                  className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-purple-600 to-blue-600 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(124,58,237,0.75),inset_0_1px_0_rgba(255,255,255,0.3)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Explore the timeline</span>
                  <ArrowRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <Link
                  href="/request-a-demo"
                  aria-label="Book a live demo of SpaceSign"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-gray-200/80 bg-white/90 px-8 py-4 text-base font-semibold text-gray-800 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:text-purple-700 hover:shadow-[0_12px_30px_-10px_rgba(124,58,237,0.25)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2"
                >
                  Book a demo
                </Link>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-purple-200 to-blue-200 opacity-40 blur-3xl" />
              <div className="relative rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-2xl backdrop-blur">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Five decades, one signature
                    </p>
                    <p className="font-bold text-gray-900">From math to mainstream</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
                    <Clock className="h-4 w-4" />
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {highlights.map((item) => (
                    <div
                      key={item.value}
                      className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                    >
                      <p className="text-xl font-extrabold text-gray-900">{item.value}</p>
                      <p className="mt-1 text-xs leading-snug text-gray-500">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-3 text-xs font-medium text-purple-700">
                  <BadgeCheck className="h-4 w-4" />
                  Dates reflect public laws and published standards
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 md:pb-24">
        <div className="container mx-auto max-w-[1200px]">
          <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="lg:sticky lg:top-28">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                  On this page
                </p>
                <nav aria-label="Timeline eras">
                  <ol className="space-y-1">
                    {eras.map((era) => {
                      const isActive = activeId === era.id;
                      return (
                        <li key={era.id}>
                          <a
                            href={`#${era.id}`}
                            aria-current={isActive ? 'true' : undefined}
                            className={`group flex items-start gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${
                              isActive
                                ? 'bg-purple-50 text-purple-700'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                          >
                            <span
                              className={`mt-1 h-2.5 w-2.5 flex-shrink-0 rounded-full transition-colors ${
                                isActive ? 'bg-purple-600' : 'bg-gray-300 group-hover:bg-gray-400'
                              }`}
                            />
                            <span>
                              <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
                                {era.range}
                              </span>
                              <span className="font-semibold leading-snug">{era.title}</span>
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-8 -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 lg:hidden">
                {eras.map((era) => (
                  <a
                    key={era.id}
                    href={`#${era.id}`}
                    className="snap-start whitespace-nowrap rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm"
                  >
                    {era.range}
                  </a>
                ))}
              </div>

              <div className="space-y-16">
                {eras.map((era, eraIndex) => {
                  const Icon = era.icon;
                  return (
                    <motion.section
                      key={era.id}
                      id={era.id}
                      {...fadeUp}
                      transition={{ duration: 0.5, delay: 0.05 }}
                      className="scroll-mt-28"
                    >
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wider ${era.tint}`}
                        >
                          <Icon className="h-4 w-4" />
                          {era.range}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                          Era 0{eraIndex + 1}
                        </span>
                      </div>
                      <h2 className="mb-3 text-2xl font-extrabold leading-tight text-gray-900 md:text-3xl lg:text-4xl">
                        {era.title}
                      </h2>
                      <p className="mb-2 text-lg font-medium text-gray-800">{era.tagline}</p>
                      <p className="mb-8 text-base leading-relaxed text-gray-600">{era.intro}</p>

                      <div className="relative mb-8 border-l border-gray-200 pl-6 sm:pl-8">
                        {era.milestones.map((milestone) => (
                          <div key={`${milestone.year}-${milestone.title}`} className="relative pb-8 last:pb-0">
                            <span
                              className={`absolute -left-[33px] top-1.5 h-3.5 w-3.5 rounded-full border-4 border-white ${era.dot} shadow-sm sm:-left-[41px]`}
                              aria-hidden="true"
                            />
                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-lg">
                              <div className="mb-2 flex items-center gap-3">
                                <span className="rounded-md bg-gray-900 px-2 py-0.5 text-xs font-bold tracking-wide text-white">
                                  {milestone.year}
                                </span>
                                <h3 className="text-base font-bold text-gray-900">
                                  {milestone.title}
                                </h3>
                              </div>
                              <p className="text-sm leading-relaxed text-gray-600">
                                {milestone.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div
                        className={`flex items-start gap-3 rounded-2xl bg-gradient-to-r ${era.accent} p-5 text-white shadow-lg`}
                      >
                        <Sparkles className="mt-0.5 h-5 w-5 flex-shrink-0 text-white/80" />
                        <p className="text-sm leading-relaxed text-white/90">
                          <span className="font-bold text-white">Why it matters: </span>
                          {era.whyItMatters}
                        </p>
                      </div>
                    </motion.section>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/70 px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl">
              Where the Timeline{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Goes Next
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              SpaceSign builds on this history with AI document intelligence, secure e-signature,
              remote notarization, and audit-ready evidence in one platform.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'AI document intelligence',
                description:
                  'Extract clauses, flag risks, and ask questions with answers cited back to the source document.',
                href: '/products/ai-document-intelligence',
                icon: BrainCircuit,
              },
              {
                title: 'Electronic signatures',
                description:
                  'Collect legally binding signatures with reusable fields and a tamper-evident audit trail.',
                href: '/electronic-signature-software',
                icon: FileSignature,
              },
              {
                title: 'Online notarization',
                description:
                  'Add remote online notarization with identity verification, secure video, and digital seals.',
                href: '/online-notary-services',
                icon: Scale,
              },
              {
                title: 'Security overview',
                description:
                  'See how documents, identities, and signatures are protected across the platform.',
                href: '/security',
                icon: Lock,
              },
              {
                title: 'Compliance center',
                description:
                  'Review ESIGN, UETA, eIDAS, and industry guidance for electronic agreements.',
                href: '/compliance',
                icon: ShieldCheck,
              },
              {
                title: 'Audit trails explained',
                description:
                  'Understand the evidence behind every signature, consent event, and document version.',
                href: '/audit-trail-explained',
                icon: BadgeCheck,
              },
            ].map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={resource.title}
                  {...fadeUp}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link
                    href={resource.href}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-lg"
                  >
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 text-purple-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 group-hover:text-purple-700">
                        {resource.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        {resource.description}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              Go Deeper on the{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                History of Signing
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Read the articles behind each era, from the laws that made e-signatures binding to the
              AI now reviewing contracts before they are signed.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {timelinePosts.map((post, index) => (
              <motion.div
                key={post.href}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link
                  href={post.href}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl"
                >
                  <span className="mb-3 inline-flex w-fit items-center rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                    {post.tag}
                  </span>
                  <h3 className="mb-2 text-lg font-bold leading-snug text-gray-900 group-hover:text-purple-700">
                    {post.title}
                  </h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
                    {post.description}
                  </p>
                  <span className="inline-flex items-center justify-between text-sm font-semibold text-purple-600">
                    <span className="inline-flex items-center gap-2">
                      Read article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-xs font-medium text-gray-400">{post.readTime}</span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-[900px]">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 md:text-4xl">
              FAQs About E-Signature History
            </h2>
            <p className="text-lg text-gray-600">
              Common questions about how electronic signatures became legal and trusted.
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

      <section className="px-4 pb-16 md:pb-24">
        <div className="container mx-auto max-w-[1200px]">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2c3e5f] via-[#4a3d6f] to-[#6b4c7f] px-6 py-14 text-center shadow-2xl md:px-12"
          >
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-purple-400/20 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-blue-400/20 blur-3xl" />
            <div className="relative">
              <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold text-white md:text-4xl">
                Ready to Sign With the Platform Built for What Comes Next?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
                Combine AI review, electronic signatures, notarization, and audit evidence in one
                secure workflow.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/pricing"
                  aria-label="Start free with SpaceSign"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-4 text-base font-semibold text-gray-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.35)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4a3d6f]"
                >
                  Start free
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/request-a-demo"
                  aria-label="Book a live demo of SpaceSign"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:bg-white/20 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4a3d6f]"
                >
                  Book a demo
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
