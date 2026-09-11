'use client';
import RelatedIndustries from './RelatedIndustries';


import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  FileCheck,
  Shield,
  Zap,
  Brain,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import IndustryFAQ from './IndustryFAQ';

export default function Education() {
  const aiFeatures = [
    {
      icon: Brain,
      title: 'Smart Document Processing',
      description:
        'AI automatically extracts and validates student information, reducing manual data entry by 90%.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Zap,
      title: 'Intelligent Workflow Automation',
      description:
        'Automatically route enrollment forms, permission slips, and administrative documents to the right stakeholders.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'FERPA Compliance Made Easy',
      description:
        'AI-powered compliance monitoring ensures all documents meet FERPA requirements and institutional policies.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FileCheck,
      title: 'Predictive Document Insights',
      description:
        'Get AI-driven insights on signing patterns, bottlenecks, and completion rates to optimize your processes.',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  const aiInAction = [
    {
      title: 'Student Enrollment',
      items: [
        'AI validates student information instantly',
        'Auto-populate forms from previous submissions',
        'Intelligent routing to registrar and financial aid',
        'Real-time status updates for students and parents',
      ],
    },
    {
      title: 'Faculty & Staff Onboarding',
      items: [
        'Automated contract generation with AI',
        'Smart document assignment based on role',
        'Compliance verification for certifications',
        'Background check integration and tracking',
      ],
    },
    {
      title: 'Administrative Processes',
      items: [
        'AI-powered approval workflows',
        'Automatic policy compliance checking',
        'Smart reminders and deadline management',
        'Budget approval automation with alerts',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* ================= HERO SECTION ================= */}
      <section className="pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* LEFT SIDE CONTENT */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5">
                <GraduationCap className="h-4 w-4 text-purple-600" />
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                  SpaceSign for Education
                </span>
              </div>

              <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Smart Document Signing
                </span>{' '}
                for Education
              </h1>

              <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                Streamline workflows, automate approvals, and leverage AI insights to reduce
                paperwork and keep your staff focused on delivering exceptional education.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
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

            {/* RIGHT IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/images/education.png"
                  alt="AI document signing in education"
                  width={700}
                  height={500}
                  className="h-auto w-full object-cover"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= AI FEATURES ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5">
              <Brain className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">AI-POWERED</span>
            </div>
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Transform Education with{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AI Features
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Automate, accelerate, and analyze with advanced AI technology.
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
                  className="cursor-pointer rounded-xl border border-purple-200 bg-white p-6 shadow-md transition-all hover:border-purple-300 hover:shadow-lg"
                >
                  <div
                    className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                  >
                    <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= AI IN ACTION ================= */}
      <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
              AI in Action{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Across Campus
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-600">
              Explore how AI enhances productivity across different roles and departments.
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
                      <CheckCircle className="mt-0.5 h-4 w-4 text-purple-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <IndustryFAQ industry="Education" />
      <RelatedIndustries relatedSlugs={["nonprofit","government","hospitality"]} />
      <Integrations />

    </div>
  );
}
