'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MessageCircle,
  BookOpen,
  Video,
  FileText,
  Briefcase,
  Wrench,
  Shield,
  HelpCircle,
  ArrowRight,
  Star,
  CheckCircle,
  Users,
  GraduationCap,
  Presentation,
} from 'lucide-react';
import { FaLinkedin, FaGithub, FaStackOverflow, FaYoutube, FaTwitter } from 'react-icons/fa';

const communities = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/space-sign-ai/',
    icon: FaLinkedin,
    description: 'Connect with the SpaceSign team and other professionals using the platform.',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/pmspaceai7-wq/space-sign',
    icon: FaGithub,
    description: 'Explore our open-source projects and contribute to the community.',
  },
  {
    name: 'Stack Overflow',
    href: 'https://stackoverflow.com/search?q=spacesign',
    icon: FaStackOverflow,
    description: 'Ask and answer technical questions about SpaceSign integrations and APIs.',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@spacesign-u4h',
    icon: FaYoutube,
    description: 'Watch tutorials, product walkthroughs, and feature deep dives.',
  },
  {
    name: 'X (Twitter)',
    href: 'https://x.com/SpaceSign77',
    icon: FaTwitter,
    description: 'Follow for product news, tips, and announcements.',
  },
];

const resources = [
  { name: 'Help Center', href: '/help', icon: BookOpen, description: 'Documentation, tutorials, guides, and API concepts.' },
  { name: 'Case Studies', href: '/case-studies', icon: Briefcase, description: 'Real customer results across industries.' },
  { name: 'Blog', href: '/blog', icon: BookOpen, description: 'Guides, comparisons, and best practices.' },
  { name: 'Articles', href: '/resources/articles', icon: FileText, description: 'In-depth articles and reference material.' },
  { name: 'Books', href: '/resources/books', icon: BookOpen, description: 'Practical textbooks and tutorials.' },
  { name: 'For Academia', href: '/resources/academia', icon: GraduationCap, description: 'Free student edition, academic licensing, and teaching toolkit.' },
  { name: 'Training & Events', href: '/resources/training-events', icon: GraduationCap, description: 'Live training, workshops, and upcoming events.' },
  { name: 'Conference', href: '/resources/conference', icon: Presentation, description: 'Annual SpaceSign conference and archive.' },
  { name: 'Videos', href: '/videos', icon: Video, description: 'Tutorials and product demos.' },
  { name: 'Free Tools', href: '/tools', icon: Wrench, description: 'Contract risk, comparison, and ROI calculators.' },
  { name: 'Contract Templates', href: '/contract-template-library', icon: FileText, description: 'Ready-to-use agreement templates.' },
  { name: 'FAQ', href: '/faq', icon: HelpCircle, description: 'Answers to common questions.' },
  { name: 'Security', href: '/security', icon: Shield, description: 'How we protect your documents and data.' },
];

const contacts = [
  {
    icon: Mail,
    title: 'Customer Support',
    detail: 'support@spaceaiapp.com',
    href: 'mailto:support@spaceaiapp.com',
    description: 'For account, billing, and technical support questions.',
  },
  {
    icon: Mail,
    title: 'General & Sales',
    detail: 'info@spaceaiapp.com',
    href: 'mailto:info@spaceaiapp.com',
    description: 'For general inquiries and sales conversations.',
  },
  {
    icon: Phone,
    title: 'Phone',
    detail: '+65 8611 1900',
    href: 'tel:+6586111900',
    description: 'Call us during business hours for direct assistance.',
  },
  {
    icon: MessageCircle,
    title: 'Request a Demo',
    detail: 'Book a guided walkthrough',
    href: '/request-a-demo',
    description: 'See SpaceSign in action and discuss your needs.',
  },
];

const testimonials = [
  {
    quote:
      'When I run into problems, I can ask a question before I go home and usually have an answer by the time I wake up. Without the SpaceSign support team we would not be able to use the platform on as many projects as we do.',
    name: 'Operations Manager',
    company: 'Healthcare organization',
  },
  {
    quote:
      'Absolutely superb support team from both a technical and account management perspective. They help us get the most out of every feature.',
    name: 'IT Director',
    company: 'Consulting firm',
  },
  {
    quote:
      'The support team is amazing. They are very helpful and are helping me understand how to use the software properly and how the different modules can come together to solve my problem.',
    name: 'Legal Counsel',
    company: 'Professional services',
  },
  {
    quote:
      'Support help has been crucial for the development of my project. The team was always kind and very quick in their responses. Thank you so much.',
    name: 'Project Lead',
    company: 'Construction company',
  },
];

