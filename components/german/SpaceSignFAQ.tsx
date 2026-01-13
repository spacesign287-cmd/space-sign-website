interface FAQ {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FAQ[] = [
    {
      question: 'Wie sicher ist Space Sign für meine Dokumente?',
      answer:
        'Space Sign priorisiert erstklassige Sicherheit. Wir nutzen Ende-zu-Ende-Verschlüsselung für alle Dokumente und Daten, sichere Authentifizierungsprotokolle und halten uns an branchenübliche Best Practices, um Ihre Informationen zu schützen und die Dokumentenintegrität zu gewährleisten.',
    },
    {
      question: 'Erfüllt Space Sign die E-Signatur-Vorschriften?',
      answer:
        'Absolut. Space Sign ist so konzipiert, dass es mit wichtigen globalen E-Signatur-Gesetzen und -Vorschriften konform ist, einschließlich ESIGN Act, UETA und eIDAS, um die rechtliche Gültigkeit und Durchsetzbarkeit Ihrer signierten Dokumente zu gewährleisten.',
    },
    {
      question: 'Kann ich Space Sign mit meinen bestehenden Business-Tools integrieren?',
      answer:
        'Space Sign ist für nahtlose Integration in Ihren Tech-Stack konzipiert. Verbinden Sie sich mit unzähligen Diensten über Zapier, erstellen Sie individuelle Workflows mit Webhooks oder nutzen Sie unsere leistungsstarke und flexible API für maßgeschneiderte Lösungen.',
    },
    {
      question: 'Was passiert, wenn ich ein gesendetes Dokument stornieren oder ändern muss?',
      answer:
        'Als Absender haben Sie die volle Kontrolle. Sie können gesendete Dokumente einfach löschen, Signatur-Links ungültig machen und Empfänger entfernen, wenn diese noch nicht signiert haben. Unsere Plattform gewährleistet Flexibilität während des gesamten Dokumentenlebenszyklus.',
    },
    {
      question: 'Ist Space Sign sowohl für kleine Unternehmen als auch für Konzerne geeignet?',
      answer:
        'Ja, Space Sign ist auf Skalierbarkeit ausgelegt. Von Einzelunternehmern und kleinen Teams, die effizientes E-Signieren benötigen, bis hin zu großen Unternehmen, die erweiterte Integrationen und Compliance erfordern – unsere Plattform passt sich Ihren Bedürfnissen an.',
    },
    {
      question: 'Welche Art von Support bietet Space Sign?',
      answer:
        'Wir bieten umfassenden Support, einschließlich einer umfangreichen Wissensdatenbank, Video-Tutorials und direkten Supportkanälen. Für Premium-Pläne sind dediziertes Account-Management und Priority-Support verfügbar.',
    },
  ];

  return (
    <section className="py-12 text-gray-900 md:py-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centered Header */}
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Häufig gestellte{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Fragen
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">
            Lassen Sie uns Ihnen bei einigen Ihrer häufig gestellten Fragen zu Space Sign und elektronischen Signaturen helfen.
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
  );
}
