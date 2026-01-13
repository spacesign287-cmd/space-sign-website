import Link from 'next/link';
import {
    Rocket, Smartphone, FileText, CheckCircle2, LineChart,
    Shield, Building2, Mail, Zap, BookOpen, Layers, Cpu,
    Wrench, Hammer, HeartPulse, Home, User, ShieldCheck, RefreshCcw, Handshake
} from 'lucide-react';
import Image from 'next/image';

export default function GermanAboutUs() {
    return (
        <section className="relative min-h-screen overflow-hidden">

            <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14 pt-28 pb-24 space-y-20">
                {/* Hero */}
                <header className="text-center space-y-8">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-[#373B6B] via-[#4A4F80] to-[#6E72B8] shadow-lg shadow-[#373B6B]/40 ring-2 ring-white/20">
                        <Image src="/images/icononly_transparent_nobuffer.png" alt="Space Sign Logo" width={80} height={80} />
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-[#373B6B] via-[#4A4F80] to-[#6E72B8] bg-clip-text text-transparent">
                        SPACE‑SIGN
                    </h1>
                    <p className="mx-auto max-w-3xl text-lg sm:text-xl text-gray-700 leading-relaxed">
                        Intelligente, sichere und einfache digitale Signaturen für Bildung und Außendienst.
                    </p>
                    <p className="mx-auto max-w-3xl text-sm sm:text-base text-gray-600">
                        Space‑SIGN (entwickelt von <span className="font-semibold text-[#373B6B]">SpaceAi</span>) revolutioniert die Art und Weise, wie Organisationen Unterschriften erfassen, Dokumente verifizieren und Genehmigungen automatisieren – ob im Klassenzimmer, auf Baustellen oder bei Fernprüfungen.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <PrimaryButton href="/de/request-a-demo" icon={<Zap className="h-4 w-4" />}>Demo Anfragen</PrimaryButton>
                        <OutlineButton href="/de/pricing" icon={<Layers className="h-4 w-4" />}>Preise</OutlineButton>
                        <GhostButton href="mailto:info@spaceaiapp.com" icon={<Mail className="h-4 w-4" />}>info@spaceaiapp.com</GhostButton>
                    </div>
                </header>

                {/* Mission & Vision */}
                <div className="grid gap-8 md:grid-cols-2">
                    <GlassCard title="Unsere Mission">
                        Reibungspunkte in kritischen Arbeitsabläufen beseitigen, indem wir sichere, vertrauenswürdige digitale Signaturen mühelos zugänglich machen – jederzeit und überall. Wir ersetzen Papier, langsame Genehmigungen und manuelle Verifizierung durch eine intelligente, überprüfbare und skalierbare Plattform.
                    </GlassCard>
                    <GlassCard title="Unsere Vision">
                        Eine Welt, in der Papierkram niemals den Fortschritt verzögert: Alle Genehmigungen, Zustimmungen und Unterschriften erfolgen auf einer einzigen sicheren, intelligenten Plattform – sofort zugänglich, betrugssicher und jederzeit prüfbar.
                    </GlassCard>
                </div>

                {/* What we build */}
                <Section heading="Was wir entwickeln" sub="Entwickelt für echte Arbeit an echten Orten.">
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <Feature icon={<Smartphone />} title="Mobile-First Signaturen" desc="Schnelles, einfaches Unterschreiben auf Handys und Tablets – kein Drucken oder Scannen." />
                        <Feature icon={<FileText />} title="Außendienst-ready Workflows" desc="Offline-Formulare synchronisieren automatisch, wenn die Verbindung wiederhergestellt wird." />
                        <Feature icon={<CheckCircle2 />} title="KI-gestützte Verifizierung" desc="Automatische Prüfungen zur Validierung und Markierung verdächtiger Einreichungen." />
                        <Feature icon={<LineChart />} title="Dokumentenautomatisierung" desc="Auto-Fill, Versionierung und Vorlagen für wiederholbare Prozesse." />
                        <Feature icon={<Shield />} title="Enterprise-Sicherheit" desc="Verschlüsselte Speicherung, RBAC, Audit-Trails für Compliance-Anforderungen." />
                        <Feature icon={<Building2 />} title="Integrationen" desc="Nahtlose Verbindung mit SIS, LMS, CRM, ERP und SpaceAi-Außendienstsystemen." />
                    </div>
                </Section>

                {/* Why choose */}
                <Section heading="Warum Kunden Space‑SIGN wählen">
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                        {[
                            ['Geschwindigkeit', 'Unterzeichnungszeiten von Tagen auf Minuten reduziert.'],
                            ['Genauigkeit', 'Keine verlorenen Formulare und keine Übertragungsfehler.'],
                            ['Compliance', 'Zeitgestempelte, verifizierbare, jederzeit prüfbare Aufzeichnungen.'],
                            ['Skalierbarkeit', 'Von einer Schule bis zum globalen Unternehmenseinsatz.'],
                            ['Integration', 'Funktioniert mit bestehenden SIS-, LMS-, CRM-, ERP-Systemen.'],
                        ].map(([t, d]) => (
                            <li key={t} className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/20 bg-white/80 backdrop-blur p-6 shadow-sm transition hover:shadow-md">
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
                                <div className="relative flex items-start gap-4">
                                    <CheckCircle2 className="h-5 w-5 text-[#373B6B]" />
                                    <div>
                                        <p className="font-semibold text-gray-900">{t}</p>
                                        <p className="mt-1 text-sm text-gray-600">{d}</p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* Industries */}
                <Section heading="Branchen, die wir bedienen">
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { label: 'Bildung', desc: 'Einwilligungen, Anmeldungen, Genehmigungen', icon: <BookOpen className="h-5 w-5" /> },
                            { label: 'Außendienst & Inspektionen', desc: 'Arbeitsaufträge, Freigaben', icon: <Wrench className="h-5 w-5" /> },
                            { label: 'Bauwesen & Engineering', desc: 'Baustellengenehmigungen, Sicherheitsfreigaben', icon: <Hammer className="h-5 w-5" /> },
                            { label: 'Gesundheitswesen', desc: 'Einwilligungserklärungen und Empfangsformulare', icon: <HeartPulse className="h-5 w-5" /> },
                            { label: 'Immobilien & Facility', desc: 'Mietverträge, Checklisten', icon: <Home className="h-5 w-5" /> },
                        ].map(item => (
                            <div
                                key={item.label}
                                className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/30 bg-gradient-to-br from-white/85 to-[#373B6B0D] p-6 shadow-sm backdrop-blur transition hover:shadow-md hover:border-[#6E72B8]/50"
                            >
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_25%_20%,rgba(110,114,184,0.25),transparent_70%)] transition-opacity" />
                                <div className="relative flex items-start gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{item.label}</p>
                                        <p className="mt-1 text-xs text-gray-600">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* Values */}
                <Section heading="Unsere Werte">
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            { title: 'Nutzerorientiertes Design', desc: 'Einfache Erfahrungen für alltägliche Anwender.', icon: <User className="h-5 w-5" /> },
                            { title: 'Sicherheit als Standard', desc: 'Datenschutz und Vertrauen in jeder Ebene eingebaut.', icon: <ShieldCheck className="h-5 w-5" /> },
                            { title: 'Zuverlässigkeit', desc: 'Resiliente Synchronisation und Speicherung für den Außendienst.', icon: <RefreshCcw className="h-5 w-5" /> },
                            { title: 'Praktische Innovation', desc: 'KI nur dort, wo sie Fehler verhindert und Zeit spart.', icon: <Cpu className="h-5 w-5" /> },
                            { title: 'Partnerschaft', desc: 'Gemessen an den Erfolgen unserer Kunden.', icon: <Handshake className="h-5 w-5" /> },
                        ].map(v => (
                            <div
                                key={v.title}
                                className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/25 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:shadow-md hover:border-[#6E72B8]/40"
                            >
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_70%_30%,rgba(110,114,184,0.20),transparent_75%)] transition-opacity" />
                                <div className="relative flex items-start gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
                                        {v.icon}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{v.title}</p>
                                        <p className="mt-1 text-xs text-gray-600">{v.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* Security & compliance */}
                <Section heading="Sicherheit & Compliance">
                    <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                        {[
                            'Verschlüsselung bei Übertragung und Speicherung',
                            'Rollenbasierte Zugriffskontrolle (RBAC) und SSO',
                            'Unveränderliche Audit-Trails und manipulationssichere Zeitstempel',
                            'Datenresidenz- und Aufbewahrungskontrollen',
                        ].map(item => (
                            <li key={item} className="flex items-start gap-4 rounded-xl border border-[#4A4F80]/20 bg-white/80 p-5 shadow-sm">
                                <Shield className="h-5 w-5 text-[#373B6B]" />
                                <span className="text-sm text-gray-700">{item}</span>
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* CTA */}
                <div className="text-center pt-10">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Bereit loszulegen?</h2>
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <PrimaryButton href="/de/request-a-demo" icon={<Zap className="h-4 w-4" />}>Demo Anfragen</PrimaryButton>
                        <OutlineButton href="https://sign.spaceaiapp.com/signin" icon={<Rocket className="h-4 w-4" />}>Kostenlos Testen</OutlineButton>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ============ Sub-components ============ */

function Section({ heading, sub, children }: { heading: string; sub?: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-[#373B6B] to-[#6E72B8] bg-clip-text text-transparent">{heading}</h2>
            {sub && <p className="text-gray-600">{sub}</p>}
            {children}
        </section>
    );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl border border-[#4A4F80]/25 bg-white/80 p-6 shadow-sm backdrop-blur transition hover:shadow-md hover:border-[#6E72B8]/40">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,rgba(110,114,184,0.20),transparent_75%)] transition-opacity" />
            <div className="relative flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#373B6B] to-[#6E72B8] text-white shadow-md">
                    {icon}
                </div>
                <div>
                    <p className="font-semibold text-gray-900">{title}</p>
                    <p className="mt-1 text-xs text-gray-600">{desc}</p>
                </div>
            </div>
        </div>
    );
}

function GlassCard({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="relative overflow-hidden rounded-2xl border border-[#4A4F80]/30 bg-gradient-to-br from-white/90 to-[#373B6B0D] p-8 shadow-md backdrop-blur">
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_0%,rgba(110,114,184,0.3),transparent_60%)]" />
            <h3 className="relative mb-4 text-xl font-bold text-[#373B6B]">{title}</h3>
            <p className="relative text-gray-700 leading-relaxed">{children}</p>
        </div>
    );
}

function PrimaryButton({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#373B6B] to-[#6E72B8] px-6 py-3 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
            {icon}
            {children}
        </Link>
    );
}

function OutlineButton({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2 rounded-xl border-2 border-[#373B6B] px-6 py-3 text-[#373B6B] font-semibold hover:bg-[#373B6B]/5 transition-all">
            {icon}
            {children}
        </Link>
    );
}

function GhostButton({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
    return (
        <Link href={href} className="inline-flex items-center gap-2 px-6 py-3 text-gray-600 font-medium hover:text-[#373B6B] transition-all">
            {icon}
            {children}
        </Link>
    );
}
