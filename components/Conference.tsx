'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Clock,
  MapPin,
  Monitor,
  Presentation,
  Sparkles,
  Star,
  Users,
  Video,
} from 'lucide-react';

const agenda = [
  {
    organization: 'Acme Legal LLP',
    industry: 'Legal operations',
    title: 'From paper to signed: scaling agreement workflows across 12 offices',
    pdf: '',
    video: '',
  },
  {
    organization: 'Northwind Healthcare',
    industry: 'Healthcare compliance',
    title: 'HIPAA-ready patient consent workflows with tamper-evident audit trails',
    pdf: '',
    video: '',
  },
  {
    organization: 'BluePeak Construction',
    industry: 'Construction contracts',
    title: 'Field e-signatures for change orders and lien waivers on the job site',
    pdf: '',
    video: '',
  },
  {
    organization: 'SpaceSign',
    industry: 'Product roadmap',
    title: 'SpaceSign 2026: richer AI review, deeper automation, and new cloud scale',
    pdf: '',
    video: '',
  },
  {
    organization: 'Meridian Financial',
    industry: 'Financial services',
    title: 'From request to countersignature in minutes: automating loan onboarding',
    pdf: '',
    video: '',
  },
  {
    organization: 'Summit Realty Group',
    industry: 'Real estate',
    title: 'Closing faster: digital offers, disclosures, and lease signatures',
    pdf: '',
    video: '',
  },
  {
    organization: 'Cobalt Manufacturing',
    industry: 'Manufacturing',
    title: 'Supplier agreements and quality sign-offs across a global supply chain',
    pdf: '',
    video: '',
  },
  {
    organization: 'SpaceSign',
    industry: 'AI and automation',
    title: 'AI as a reviewer\u2019s copilot: introducing the SpaceSign AI Assistant',
    pdf: '',
    video: '',
  },
  {
    organization: 'Harbor Logistics',
    industry: 'Transportation',
    title: 'One model, many decisions: end-to-end signing for last-mile service centers',
    pdf: '',
    video: '',
  },
  {
    organization: 'Atlas Insurance',
    industry: 'Insurance',
    title: 'Policy issuance and claims settlements with embedded signing',
    pdf: '',
    video: '',
  },
  {
    organization: 'SpaceSign',
    industry: 'Platform',
    title: 'Scaling agreements: Kubernetes, cloud execution, and the future of SpaceSign',
    pdf: '',
    video: '',
  },
  {
    organization: 'Pioneer Energy',
    industry: 'Oil and gas',
    title: 'Permit and vendor agreements across remote sites with offline signing',
    pdf: '',
    video: '',
  },
];

const workshops = [
  {
    title: 'How to be GIGA: modeling huge, complex agreement portfolios',
    host: 'SpaceSign Consulting',
    description:
      'Move beyond basic signing setups. Learn how enterprise teams structure large agreement portfolios, reusable templates, and approval routing without creating a tangled mess of workflows.',
  },
  {
    title: 'AI contract review in practice: risk detection workshop',
    host: 'SpaceSign AI Team',
    description:
      'Work through real redlined agreements with AI clause extraction, risk scoring, and document chat, then build a reusable review checklist for your team.',
  },
];

const testimonials = [
  {
    quote:
      'It is great to attend the SpaceSign Conference because you can see how the platform is being applied across multiple industries, exchange ideas with peers, and learn the best approach for your own workflows.',
    name: 'Legal Operations Lead',
    company: 'Professional services firm',
  },
  {
    quote:
      'The SpaceSign Conference is a great place to learn more about the product and to receive firsthand information from the SpaceSign team, as well as practitioners with a huge amount of experience.',
    name: 'IT Director',
    company: 'Healthcare organization',
  },
  {
    quote:
      'The biggest benefit I got was meeting other customers at a corporate level we had been working with but did not have personal relationships with. The networking alone was worth it.',
    name: 'Operations Manager',
    company: 'Manufacturing company',
  },
  {
    quote:
      'The value I find in attending the SpaceSign Conference is the multitude of different projects going on with SpaceSign. It really opened my eyes to new ideas we can implement that we might not have thought of before.',
    name: 'Compliance Manager',
    company: 'Insurance company',
  },
];

const archive = [
  {
    year: '2025',
    title: 'SpaceSign Conference 2025',
    date: 'September 9, Online, Global',
    href: '/resources/conference/sc-2025',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
  },
  {
    year: '2024',
    title: 'SpaceSign Conference 2024',
    date: 'September 5, Online, Global',
    href: '/resources/conference/sc-2024',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80',
  },
  {
    year: '2023',
    title: 'SpaceSign Conference 2023',
    date: 'September 5-6, Austin, TX, USA',
    href: '/resources/conference/sc-2023',
    image:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80',
  },
];

