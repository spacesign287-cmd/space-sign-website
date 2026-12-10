'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Library,
  Loader2,
  Mail,
  Presentation,
  Scale,
  School,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const resourceCards = [
  {
    icon: GraduationCap,
    title: 'Free version for students',
    description:
      'SpaceSign Learning Edition includes everything needed to start signing documents and learning modern digital-agreement workflows. Students get example documents, guided exercises, and a full audit trail on every signature.',
    cta: 'Create a free account',
    href: 'https://sign.pmspace.ai/signin',
    external: true,
  },
  {
    icon: School,
    title: 'Complete version for academia',
    description:
      'For teachers, researchers, and students who need advanced tools, SpaceSign University provides the full platform for non-commercial teaching and research at special academic pricing.',
    cta: 'Apply for academic access',
    href: '#request-toolkit',
    external: false,
  },
  {
    icon: Library,
    title: 'Educational resources',
    description:
      'Our academic resources include books, how-to videos, webinars, and reference articles. They help students get started and keep building skills in e-signatures, contract automation, and digital trust.',
    cta: 'Browse learning resources',
    href: '/resources/articles',
    external: false,
  },
  {
    icon: Cloud,
    title: 'SpaceSign Cloud for students',
    description:
      'Use the free SpaceSign Cloud to develop agreement workflows online, share templates with classmates, and present signed results to peers and instructors. Dive into the template library and learn from others.',
    cta: 'Open the workspace',
    href: 'https://sign.pmspace.ai/signin',
    external: true,
  },
];

const toolkitItems = [
  'Lesson-ready slide decks on e-signatures, audit trails, and contract automation',
  'Guided signing labs built around sample documents and reusable templates',
  'Document packs with NDAs, offer letters, vendor agreements, and consent forms',
  'Assessment questions and grading rubrics for class assignments',
  'AI review exercises with clause extraction, risk scoring, and document chat',
  'An office-hours session with the SpaceSign education team',
];

const audiences = [
  {
    icon: Scale,
    title: 'Law schools',
    description:
      'Teach contract execution, signatures, and audit evidence with a real platform instead of screenshots.',
  },
  {
    icon: Building2,
    title: 'Business schools',
    description:
      'Run procurement, HR, and sales agreement labs that mirror how modern teams actually sign.',
  },
  {
    icon: FlaskConical,
    title: 'Research administration',
    description:
      'Collect consent forms, collaboration agreements, and approvals with a complete signature trail.',
  },
  {
    icon: School,
    title: 'Operations programs',
    description:
      'Model agreement workflows end to end, from intake and review to signature and archival.',
  },
];

const steps = [
  {
    icon: Download,
    title: 'Create a free account',
    description:
      'Students and educators start with the free Learning Edition. No credit card is required.',
  },
  {
    icon: BadgeCheck,
    title: 'Apply for academic access',
    description:
      'Request the toolkit and tell us about your course or research. We confirm eligibility and share pricing for non-commercial use.',
  },
  {
    icon: Presentation,
    title: 'Bring it into the classroom',
    description:
      'Download the slides, run the signing labs, and use the assessment pack with your own syllabus.',
  },
];

const campusUses = [
  'Law schools',
  'Business schools',
  'Public universities',
  'Research institutes',
  'Community colleges',
  'Student services',
  'Libraries',
  'Continuing education',
];

const faqs = [
  {
    question: 'Is SpaceSign free for students?',
    answer:
      'Yes. The SpaceSign Learning Edition is free for students and includes the core signing workflow, templates, example documents, and audit trails. Students can create an account and start practising immediately.',
  },
  {
    question: 'How do universities get the full version?',
    answer:
      'Faculty, researchers, and departments can request SpaceSign University through the academic toolkit form. We confirm non-commercial eligibility and share academic pricing by email.',
  },
  {
    question: 'What is included in the academic toolkit?',
    answer:
      'The toolkit includes lesson-ready slides, signing labs, document packs, assessment questions, AI review exercises, and an optional office-hours session with our education team.',
  },
  {
    question: 'Can we use SpaceSign for research projects?',
    answer:
      'Yes. The academic license covers non-commercial teaching and research, including consent collection, collaboration agreements, and studies that require a verifiable signature trail.',
  },
  {
    question: 'Are signatures created with SpaceSign legally binding?',
    answer:
      'Yes. SpaceSign signatures are designed to meet the ESIGN Act, eIDAS, UETA, and PIPEDA, and every signed document includes a tamper-evident certificate of completion.',
  },
];

const roleOptions = [
  'Student',
  'Educator',
  'Researcher',
  'Librarian',
  'Administrator',
  'Other',
];

