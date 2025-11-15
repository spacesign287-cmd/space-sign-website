'use client';
import { Mail } from 'lucide-react';
import { useState } from 'react';

type Pref = { title: string; description: string; enabled: boolean };
const defaultPreferences: Pref[] = [
  { title: 'Essential Cookies', description: 'Required to keep the product secure, load dashboards, and remember session state. Cannot be disabled in production, but you can simulate here.', enabled: true },
  { title: 'Analytics Cookies', description: 'Help us understand usage patterns so we can optimize flows and improve reliability.', enabled: false },
  { title: 'Marketing Cookies', description: 'Used to deliver relevant product updates and measure the effectiveness of our campaigns.', enabled: false },
  { title: 'Preference Cookies', description: 'Store language, theme, and notification choices so the workspace feels personalized.', enabled: false },
];


function ToggleSwitch({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
       className={`group relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border transition-colors
        ${on ? 'border-purple-500 bg-gradient-to-r from-purple-800 to-purple-900 shadow-inner' : 'border-gray-300 bg-white'}
        focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 rounded-full transition-opacity pointer-events-none
          ${on ? 'opacity-100 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.35),transparent_65%)]' : 'opacity-0'}`}
      />
      <span
        aria-hidden
        className={`relative ml-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white shadow
          transition-transform duration-300 ease-out
          ${on ? 'translate-x-3' : 'translate-x-0'}`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full transition-colors
            ${on ? 'bg-gradient-to-r from-purple-800 to-fuchsia-700' : 'bg-gray-300 group-hover:bg-gray-400'}`}
        />
      </span>
    </button>
  );
}

const policySections = [
  { heading: 'How we use cookies', body: 'SpaceSign uses first-party and third-party cookies to authenticate requests, prevent fraud, remember preferences, and analyze anonymized product usage. Cookies may persist for the duration of your session or until they expire automatically.' },
  { heading: 'Controlling cookies', body: 'Most browsers allow you to clear or block cookies entirely. Note that disabling essential cookies will impact your ability to sign documents or access dashboards. For analytics/marketing cookies, you can opt out through the in-app preference center or by adjusting browser settings.' },
  { heading: 'Data retention', body: 'Cookie identifiers are stored only as long as they serve a legitimate business or legal purpose. We routinely prune or anonymize data to comply with global privacy regulations such as GDPR and CCPA.' },
];

export default function Cookies() {
  const [preferences, setPreferences] = useState<Pref[]>(defaultPreferences);

  const togglePref = (title: string) =>
    setPreferences(p => p.map(pref => pref.title === title ? { ...pref, enabled: !pref.enabled } : pref));

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-indigo-50/60 to-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_20%,rgba(79,70,229,0.08),transparent_40%),radial-gradient(circle_at_80%_0,rgba(14,165,233,0.08),transparent_35%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 pt-28 pb-16 space-y-12">
        <header className="text-center space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 shadow-lg">
            <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3a9 9 0 1 0 9 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 9.5c.5.5 1.5.5 2 0 .5-.5.5-1.5 0-2-.5-.5-1.5-.5-2 0-.5.5-.5 1.5 0 2ZM7 8h.01M9.5 14.5h.01M13 17h.01" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">Cookie Policy</h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">Learn how we use cookies and similar technologies to deliver secure signing experiences and personalized workflows.</p>
          <p className="text-sm text-gray-500">Last updated: June 08, 2025</p>
        </header>

        <section className="rounded-3xl bg-white shadow-xl border border-gray-100 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Cookie Preferences</h2>
           <p className="text-sm text-gray-500">Choose which cookies we use. Your selections take effect immediately.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {preferences.map(pref => (
              <div
                key={pref.title}
                className="rounded-2xl border border-gray-100 bg-gray-50/80 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-base font-semibold text-gray-900">{pref.title}</p>
                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{pref.description}</p>
                  </div>
                  <ToggleSwitch on={pref.enabled} onChange={() => togglePref(pref.title)} label={pref.title} />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {pref.enabled ? 'Enabled' : 'Disabled'}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white shadow-lg border border-gray-100 p-6 sm:p-8 space-y-8">
          {policySections.map(sec => (
            <article key={sec.heading} className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">{sec.heading}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{sec.body}</p>
            </article>
          ))}
          <div className="rounded-2xl bg-indigo-50/70 p-5 text-sm text-gray-700">
            Need help or want to exercise your privacy rights? Contact our Data Protection Officer at   {''}
            <Mail className="inline h-4 w-4 mr-1 text-indigo-600" />
            <a href="mailto:privacy@spacesign.ai" className="font-semibold text-indigo-700 ">privacy@spacesign.ai</a>.
          </div>
        </section>
      </div>
    </section>
  );
}