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
  Download,
  Mail,
} from 'lucide-react';
import FAQSection from '@/components/FAQSection';

export default function PdfSign() {
  const steps = [
    {
      step: '1',
      title: 'Upload Your PDF',
      description: 'Drag and drop your PDF file into the signing tool or click to browse and select it from your device.',
      icon: Upload,
      color: 'from-purple-500 to-pink-500',
    },
    {
      step: '2',
      title: 'Create Your Signature',
      description: 'Draw, type, or upload your signature using the built-in signature creator.',
      icon: PenTool,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      step: '3',
      title: 'Place Signature on Document',
      description: 'Click anywhere on the PDF to place your signature. Resize and position it exactly where needed.',
      icon: FileText,
      color: 'from-green-500 to-emerald-500',
    },
    {
      step: '4',
      title: 'Download or Share',
      description: 'Download the signed PDF to your device or share it via email directly from the platform.',
      icon: Download,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'Instant PDF Signing',
      description: 'Sign any PDF in seconds. No software installation, no waiting — just upload and sign.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Legally Binding',
      description: 'All signed PDFs comply with ESIGN Act, UETA, eIDAS, and PIPEDA regulations worldwide.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lock,
      title: 'Secure Processing',
      description: 'Your PDFs are processed locally in the browser. Files are never uploaded to our servers.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Globe,
      title: 'Any Device, Anywhere',
      description: 'Sign PDFs on desktop, tablet, or mobile. Works in any modern web browser.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Mail,
      title: 'Share via Email',
      description: 'Send signed PDFs directly to recipients from the platform. No separate email needed.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: CheckCircle,
      title: 'Multiple Signatures',
      description: 'Add multiple signatures to a single PDF. Perfect for contracts requiring multiple parties.',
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
              <FileText className="h-4 w-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Free PDF Signing Tool</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              How to{' '}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Sign a PDF
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Sign any PDF document online in four simple steps. Free to start, no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/esign-pdf"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-4 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Sign a PDF Now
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
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">Signing a PDF has never been easier.</p>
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
            <h2 className="text-3xl font-bold text-gray-900">Why Sign PDFs with SpaceSign?</h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">Secure, fast, and fully compliant PDF signing.</p>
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
        id="pdf-sign"
        title="PDF Signing FAQ"
        subtitle="Common questions about signing PDF documents online with SpaceSign."
        faqs={[
          {
            question: 'How do I sign a PDF document online?',
            answer:
              'Upload your PDF to SpaceSign, click on the document where you want your signature, and SpaceSign will generate your digital signature. Download the signed PDF instantly.',
          },
          {
            question: 'Are PDF signatures created with SpaceSign legally binding?',
            answer:
              'Yes, PDF signatures created with SpaceSign are legally binding under the ESIGN Act (US), eIDAS (EU), UETA, and PIPEDA (Canada). Every signed document includes a tamper-evident seal and audit trail.',
          },
          {
            question: 'Can multiple people sign the same PDF?',
            answer:
              'Yes. SpaceSign supports multi-signer workflows where you can send a PDF to multiple recipients for sequential or parallel signing.',
          },
          {
            question: 'Is it free to sign a PDF?',
            answer:
              'SpaceSign offers a free tier that allows you to sign PDF documents. Paid plans unlock additional features like AI contract analysis, bulk signing, and advanced integrations.',
          },
        ]}
      />

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-purple-600 to-indigo-700">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Sign Your PDF?</h2>
          <p className="text-purple-100 mb-8 max-w-xl mx-auto">
            Join thousands of professionals who trust SpaceSign for secure PDF signing.
          </p>
          <Link
            href="/esign-pdf"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-purple-700 font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Sign a PDF Free
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