export default function Academia() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    institution: '',
    country: '',
    role: roleOptions[0],
    botField: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  );
  const [formError, setFormError] = useState('');

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    if (!form.firstName.trim()) {
      setFormError('Please add your first name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setFormError('Please add a valid institution email.');
      return;
    }

    setStatus('loading');
    try {
      const name = [form.firstName, form.lastName].filter(Boolean).join(' ');
      const response = await fetch('/api/template-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, name }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
    } catch {
      setStatus('error');
      setFormError('Something went wrong. Please email info@spaceaiapp.com.');
    }
  };

  return (
    <div className="min-h-screen grid-pattern-bg">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 py-20 lg:py-28">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-1/4 h-72 w-72 rounded-full bg-purple-500 blur-3xl" />
          <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-blue-500 blur-3xl" />
        </div>
        <div className="container relative z-10 mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-purple-200 backdrop-blur-sm">
              <GraduationCap className="h-4 w-4" />
              <span>Resources / Academia</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              SpaceSign for Academia
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-purple-100 sm:text-xl">
              Free tools and academic licensing for students, educators, and
              researchers. Bring real e-signatures, contract automation, and AI
              document review into the classroom and the lab.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="https://sign.pmspace.ai/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-purple-700 shadow-xl transition hover:bg-purple-50"
              >
                Start learning for free
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#request-toolkit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Request the academic toolkit
                <Download className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
              {[
                { value: 'Free', label: 'Student edition' },
                { value: 'Full access', label: 'Academic license' },
                { value: 'Global', label: 'Classrooms and labs' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm"
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs text-purple-200">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="resources" className="scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Resources for academia
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Everything a campus needs to teach digital agreements
            </h2>
            <p className="mt-3 text-gray-600">
              SpaceSign gives students a free place to start, educators a full
              teaching platform, and researchers a verifiable signature trail
              they can trust.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {resourceCards.map((card, index) => {
              const Icon = card.icon;
              const ctaClass =
                'mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 transition hover:text-purple-800';
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-purple-200 hover:shadow-lg sm:p-8"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                    <Icon className="h-6 w-6 text-purple-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                    {card.description}
                  </p>
                  {card.external ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ctaClass}
                    >
                      {card.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : card.href.startsWith('#') ? (
                    <a href={card.href} className={ctaClass}>
                      {card.cta}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link href={card.href} className={ctaClass}>
                      {card.cta}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="request-toolkit"
        className="scroll-mt-24 px-4 py-16 sm:px-6"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Academic toolkit
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              The SpaceSign academic toolkit
            </h2>
            <p className="mt-3 text-gray-600">
              A ready-to-teach pack of reading materials, videos, labs, and
              assessments. It is designed to support teaching and help students
              build practical e-signature and contract automation skills.
            </p>
            <p className="mt-3 text-gray-600">
              We provide the toolkit to institutions that include SpaceSign in
              their course or research. Complete the form and we will email the
              instructions and access details.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl">
            <div className="grid lg:grid-cols-2">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-8 text-white sm:p-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                    <ClipboardCheck className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">What is inside</p>
                    <p className="text-xs text-purple-100">
                      Built for a 3&ndash;6 week module
                    </p>
                  </div>
                </div>
                <ul className="mt-8 space-y-4">
                  {toolkitItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-100" />
                      <span className="text-sm leading-relaxed text-purple-50">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-4 border-t border-white/20 pt-6">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-100" />
                    <div>
                      <p className="text-sm font-semibold">Email us directly</p>
                      <a
                        href="mailto:info@spaceaiapp.com"
                        className="text-sm text-purple-100 underline decoration-purple-300 underline-offset-4 hover:text-white"
                      >
                        info@spaceaiapp.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-100" />
                    <div>
                      <p className="text-sm font-semibold">Non-commercial use</p>
                      <p className="text-sm text-purple-100">
                        Academic pricing applies to teaching and research.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-10">
                {status === 'success' ? (
                  <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                    <CheckCircle2 className="h-14 w-14 text-emerald-500" />
                    <h3 className="mt-4 text-2xl font-bold text-gray-900">
                      Request received
                    </h3>
                    <p className="mt-2 max-w-sm text-gray-600">
                      Thanks, {form.firstName || 'there'}. We will email the
                      toolkit instructions and academic access details to{' '}
                      {form.email}.
                    </p>
                    <Link
                      href="/getting-started"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 hover:text-purple-800"
                    >
                      Explore getting started
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      Request the academic toolkit
                    </h3>
                    <p className="text-sm text-gray-500">
                      Tell us a little about where you teach or study.
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="academia-first-name"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          First name
                        </label>
                        <input
                          id="academia-first-name"
                          name="firstName"
                          type="text"
                          required
                          value={form.firstName}
                          onChange={(event) =>
                            update('firstName', event.target.value)
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="Alex"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="academia-last-name"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Last name
                        </label>
                        <input
                          id="academia-last-name"
                          name="lastName"
                          type="text"
                          value={form.lastName}
                          onChange={(event) =>
                            update('lastName', event.target.value)
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="Tan"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="academia-email"
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        Institution email
                      </label>
                      <input
                        id="academia-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                        placeholder="alex@university.edu"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="academia-institution"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Institution
                        </label>
                        <input
                          id="academia-institution"
                          name="institution"
                          type="text"
                          value={form.institution}
                          onChange={(event) =>
                            update('institution', event.target.value)
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="University name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="academia-country"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Country
                        </label>
                        <input
                          id="academia-country"
                          name="country"
                          type="text"
                          value={form.country}
                          onChange={(event) =>
                            update('country', event.target.value)
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="Country"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="academia-role"
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        I am a
                      </label>
                      <select
                        id="academia-role"
                        name="role"
                        value={form.role}
                        onChange={(event) => update('role', event.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                      >
                        {roleOptions.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </div>

                    <input
                      type="text"
                      name="botField"
                      value={form.botField}
                      onChange={(event) => update('botField', event.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    {formError && (
                      <p
                        className="text-sm font-medium text-rose-600"
                        role="alert"
                      >
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:from-purple-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending request
                        </>
                      ) : (
                        <>
                          Request the toolkit
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-gray-500">
                      By continuing, you agree to our{' '}
                      <Link
                        href="/termspolicy/privacypolicy"
                        className="font-medium text-purple-700 hover:underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
                Why it matters
              </p>
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Digital agreements belong in the curriculum
              </h2>
              <p className="mt-4 text-gray-600">
                Graduates enter workplaces where contracts are signed, routed,
                and reviewed digitally. Teaching that workflow on a real platform
                builds the skills employers already expect.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Digital literacy that transfers to legal, HR, sales, and operations roles',
                  'Hands-on practice with audit trails, identity checks, and certificates',
                  'AI review skills for clause extraction, risk scoring, and document chat',
                  'A repeatable lab setup that works across semesters and cohorts',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-600" />
                    <span className="text-sm leading-relaxed text-gray-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-purple-100 bg-gradient-to-br from-purple-50 to-blue-50 p-8 shadow-sm"
            >
              <Sparkles className="h-8 w-8 text-purple-600" />
              <h3 className="mt-4 text-xl font-bold text-gray-900">
                Reading for your syllabus
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Use our reference article on audit trails to explain how
                tamper-evident evidence is captured, stored, and verified for
                every signature.
              </p>
              <Link
                href="/audit-trail-explained"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-purple-700 shadow-sm transition hover:bg-purple-100"
              >
                Read the guide
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
                <FileText className="h-4 w-4" />
                Free to read and cite in coursework
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Who it is for
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Built for every corner of campus
            </h2>
            <p className="mt-3 text-gray-600">
              From first-year seminars to research administration, SpaceSign fits
              the way each department works with documents.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience, index) => {
              const Icon = audience.icon;
              return (
                <motion.div
                  key={audience.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-purple-200 hover:shadow-md"
                >
                  <Icon className="h-8 w-8 text-purple-600" />
                  <h3 className="mt-4 font-semibold text-gray-900">
                    {audience.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {audience.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold text-gray-900">
              Where academia uses SpaceSign
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {campusUses.map((use) => (
                <span
                  key={use}
                  className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-700"
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                  {use}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Get started
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Three steps to your first class
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                >
                  <span className="absolute right-5 top-5 text-4xl font-bold text-purple-100">
                    {index + 1}
                  </span>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                    <Icon className="h-6 w-6 text-purple-700" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              FAQ
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Questions from faculty and students
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  {faq.question}
                  <span className="text-purple-600 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 pt-8 sm:px-6">
        <div className="container mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 p-8 text-center text-white shadow-xl sm:p-12">
          <GraduationCap className="mx-auto h-10 w-10 text-purple-100" />
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Bring SpaceSign into your classroom
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-purple-100">
            Start with the free Learning Edition, then request academic access
            and the toolkit when you are ready to teach.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="https://sign.pmspace.ai/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 shadow-lg transition hover:bg-purple-50"
            >
              Create a free account
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#request-toolkit"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Request the academic toolkit
              <Download className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-6 text-xs text-purple-200">
            Academic pricing applies to non-commercial teaching and research.
          </p>
        </div>
      </section>
    </div>
  );
}