export default function Conference() {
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
              <span>Resources / Conference</span>
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              SpaceSign Conference 2026
            </h1>
            <p className="mb-2 text-xl font-semibold text-purple-200">
              September 15 &middot; Online
            </p>
            <p className="mb-8 max-w-2xl text-lg text-purple-100 sm:text-xl">
              #SpaceSignConf26 &mdash; a day of insights, innovation, and
              collaboration. Industry experts and agreement automation
              practitioners from around the world share real-world success
              stories and explore how digital signing drives better decisions.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#agenda"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-purple-700 shadow-xl transition hover:bg-purple-50"
              >
                View conference agenda
                <CalendarDays className="h-4 w-4" />
              </a>
              <a
                href="#register"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Register for free
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
              {[
                { value: '1 day', label: 'Full conference' },
                { value: '25+', label: 'Sessions' },
                { value: 'Online', label: 'Global access' },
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

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-purple-100 bg-white p-8 shadow-sm sm:p-10"
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Thank you for joining
            </p>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Thank You for Joining the SpaceSign Conference
            </h2>
            <p className="mb-4 max-w-3xl text-gray-600">
              Thank you to everyone who joined us for a day of insights,
              innovation, and collaboration. Industry experts and agreement
              automation practitioners from around the world came together to
              share real-world success stories, explore new approaches, and
              discuss how digital signing drives better decisions across
              industries.
            </p>
            <p className="max-w-3xl text-gray-600">
              The SpaceSign team also unveiled a range of platform innovations,
              from richer AI contract review and deeper automation capabilities
              to enhanced cloud scalability, while introducing the SpaceSign AI
              Assistant, designed to help teams review, route, and sign
              agreements more efficiently.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-gray-100">
              <a
                href="https://www.youtube.com/@spacesign0"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-indigo-900">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-xl">
                      <Video className="h-8 w-8 text-purple-700" />
                    </div>
                  </div>
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-sm text-white backdrop-blur-sm">
                    Conference keynote replay
                  </span>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="agenda" className="scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Agenda
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Conference Agenda
            </h2>
            <p className="mt-3 max-w-2xl text-gray-600">
              Customer stories, product sessions, and hands-on workshops from the
              SpaceSign community.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Organization</th>
                    <th className="px-4 py-3 font-semibold">Industry</th>
                    <th className="px-4 py-3 font-semibold">Presentation</th>
                    <th className="px-4 py-3 font-semibold">PDF</th>
                    <th className="px-4 py-3 font-semibold">Video</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {agenda.map((item, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.02 }}
                      className="transition hover:bg-purple-50/40"
                    >
                      <td className="px-4 py-3 font-medium text-gray-900">
                        {item.organization}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {item.industry}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {item.title}
                      </td>
                      <td className="px-4 py-3">
                        {item.pdf ? (
                          <a
                            href={item.pdf}
                            className="text-purple-700 hover:underline"
                          >
                            PDF
                          </a>
                        ) : (
                          <span className="text-gray-300">&mdash;</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {item.video ? (
                          <a
                            href={item.video}
                            className="text-purple-700 hover:underline"
                          >
                            Video
                          </a>
                        ) : (
                          <span className="text-gray-300">&mdash;</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Workshops
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Workshops
            </h2>
          </div>

          <div className="space-y-6">
            {workshops.map((workshop, index) => (
              <motion.div
                key={workshop.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-purple-100">
                    <Presentation className="h-7 w-7 text-purple-700" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {workshop.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-purple-700">
                      {workshop.host}
                    </p>
                    <p className="mt-3 leading-relaxed text-gray-600">
                      {workshop.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Reviews
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              What participants say
            </h2>
            <p className="mt-3 text-gray-600">
              Feedback from legal, operations, IT, and compliance teams that
              attended the SpaceSign Conference.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((t, index) => (
              <motion.figure
                key={t.name + t.company}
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
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-sm font-semibold text-gray-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-500">{t.company}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-600">
              Archive
            </p>
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Conference archive
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {archive.map((item, index) => (
              <motion.a
                key={item.year}
                href={item.href}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:border-purple-200 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-purple-700 backdrop-blur-sm">
                    {item.year}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-700">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{item.date}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section
        id="register"
        className="scroll-mt-24 px-4 pb-20 pt-8 sm:px-6"
      >
        <div className="container mx-auto max-w-4xl rounded-3xl border border-purple-100 bg-white p-8 text-center shadow-xl sm:p-10">
          <BadgeCheck className="mx-auto h-8 w-8 text-purple-600" />
          <h2 className="mt-3 text-2xl font-bold text-gray-900">
            Ready to join the next SpaceSign Conference?
          </h2>
          <p className="mt-2 text-gray-600">
            Register for free and we will send you the agenda, session links, and
            on-demand recordings after the event.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/request-a-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              Register now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resources/training-events"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50"
            >
              Browse all events
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" /> September 15, 2026
            </span>
            <span className="inline-flex items-center gap-1">
              <Monitor className="h-3.5 w-3.5" /> Online, global
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> 09:00&ndash;17:00 SGT
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" /> Virtual
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> Open to all
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
