export default function PrivacyPolicy() {
  const items = [
    {
      title: "Welche Informationen wir sammeln",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2a7 7 0 0 1 7 7v3a7 7 0 0 1-7 7 7 7 0 0 1-7-7V9a7 7 0 0 1 7-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 14s1.5-2 4-2 4 2 4 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Wir sammeln von Ihnen bereitgestellte personenbezogene Daten (Name, E-Mail), Nutzungsdaten (IP-Adresse, Seitenaufrufe, Sitzungsdauer) und Cookies zur Verbesserung des Erlebnisses. Sie können Cookies in Ihrem Browser deaktivieren, aber einige Teile des Dienstes funktionieren möglicherweise nicht richtig.
        </>
      ),
    },
    {
      title: "Wie wir Ihre Daten verwenden",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12h18M12 3v18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Wir verwenden Daten, um den Dienst zu betreiben und zu verbessern, mit Ihnen zu kommunizieren, Support zu leisten, Richtlinien durchzusetzen und rechtliche Verpflichtungen zu erfüllen. Werbemitteilungen sind optional und Sie können sich abmelden.
        </>
      ),
    },
    {
      title: "Datenspeicherung",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
          <path d="M8 8h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>Wir bewahren personenbezogene Daten nur so lange auf, wie es für geschäftliche, rechtliche oder Compliance-Zwecke erforderlich ist, und löschen sie, wenn sie nicht mehr benötigt werden.</>,
    },
    {
      title: "Datensicherheit",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l7 4v6c0 5-3.58 9-7 10-3.42-1-7-5-7-10V6l7-4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Wir implementieren angemessene technische und organisatorische Maßnahmen (Verschlüsselung, Zugriffskontrollen) zum Schutz von Daten. Keine Internetübertragung ist vollständig sicher; absolute Sicherheit kann nicht garantiert werden.
        </>
      ),
    },
    {
      title: "Ihre Rechte",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 20v-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 12h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Sie können auf Ihre personenbezogenen Daten zugreifen, sie korrigieren oder ihre Löschung beantragen und gegebenenfalls die Einwilligung widerrufen. Um Ihre Rechte auszuüben, kontaktieren Sie uns unter{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>.
        </>
      ),
    },
    {
      title: "Drittanbieterdienste",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>Wir können Daten mit vertrauenswürdigen Drittanbietern (Analytics, Hosting, Zahlungen wie Stripe) teilen, die nach ihren eigenen Datenschutzbestimmungen arbeiten.</>,
    },
    {
      title: "Datenschutz für Kinder",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Dieser Dienst richtet sich nicht an Kinder unter 18 Jahren. Wenn Sie glauben, dass ein Minderjähriger personenbezogene Daten bereitgestellt hat, kontaktieren Sie uns bitte unter{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>, um die Löschung zu beantragen.
        </>
      ),
    },
    {
      title: "Internationale Übermittlung",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M2 12h20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 2v20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>Daten können außerhalb Ihres Landes verarbeitet oder gespeichert werden. Durch die Nutzung des Dienstes stimmen Sie solchen Übermittlungen unter Anwendung angemessener Schutzmaßnahmen zu.</>,
    },
    {
      title: "Aktualisierungen dieser Richtlinie",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12a9 9 0 1 0 9-9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 3v9h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          Wir können diese Datenschutzrichtlinie regelmäßig aktualisieren. Wesentliche Änderungen werden per E-Mail oder Website-Benachrichtigung kommuniziert. Die neueste Version ist verfügbar unter{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/de/termspolicy/privacypolicy">space-sign.ai/de/termspolicy/privacypolicy</a>.
        </>
      ),
    },
  ];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-gray-50 to-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.04),transparent_30%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8 lg:px-12 pt-32 pb-12">
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 shadow-xl">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 2l3 3 4 1-1 4 3 3-3 3-1 4-4-1-3 3-3-3-4 1 1-4-3-3 3-3 1-4 4 1 3-3z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Datenschutzrichtlinie</h1>
          <p className="mt-3 text-sm text-gray-500">Gültig ab: 6. August 2025</p>
        </div>

        <div className="mb-8">
          <div className="rounded-3xl bg-gradient-to-r from-white/70 to-white/60 border border-gray-200/60 backdrop-blur-sm shadow-lg p-6">
            <p className="text-gray-700 leading-relaxed">
              Wir respektieren Ihre Privatsphäre. Diese Richtlinie erklärt, welche personenbezogenen Informationen SPACE‑SIGN sammelt, wenn Sie {" "}
              <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/de">
                space-sign.ai
              </a>{" "} nutzen, wie wir diese Informationen verwenden und schützen, und welche Wahlmöglichkeiten Sie bezüglich Ihrer Daten haben.
            </p>
          </div>
        </div>

        <div className="grid gap-6">
          {items.map((it) => (
            <article key={it.title} className="group relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 bg-white/90 backdrop-blur-sm border border-gray-200/60 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                  {it.svg}
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{it.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-700">{it.body}</p>
                </div>

                <div className="ml-4 flex items-start">
                  <div className="h-8 w-1 rounded-full bg-sky-200" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <div className="rounded-2xl bg-gradient-to-br from-sky-900/95 via-indigo-900/95 to-purple-900/95 text-white shadow-2xl border border-indigo-700/30 p-8">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="rounded-full bg-white/10 p-3">
                  <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M3 8.5v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 8.5l-9 6-9-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-semibold">Fragen zum Datenschutz?</h3>
              <p className="mt-3 text-sm text-white/85">Bei datenschutzbezogenen Anfragen kontaktieren Sie uns bitte unter der folgenden Adresse.</p>

              <a
                href="mailto:info@spaceaiapp.com"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-3 text-white font-semibold shadow-lg transition-transform transform hover:-translate-y-0.5"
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

        <div className="mt-12 text-center text-xs text-gray-400">© {new Date().getFullYear()} SPACE‑SIGN · <span className="text-gray-500">Gültig ab: 6. August 2025</span></div>
      </div>
    </section>
  );
}
