'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import AILayerShowcase from '@/components/AILayerShowcase';
import {
  Building2,
  Users,
  Shield,
  Server,
  DollarSign,
  Headphones,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Globe,
  Lock,
  Zap,
  TrendingUp,
} from 'lucide-react';

export default function EnterprisePage() {
  const features = [
    {
      icon: Users,
      title: 'Dedicated Account Manager',
      description: 'Get a personal enterprise success manager who understands your business and ensures smooth implementation and ongoing support.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: TrendingUp,
      title: 'Advanced IAM Integration',
      description: 'Seamlessly integrate with your existing identity and access management systems for enterprise-wide security and compliance.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Server,
      title: 'On-Premise Deployment Options',
      description: 'Deploy Space Sign on your own infrastructure for maximum control, security, and compliance with data residency requirements.',
      color: 'from-green-500 to-teal-500',
    },
    {
      icon: DollarSign,
      title: 'Volume-Based Pricing',
      description: 'Flexible pricing models based on your usage volume, with significant discounts for high-volume enterprises.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Headphones,
      title: '24/7/365 Premium Support',
      description: 'Round-the-clock technical support with dedicated enterprise support channels and guaranteed response times.',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const benefits = [
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Bank-level encryption, SOC 2 compliance, and advanced security features protect your sensitive documents.',
    },
    {
      icon: Globe,
      title: 'Global Compliance',
      description: 'Meet international standards including GDPR, HIPAA, and industry-specific regulations worldwide.',
    },
    {
      icon: Zap,
      title: 'Scalable Performance',
      description: 'Handle millions of documents with high availability and performance that grows with your business.',
    },
    {
      icon: Lock,
      title: 'Advanced Governance',
      description: 'Comprehensive audit trails, retention policies, and workflow controls for complete regulatory compliance.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-28 pb-20">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 border border-purple-500/20 px-4 py-2">
                <Building2 className="h-5 w-5 text-purple-400" />
                <span className="text-sm font-semibold text-purple-300">ENTERPRISE SOLUTIONS</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
            >
              Fully Customized Solutions for{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Large Organizations
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8 text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Transform your document workflows with enterprise-grade e-signature and agreement management solutions.
              Designed for organizations with complex compliance needs, high-volume processing, and mission-critical operations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:scale-105 transition-transform"
              >
                Schedule Enterprise Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="tel:+6586111900"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <Headphones className="h-5 w-5" />
                Speak to Enterprise Team
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY ENTERPRISE */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Space Sign for Enterprise?
            </h2>
            <p className="text-lg text-gray-600">
              Large organizations face unique challenges. Our enterprise solutions are built to address them head-on,
              providing the security, scalability, and support your business demands.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl bg-white p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
                >
                  <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 p-3">
                    <Icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOWCASE IMAGES */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Experience Enterprise Power in Action
            </h2>
            <p className="text-lg text-gray-600">
              See how our cutting-edge interface transforms complex document workflows into seamless, intuitive experiences.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* First Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                <Image
                  src="/images/enterprise.png"
                  alt="Space Sign enterprise interface showing signature fields"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Drag-and-Drop Signature Magic
                </h3>
                <p className="text-gray-600">
                  Witness the future of document signing: effortlessly place signature fields, text boxes, and interactive elements
                  with our revolutionary drag-and-drop interface. Handle thousands of documents with lightning-fast precision.
                </p>
              </div>
            </motion.div>

            {/* Second Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-2 hover:shadow-3xl transition-shadow duration-300">
                <Image
                  src="/images/enterprise2.png"
                  alt="Space Sign enterprise interface showing available form fields"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Ultimate Form Field Arsenal
                </h3>
                <p className="text-gray-600">
                  Unlock unlimited possibilities with our comprehensive field library: smart text inputs, dynamic dropdowns,
                  intelligent checkboxes, and custom validation rules. Build forms that adapt to your enterprise's unique needs.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="Enterprise AI layer for every workflow"
        description="Document Chat keeps business units aligned, Document Analysis feeds governance dashboards, Chat-with-Analysis accelerates escalations, and Search Result Highlighting gives risk teams instant proof—all inside SpaceSign."
        align="left"
        bullets={[
          'Map AI privileges to your existing IAM groups and hold auditable logs.',
          'Expose AI findings via API/webhooks so downstream systems stay in sync.',
        ]}
        className="bg-gray-50"
      />

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Enterprise-Exclusive Features
            </h2>
            <p className="text-lg text-gray-600">
              Our enterprise plan includes everything you need for mission-critical document management,
              plus exclusive features designed for large-scale operations.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 from-purple-500 to-pink-500"></div>
                  <div className="relative z-10">
                    <div className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} p-4 mb-6`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Enterprise Document Workflows?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
              Join leading organizations worldwide who trust Space Sign for their mission-critical document management needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-purple-600 shadow-lg hover:scale-105 transition-transform"
              >
                <Sparkles className="h-5 w-5" />
                Get Enterprise Demo
              </Link>
              <Link
                href="tel:+6586111900"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 py-4 text-lg font-semibold text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <Headphones className="h-5 w-5" />
                Call +65 8611 1900
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}