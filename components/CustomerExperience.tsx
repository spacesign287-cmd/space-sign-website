'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  CheckCircle,
  Zap,
  FileText,
  Users,
  Shield,
  Globe,
  Smartphone,
  Bell,
  BarChart3,
  MessageSquare,
  Brain,
  Headphones,
  Server,
  BadgeCheck,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function CustomerExperience() {
  const stats = [
    { icon: Users, value: '200+', label: 'Clients Served' },
    { icon: FileText, value: '1 Mn+', label: 'Documents Signed' },
    { icon: CheckCircle, value: '1 Bn+', label: 'Signatures Captured' },
    { icon: Zap, value: '100 Mn+', label: 'Workflows Automated' },
  ];

  const features = [
    {
      icon: FileText,
      title: 'Create Smarter Signing Experiences',
      description:
        'Craft personalized signing journeys with reusable templates, conditional fields, and multi-lingual support from a single prompt.',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: Brain,
      title: 'Get Action-Ready Insights',
      description:
        'Ask questions and get powerful insights into signer behavior, bottlenecks, and agreement health, powered by AI.',
      color: 'from-sky-600 to-blue-700',
    },
    {
      icon: Smartphone,
      title: 'Sign Anywhere, Any Device',
      description:
        'Collect signatures on mobile, tablet, or desktop with a frictionless, responsive signing experience.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: BarChart3,
      title: 'Map Your Entire Customer Journey',
      description:
        'Transform experiences and empower your customer journey with AI-powered signing and agreement insights.',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const trust = [
    { icon: Server, title: 'Local Data Servers', desc: 'Customer data is locally hosted across major regions.' },
    { icon: Globe, title: 'On-premise Setup', desc: 'Take control of your data with enterprise on-premise setup.' },
    { icon: Headphones, title: '24/7 Support', desc: 'Get 24/7 localized support for any platform related queries.' },
    { icon: Shield, title: 'Top-notch Security', desc: 'SpaceSign is audited and certified by industry leading standards.' },
  ];

  const highlights = [
    { icon: MessageSquare, title: 'Conversational Signing', desc: 'Boost customer engagement with engaging WhatsApp conversational signing.' },
    { icon: Zap, title: 'Omnichannel Collection', desc: 'Trigger automated signing requests across multiple channels both online and offline.' },
    { icon: BarChart3, title: 'Dynamic Dashboards', desc: 'Unlock the power of dynamic dashboards for instant insights and seamless experience enhancements.' },
    { icon: Brain, title: 'Sentiment & Key Driver Analysis', desc: 'Understand what is driving customers to your brand with sentiment and key driver analysis.' },
  ];

  const ticketing = [
    { icon: Zap, title: 'Smart Ticketing', desc: 'Assign tickets automatically and give priority to valued customers.' },
    { icon: Bell, title: 'Automated Triggers', desc: 'Trigger automated follow-up signing requests on closure of tickets.' },
    { icon: CheckCircle, title: 'Real-time Alerts', desc: 'Convert any question to recovery and generate alerts for negative feedback.' },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Sparkles className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  Customer Experience
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Delighted Customers, <br /> Personalized Experiences
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Leverage SpaceSign&apos;s AI engine to analyze signer behavior, preferences, and needs for personalized
                signing experiences that boost loyalty and foster repeat business.
              </p>

              <form className="flex flex-wrap gap-3 mb-6">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  className="flex-1 min-w-[220px] rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Get a personalized Demo
                  <Sparkles className="h-4 w-4" />
                </button>
              </form>

              <p className="text-xs text-gray-500 mb-4">*no spam, we promise!</p>

              <div className="mt-4">
                <p className="text-sm font-semibold text-gray-700 mb-3">LOVED BY 200+ CUSTOMERS globally</p>
                <div className="flex flex-wrap items-center gap-4 opacity-80">
                  <Image src="/images/esign1.png" alt="customer" width={60} height={30} className="h-8 w-auto object-contain" />
                  <Image src="/images/showcase.jpg" alt="customer" width={60} height={30} className="h-8 w-auto object-contain" />
                  <Image src="/images/enterprise.png" alt="customer" width={60} height={30} className="h-8 w-auto object-contain" />
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <Image src="/images/esign1.png" alt="Customer signing experience" width={900} height={600} className="w-full h-auto object-cover" priority />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-10 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.label} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center gap-2">
                  <Icon className="h-8 w-8 text-purple-600" />
                  <div className="text-3xl font-extrabold text-gray-900">{s.value}</div>
                  <div className="text-sm text-gray-500">{s.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEEPER INSIGHTS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Deeper Insights, Personalized Experiences</h2>
          <p className="text-gray-600 mb-8">Transform experiences and empower your customer journey with AI-powered insights.</p>
          <Link href="/request-a-demo" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform">
            Get a personalized Demo
            <Sparkles className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Why choose SpaceSign for Customer Experience?</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Everything your team needs to deliver delightful, personalized signing experiences.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div key={f.title} whileHover={{ y: -6, scale: 1.01 }} transition={{ duration: 0.25 }} className="flex cursor-pointer gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm">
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

      {/* TRUST */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-4">
            {trust.map((t) => {
              const Icon = t.icon;
              return (
                <motion.div key={t.title} whileHover={{ scale: 1.02 }} className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm text-center">
                  <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-purple-50 p-2.5">
                    <Icon className="h-5 w-5 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{t.title}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{t.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CRAFT EXPERIENCE */}
      <section className="py-16 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Craft Experience, Inspire Customer Loyalty</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Dive into a world of expert precision and efficiency, revolutionizing customer experiences with cutting-edge
            technology.
          </p>
          <Link href="/request-a-demo" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform">
            Get a personalized Demo
            <Sparkles className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-12 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.title} className="flex items-start gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm">
                  <div className="rounded-lg p-2.5 bg-purple-100 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-purple-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{h.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{h.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TICKETING */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Move faster with all-in-one Ticketing</h2>
              <p className="text-gray-600 mb-6">
                Track, prioritize, and solve customer support tickets all in one place with closed loop ticketing.
              </p>
              <div className="space-y-4">
                {ticketing.map((t) => {
                  const Icon = t.icon;
                  return (
                    <div key={t.title} className="flex items-start gap-3">
                      <div className="rounded-lg p-2 bg-purple-100">
                        <Icon className="h-5 w-5 text-purple-700" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{t.title}</h3>
                        <p className="text-sm text-gray-600">{t.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/images/esign1.png" alt="Ticketing" width={900} height={600} className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* AI FORM */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Experience the power of AI</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Learn how SpaceSign can supercharge your business.
          </p>
          <form className="flex flex-wrap gap-3 justify-center mb-4">
            <input type="email" placeholder="Enter your work email" className="flex-1 min-w-[220px] max-w-md rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform">
              Get Started
              <Sparkles className="h-4 w-4" />
            </button>
          </form>
          <p className="text-xs text-gray-500">*no spam, we promise!</p>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Seamless Integrations</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Automate your conversations by integrating your existing CRM/ERP with SpaceSign.
            </p>
          </div>
          <Integrations />
        </div>
      </section>

      {/* SECURITY */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Scale with Security</h2>
          <p className="text-gray-600 mb-8">SpaceSign is audited and certified by industry-leading standards.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
              <BadgeCheck className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">SOC 2 Type II</h3>
              <p className="text-sm text-gray-500">Governance Controls</p>
            </div>
            <div className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
              <BadgeCheck className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">GDPR</h3>
              <p className="text-sm text-gray-500">Compliant</p>
            </div>
            <div className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm">
              <BadgeCheck className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900">ISO 27001</h3>
              <p className="text-sm text-gray-500">Certified</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
