'use client';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'framer-motion';
import {
  Signature,
  Shield,
  Zap,
  FileText,
  Users,
  CheckCircle,
  Clock,
  Lock,
  Globe,
  ArrowRight,
  Sparkles,
  Award,
  Check,
  X,
  Building,
  Heart,
  Briefcase,
  DollarSign,
  Smartphone,
} from 'lucide-react';
import Integrations from '@/components/Integrations';

export default function DigitalSignatureOnline() {
  const steps = [
    {
      step: '1',
      title: 'Upload Your Document',
      description: 'Drag and drop any PDF, Word, or image file into our digital signature online platform. No software installation required.',
      icon: FileText,
      color: 'from-purple-500 to-pink-500',
    },
    {
      step: '2',
      title: 'Add Signers',
      description: 'Enter signer emails and set signing order. Our digital signature online tool supports unlimited signers with custom routing.',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      step: '3',
      title: 'AI Places Fields',
      description: 'Our AI automatically detects where signatures, dates, and initials should go. No manual field placement needed.',
      icon: Sparkles,
      color: 'from-green-500 to-emerald-500',
    },
    {
      step: '4',
      title: 'Sign Digitally Online',
      description: 'Recipients sign on any device — desktop, tablet, or mobile. Each digital signature is cryptographically secured.',
      icon: CheckCircle,
      color: 'from-orange-500 to-red-500',
    },
    {
      step: '5',
      title: 'Store & Track',
      description: 'Completed documents are encrypted, timestamped, and stored with tamper-evident audit trails for legal compliance.',
      icon: Lock,
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const features = [
    {
      icon: Zap,
      title: 'AI-Powered Signing',
      description: 'Our digital signature online platform uses GPT-4 to auto-tag documents, detect risks, and extract key clauses — features competitors charge extra for.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Bank-level AES-256 encryption, tamper-evident seals, and SOC 2 Type II compliance. Your digital signatures are legally binding worldwide.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Globe,
      title: 'Global Legal Compliance',
      description: 'Compliant with eIDAS (EU), ESIGN Act (US), UETA, and PIPEDA. Create digital signatures online that hold up in court anywhere.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Smartphone,
      title: 'Sign on Any Device',
      description: 'Our digital signature online tool works flawlessly on desktop, tablet, and mobile. No app download required for signers.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Clock,
      title: 'Instant Completion',
      description: 'Complete document signing in minutes instead of days. Automated reminders and real-time tracking keep workflows moving.',
      color: 'from-teal-500 to-blue-500',
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'Start free with our generous plan. No hidden fees, no per-document charges, no surprise overages — unlike DocuSign.',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const comparisonData = [
    { feature: 'AI Contract Analysis', spacesign: true, docusign: false, adobesign: 'Add-on', pandadoc: 'Limited' },
    { feature: 'Document Chat AI', spacesign: true, docusign: false, adobesign: 'Add-on', pandadoc: false },
    { feature: 'Free Plan', spacesign: true, docusign: false, adobesign: false, pandadoc: false },
    { feature: 'Self-Hosting Option', spacesign: true, docusign: false, adobesign: false, pandadoc: false },
    { feature: 'Unlimited API Access', spacesign: true, docusign: 'Premium', adobesign: 'Premium', pandadoc: 'Enterprise' },
    { feature: 'Mobile Signing', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
    { feature: 'Audit Trails', spacesign: true, docusign: true, adobesign: true, pandadoc: true },
    { feature: 'Custom Branding', spacesign: true, docusign: 'Business+', adobesign: 'Business+', pandadoc: 'Business+' },
  ];

  const industries = [
    { icon: Heart, name: 'Healthcare', description: 'HIPAA-compliant patient consent forms, medical records, and insurance documents.', link: '/industries/healthcare' },
    { icon: Briefcase, name: 'Legal', description: 'Contracts, NDAs, retainer agreements, and court documents with full legal validity.', link: '/industries/legal' },
    { icon: Building, name: 'Real Estate', description: 'Purchase agreements, leases, disclosures, and remote closings with RON support.', link: '/industries/real-estate' },
    { icon: DollarSign, name: 'Financial Services', description: 'Loan applications, account openings, and compliance documents with audit trails.', link: '/industries/financial-services' },
  ];

  const faqs = [
    {
      question: 'What is a digital signature online?',
      answer: 'A digital signature online is a cryptographic mechanism that verifies the authenticity and integrity of a digital document. It uses public key infrastructure (PKI) to create a unique digital fingerprint tied to the signer\'s identity, making it legally binding under eIDAS, ESIGN Act, and global regulations.',
    },
    {
      question: 'Is a digital signature created online legally binding?',
      answer: 'Yes. Digital signatures created through compliant platforms like SpaceSign are legally binding in most countries. They comply with eIDAS (EU), ESIGN Act (US), UETA, PIPEDA (Canada), and other international regulations. Every signature includes tamper-evident seals and comprehensive audit trails.',
    },
    {
      question: 'How do I create a digital signature online for free?',
      answer: 'Simply visit SpaceSign, create a free account, and upload your document. Our AI will automatically detect where signatures are needed. You can type, draw, or upload your signature. The free plan includes unlimited document uploads and up to 3 signature requests per month.',
    },
    {
      question: 'What is the difference between a digital signature and an electronic signature?',
      answer: 'An electronic signature is any electronic indication of intent to sign (like typing your name). A digital signature uses cryptographic technology for higher security and identity verification. Digital signatures are a subset of electronic signatures that provide the strongest legal protection.',
    },
    {
      question: 'How secure is your digital signature online platform?',
      answer: 'SpaceSign uses AES-256 encryption for data at rest and TLS 1.3 for data in transit. We\'re SOC 2 Type II certified, HIPAA compliant, and GDPR compliant. Self-hosted deployments give you complete data sovereignty — your documents never leave your infrastructure.',
    },
    {
      question: 'Can I use digital signatures for international documents?',
      answer: 'Yes. SpaceSign supports multi-jurisdiction compliance including eIDAS (EU), ESIGN Act (US), and regulations in 50+ countries. Cross-border recognition is built in, and our platform handles country-specific requirements automatically.',
    },
    {
      question: 'How does AI improve the digital signature online experience?',
      answer: 'Our AI automatically tags signature fields (no manual placement), detects contract risks, extracts key clauses, and enables conversational document chat. This reduces setup time by 90% and catches issues that manual review misses.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create a Digital Signature Online',
    description: 'Step-by-step guide to creating legally binding digital signatures online with SpaceSign.',
    step: steps.map(s => ({
      '@type': 'HowToStep',
      name: s.title,
      text: s.description,
    })),
  };

  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      <Script
        id="dso-faq-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="dso-howto-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* HERO */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Digital Signature Online — Free to Start</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Create Digital Signatures{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Online
              </span>{' '}
              in Minutes
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              The best digital signature online platform for 2026. Sign documents legally, detect contract risks with AI, and integrate with 500+ apps. Trusted by thousands of businesses worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-12">
              <Link
                href="https://sign.spaceaiapp.com/signup"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform shadow-lg"
              >
                Start Free — No Credit Card
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-colors"
              >
                View Pricing
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-purple-600">500K+</div>
                <div className="text-sm text-gray-600">Documents Signed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">4.8/5</div>
                <div className="text-sm text-gray-600">User Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">99.9%</div>
                <div className="text-sm text-gray-600">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">50+</div>
                <div className="text-sm text-gray-600">Countries Supported</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS A DIGITAL SIGNATURE */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Is a Digital Signature?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A digital signature is a cryptographic seal that proves a document is authentic and hasn&apos;t been altered. Unlike a handwritten signature, it uses mathematical algorithms to verify the signer&apos;s identity and document integrity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-purple-600" />
                How It Works
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Public Key Infrastructure (PKI):</strong> Each signer gets a unique digital certificate tied to their identity.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Cryptographic Hash:</strong> The document is encrypted with a unique hash that changes if any modification is made.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Tamper-Evident Seals:</strong> Any post-signing modification is immediately detectable.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Audit Trail:</strong> Every action is timestamped and logged with IP address, device info, and signer identity.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-purple-600" />
                Why It Matters
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Legal Validity:</strong> Recognized in 50+ countries under eIDAS, ESIGN Act, and international treaties.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Fraud Prevention:</strong> Cryptographic verification makes forgery virtually impossible.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Non-Repudiation:</strong> Signers cannot deny having signed — the cryptographic proof is definitive.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span><strong>Document Integrity:</strong> Proves the document hasn&apos;t been changed since signing.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO CREATE */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How to Create a Digital Signature Online
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Follow these five simple steps to create legally binding digital signatures online — no software installation required.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {steps.map((s, index) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${s.color} text-white mb-4`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {s.step}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{s.title}</h3>
                    <p className="text-gray-600 text-sm">{s.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose SpaceSign for Digital Signatures Online
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced features that make us the leading digital signature online platform for businesses of all sizes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} text-white mb-6`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Digital Signature Online: Platform Comparison
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              See how SpaceSign compares to other digital signature online platforms on features, pricing, and AI capabilities.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200/60 shadow-lg bg-white">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white border-b border-gray-800">
                  <th className="px-6 py-4 text-left font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold bg-indigo-950/80">
                    <div className="flex items-center justify-center gap-1.5">
                      <Signature className="h-4 w-4 text-yellow-400" />
                      SpaceSign
                    </div>
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">DocuSign</th>
                  <th className="px-6 py-4 text-center font-semibold">Adobe Sign</th>
                  <th className="px-6 py-4 text-center font-semibold">PandaDoc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {comparisonData.map((row, idx) => (
                  <tr
                    key={row.feature}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}
                  >
                    <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                    <td className="px-6 py-4 text-center bg-purple-50/30">
                      {typeof row.spacesign === 'boolean' ? (
                        row.spacesign ? (
                          <Check className="h-5 w-5 text-emerald-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-gray-400 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm font-semibold text-purple-700">{row.spacesign}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.docusign === 'boolean' ? (
                        row.docusign ? (
                          <Check className="h-5 w-5 text-gray-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{row.docusign}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.adobesign === 'boolean' ? (
                        row.adobesign ? (
                          <Check className="h-5 w-5 text-gray-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{row.adobesign}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {typeof row.pandadoc === 'boolean' ? (
                        row.pandadoc ? (
                          <Check className="h-5 w-5 text-gray-600 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="text-sm text-gray-600">{row.pandadoc}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/vs/docusign" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-semibold">
              See Full DocuSign Comparison <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/vs/pandadoc" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-semibold">
              See Full PandaDoc Comparison <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/vs/adobe-sign" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-purple-700 hover:bg-purple-50 transition-colors text-sm font-semibold">
              See Full Adobe Sign Comparison <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* USE CASES & INDUSTRIES */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Digital Signature Online Use Cases by Industry
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how businesses across industries use our digital signature online platform to accelerate workflows and reduce costs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white flex-shrink-0">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{industry.name}</h3>
                      <p className="text-gray-600 mb-4">{industry.description}</p>
                      <Link
                        href={industry.link}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-700"
                      >
                        Learn More <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEGAL COMPLIANCE */}
      <section className="py-16">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Legal Validity of Digital Signatures Online
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our digital signature online platform meets the highest global compliance standards, ensuring your signatures are legally enforceable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'eIDAS (EU)', description: 'Qualified electronic signatures (QES) compliant across all EU member states. Legally equivalent to handwritten signatures.' },
              { title: 'ESIGN Act (US)', description: 'Federal law recognizing electronic signatures in interstate commerce. Our platform meets all 5 requirements for legal validity.' },
              { title: 'Global Standards', description: 'Compliant with UETA, PIPEDA, and regulations in 50+ countries. Cross-border recognition built in.' },
            ].map((item, index) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/blog/eidas-esign-compliance-2026" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold">
              Read our full compliance guide <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED RESOURCES */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Related Resources</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/create-digital-signature" className="rounded-xl border border-gray-200 bg-white p-5 text-purple-700 font-semibold hover:border-purple-300 hover:bg-purple-50 transition-colors">
              Create a digital signature
            </Link>
            <Link href="/pdf-sign" className="rounded-xl border border-gray-200 bg-white p-5 text-purple-700 font-semibold hover:border-purple-300 hover:bg-purple-50 transition-colors">
              Sign a PDF online
            </Link>
            <Link href="/ai-document-review" className="rounded-xl border border-gray-200 bg-white p-5 text-purple-700 font-semibold hover:border-purple-300 hover:bg-purple-50 transition-colors">
              AI document review
            </Link>
            <Link href="/tools" className="rounded-xl border border-gray-200 bg-white p-5 text-purple-700 font-semibold hover:border-purple-300 hover:bg-purple-50 transition-colors">
              Free e-signature tools
            </Link>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Integrate With Your Existing Tools</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              Connect our digital signature online platform to CRM, storage, and workflow tools you already use.
            </p>
          </div>
          <Integrations />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-gray-600">
              Common questions about creating digital signatures online.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Create Your Digital Signature Online?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses using SpaceSign. Start your free trial today — no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="https://sign.spaceaiapp.com/signup"
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/request-a-demo"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
