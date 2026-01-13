import { Search, User, ArrowRight, Shield, FileCheck, Zap } from "lucide-react";

export default function GermanHero() {
    const userName = "Space AI";
    const userEmail = "user@spaceai.com";

    return (
        <section className="relative min-h-screen overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(140,69,255,0.08),transparent_50%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.08),transparent_50%)]"></div>

            {/* Floating Orbs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>

            <div className="container relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div className="grid items-center gap-x-20 gap-y-16 py-16 lg:grid-cols-2 lg:py-20">
                    {/* Left Content */}
                    <div className="space-y-8 lg:pt-12">
                        {/* Brand Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-100/80 to-blue-100/80 backdrop-blur-sm px-4 py-2 text-sm font-medium text-purple-700 shadow-sm border border-purple-200/50">
                            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                            <span>100% Open Source • Self-Hosting • KI-gestützt</span>
                        </div>

                        {/* Main Heading */}
                        <div className="space-y-4">
                            <h1 className="text-5xl font-bold leading-tight text-gray-900 sm:text-6xl lg:text-7xl tracking-tight">
                                <span className="bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800 bg-clip-text text-transparent">
                                    SPAC
                                </span>
                                <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-blue-700 bg-clip-text text-transparent">
                                    E-SIGN
                                </span>
                            </h1>

                            {/* Powered By Logo Section */}
                            <div className="flex items-center gap-2 mt-2">
                                <span className="text-sm font-semibold text-gray-500 tracking-wide">
                                    Powered by
                                </span>
                                <div className="flex items-center gap-0.5 group cursor-pointer transition-all">
                                    <img
                                        src="/images/icononly_transparent_nobuffer.png"
                                        alt="PACE AI"
                                        className="h-5 w-5 object-contain group-hover:scale-110 group-hover:rotate-[8deg] transition-transform duration-300"
                                    />
                                    <span className="text-2xl font-extrabold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-blue-600 transition-all">
                                        PACE AI
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Sub Heading */}
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug mt-4">
                            E-Signaturen, die denken.
                            <br />
                            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">KI, die handelt.</span>
                        </h2>

                        <p className="max-w-xl text-lg leading-relaxed text-gray-600 mt-2">
                            Automatische Signaturfelder. Dokumente interaktiv befragen. Verträge sofort analysieren.
                            Die einzige <span className="font-semibold text-gray-900">vollständig selbst-hostbare</span>,
                            <span className="font-semibold text-gray-900"> KI-gestützte</span> E-Signatur-Plattform — ohne Vendor Lock-in.
                        </p>

                        {/* Feature Pills */}
                        <div className="flex flex-wrap gap-3 pt-4">
                            {[
                                { icon: Zap, text: "KI Auto-Tagging", color: "text-purple-600" },
                                { icon: FileCheck, text: "Dokument-Chat & Analyse", color: "text-blue-600" },
                                { icon: Shield, text: "Überall Self-Hosting", color: "text-green-600" },
                            ].map((f, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2 rounded-lg bg-white/60 backdrop-blur-sm px-4 py-2 shadow-sm border border-gray-200/50 hover:bg-white/80 hover:shadow-md transition-all duration-300 cursor-pointer"
                                >
                                    <f.icon className={`h-4 w-4 ${f.color}`} />
                                    <span className="text-sm font-medium text-gray-700">{f.text}</span>
                                </div>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-4 pt-6">
                            <a
                                href="https://sign.spaceaiapp.com/signin"
                                className="group flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-purple-500/50 hover:scale-105 cursor-pointer"
                            >
                                Kostenlos signieren
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a
                                href="/de/request-a-demo"
                                className="px-8 py-3.5 bg-white/70 backdrop-blur-sm text-gray-700 font-semibold rounded-full border-2 border-gray-300/70 hover:border-purple-600 hover:text-purple-600 hover:bg-white/90 transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
                            >
                                Demo ansehen →
                            </a>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex items-center gap-6 pt-4 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                                <span>Open Source</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Shield className="h-4 w-4" />
                                <span>SOC 2 Bereit</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FileCheck className="h-4 w-4" />
                                <span>eIDAS & ESIGN konform</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Content - App Mockup */}
                    <div className="relative flex justify-end lg:justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-blue-400 rounded-2xl blur-3xl opacity-20"></div>

                        <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-gray-200/50 bg-white/80 backdrop-blur-md shadow-2xl hover:shadow-purple-500/20 transition-shadow duration-500">
                            {/* Header */}
                            <div className="flex items-center justify-between border-b border-gray-200/50 bg-gradient-to-r from-gray-50/80 to-white/80 backdrop-blur-sm px-5 py-3.5">
                                <span className="text-sm font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                    SPACE SIGN
                                </span>
                                <div className="flex items-center space-x-3">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400 pointer-events-none" />
                                        <input
                                            type="text"
                                            placeholder="Suchen"
                                            className="w-40 rounded-lg border border-gray-300/70 bg-white/70 backdrop-blur-sm py-1.5 pl-9 pr-3 text-sm text-gray-700 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 hover:bg-white/90 transition-all cursor-text"
                                        />
                                    </div>
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-500 shadow-sm hover:shadow-md hover:scale-110 transition-all duration-300 cursor-pointer">
                                        <User className="h-4 w-4 text-white" />
                                    </div>
                                </div>
                            </div>

                            {/* File Header */}
                            <div className="flex items-center justify-between border-b border-gray-200/50 bg-gray-50/70 backdrop-blur-sm px-5 py-3">
                                <div className="flex items-center gap-3">
                                    <div className="h-6 w-6 rounded-md bg-gradient-to-br from-green-400 to-green-600 shadow-sm"></div>
                                    <span className="text-sm font-medium text-gray-700">
                                        Partnerschaftsvertrag.pdf
                                    </span>
                                </div>
                                <button className="rounded-lg bg-gray-200/70 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-300/80 hover:scale-105 transition-all duration-300 cursor-pointer">
                                    Verwalten
                                </button>
                            </div>

                            {/* Document Mockup */}
                            <div className="flex flex-col md:h-[420px] md:flex-row">
                                <div className="h-64 flex-1 space-y-4 overflow-y-auto bg-gradient-to-br from-gray-50/50 to-white/50 backdrop-blur-sm p-8 md:h-auto">
                                    <div className="h-3 w-11/12 rounded-full bg-gradient-to-r from-gray-300/80 to-gray-200/80"></div>
                                    <div className="h-3 w-10/12 rounded-full bg-gradient-to-r from-gray-300/80 to-gray-200/80"></div>
                                    <div className="h-3 w-9/12 rounded-full bg-gradient-to-r from-gray-300/80 to-gray-200/80"></div>

                                    <div className="space-y-2 pt-4">
                                        <div className="h-2 w-full rounded-full bg-gray-200/70"></div>
                                        <div className="h-2 w-full rounded-full bg-gray-200/70"></div>
                                        <div className="h-2 w-11/12 rounded-full bg-gray-200/70"></div>
                                    </div>

                                    <div className="flex justify-center pt-8">
                                        <button className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 text-sm cursor-pointer">
                                            📝 Unterschreiben
                                        </button>
                                    </div>
                                </div>

                                {/* Right Sidebar */}
                                <div className="w-full space-y-4 border-t border-gray-200/50 bg-white/70 backdrop-blur-sm p-5 md:w-64 md:border-l md:border-t-0">
                                    <h3 className="text-sm font-bold text-gray-900">Dokument unterschreiben</h3>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        Bitte überprüfen Sie die erforderlichen Felder, um die Unterschrift abzuschließen.
                                    </p>

                                    <div className="space-y-3">
                                        <div>
                                            <label className="mb-1.5 block text-xs font-medium text-gray-600">
                                                Name
                                            </label>
                                            <input
                                                type="text"
                                                value={userName}
                                                readOnly
                                                className="w-full rounded-lg border border-gray-300/70 bg-gray-50/70 px-3 py-2 text-sm text-gray-900 cursor-not-allowed"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-xs font-medium text-gray-600">
                                                E-Mail-Adresse
                                            </label>
                                            <input
                                                type="email"
                                                value={userEmail}
                                                readOnly
                                                className="w-full rounded-lg border border-gray-300/70 bg-gray-50/70 px-3 py-2 text-sm text-gray-900 cursor-not-allowed"
                                            />
                                        </div>
                                        <div>
                                            <label className="mb-1.5 block text-xs font-medium text-gray-600">
                                                Unterschrift
                                            </label>
                                            <div className="relative flex h-20 w-full items-center justify-center rounded-lg border-2 border-dashed border-gray-300/70 bg-gradient-to-br from-blue-50/60 to-purple-50/60 backdrop-blur-sm hover:border-purple-400 transition-all duration-300 cursor-pointer">
                                                <span className="absolute right-2 top-1.5 rounded bg-purple-100/80 px-1.5 py-0.5 text-xs font-medium text-purple-700">
                                                    Jetzt
                                                </span>
                                                <div className="font-serif text-2xl italic bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                                    {userName}
                                                </div>
                                                <span className="absolute bottom-1.5 left-2 text-xs text-gray-400">
                                                    Klicken zum Unterschreiben
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-2">
                                        <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 text-sm cursor-pointer">
                                            Weiter →
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