const supportPlans = [
  { name: 'Free', support: 'Community and knowledge base', highlight: false },
  { name: 'Individual', support: 'Email support', highlight: false },
  { name: 'Lite', support: 'Priority email support', highlight: false },
  { name: 'Pro', support: 'Priority support and dedicated account management', highlight: true },
];

export default function Support() {
  return (
    <div className="min-h-screen grid-pattern-bg">
      <section className="px-4 pb-4 pt-16 sm:px-6 md:pt-24">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-purple-600">
            SpaceSign Support
          </p>
          <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Support and Forums
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
            Find help, connect with other SpaceSign users, and get the most out of your
            AI-powered contract analysis and electronic signature platform.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Communities</h2>
          <p className="mb-6 max-w-3xl text-gray-600">
            SpaceSign has user communities on LinkedIn, GitHub, Stack Overflow, YouTube, and X.
            They are ideal for networking with other SpaceSign users, discussing issues, and
            exchanging ideas.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((c) => (
              <a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-purple-200 hover:shadow-md"
              >
                <c.icon className="h-8 w-8 flex-shrink-0 text-purple-600" />
                <div>
                  <p className="font-semibold text-gray-900 group-hover:text-purple-700">{c.name}</p>
                  <p className="mt-1 text-sm text-gray-600">{c.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Resources</h2>
          <p className="mb-6 max-w-3xl text-gray-600">
            Take advantage of these SpaceSign learning resources to find answers and further
            your document workflow skills.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {resources.map((r) => (
              <Link
                key={r.name}
                href={r.href}
                className="group flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-purple-200 hover:shadow-md"
              >
                <r.icon className="h-6 w-6 flex-shrink-0 text-purple-600" />
                <div>
                  <p className="font-semibold text-gray-900 group-hover:text-purple-700">{r.name}</p>
                  <p className="mt-1 text-xs text-gray-600">{r.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Ask a question</h2>
          <p className="mb-6 max-w-3xl text-gray-600">
            If you use SpaceSign and need to contact our support team, reach out through one of
            the channels below. We will respond as soon as possible. Priority support is
            available on paid plans.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contacts.map((c) => (
              <a
                key={c.title}
                href={c.href}
                className="group flex flex-col rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:border-purple-200 hover:shadow-md"
              >
                <c.icon className="h-8 w-8 text-purple-600" />
                <p className="mt-3 font-semibold text-gray-900 group-hover:text-purple-700">{c.title}</p>
                <p className="mt-1 text-sm font-medium text-purple-700">{c.detail}</p>
                <p className="mt-2 text-xs text-gray-600">{c.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Support reviews</h2>
          <p className="mb-6 max-w-3xl text-gray-600">
            What our customers say about the SpaceSign support experience.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-3 flex text-yellow-500">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-gray-600">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-xs text-gray-500">{t.company}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Support by plan</h2>
          <p className="mb-6 max-w-3xl text-gray-600">
            To be eligible for priority support, you must have an active paid plan. Review the
            support level included with each plan below.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportPlans.map((p) => (
              <div
                key={p.name}
                className={`rounded-xl border p-5 shadow-sm ${
                  p.highlight
                    ? 'border-purple-300 bg-purple-50'
                    : 'border-gray-100 bg-white'
                }`}
              >
                <p className="text-lg font-bold text-gray-900">{p.name}</p>
                <p className="mt-2 text-sm text-gray-600">{p.support}</p>
                {p.highlight && (
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-purple-700">
                    <CheckCircle className="h-3.5 w-3.5" /> Recommended
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              View pricing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/request-a-demo"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50"
            >
              Request a demo
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 pt-4 sm:px-6">
        <div className="container mx-auto max-w-4xl rounded-2xl border border-purple-100 bg-white/80 p-8 text-center">
          <Users className="mx-auto h-8 w-8 text-purple-600" />
          <h2 className="mt-3 text-2xl font-bold text-gray-900">Need help right now?</h2>
          <p className="mt-2 text-gray-600">
            Email support@spaceaiapp.com or call +65 8611 1900 and our team will assist you.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="mailto:support@spaceaiapp.com"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg"
            >
              Email support <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-900 hover:bg-gray-50"
            >
              Browse FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
