export default function TermsAndConditions() {
  const items = [
    {
      title: "Konto und Zugang",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20v-1a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Für den Zugriff auf bestimmte Funktionen müssen Sie möglicherweise ein Konto erstellen. Bitte geben Sie genaue Informationen an und schützen Sie Ihre Anmeldedaten. Sie sind für alle Aktivitäten in Ihrem Konto verantwortlich – wenn Sie unbefugten Zugriff vermuten, benachrichtigen Sie uns umgehend unter{" "}
          <a
            className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors"
            href="mailto:info@spaceaiapp.com"
          >
            info@spaceaiapp.com
          </a>{" "}
          . Wenn Sie im Namen einer Organisation handeln, stellen Sie sicher, dass Sie befugt sind, diese zu binden.
        </>
      ),
    },
    {
      title: "Berechtigung",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 8c0 4.418 3.582 8 8 8s8-3.582 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>Sie müssen mindestens 18 Jahre alt sein und die rechtliche Fähigkeit haben, verbindliche Vereinbarungen zu treffen, um diesen Dienst zu nutzen.</>,
    },
    {
      title: "Nutzung des Dienstes",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Sie erhalten eine beschränkte, nicht-exklusive, nicht übertragbare Lizenz zur Nutzung des Dienstes. Sie stimmen zu, den Dienst nicht zu kopieren, zu modifizieren, zu scrapen, zurückzuentwickeln oder für illegale oder betrügerische Aktivitäten zu verwenden oder sich als eine andere Person auszugeben.
        </>
      ),
    },
    {
      title: "Benutzerinhalte",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Sie behalten das Eigentum an Ihren hochgeladenen Inhalten. Durch Einreichen von Inhalten gewähren Sie SPACE‑SIGN eine weltweite, gebührenfreie Lizenz zum Hosten, Anzeigen und Verwenden dieser Inhalte zur Bereitstellung und Verbesserung des Dienstes. Bitte stellen Sie sicher, dass Ihre Inhalte Gesetzen und Rechten Dritter entsprechen.
        </>
      ),
    },
    {
      title: "KI-generierte Ausgaben",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l2.09 6.26L20 10l-5 3.64L16.18 20 12 16.9 7.82 20 9 13.64 4 10l5.91-1.74L12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Dieser Dienst kann KI-Ausgaben generieren. Überprüfen Sie deren Genauigkeit und Rechtmäßigkeit, bevor Sie sich darauf verlassen oder sie teilen. Verwenden Sie KI-Ausgaben nicht zum Irreführen, Sich-Ausgeben-als oder zur Gesetzesverletzung.
        </>
      ),
    },
    {
      title: "Zahlung und Abonnement",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      body: (
        <>
          Bestimmte Funktionen erfordern ein kostenpflichtiges Abonnement. Die Abrechnung erfolgt über sichere Drittanbieter (z.B. Stripe). Abonnements verlängern sich automatisch, sofern nicht gekündigt; Zahlungen sind nicht erstattungsfähig, es sei denn, dies ist gesetzlich vorgeschrieben. Preise finden Sie unter{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/de/pricing">
            space-sign.ai/de/pricing
          </a>.
        </>
      ),
    },
    {
      title: "Datenschutz und Sicherheit",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l7 4v6c0 5-3.58 9-7 10-3.42-1-7-5-7-10V6l7-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Wir schätzen Ihre Privatsphäre – bitte lesen Sie unsere Datenschutzrichtlinie für Details. Wir implementieren angemessene Sicherheitsmaßnahmen, können aber keinen absoluten Schutz garantieren.
        </>
      ),
    },
    {
      title: "Haftungsbeschränkung",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Soweit gesetzlich zulässig, haftet SPACE‑SIGN nicht für indirekte, beiläufige oder Folgeschäden. Unsere Gesamthaftung übersteigt nicht 100 USD oder den Betrag, den Sie in den letzten 12 Monaten gezahlt haben (je nachdem, welcher Betrag höher ist).
        </>
      ),
    },
    {
      title: "Anwendbares Recht und Streitbeilegung",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5 11h14l-7-8-7 8z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 21h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Diese Bedingungen unterliegen indischem Recht. Die Parteien sollten zunächst eine freundliche Einigung versuchen; ungelöste Streitigkeiten werden durch verbindliches Schiedsverfahren in Kerala, Indien, gemäß dem Arbitration and Conciliation Act von 1996 entschieden. Sie verzichten auf das Recht auf Sammelklagen oder Geschworenenprozesse.
        </>
      ),
    },
    {
      title: "Beendigung",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Wir können Konten aussetzen oder beenden, die gegen diese Bedingungen verstoßen oder den Dienst missbrauchen.
        </>
      ),
    },
    {
      title: "Kontakt",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M21 8v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Bei Fragen:{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>{" "}
          ·{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/de">space-sign.ai/de</a>
        </>
      ),
    },
  ];

  const contactItem = items.find(it => it.title === "Kontakt");
  const mainItems = items.filter(it => it.title !== "Kontakt");

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.04),transparent_30%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 pt-32 pb-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 shadow-xl">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 3v5h5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Nutzungsbedingungen</h1>
          <p className="mt-3 text-sm text-gray-500">Zuletzt geändert: 6. August 2025</p>
        </div>

        {/* Intro */}
        <div className="mb-8">
          <div className="rounded-3xl bg-gradient-to-r from-white/70 to-white/60 border border-gray-200/60 backdrop-blur-sm shadow-lg p-6">
            <p className="text-gray-700 leading-relaxed">
              Diese Bedingungen regeln Ihre Nutzung von{" "}
              <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/de">
                space-sign.ai
              </a>{" "}
              und den damit verbundenen Produkten, Software und Dienstleistungen (zusammen "Dienst") von SPACE‑SIGN. Durch die Nutzung des Dienstes akzeptieren Sie diese Bedingungen und unsere Datenschutzrichtlinie.
            </p>
          </div>
        </div>

        {/* Cards (all white) */}
        <div className="grid gap-6">
          {mainItems.map((it) => (
            <article
              key={it.title}
              className="group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 bg-white/90 backdrop-blur-sm border border-gray-200/60 shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  {it.svg}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{it.body}</p>
                </div>

                <div className="ml-4 flex items-start">
                  <div className="h-8 w-1 rounded-full bg-indigo-200" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contact callout */}
        {contactItem && (
          <div className="mt-10">
            <div className="rounded-2xl bg-gradient-to-br from-purple-900/95 via-indigo-900/95 to-sky-900/95 text-white shadow-2xl border border-indigo-700/30 p-8">
              <div className="max-w-3xl mx-auto text-center">
                <div className="flex items-center justify-center mb-4">
                  <div className="rounded-full bg-white/10 p-3">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M21 8.5l-9 6-9-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-semibold">Fragen zu diesen Bedingungen?</h3>
                <p className="mt-3 text-sm text-white/85">Bei Fragen zu diesen Nutzungsbedingungen kontaktieren Sie uns bitte.</p>

                <a
                  href="mailto:info@spaceaiapp.com"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-5 py-3 text-white font-semibold shadow-lg transition-transform transform hover:-translate-y-0.5"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 8.5l-9 6-9-6" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  info@spaceaiapp.com
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 text-center text-xs text-gray-400">© {new Date().getFullYear()} SPACE‑SIGN</div>
      </div>
    </section>
  );
}
