import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';

interface FAQ {
  question: string;
  answer: string | React.ReactNode;
}

export default function FAQ() {
  const faqs: FAQ[] = [
    {
      question: 'How secure is Space Sign for my documents?',
      answer:
        'Space Sign prioritizes top-tier security. We utilize end-to-end encryption for all documents and data, secure authentication protocols, and adhere to industry best practices to protect your information and ensure document integrity.',
    },
    {
      question: 'Does Space Sign comply with e-signature regulations?',
      answer: (
        <>
          Absolutely. Space Sign is designed to be compliant with major global e-signature laws and regulations, including ESIGN Act, UETA, and eIDAS, ensuring the legal validity and enforceability of your signed documents. For details on how we design and validate our AI systems for compliance and security, visit our{' '}
          <Link href="/ai-trust" className="text-purple-650 hover:underline font-semibold">
            AI Claims & Trust
          </Link>{' '}
          page.
        </>
      ),
    },
    {
      question: 'Can I integrate Space Sign with my existing business tools?',
      answer:
        'Space Sign is built for seamless integration into your tech stack. Connect with countless services via Zapier, build custom workflows using webhooks, or leverage our powerful and flexible API for bespoke solutions.',
    },
    {
      question: 'What happens if I need to cancel or modify a sent document?',
      answer:
        "As a sender, you have full control. You can easily delete sent documents, invalidate signing links, and remove recipients if they haven't signed yet. Our platform ensures flexibility throughout the document lifecycle.",
    },
    {
      question: 'Is Space Sign suitable for both small businesses and enterprises?',
      answer:
        'Yes, Space Sign is designed for scalability. From solo entrepreneurs and small teams needing efficient e-signing to large enterprises requiring advanced integrations and compliance, our platform adapts to your needs.',
    },
    {
      question: 'What kind of support does Space Sign offer?',
      answer:
        'We offer comprehensive support including an extensive knowledge base, video tutorials, and direct support channels. For premium plans, dedicated account management and priority support are available.',
    },
    {
      question: "What types of clauses can Space Sign's AI identify in my contracts?",
      answer:
        "Space Sign's AI can automatically identify and extract key clause types including Confidentiality, Termination, Payment, Liability, Governing Law, and Force Majeure clauses, helping you quickly locate critical contract terms.",
    },
    {
      question: "How accurate is Space Sign's AI contract analysis?",
      answer:
        "We have not yet published quantitative accuracy benchmarks for our AI features. Performance evaluation is ongoing, and users should review AI-generated outputs before relying on them for legal or business decisions.",
    },
    {
      // TODO: confirm migration capabilities from other platforms
      question: "Can I migrate my existing contracts from DocuSign, Adobe Sign, or PandaDoc?",
      answer:
        "You can upload your existing PDF documents to Space Sign for signing and AI-assisted analysis. Dedicated migration tools for specific platforms are not currently documented — contact our team if you have a large migration project and need guidance.",
    },
    {
      // TODO: confirm if DOCX/other formats are supported — update this answer if so
      question: "What file formats does Space Sign support?",
      answer:
        "Space Sign supports PDF documents for signing and AI analysis.",
    },
    {
      question: "Does AI review replace the need for legal review?",
      answer:
        "No. Space Sign's AI assists by identifying clauses, generating summaries, and highlighting potential risks, but customers remain responsible for reviewing agreements before execution. AI does not replace qualified legal counsel.",
    },
  ];

  const schemaFaqs = faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: typeof f.answer === 'string' ? f.answer : String(f.answer?.toString() || ''),
    },
  }));

  return (
    <>
      <JsonLd
        id="home-faq-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          '@id': 'https://space-sign.ai/#faq',
          url: 'https://space-sign.ai/',
          mainEntity: schemaFaqs,
        }}
      />
      <section className="py-12 text-gray-900 md:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
            Let&apos;s help you with some of your frequently asked questions about Space Sign and
            electronic signatures.
          </p>
        </div>

        {/* 2 Column FAQ Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-purple-200/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/60 hover:shadow-lg hover:shadow-purple-100/50"
            >
              {/* Subtle gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-blue-50/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative">
                <h3 className="mb-4 text-xl font-semibold text-purple-700 transition-colors duration-300 group-hover:text-purple-600">
                  {faq.question}
                </h3>
                <p className="text-base leading-relaxed text-gray-600">{faq.answer}</p>
              </div>

              {/* Decorative accent */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-purple-100/40 to-blue-100/30 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}