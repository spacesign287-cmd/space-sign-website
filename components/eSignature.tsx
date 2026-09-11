'use client';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'framer-motion';
import {
  Signature,
  CheckCircle,
  Lock,
  Zap,
  FileText,
  Users,
  Sparkles,
  Clock,
  Shield,
} from 'lucide-react';
import Integrations from '@/components/Integrations';
import AILayerShowcase from '@/components/AILayerShowcase';

export default function ESignature() {
  const features = [
    {
      icon: Signature,
      title: 'AI-Powered Electronic Signature Platform',
      description:
        'Advanced electronic signature software with AI contract analysis. Create legally binding digital signatures while analyzing document risks, extracting clauses, and ensuring compliance across all business workflows.',
      color: 'from-purple-600 to-indigo-600',
    },
    {
      icon: Lock,
      title: 'Secure Digital Signature Solution',
      description:
        'Enterprise-grade electronic signature security with end-to-end encryption, tamper-evident audit trails, and advanced signer authentication. HIPAA, SOC 2, and eIDAS compliant.',
      color: 'from-sky-600 to-blue-700',
    },
    {
      icon: Zap,
      title: 'Automated Electronic Signature Workflow',
      description:
        'Streamline your electronic signature process with automated routing, conditional approvals, and smart reminders. Reduce document turnaround time by up to 80%.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FileText,
      title: 'Bulk Electronic Signature & Templates',
      description:
        'Send electronic signature requests to multiple recipients simultaneously. Save reusable templates for common agreements and scale your document workflow efficiently.',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const steps = [
    {
      title: 'Prepare',
      desc: 'Upload or build your agreement, add fields and recipients in seconds.',
      icon: FileText,
    },
    {
      title: 'Send',
      desc: 'Deliver via email, SMS or direct link — recipients sign on any device.',
      icon: Sparkles,
    },
    {
      title: 'Complete',
      desc: 'Receive signed, timestamped and auditable documents ready to store or process.',
      icon: CheckCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 items-center lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                <Signature className="h-4 w-4 text-purple-700" />
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                  Electronic Signature Software
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                Electronic Signature Software with AI Analysis | SpaceSign
              </h1>

              <p className="text-lg text-gray-600 max-w-2xl mb-6">
                Leading electronic signature software with AI-powered contract intelligence. Create secure, legally binding digital signatures, analyze documents with AI, and streamline your workflow. Perfect for businesses requiring both e-signature and contract analysis capabilities.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                >
                  Start for Free
                  <Sparkles className="h-4 w-4" />
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                >
                  View Plans & Pricing
                </Link>
              </div>

              {/* Replacement for numbered stats: benefit-driven micro-cards */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Zap className="h-6 w-6 text-emerald-500" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Automate approvals</div>
                      <div className="text-xs text-gray-500">Reduce manual steps with smart routing & reminders.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Try a template and send your first agreement in under 2 minutes.</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Lock className="h-6 w-6 text-sky-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Enterprise-grade security</div>
                      <div className="text-xs text-gray-500">Encryption, audit trails and signer verification.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Compliant for business and legal needs — configurable auth options.</div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                >
                  <div className="inline-flex items-center gap-3">
                    <Users className="h-6 w-6 text-violet-600" />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Plug into your stack</div>
                      <div className="text-xs text-gray-500">Integrate with CRM, storage and workflow tools.</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Pre-built connectors and robust APIs to keep data flowing.</div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                {/* placeholder hero image */}
                <Image
                  src="/images/esign1.png"
                  alt="People signing documents on mobile and desktop"
                  width={900}
                  height={600}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              <motion.div
                className="absolute -bottom-8 left-6 right-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.45 }}
              >
                <div className="flex items-start gap-4">
                  <Shield className="h-6 w-6 text-purple-600 mt-1" />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Signing insights & audit</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Receive tamper-evident audit trails, signer IP & device metadata, and downloadable certificates — keep every agreement verifiable.
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 rounded-md bg-purple-600 px-3 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition"
                  >
                    View Plans
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERT QUOTE */}
      <section className="py-12 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl bg-white p-8 shadow-lg border border-indigo-100">
            <div className="absolute -top-3 -left-3 h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
              <span className="text-white text-lg font-serif leading-none">&ldquo;</span>
            </div>
            <p className="text-lg text-gray-700 italic leading-relaxed mb-6 pl-2">
              The best e-signature platforms are no longer just about capturing signatures — they are about
              understanding the content being signed. When you combine legally binding signatures with AI-powered
              contract analysis, you transform a compliance checkbox into a strategic business advantage.
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                SC
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Sarah Chen</p>
                <p className="text-xs text-gray-500">Security Architect, SpaceSign</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-12 border-t border-gray-100 bg-white">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Why choose SpaceSign eSignature?</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Everything your team needs to prepare, sign, and process agreements — secure,
              compliant, and easy to use.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.25 }}
                  className="flex cursor-pointer gap-4 rounded-xl border border-gray-100 p-6 bg-white shadow-sm"
                >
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

      {/* HOW IT WORKS */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900">How Electronic Signature Software Works</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Simple steps to create legally binding electronic signatures with AI contract analysis.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-xl bg-white p-6 border border-gray-100 shadow-sm"
                >
                  <div className="mb-3 inline-flex items-center justify-center rounded-lg bg-indigo-50 p-2.5">
                    <Icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VIDEO DEMO */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">See SpaceSign in Action</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Watch how SpaceSign combines electronic signatures with AI-powered contract analysis in a single platform.
          </p>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/7jHkJBk5hXw"
              title="SpaceSign Electronic Signature Software Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      <AILayerShowcase
        title="SpacE-Sign AI for every signature packet"
        description="Launch Document Chat and Document Analysis directly from a signing workspace to interrogate term sheets, collect risk flags, and answer stakeholder questions before the document is routed."
        bullets={[
          'Chat-with-Analysis keeps approvers aligned without forwarding PDFs.',
          'Search Result Highlighting inside the agreement repository spots policy mismatches instantly.',
        ]}
        align="left"
        className="bg-gray-50"
      />

      {/* TRUST & INTEGRATIONS */}
      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Trusted Electronic Signature Platform with Seamless Integrations</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Connect SpaceSign electronic signature software to your existing business tools and workflow systems.
            </p>
          </div>

          <Integrations />
        </div>
      </section>

      {/* DEFINITION — AI Citation Optimized */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What Is Electronic Signature Software?</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong>Electronic signature software is a digital tool that allows individuals and businesses to sign documents online without printing, scanning, or mailing paper.</strong> It captures a legally binding signature and attaches it to a PDF or digital document with a tamper-evident audit trail.
            </p>
            <p>
              SpaceSign eSignature combines standard electronic signature functionality with <strong>AI-powered contract analysis</strong>. Signers get the same one-click experience they expect, while legal and procurement teams gain automatic clause extraction, risk detection, and document chat — features that traditional e-signature platforms either charge extra for or do not offer.
            </p>
            <p>
              Electronic signatures created with SpaceSign are <strong>legally binding</strong> under the <a href="https://www.fdic.gov/resources/bankers/electronic-banking/esign-act.html" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">ESIGN Act</a> (US), <a href="https://commission.europa.eu/law/law-topic/eidigital-identity/electronic-identification-and-trust-services-eidas-regulation_en" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">eIDAS</a> (EU), UETA, and PIPEDA (Canada). Every signed document includes a tamper-evident seal, signer IP and device metadata, and a downloadable certificate of completion.
            </p>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE — SpaceSign vs DocuSign for e-Signature */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">SpaceSign vs. DocuSign — E-Signature Comparison</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-center mb-8">
            How SpaceSign AI-powered e-signature platform compares to DocuSign on features, pricing, and AI capabilities.
          </p>
          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">Feature</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">SpaceSign</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide">DocuSign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr><td className="px-6 py-4 font-semibold text-slate-700">Starting price</td><td className="px-6 py-4 text-emerald-700 font-medium">$7/month (Individual)</td><td className="px-6 py-4 text-slate-600">$15/month (Personal)</td></tr>
                <tr className="bg-slate-50"><td className="px-6 py-4 font-semibold text-slate-700">Unlimited sends</td><td className="px-6 py-4 text-emerald-700 font-medium">Yes, on all paid plans</td><td className="px-6 py-4 text-slate-600">Limited on lower tiers</td></tr>
                <tr><td className="px-6 py-4 font-semibold text-slate-700">AI contract analysis</td><td className="px-6 py-4 text-emerald-700 font-medium">Included at no extra cost</td><td className="px-6 py-4 text-slate-600">Premium add-on (Insights)</td></tr>
                <tr className="bg-slate-50"><td className="px-6 py-4 font-semibold text-slate-700">Document chat</td><td className="px-6 py-4 text-emerald-700 font-medium">Native with cited answers</td><td className="px-6 py-4 text-slate-600">Not available</td></tr>
                <tr><td className="px-6 py-4 font-semibold text-slate-700">Clause extraction</td><td className="px-6 py-4 text-emerald-700 font-medium">95%+ accuracy, automatic</td><td className="px-6 py-4 text-slate-600">Enterprise tier only</td></tr>
                <tr className="bg-slate-50"><td className="px-6 py-4 font-semibold text-slate-700">Self-hosting option</td><td className="px-6 py-4 text-emerald-700 font-medium">Available</td><td className="px-6 py-4 text-slate-600">Not available</td></tr>
                <tr><td className="px-6 py-4 font-semibold text-slate-700">Compliance</td><td className="px-6 py-4 text-slate-600">SOC 2, eIDAS, ESIGN, HIPAA</td><td className="px-6 py-4 text-slate-600">SOC 2, eIDAS, ESIGN, HIPAA</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ELECTRONIC SIGNATURE FAQ SECTION */}
      <Script id="esignature-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What makes SpaceSign different from other electronic signature software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SpaceSign combines AI-powered contract analysis with secure electronic signatures. Unlike traditional e-signature platforms, we offer document chat, risk detection, clause extraction, and intelligent contract insights alongside legally binding digital signatures.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are SpaceSign electronic signatures legally binding?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, our electronic signatures are legally binding and compliant with global regulations including eIDAS (EU), ESIGN Act (US), UETA, and PIPEDA (Canada). All signatures include tamper-evident seals and comprehensive audit trails for legal validity.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I integrate SpaceSign with my existing business software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolutely. SpaceSign offers API integration and connects with popular CRM systems, document management platforms, and business workflow tools via pre-built connectors and our flexible API.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is the electronic signature software HIPAA and SOC 2 compliant?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, SpaceSign meets enterprise-grade security standards including HIPAA compliance for healthcare organizations and SOC 2 certification. We use end-to-end encryption, secure data storage, and maintain strict access controls to protect sensitive documents.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does bulk electronic signature functionality work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our bulk electronic signature feature allows you to send the same document to multiple recipients simultaneously or send different documents to multiple signers with a single action. Perfect for HR onboarding, vendor agreements, and mass contract distribution.',
              },
            },
          ],
        })}
      </Script>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Electronic Signature Software FAQ</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Common questions about our AI-powered electronic signature platform and digital document signing.
            </p>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                What makes SpaceSign different from other electronic signature software?
              </h3>
              <p className="text-gray-600">
                SpaceSign combines AI-powered contract analysis with secure electronic signatures. Unlike traditional e-signature platforms, we offer document chat, risk detection, clause extraction, and intelligent contract insights alongside legally binding digital signatures.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Are SpaceSign electronic signatures legally binding?
              </h3>
              <p className="text-gray-600">
                Yes, our electronic signatures are legally binding and compliant with global regulations including eIDAS (EU), ESIGN Act (US), UETA, and PIPEDA (Canada). All signatures include tamper-evident seals and comprehensive audit trails for legal validity.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Can I integrate SpaceSign with my existing business software?
              </h3>
              <p className="text-gray-600">
                Absolutely. SpaceSign offers API integration and connects with popular CRM systems, document management platforms, and business workflow tools via pre-built connectors and our flexible API.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Is the electronic signature software HIPAA and SOC 2 compliant?
              </h3>
              <p className="text-gray-600">
                Yes, SpaceSign meets enterprise-grade security standards including HIPAA compliance for healthcare organizations and SOC 2 certification. We use end-to-end encryption, secure data storage, and maintain strict access controls to protect sensitive documents.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                How does bulk electronic signature functionality work?
              </h3>
              <p className="text-gray-600">
                Our bulk electronic signature feature allows you to send the same document to multiple recipients simultaneously or send different documents to multiple signers with a single action. Perfect for HR onboarding, vendor agreements, and mass contract distribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA / PRICING REDIRECT */}
      <section className="py-12">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white p-8 shadow-2xl">
            <div className="grid gap-6 md:grid-cols-2 items-center">
              <div>
                <h3 className="text-2xl font-bold">Ready to experience AI-powered electronic signatures?</h3>
                <p className="mt-2 text-white/90">
                  Join thousands of businesses using SpaceSign electronic signature software. Start your free trial today and discover the power of AI contract analysis combined with secure digital signing.
                </p>
              </div>

              <div className="flex items-center justify-end gap-3">
                <Link
                  href="https://sign.spaceaiapp.com/signin"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition"
                >
                  Start Free Trial
                </Link>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-red-600 hover:scale-[1.02] transition-transform"
                >
                  View Pricing Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
