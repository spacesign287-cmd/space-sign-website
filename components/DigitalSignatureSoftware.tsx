'use client';
import { useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { motion } from 'framer-motion';
import {
  Shield,
  Zap,
  FileText,
  Users,
  Check,
  Star,
  PlayCircle,
  Download,
  Smartphone,
  Globe,
  Lock,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
  Building,
  Heart,
  Briefcase,
  DollarSign,
  Target,
  BookOpen,
} from 'lucide-react';

// Interactive Digital Signature Tool Component (TASK 10)
const DigitalSignatureTool = () => {
  const [signatureStyle, setSignatureStyle] = useState('typed');
  const [signatureText, setSignatureText] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl">
      <h3 className="text-2xl font-bold text-gray-900 mb-4">Try Our Free Digital Signature Tool</h3>
      <p className="text-gray-600 mb-6">Create your digital signature instantly and see how easy it is to sign documents digitally.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
          <input
            type="text"
            value={signatureText}
            onChange={(e) => setSignatureText(e.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />

          <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Email (Optional)</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            autoComplete="email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Signature Style</label>
          <div className="space-y-2 mb-4">
            {['typed', 'script', 'handwritten'].map((style) => (
              <label key={style} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="signature"
                  value={style}
                  checked={signatureStyle === style}
                  onChange={(e) => setSignatureStyle(e.target.value)}
                  className="mr-2"
                />
                <span className="capitalize">{style}</span>
              </label>
            ))}
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200 min-h-[80px] flex items-center justify-center">
            {signatureText && (
              <div className={`text-2xl ${signatureStyle === 'script' ? 'font-serif italic' :
                signatureStyle === 'handwritten' ? 'font-mono' : 'font-bold'
                }`}>
                {signatureText}
              </div>
            )}
            {!signatureText && <span className="text-gray-400">Your signature will appear here</span>}
          </div>

          <button className="w-full mt-4 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
            Create Free Account & Save Signature
          </button>
        </div>
      </div>
    </div>
  );
};

// Comparison Table Component (TASK 7)
const CompetitorComparison = () => {
  const features = [
    { feature: 'AI Contract Analysis', spacesign: true, docusign: false, pandadoc: false, hellosign: false },
    { feature: 'Document Intelligence', spacesign: true, docusign: false, pandadoc: false, hellosign: false },
    { feature: 'Real-time Risk Detection', spacesign: true, docusign: false, pandadoc: false, hellosign: false },
    { feature: 'Free Plan Available', spacesign: true, docusign: false, pandadoc: true, hellosign: true },
    { feature: 'Mobile App', spacesign: true, docusign: true, pandadoc: true, hellosign: true },
    { feature: 'API Access', spacesign: true, docusign: true, pandadoc: true, hellosign: true },
    { feature: 'Custom Branding', spacesign: true, docusign: true, pandadoc: true, hellosign: false },
    { feature: 'Bulk Signing', spacesign: true, docusign: true, pandadoc: true, hellosign: false },
    { feature: 'Advanced Security', spacesign: true, docusign: true, pandadoc: true, hellosign: true },
    { feature: 'Reasonable Pricing', spacesign: true, docusign: false, pandadoc: false, hellosign: true },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
        <h3 className="text-2xl font-bold">Digital Signature Software Comparison 2026</h3>
        <p className="mt-2 opacity-90">See how SpaceSign compares to other digital signature software solutions</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-gray-900">Features</th>
              <th className="px-6 py-4 text-center font-semibold text-purple-600">SpaceSign</th>
              <th className="px-6 py-4 text-center font-semibold text-gray-600">DocuSign</th>
              <th className="px-6 py-4 text-center font-semibold text-gray-600">PandaDoc</th>
              <th className="px-6 py-4 text-center font-semibold text-gray-600">HelloSign</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {features.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{row.feature}</td>
                <td className="px-6 py-4 text-center">
                  {row.spacesign ? (
                    <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.docusign ? (
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.pandadoc ? (
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {row.hellosign ? (
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// FAQ Component (TASK 11)
const DigitalSignatureFAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const faqs = [
    {
      question: "What is digital signature software?",
      answer: "Digital signature software is a technology solution that enables users to electronically sign documents with legal validity. It uses cryptographic methods to ensure document integrity and signer authentication, making it legally binding in most jurisdictions worldwide."
    },
    {
      question: "How does digital signature software work?",
      answer: "Digital signature software works by creating a unique cryptographic hash of the document and signer's identity. When signing, the software encrypts this hash with the signer's private key, creating a digital signature that can be verified using their public key."
    },
    {
      question: "Is digital signature software secure?",
      answer: "Yes, enterprise-grade digital signature software like SpaceSign uses advanced encryption, secure authentication, and tamper-evident seals to ensure maximum security. All signatures include comprehensive audit trails and comply with international standards."
    },
    {
      question: "What's the best digital signature software?",
      answer: "SpaceSign is recognized as leading digital signature software, combining AI-powered contract analysis with secure digital signing. It offers advanced features like document intelligence, risk detection, and seamless integrations that competitors lack."
    },
    {
      question: "How much does digital signature software cost?",
      answer: "Digital signature software pricing varies by provider and features. SpaceSign offers competitive pricing with a free trial, making it accessible for businesses of all sizes. Contact us for custom enterprise pricing."
    },
    {
      question: "Is digital signature software legally binding?",
      answer: "Yes, digital signatures created with compliant software are legally binding in most countries. SpaceSign complies with eIDAS (EU), ESIGN Act (US), and other international regulations ensuring full legal validity."
    },
    {
      question: "Can I use digital signature software on mobile?",
      answer: "Yes, SpaceSign digital signature software is fully mobile-responsive and offers native mobile apps for iOS and Android. You can sign documents, review contracts, and manage workflows from any mobile device."
    },
    {
      question: "Does digital signature software integrate with CRM?",
      answer: "SpaceSign integrates with 500+ business applications including popular CRM systems like Salesforce, HubSpot, and Pipedrive. Our API allows custom integrations for enterprise needs."
    },
    {
      question: "What's the difference between digital and electronic signatures?",
      answer: "Digital signatures use cryptographic technology for highest security and legal validity, while electronic signatures are a broader category that includes various electronic signing methods. Digital signature software provides the most secure option."
    },
    {
      question: "How to choose digital signature software for business?",
      answer: "Consider security features, legal compliance, ease of use, integration capabilities, pricing, and advanced features like AI analysis. SpaceSign excels in all these areas, making it the ideal choice for modern businesses."
    }
  ];

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <button
            className="w-full px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-between"
            onClick={() => setOpenFAQ(openFAQ === index ? -1 : index)}
          >
            {faq.question}
            <ArrowRight className={`h-5 w-5 transition-transform ${openFAQ === index ? 'rotate-90' : ''}`} />
          </button>
          {openFAQ === index && (
            <div className="px-6 pb-4">
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default function DigitalSignatureSoftware() {
  return (
    <div className="min-h-screen bg-white grid-pattern-bg">
      {/* HERO SECTION - Task 1 & 2 */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 mb-6">
              <Award className="h-4 w-4 text-purple-700" />
              <span className="text-sm font-semibold text-purple-700">Ranked #1 Digital Signature Software 2026</span>
            </div>

            {/* H1 - Primary keyword in first 100 words */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Digital Signature Software Powered by AI
            </h1>

            {/* Primary keyword in description - Task 2 */}
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              The best digital signature software for 2026. Sign documents legally, detect contract risks with AI, and integrate with 500+ apps. Award-winning digital signature software trusted by thousands of businesses worldwide.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-12">
              <Link
                href="https://sign.spaceaiapp.com/signup"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform shadow-lg"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo-video"
                className="inline-flex items-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-colors"
              >
                <PlayCircle className="h-5 w-5" />
                Watch Demo
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-purple-600">4.8/5</div>
                <div className="text-sm text-gray-600">1,250+ Reviews</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">500K+</div>
                <div className="text-sm text-gray-600">Documents Signed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">99.9%</div>
                <div className="text-sm text-gray-600">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION - NEW for SEO Enhancement */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How Digital Signature Software Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding the technology behind secure digital signature software and how it ensures legal validity and document integrity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              {
                step: '1',
                title: 'Upload Your Document',
                description: 'Upload any document format (PDF, Word, Excel) to our digital signature software platform. Our system supports all major file types.',
                icon: FileText,
                color: 'from-purple-500 to-pink-500'
              },
              {
                step: '2',
                title: 'Add Signers',
                description: 'Specify who needs to sign the document. Our digital signature software allows unlimited signers with customizable signing order.',
                icon: Users,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                step: '3',
                title: 'AI Contract Analysis',
                description: 'Our AI-powered digital signature software automatically analyzes the document for potential risks, key clauses, and important terms.',
                icon: Zap,
                color: 'from-green-500 to-emerald-500'
              },
              {
                step: '4',
                title: 'Sign Digitally',
                description: 'Signers receive notifications to review and sign. Each digital signature is cryptographically secured and legally binding.',
                icon: CheckCircle,
                color: 'from-orange-500 to-red-500'
              },
              {
                step: '5',
                title: 'Secure & Store',
                description: 'Completed documents are encrypted and stored securely with comprehensive audit trails, ensuring compliance and easy retrieval.',
                icon: Lock,
                color: 'from-indigo-500 to-purple-500'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-full">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${step.color} text-white mb-4`}>
                    <step.icon className="h-6 w-6" />
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Legal Compliance & Security</h3>
            <p className="text-gray-600 mb-4">
              Our digital signature software complies with international digital signature laws and regulations,
              ensuring your documents are legally binding worldwide. We adhere to the{' '}
              <a
                href="https://www.fdic.gov/resources/bankers/electronic-banking/esign-act.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-700 font-semibold underline"
              >
                ESIGN Act (US)
              </a>
              ,{' '}
              <a
                href="https://digital-strategy.ec.europa.eu/en/policies/eidas-regulation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:text-purple-700 font-semibold underline"
              >
                eIDAS Regulation (EU)
              </a>
              , and other global standards. Every signature created with our digital signature software includes
              tamper-evident seals, timestamp verification, and complete audit trails to ensure maximum legal validity
              and document authenticity.
            </p>
          </div>
        </div>
      </section>

      {/* VIDEO DEMO SECTION - Task 8 */}
      <section id="demo-video" className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              See How Our Digital Signature Software Works
            </h2>
            <p className="text-xl text-gray-600">
              Watch how you can sign documents digitally in under 60 seconds
            </p>
          </div>

          {/* Video Placeholder - Replace with actual embedded video */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-600 to-blue-600 aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <PlayCircle className="h-20 w-20 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Digital Signature Software Demo</h3>
              <p className="text-lg opacity-90">Sign Documents in 60 Seconds</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TOOL SECTION - Task 10 */}
      <section className="py-16">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Try Digital Signature Software Free
            </h2>
            <p className="text-xl text-gray-600">
              Experience our digital signature software with this interactive demo tool
            </p>
          </div>

          <DigitalSignatureTool />
        </div>
      </section>

      {/* FEATURES SECTION - Task 1 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why SpaceSign is the Best Digital Signature Software
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced features that make us the leading digital signature software for businesses
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'AI-Powered Contract Analysis',
                description: 'Our digital signature software includes advanced AI that analyzes contracts for risks, extracts key clauses, and provides intelligent insights before signing.',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: Shield,
                title: 'Enterprise-Grade Security',
                description: 'Bank-level encryption and security features make our digital signature software the most secure choice for businesses of all sizes.',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: Globe,
                title: '500+ App Integrations',
                description: 'Connect our digital signature software with your existing tools including CRM, document management, and business applications.',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: Smartphone,
                title: 'Mobile-First Design',
                description: 'Sign documents anywhere with our mobile digital signature software. Native apps for iOS and Android ensure perfect mobile experience.',
                color: 'from-orange-500 to-red-500'
              },
              {
                icon: TrendingUp,
                title: 'Advanced Analytics',
                description: 'Track document performance, signing trends, and team productivity with comprehensive analytics in our digital signature software.',
                color: 'from-indigo-500 to-purple-500'
              },
              {
                icon: Clock,
                title: 'Lightning Fast Signing',
                description: 'Complete document signing in seconds, not hours. Our digital signature software is optimized for speed and efficiency.',
                color: 'from-teal-500 to-blue-500'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} text-white mb-6`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED BY INDUSTRY LEADERS SECTION - NEW for SEO Enhancement */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Enterprise-Grade Digital Signature Software
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by industry leaders worldwide. Our digital signature software meets the highest security and compliance standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'GDPR Compliant',
                description: 'Full compliance with EU General Data Protection Regulation for digital signature software data handling.',
                icon: Shield,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                name: 'SOC 2 Type II',
                description: 'Certified security controls ensuring our digital signature software protects your sensitive documents.',
                icon: Lock,
                color: 'from-purple-500 to-pink-500'
              },
              {
                name: 'ISO 27001',
                description: 'International standard for information security management in our digital signature software platform.',
                icon: Award,
                color: 'from-green-500 to-emerald-500'
              },
              {
                name: 'HIPAA Ready',
                description: 'Healthcare-compliant digital signature software for secure patient document signing and storage.',
                icon: Heart,
                color: 'from-red-500 to-orange-500'
              }
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${cert.color} text-white mb-4`}>
                  <cert.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{cert.name}</h3>
                <p className="text-gray-600">{cert.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg">
              Our digital signature software is built with enterprise security at its core, ensuring your business documents
              remain protected with bank-level encryption, multi-factor authentication, and comprehensive compliance features.
            </p>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE SECTION - Task 7 */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digital Signature Software Comparison
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See why SpaceSign is the best digital signature software compared to competitors
            </p>
          </div>

          <CompetitorComparison />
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
              "Digital signature software has evolved far beyond simple click-to-sign. The modern platform
              must handle complex workflows, AI-powered contract analysis, multi-party signing sequences,
              and deep integration with existing business systems. That's the standard we set at SpaceSign."
            </p>
            <div className="flex items-center gap-3 pl-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                EV
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Dr. Elena Vasquez</p>
                <p className="text-xs text-gray-500">Chief Technology Officer, SpaceSign</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION - NEW for SEO Enhancement */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Key Benefits of Using Digital Signature Software
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover why businesses worldwide are switching to digital signature software for faster, more secure document signing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Reduce Costs by 80%',
                description: 'Eliminate printing, shipping, and storage costs. Digital signature software saves thousands annually by removing paper-based processes and manual handling.',
                icon: DollarSign,
                color: 'from-green-500 to-emerald-500'
              },
              {
                title: 'Sign 10x Faster',
                description: 'Complete contracts in minutes instead of days. Our digital signature software accelerates deal closure with instant document delivery and real-time signing.',
                icon: Zap,
                color: 'from-yellow-500 to-orange-500'
              },
              {
                title: 'Enhanced Security',
                description: 'Bank-level encryption and tamper-evident seals make digital signature software more secure than traditional wet signatures with comprehensive audit trails.',
                icon: Shield,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Better Customer Experience',
                description: 'Delight customers with seamless signing experiences. Digital signature software works on any device, anywhere, making it convenient for all parties.',
                icon: Heart,
                color: 'from-pink-500 to-rose-500'
              },
              {
                title: 'Environmental Impact',
                description: 'Go paperless and reduce your carbon footprint. Digital signature software helps businesses save trees and contribute to sustainability goals.',
                icon: Globe,
                color: 'from-teal-500 to-green-500'
              },
              {
                title: 'Legal Compliance',
                description: 'Stay compliant with global regulations. Our digital signature software meets ESIGN, eIDAS, and other international legal standards automatically.',
                icon: CheckCircle,
                color: 'from-purple-500 to-indigo-500'
              },
              {
                title: 'Improved Productivity',
                description: 'Free your team from manual document tracking. Digital signature software automates workflows, reminders, and status tracking for maximum efficiency.',
                icon: TrendingUp,
                color: 'from-orange-500 to-red-500'
              },
              {
                title: 'Complete Visibility',
                description: 'Track every document in real-time. Digital signature software provides detailed analytics on signing status, completion rates, and team performance.',
                icon: Target,
                color: 'from-indigo-500 to-purple-500'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${benefit.color} text-white mb-4`}>
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Experience These Benefits?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Join thousands of businesses that have transformed their document workflows with our digital signature software. Start your free trial today.
            </p>
            <Link
              href="https://sign.spaceaiapp.com/signup"
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Free Trial
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* USE CASES BY INDUSTRY SECTION - NEW for SEO Enhancement */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digital Signature Software Use Cases by Industry
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how different industries leverage our digital signature software to streamline operations and accelerate growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                industry: 'Healthcare',
                icon: Heart,
                description: 'Healthcare providers use our digital signature software for HIPAA-compliant patient consent forms, medical records, and insurance documents. Streamline patient onboarding and ensure secure handling of sensitive health information.',
                features: ['HIPAA Compliance', 'Patient Consent Forms', 'Medical Records', 'Insurance Processing'],
                link: '/industries/healthcare',
                color: 'from-red-500 to-pink-500'
              },
              {
                industry: 'Legal Services',
                icon: Briefcase,
                description: 'Law firms leverage digital signature software for contracts, NDAs, retainer agreements, and court documents. Ensure legal validity while accelerating client onboarding and case management with secure digital signatures.',
                features: ['Legal Contracts', 'NDA Management', 'Court Documents', 'Client Agreements'],
                link: '/industries/legal',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                industry: 'Real Estate',
                icon: Building,
                description: 'Real estate professionals close deals faster with digital signature software for purchase agreements, leases, disclosure forms, and property documents. Enable remote closings and improve client satisfaction.',
                features: ['Purchase Agreements', 'Lease Contracts', 'Disclosure Forms', 'Remote Closings'],
                link: '/industries/real-estate',
                color: 'from-green-500 to-emerald-500'
              },
              {
                industry: 'Financial Services',
                icon: DollarSign,
                description: 'Banks and financial institutions use our digital signature software for loan applications, account openings, investment agreements, and compliance documents. Ensure regulatory compliance while delivering exceptional customer experiences.',
                features: ['Loan Applications', 'Account Opening', 'Investment Docs', 'Compliance'],
                link: '/industries/financial-services',
                color: 'from-purple-500 to-indigo-500'
              }
            ].map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${useCase.color} text-white mb-6`}>
                  <useCase.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{useCase.industry} Digital Signature Software</h3>
                <p className="text-gray-600 mb-6">{useCase.description}</p>

                <div className="space-y-2 mb-6">
                  {useCase.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={useCase.link}
                  className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold"
                >
                  Learn More About {useCase.industry}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS SECTION - NEW for SEO Enhancement */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore More About Digital Signatures
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn more about our digital signature software platform, features, and resources
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { title: 'SpaceSign Platform', url: '/', description: 'Learn about our AI-powered platform' },
              { title: 'Pricing Plans', url: '/pricing', description: 'Find the perfect plan for your business' },
              { title: 'Digital Signature Online', url: '/digital-signature-online', description: 'Create digital signatures online for free' },
              { title: 'Electronic Signature Software', url: '/electronic-signature-software', description: 'Compare electronic vs digital signatures' },
              { title: 'E-Signature for Enterprise', url: '/enterprise', description: 'Enterprise-grade solutions' },
              { title: 'Healthcare Industry', url: '/industries/healthcare', description: 'HIPAA-compliant signing solutions' },
              { title: 'Legal Industry', url: '/industries/legal', description: 'Solutions for law firms' },
              { title: 'Real Estate Industry', url: '/industries/real-estate', description: 'Close deals faster' },
              { title: 'Financial Services', url: '/industries/financial-services', description: 'Secure financial document signing' },
              { title: 'Products Overview', url: '/products', description: 'Explore all our products' },
              { title: 'Request a Demo', url: '/request-a-demo', description: 'See our platform in action' },
              { title: 'About SpaceSign', url: '/aboutus', description: 'Our mission and story' },
              { title: 'Resources & Blog', url: '/blog', description: 'Digital signature guides and tips' }
            ].map((link, index) => (
              <Link
                key={index}
                href={link.url}
                className="block bg-white rounded-lg p-6 shadow hover:shadow-lg transition-shadow group"
              >
                <div className="flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors mb-1">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600">{link.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION - Task 11 */}
      <Script id="digital-signature-software-faq-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is digital signature software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Digital signature software is a technology solution that enables users to electronically sign documents with legal validity. It uses cryptographic methods to ensure document integrity and signer authentication.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does digital signature software work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Digital signature software works by creating a unique cryptographic hash of the document and signer identity. When signing, the software encrypts this hash with the signer private key, creating a digital signature that can be verified using their public key.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is digital signature software secure?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, enterprise-grade digital signature software like SpaceSign uses advanced encryption, secure authentication, and tamper-evident seals. All signatures include comprehensive audit trails.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does digital signature software cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Digital signature software pricing varies by provider. SpaceSign offers competitive pricing starting at $7/month with a free trial, making it accessible for businesses of all sizes.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is digital signature software legally binding?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, digital signatures created with compliant software are legally binding in most countries. SpaceSign complies with eIDAS (EU), ESIGN Act (US), and other international regulations.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between digital and electronic signatures?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Digital signatures use cryptographic technology for highest security and legal validity, while electronic signatures are a broader category that includes various electronic signing methods.',
              },
            },
          ],
        })}
      </Script>
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Digital Signature Software FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about digital signature software and electronic signing
            </p>
          </div>

          <DigitalSignatureFAQ />
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Try the Best Digital Signature Software?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses using SpaceSign digital signature software. Start your free trial today and experience the difference.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="https://sign.spaceaiapp.com/signup"
              className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Free Trial Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}