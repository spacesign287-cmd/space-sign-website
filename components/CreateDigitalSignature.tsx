'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  PenTool,
  Shield,
  Zap,
  FileText,
  CheckCircle,
  Lock,
  Globe,
  ArrowRight,
  Upload,
  Type,
  MousePointer,
} from 'lucide-react';
import FAQSection from '@/components/FAQSection';

export default function CreateDigitalSignature() {
  const steps = [
    {
      step: '1',
      title: 'Create a Free Account',
      description: 'Sign up for a free SpaceSign account. No credit card required to get started.',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
    },
    {
      step: '2',
      title: 'Upload Your Document',
      description: 'Drag and drop any PDF, Word, or image file into the platform.',
      icon: Upload,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      step: '3',
      title: 'Draw or Type Your Signature',
      description: 'Use the signature tool to draw with a mouse or trackpad, type in a styled font, or upload an image of your handwritten signature.',
      icon: PenTool,
      color: 'from-green-500 to-emerald-500',
    },
    {
      step: '4',
      title: 'Place and Save',
      description: 'Click on the document where you want the signature to appear, then download or send the signed document.',
      icon: MousePointer,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Placement',
      description: 'Our AI automatically detects where signatures, dates, and initials should go on any document.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Legally Binding',
      description: 'Every digital signature is compliant with ESIGN Act, UETA, and eIDAS regulations worldwide.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lock,
      title: 'Bank-Level Security',
      description: 'AES-256 encryption and tamper-evident seals protect every signed document.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Globe,
      title: 'Works Everywhere',
      description: 'Create and sign documents from any device — desktop, tablet, or mobile.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Type,
      title: 'Multiple Signature Styles',
      description: 'Draw, type, or upload your signature. Choose the style that feels most natural.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: CheckCircle,
      title: 'Instant Results',
      description: 'Create your digital signature in seconds and start signing documents immediately.',
      color: 'from-teal-500 to-blue-500',
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 mb-6">
              <PenTool className="h-4 w-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Free Digital Signature Tool</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              How to Create a{' '}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Digital Signature
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Create a legally binding digital signature in four simple steps. Free to start, no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://sign.spaceaiapp.com/signup"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-4 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Create Your Signature Free
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Follow These 4 Simple Steps</h2>
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">Creating your digital signature takes less than a minute.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <div className={`inline-flex items-center justify-center h-14 w-14 rounded-full bg-gradient-to-br ${s.color} text-white mb-5`}>
                  <s.icon className="h-7 w-7" />
                </div>
                <div className="text-xs font-bold text-purple-600 uppercase tracking-widest mb-2">Step {s.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Why Create Your Digital Signature with SpaceSign?</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Secure, fast, and fully compliant digital signatures.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="rounded-2xl p-6 bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br ${f.color} text-white mb-4`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        id="create-digital-signature"
        title="Digital Signature FAQ"
        subtitle="Common questions about creating digital signatures online with SpaceSign."
        faqs={[
          {
            question: 'What is a digital signature?',
            answer:
              'A digital signature is an electronic signature that uses cryptographic technology to verify the authenticity and integrity of a signed document. It provides stronger legal assurance than a simple electronic signature.',
          },
          {
            question: 'How do I create a digital signature for free?',
            answer:
              'Sign up for a free SpaceSign account, draw or type your signature, and use it to sign any document. SpaceSign generates a legally binding digital signature with a tamper-evident seal.',
          },
          {
            question: 'Are digital signatures legally binding?',
            answer:
              'Yes, digital signatures created with SpaceSign are legally binding under the ESIGN Act (US), eIDAS (EU), UETA, and PIPEDA (Canada). They include audit trails and certificates of completion for legal validity.',
          },
          {
            question: 'Can I use my digital signature on any document?',
            answer:
              'You can use your SpaceSign digital signature on PDF documents and other supported file formats. Some jurisdictions may have restrictions on specific document types like wills or court orders.',
          },
        ]}
      />

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-indigo-700">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Create Your Digital Signature?</h2>
          <p className="text-purple-100 mb-8 max-w-xl mx-auto">
            Join thousands of professionals who trust SpaceSign for legally binding digital signatures.
          </p>
          <Link
            href="https://sign.spaceaiapp.com/signup"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-purple-700 font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
