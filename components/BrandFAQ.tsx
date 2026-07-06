"use client";

import Link from "next/link";
import Script from "next/script";

const faqs = [
  {
    question: "What is Space Sign?",
    answer:
      "Space Sign is a secure e-signature and agreement automation platform that adds SpacE-Sign AI for Document Assistant, clause analysis, and repository-wide insights.",
  },
  {
    question: "Is Space Sign different from traditional signage companies?",
    answer:
      "Yes. Space Sign is SaaS software built for legal, sales, and operations teams—not a physical signage vendor. Everything runs in the cloud with enterprise-grade compliance.",
  },
  {
    question: "Which industries use Space Sign?",
    answer:
      "Organizations in financial services, government, construction, healthcare, and technology rely on Space Sign to ship contracts faster with auditable AI assistance.",
  },
  {
    question: "How can I try Space Sign?",
    answer:
      "You can start with the free tier instantly or book a guided demo to see Document Assistant, AI analysis, and connected workflows in action.",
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

export default function BrandFAQ() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-purple-50/30">
      <Script id="spacesign-brand-faq" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(faqSchema)}
      </Script>
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            About Space Sign
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">Get to Know Space Sign</h2>
          <p className="mt-3 text-lg text-gray-600">
            When people search for "space sign" we want them to find the AI-first e-signature platform—not Unicode characters.
            Use this quick overview to explain exactly who we are and when to choose Space Sign.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((item) => (
            <article key={item.question} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">{item.question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.answer}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
          <Link
            href="/request-a-demo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-white font-semibold shadow-lg"
          >
            Book a demo
          </Link>
          <Link
            href="https://sign.spaceaiapp.com/signin"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-gray-900 font-semibold hover:bg-gray-50"
            target="_blank"
            rel="noreferrer"
          >
            Try Space Sign free
          </Link>
        </div>
      </div>
    </section>
  );
}
