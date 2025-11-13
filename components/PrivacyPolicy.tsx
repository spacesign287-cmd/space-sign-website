export default function PrivacyPolicy() {
  const items = [
    {
      title: "Information We Collect",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2a7 7 0 0 1 7 7v3a7 7 0 0 1-7 7 7 7 0 0 1-7-7V9a7 7 0 0 1 7-7z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 14s1.5-2 4-2 4 2 4 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          We collect personal data you provide (name, email), usage data (IP, pages, session duration), and cookies to improve experience. You can disable cookies in your browser, but parts of the Service may not work.
        </>
      ),
    },
    {
      title: "How We Use Your Data",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12h18M12 3v18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          We use data to operate and improve the Service, communicate with you, provide support, enforce policies, and comply with legal obligations. Promotional messages are optional and may be opted out.
        </>
      ),
    },
    {
      title: "Data Retention",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
          <path d="M8 8h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>We retain personal data only as necessary for business, legal, or compliance purposes and remove it when no longer required.</>,
    },
    {
      title: "Data Security",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l7 4v6c0 5-3.58 9-7 10-3.42-1-7-5-7-10V6l7-4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          We implement reasonable technical and organizational measures (encryption, access controls) to protect data. No internet transmission is perfectly secure; absolute security cannot be guaranteed.
        </>
      ),
    },
    {
      title: "Your Rights",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 20v-8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 12h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          You may access, correct, or request deletion of your personal data and withdraw consent where applicable. To exercise rights contact{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>.
        </>
      ),
    },
    {
      title: "Third‑Party Services",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>We may share data with trusted third-party providers (analytics, hosting, payments such as Stripe) who operate under their own privacy terms.</>,
    },
    {
      title: "Children’s Privacy",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V7a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          The Service is not directed to children under 18. If you believe a minor provided personal data, contact{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a> to request removal.
        </>
      ),
    },
    {
      title: "International Transfers",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M2 12h20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 2v20" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>Data may be processed or stored outside your country. By using the Service you consent to such transfers with appropriate safeguards applied.</>,
    },
    {
      title: "Updates to This Policy",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12a9 9 0 1 0 9-9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 3v9h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          We may update this Privacy Policy periodically. Material changes will be communicated by email or site notice. Latest version is available at{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/termspolicy/privacypolicy">space-sign.ai/termspolicy/privacypolicy</a>.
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

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Privacy Policy</h1>
          <p className="mt-3 text-sm text-gray-500">Effective Date: 06/08/2025</p>
        </div>

        <div className="mb-8">
          <div className="rounded-3xl bg-gradient-to-r from-white/70 to-white/60 border border-gray-200/60 backdrop-blur-sm shadow-lg p-6">
            <p className="text-gray-700 leading-relaxed">
              We respect your privacy. This policy explains what personal information SPACE‑SIGN collects when you use {" "}
              <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai">
                space-sign.ai
              </a>{" "}, how we use and protect it, and the choices you have about your data.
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

              <h3 className="text-2xl font-semibold">Questions About Privacy?</h3>
              <p className="mt-3 text-sm text-white/85">For privacy-related inquiries, contact us at the address below.</p>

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

        <div className="mt-12 text-center text-xs text-gray-400">© {new Date().getFullYear()} SPACE‑SIGN · <span className="text-gray-500">Effective: 06/08/2025</span></div>
      </div>
    </section>
  );
}