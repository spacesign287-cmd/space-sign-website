'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Filter,
  Globe2,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Monitor,
  Presentation,
  Send,
  Sparkles,
  Star,
  Users,
  Video,
} from 'lucide-react';
import {
  eventTypes,
  trainingEvents,
  trainingProgram,
  trainingTestimonials,
  type EventFormat,
  type EventType,
} from '@/app/resources/training-events/trainingEventsData';

const typeStyles: Record<EventType, string> = {
  Webinar: 'bg-blue-100 text-blue-700',
  Training: 'bg-purple-100 text-purple-700',
  Workshop: 'bg-amber-100 text-amber-700',
  'User Group': 'bg-emerald-100 text-emerald-700',
  Conference: 'bg-rose-100 text-rose-700',
};

const formatIcons: Record<EventFormat, React.ElementType> = {
  Online: Monitor,
  'On-site': Building2,
  Hybrid: Globe2,
};

const offerings = [
  {
    icon: GraduationCap,
    title: 'Scheduled and custom training',
    description:
      'Public certification courses plus programs tailored to your document types and workflows.',
  },
  {
    icon: Video,
    title: 'Free introductory seminars',
    description:
      'Monthly live sessions for teams evaluating SpaceSign or starting their first rollout.',
  },
  {
    icon: Users,
    title: 'User group meetings',
    description:
      'Peer-led forums where customers share workflow designs, benchmarks, and product feedback.',
  },
  {
    icon: Presentation,
    title: 'Annual customer conference',
    description:
      'A full day of roadmap sessions, customer stories, hands-on labs, and community awards.',
  },
];

const onSiteBenefits = [
  'A program built around your contracts, approval rules, and integrations',
  'Hands-on exercises using your own documents and templates',
  'Fixed rate for up to 15 participants, with travel expenses included',
  'Follow-up materials and a recorded walkthrough for your internal wiki',
];

const participantOptions = ['1–5', '6–15', '16–50', '50+'];

