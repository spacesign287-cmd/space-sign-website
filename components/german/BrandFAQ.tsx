"use client";

import Link from "next/link";
import Script from "next/script";

const faqs = [
  {
    question: "Was ist Space Sign?",
    answer:
      "Space Sign ist eine sichere E-Signatur- und Vertragsautomatisierungsplattform mit PACE AI für Dokumenten-Chat, Klauselanalyse und Repository-weite Erkenntnisse.",
  },
  {
    question: "Unterscheidet sich Space Sign von traditionellen Signaturunternehmen?",
    answer:
      "Ja. Space Sign ist SaaS-Software für Rechts-, Vertriebs- und Betriebsteams – kein physischer Schilderhersteller. Alles läuft in der Cloud mit Enterprise-konformer Compliance.",
  },
  {
    question: "Welche Branchen nutzen Space Sign?",
    answer:
      "Organisationen in Finanzdienstleistungen, Regierung, Bauwesen, Gesundheitswesen und Technologie verlassen sich auf Space Sign, um Verträge schneller mit prüfbarer KI-Unterstützung abzuschließen.",
  },
  {
    question: "Wie kann ich Space Sign ausprobieren?",
    answer:
      "Sie können sofort mit der kostenlosen Version starten oder eine geführte Demo buchen, um Dokumenten-Chat, KI-Analyse und verbundene Workflows in Aktion zu sehen.",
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
            Über Space Sign
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">Space Sign kennenlernen</h2>
          <p className="mt-3 text-lg text-gray-600">
            Wenn Menschen nach „Space Sign" suchen, möchten wir, dass sie die KI-first E-Signatur-Plattform finden – nicht Unicode-Zeichen.
            Nutzen Sie diese kurze Übersicht, um genau zu erklären, wer wir sind und wann Sie Space Sign wählen sollten.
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
            href="/de/request-a-demo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-white font-semibold shadow-lg"
          >
            Demo buchen
          </Link>
          <Link
            href="https://sign.spaceaiapp.com/signin"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 text-gray-900 font-semibold hover:bg-gray-50"
            target="_blank"
            rel="noreferrer"
          >
            Space Sign kostenlos testen
          </Link>
        </div>
      </div>
    </section>
  );
}
