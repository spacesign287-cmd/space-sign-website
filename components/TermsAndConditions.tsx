export default function TermsAndConditions() {
  const items = [
    {
      title: "Accounts & Access",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20v-1a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          To access some features you may need to create an account. Provide accurate info and keep credentials secure. You are responsible for all activity on your account — notify us immediately at{" "}
          <a
            className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors"
            href="mailto:info@spaceaiapp.com"
          >
            info@spaceaiapp.com
          </a>{" "}
          if you suspect unauthorized access. If you act for an organization, ensure you have authority to bind it.
        </>
      ),
    },
    {
      title: "Eligibility",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 8c0 4.418 3.582 8 8 8s8-3.582 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: <>You must be at least 18 years old and legally able to enter a binding agreement to use the Service.</>,
    },
    {
      title: "Service Usage",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          You receive a limited, non-exclusive, non-transferable license to use the Service. You agree not to copy, modify, scrape, reverse-engineer, or use the Service for illegal or deceptive activities, or to impersonate others.
        </>
      ),
    },
    {
      title: "User Content",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          You keep ownership of content you upload. By submitting it you grant SPACE‑SIGN a worldwide, royalty‑free license to host, display and use it to provide and improve the Service. Ensure your content complies with laws and third‑party rights.
        </>
      ),
    },
    {
      title: "AI‑Generated Output",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l2.09 6.26L20 10l-5 3.64L16.18 20 12 16.9 7.82 20 9 13.64 4 10l5.91-1.74L12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          The Service may produce AI outputs. Validate accuracy and legality before relying on or sharing outputs. Do not use AI outputs to mislead, impersonate, or violate laws.
        </>
      ),
    },
    {
      title: "Payments & Subscriptions",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      body: (
        <>
          Some features require a paid subscription. Billing is handled via secure third‑party providers (e.g., Stripe). Subscriptions auto‑renew unless canceled; payments are non‑refundable except as required by law. See pricing at{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai/pricing">
            space-sign.ai/pricing
          </a>.
        </>
      ),
    },
    {
      title: "Privacy & Security",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2l7 4v6c0 5-3.58 9-7 10-3.42-1-7-5-7-10V6l7-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          We care about your privacy — review our Privacy Policy for details. We implement reasonable security measures but cannot guarantee absolute protection.
        </>
      ),
    },
    {
      title: "Limitation of Liability",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 5v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          To the maximum extent permitted by law, SPACE‑SIGN is not liable for indirect, incidental or consequential damages. Our total liability will not exceed USD $100 or the amount you paid in the last 12 months, whichever is greater.
        </>
      ),
    },
    {
      title: "Governing Law & Dispute Resolution",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5 11h14l-7-8-7 8z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 21h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          These Terms are governed by the laws of India. Parties should attempt amicable resolution first; unresolved disputes will be decided by binding arbitration in Kerala, India under the Arbitration and Conciliation Act, 1996. You waive rights to class actions or jury trials.
        </>
      ),
    },
    {
      title: "Termination",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          We may suspend or terminate accounts that violate these Terms or misuse the Service.
        </>
      ),
    },
    {
      title: "Contact",
      svg: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M21 8v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      body: (
        <>
          For questions:{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="mailto:info@spaceaiapp.com">info@spaceaiapp.com</a>{" "}
          ·{" "}
          <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai">space-sign.ai</a>
        </>
      ),
    },
  ];

  const contactItem = items.find(it => it.title === "Contact");
  const mainItems = items.filter(it => it.title !== "Contact");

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

          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Terms of Service</h1>
          <p className="mt-3 text-sm text-gray-500">Last Modified: 06/08/2025</p>
        </div>

        {/* Intro */}
        <div className="mb-8">
          <div className="rounded-3xl bg-gradient-to-r from-white/70 to-white/60 border border-gray-200/60 backdrop-blur-sm shadow-lg p-6">
            <p className="text-gray-700 leading-relaxed">
              These Terms govern your use of{" "}
              <a className="text-indigo-600 font-semibold no-underline hover:bg-indigo-50 rounded-sm px-1 transition-colors" href="https://space-sign.ai">
                space-sign.ai
              </a>{" "}
              and related products, software, and services (the “Service”) provided by SPACE‑SIGN. By using the Service you accept these Terms and our Privacy Policy.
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

                <h3 className="text-2xl font-semibold">Questions About These Terms?</h3>
                <p className="mt-3 text-sm text-white/85">For any questions about these Terms and Conditions, please contact us.</p>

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