export default function TrainingEvents() {
  const [activeType, setActiveType] = useState<'All' | EventType>('All');
  const [activeDay, setActiveDay] = useState(trainingProgram[0].id);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    participants: participantOptions[1],
    format: 'Online' as EventFormat,
    message: '',
    botField: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle',
  );
  const [formError, setFormError] = useState('');

  const filteredEvents = useMemo(
    () =>
      activeType === 'All'
        ? trainingEvents
        : trainingEvents.filter((event) => event.type === activeType),
    [activeType],
  );

  const currentDay =
    trainingProgram.find((day) => day.id === activeDay) ?? trainingProgram[0];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    if (!form.name.trim() || !form.email.trim()) {
      setFormError('Please add your name and work email.');
      return;
    }

    setStatus('loading');
    try {
      const response = await fetch('/api/template-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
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
              <Sparkles className="h-4 w-4" />
              <span>Resources / Training and Events</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Training and Events
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-purple-100 sm:text-xl">
              The SpaceSign calendar lists upcoming training and agreement
              automation events. Find the what, where, and when for your legal,
              operations, and engineering teams.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#calendar"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-purple-700 shadow-xl transition hover:bg-purple-50"
              >
                View event calendar
                <CalendarDays className="h-4 w-4" />
              </a>
              <a
                href="#request-training"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Notify me about events nearby
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
              {[
                { value: '3 days', label: 'Core certification' },
                { value: '25+', label: 'Sessions a year' },
                { value: 'Live', label: 'Online and on-site' },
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

      <section id="calendar" className="scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
                Calendar
              </p>
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Upcoming training and events
              </h2>
              <p className="mt-3 max-w-2xl text-gray-600">
                Webinars, certification courses, workshops, and customer
                gatherings. Filter by format to plan your quarter.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-gray-500">
              <CalendarDays className="h-4 w-4 text-purple-600" />
              All times shown in SGT (UTC+8)
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 hidden items-center gap-1 text-sm font-medium text-gray-500 sm:inline-flex">
              <Filter className="h-4 w-4" />
              Filter
            </span>
            {eventTypes.map((type) => {
              const count =
                type === 'All'
                  ? trainingEvents.length
                  : trainingEvents.filter((event) => event.type === type).length;
              const active = activeType === type;
              return (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                      : 'bg-white text-gray-700 hover:bg-purple-50 hover:text-purple-700'
                  }`}
                >
                  {type}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-xs ${
                      active ? 'bg-white/20' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event) => {
                const FormatIcon = formatIcons[event.format];
                return (
                  <motion.article
                    key={event.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="group grid gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-purple-200 hover:shadow-lg md:grid-cols-[auto_1fr_auto] md:items-center"
                  >
                    <div
                      className={`flex h-20 w-20 flex-col items-center justify-center rounded-xl text-center ${
                        event.featured
                          ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white'
                          : 'border border-gray-100 bg-gray-50 text-gray-900'
                      }`}
                    >
                      <span className="text-xs font-semibold uppercase tracking-wide">
                        {event.displayMonth}
                      </span>
                      <span className="text-2xl font-bold leading-none">
                        {event.displayDay}
                      </span>
                      <span
                        className={`mt-1 text-[11px] ${
                          event.featured ? 'text-purple-100' : 'text-gray-500'
                        }`}
                      >
                        {event.displayYear}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${typeStyles[event.type]}`}
                        >
                          {event.type}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                          <FormatIcon className="h-3 w-3" />
                          {event.format}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                          <BadgeCheck className="h-3 w-3" />
                          {event.price}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 transition group-hover:text-purple-700">
                        {event.title}
                      </h3>
                      <p className="mt-1 max-w-3xl text-sm leading-relaxed text-gray-600">
                        {event.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {event.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {event.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          {event.host}
                        </span>
                      </div>
                    </div>

                    <div className="md:pl-2">
                      <Link
                        href={event.href}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 md:w-auto"
                      >
                        {event.href.startsWith('#') ? 'Request details' : 'Register'}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-700">
              Don&apos;t see your city or format? We add sessions based on demand
              and can arrange a private cohort.
            </p>
            <a
              href="#request-training"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-purple-700 shadow-sm transition hover:bg-purple-100"
            >
              Notify me about events nearby
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
                Why train with us
              </p>
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Training built around real agreement work
              </h2>
              <div className="mt-4 space-y-4 text-gray-600">
                <p>
                  SpaceSign conducts scheduled and customised training, free
                  introductory seminars, user meetings, and an annual conference
                  for teams sharing their knowledge and experience.
                </p>
                <p>
                  SpaceSign combines electronic signatures, AI contract review,
                  workflow automation, identity verification, and e-notarization
                  in one platform. That breadth raises a practical question: which
                  capability should your team adopt first, and at what level of
                  automation?
                </p>
                <p>
                  Our training has two goals. First, getting your team productive
                  with signing and document workflows. Second, choosing the right
                  AI and automation approach for each agreement type. The program
                  suits new users who want to maximise productivity as well as
                  experienced administrators who want to go deeper. In our
                  experience, most teams are not using platform features they
                  already pay for.
                </p>
                <p>
                  During training you can also get professional assistance with
                  your own SpaceSign project, templates, and integrations.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {offerings.map((offering) => (
                <div
                  key={offering.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-purple-200 hover:shadow-md"
                >
                  <offering.icon className="h-8 w-8 text-purple-600" />
                  <h3 className="mt-4 font-semibold text-gray-900">
                    {offering.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {offering.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Curriculum
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              The SpaceSign training program
            </h2>
            <p className="mt-3 text-gray-600">
              A three-day core program that moves from your first signing
              workflow to AI-assisted review and advanced administration. Every
              day mixes short theory sessions with hands-on exercises.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {trainingProgram.map((day) => {
                const active = activeDay === day.id;
                return (
                  <button
                    key={day.id}
                    onClick={() => setActiveDay(day.id)}
                    className={`rounded-2xl p-5 text-left transition ${
                      active
                        ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                        : 'border border-gray-100 bg-white text-gray-900 hover:border-purple-200'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold uppercase tracking-wide ${
                        active ? 'text-purple-100' : 'text-purple-600'
                      }`}
                    >
                      {day.label}
                    </span>
                    <span className="mt-1 block font-semibold">{day.title}</span>
                    <span
                      className={`mt-2 block text-xs leading-relaxed ${
                        active ? 'text-purple-100' : 'text-gray-500'
                      }`}
                    >
                      {day.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={currentDay.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-purple-600">
                    {currentDay.label}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-gray-900">
                    {currentDay.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                  <Clock className="h-3.5 w-3.5" />
                  4–6 hours per day
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {currentDay.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-600" />
                    <span className="text-sm leading-relaxed text-gray-700">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-500">
                  Certification assessment included on day three.
                </p>
                <a
                  href="#request-training"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg"
                >
                  Reserve a place
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
                On-site
              </p>
              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Custom on-site training
              </h2>
              <div className="mt-4 space-y-4 text-gray-600">
                <p>
                  If your company plans to train more than three people, on-site
                  training usually makes sense. Our instructors come to your
                  facilities, so your team saves time and money on travel.
                </p>
                <p>
                  The program is customised. Tell us which problems matter most
                  and we will put together a dedicated set of presentations and
                  exercises. Topics and exercises are tailored to help you get the
                  most out of the platform.
                </p>
              </div>
              <ul className="mt-6 space-y-3">
                {onSiteBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-600" />
                    <span className="text-sm leading-relaxed text-gray-700">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-xl sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                  <GraduationCap className="h-6 w-6 text-purple-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Private team training
                  </p>
                  <p className="text-xs text-gray-500">
                    Delivered at your office or online
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <span className="text-sm text-gray-600">Format</span>
                  <span className="text-sm font-semibold text-gray-900">
                    On-site or virtual
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <span className="text-sm text-gray-600">Group size</span>
                  <span className="text-sm font-semibold text-gray-900">
                    Up to 15 participants
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <span className="text-sm text-gray-600">Pricing</span>
                  <span className="text-sm font-semibold text-gray-900">
                    Fixed rate, travel included
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Materials</span>
                  <span className="text-sm font-semibold text-gray-900">
                    Exercises and recordings
                  </span>
                </div>
              </div>
              <a
                href="#request-training"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 font-semibold text-white shadow-lg"
              >
                Request on-site training
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-center text-xs text-gray-500">
                All travel expenses are included in the quoted price.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Reviews and testimonials
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              What participants say
            </h2>
            <p className="mt-3 text-gray-600">
              Feedback from legal, operations, IT, and engineering teams that
              attended SpaceSign training.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trainingTestimonials.map((testimonial, index) => (
              <motion.figure
                key={testimonial.name + testimonial.company}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex text-amber-500">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-gray-600">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-sm font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section
        id="request-training"
        className="scroll-mt-24 px-4 pb-20 pt-8 sm:px-6"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-xl">
            <div className="grid lg:grid-cols-2">
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-8 text-white sm:p-10">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-100">
                  Request training
                </p>
                <h2 className="text-3xl font-bold leading-tight">
                  Don&apos;t see your location in the calendar?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-purple-100">
                  Sign up for updates and we will notify you about an event near
                  you. You can also request a private cohort, an on-site program,
                  or a tailored seminar for your team.
                </p>
                <div className="mt-8 space-y-4">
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
                    <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-100" />
                    <div>
                      <p className="text-sm font-semibold">Response time</p>
                      <p className="text-sm text-purple-100">
                        Within one business day, Monday to Friday.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-100" />
                    <div>
                      <p className="text-sm font-semibold">Group formats</p>
                      <p className="text-sm text-purple-100">
                        Public cohorts, private teams, and department rollouts.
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
                      Thanks, {form.name.split(' ')[0] || 'there'}. Our training
                      team will reply within one business day with dates, pricing,
                      and a proposed agenda.
                    </p>
                    <Link
                      href="/resources/support"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 hover:text-purple-800"
                    >
                      Browse support resources
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      Request training or event updates
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="training-name"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Full name
                        </label>
                        <input
                          id="training-name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(event) =>
                            setForm((prev) => ({
                              ...prev,
                              name: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="Alex Tan"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="training-email"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Work email
                        </label>
                        <input
                          id="training-email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(event) =>
                            setForm((prev) => ({
                              ...prev,
                              email: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="alex@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="training-company"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Company
                        </label>
                        <input
                          id="training-company"
                          name="company"
                          type="text"
                          value={form.company}
                          onChange={(event) =>
                            setForm((prev) => ({
                              ...prev,
                              company: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                          placeholder="Company name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="training-participants"
                          className="mb-1 block text-sm font-medium text-gray-700"
                        >
                          Participants
                        </label>
                        <select
                          id="training-participants"
                          name="participants"
                          value={form.participants}
                          onChange={(event) =>
                            setForm((prev) => ({
                              ...prev,
                              participants: event.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                        >
                          {participantOptions.map((option) => (
                            <option key={option} value={option}>
                              {option} people
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <span className="mb-1 block text-sm font-medium text-gray-700">
                        Preferred format
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Online', 'On-site', 'Hybrid'] as EventFormat[]).map(
                          (format) => {
                            const Icon = formatIcons[format];
                            const active = form.format === format;
                            return (
                              <button
                                key={format}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, format }))
                                }
                                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                                  active
                                    ? 'border-purple-500 bg-purple-50 text-purple-700'
                                    : 'border-gray-200 text-gray-600 hover:border-purple-300'
                                }`}
                              >
                                <Icon className="h-4 w-4" />
                                {format}
                              </button>
                            );
                          },
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="training-message"
                        className="mb-1 block text-sm font-medium text-gray-700"
                      >
                        What would you like to cover?
                      </label>
                      <textarea
                        id="training-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            message: event.target.value,
                          }))
                        }
                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-400 focus:ring-4 focus:ring-purple-100"
                        placeholder="Team size, document types, integrations, preferred dates..."
                      />
                    </div>

                    <input
                      type="text"
                      name="botField"
                      value={form.botField}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          botField: event.target.value,
                        }))
                      }
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    {formError && (
                      <p className="text-sm font-medium text-rose-600" role="alert">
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
                          Send request
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-gray-500">
                      We use your details only to respond to this training
                      request.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
