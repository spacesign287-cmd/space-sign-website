'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Signature,
    CheckCircle,
    Lock,
    Zap,
    FileText,
    Users,
    Sparkles,
    Clock,
    Shield,
} from 'lucide-react';
import Integrations from '@/components/german/Integrations';
import AILayerShowcase from '@/components/german/AILayerShowcase';

export default function GermanESignature() {
    const features = [
        {
            icon: Signature,
            title: 'Handschrift-Signatur-Generator und PDF-Signierung',
            description:
                'Erstellen Sie digitale Signaturen mit unserem fortschrittlichen Handschrift-Signatur-Generator online. Zeichnen Sie sofort Ihre Unterschrift und signieren Sie PDFs – rechtsgültig und audit-bereit auf allen Geräten.',
            color: 'from-purple-600 to-indigo-600',
        },
        {
            icon: Lock,
            title: 'Enterprise-Sicherheit',
            description:
                'Verschlüsselung, manipulationssichere Audit-Trails und erweiterte Unterzeichner-Authentifizierung zum Schutz jeder Vereinbarung.',
            color: 'from-sky-600 to-blue-700',
        },
        {
            icon: Zap,
            title: 'Automatisierte Genehmigungsworkflows',
            description:
                'Erstellen Sie bedingte Weiterleitung, Erinnerungen und automatisierte Schritte, damit Vereinbarungen schneller und mit weniger manueller Arbeit fließen.',
            color: 'from-emerald-500 to-teal-500',
        },
        {
            icon: FileText,
            title: 'Vorlagen und Massenversand',
            description:
                'Speichern Sie Vorlagen für wiederholbare Vereinbarungen und senden Sie sie mit einem einzigen Vorgang an mehrere Empfänger.',
            color: 'from-pink-500 to-rose-500',
        },
    ];

    const steps = [
        {
            title: 'Vorbereiten',
            desc: 'Laden Sie Ihre Vereinbarung hoch oder erstellen Sie sie, fügen Sie Felder und Empfänger in Sekunden hinzu.',
            icon: FileText,
        },
        {
            title: 'Senden',
            desc: 'Senden Sie per E-Mail, SMS oder direktem Link – Empfänger können auf jedem Gerät unterschreiben.',
            icon: Sparkles,
        },
        {
            title: 'Abschließen',
            desc: 'Erhalten Sie unterschriebene, zeitgestempelte und auditierbare Dokumente, bereit zur Speicherung oder Verarbeitung.',
            icon: CheckCircle,
        },
    ];

    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            {/* Hero-Bereich */}
            <section className="pt-28 pb-12 md:pt-32 md:pb-16">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-10 items-center lg:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55 }}
                        >
                            <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5 mb-4">
                                <Signature className="h-4 w-4 text-purple-700" />
                                <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                                    SpaceSign E-Signatur
                                </span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                                E-Signatur und PDF-Signiersoftware | SpaceSign
                            </h1>

                            <p className="text-lg text-gray-600 max-w-2xl mb-6">
                                Erstellen Sie digitale Signaturen mit unserem fortschrittlichen Handschrift-Signatur-Generator. Zeichnen Sie sofort Ihre Unterschrift und signieren Sie PDFs online. Rechtsgültige E-Signaturen für moderne Unternehmen – schnell, sicher und vollständig auditierbar.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform"
                                >
                                    Kostenlos starten
                                    <Sparkles className="h-4 w-4" />
                                </Link>

                                <Link
                                    href="/de/pricing"
                                    className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50 transition"
                                >
                                    Pläne und Preise ansehen
                                </Link>
                            </div>

                            {/* Vorteilskarten */}
                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.45 }}
                                    className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                                >
                                    <div className="inline-flex items-center gap-3">
                                        <Zap className="h-6 w-6 text-emerald-500" />
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">Automatisierte Genehmigung</div>
                                            <div className="text-xs text-gray-500">Reduzieren Sie manuelle Schritte durch intelligente Weiterleitung und Erinnerungen.</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500">Probieren Sie eine Vorlage aus und senden Sie Ihre erste Vereinbarung in 2 Minuten.</div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.05 }}
                                    className="flex flex-col gap-3 rounded-2xl p-4 bg-gradient-to-r from-indigo-50 to-white border border-gray-100 shadow-lg"
                                >
                                    <div className="inline-flex items-center gap-3">
                                        <Lock className="h-6 w-6 text-sky-600" />
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">Enterprise-Sicherheit</div>
                                            <div className="text-xs text-gray-500">Verschlüsselung, Audit-Trails und Unterzeichner-Verifizierung.</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500">Erfüllt geschäftliche und rechtliche Anforderungen – konfigurierbare Authentifizierungsoptionen.</div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.55, delay: 0.1 }}
                                    className="flex flex-col gap-3 rounded-2xl p-4 bg-white border border-gray-100 shadow-lg"
                                >
                                    <div className="inline-flex items-center gap-3">
                                        <Users className="h-6 w-6 text-violet-600" />
                                        <div>
                                            <div className="text-sm font-semibold text-gray-900">In Ihren Tech-Stack integrieren</div>
                                            <div className="text-xs text-gray-500">Integration mit CRM, Speicher und Workflow-Tools.</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-500">Vorgefertigte Konnektoren und leistungsstarke API, um Daten fließen zu lassen.</div>
                                </motion.div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/esign1.png"
                                    alt="Person unterschreibt Dokument auf Mobilgerät und Desktop"
                                    width={900}
                                    height={600}
                                    className="w-full h-auto object-cover"
                                    priority
                                />
                            </div>

                            <motion.div
                                className="absolute -bottom-8 left-6 right-6 mx-auto max-w-xl rounded-2xl bg-gradient-to-r from-white to-gray-50 p-4 border border-gray-100 shadow-lg flex items-center justify-between"
                                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ delay: 0.55, duration: 0.45 }}
                            >
                                <div className="flex items-start gap-4">
                                    <Shield className="h-6 w-6 text-purple-600 mt-1" />
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">Signatur-Einblicke und Audit</div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            Erhalten Sie manipulationssichere Audit-Trails, Unterzeichner-IP- und Gerätemetadaten sowie herunterladbare Zertifikate – halten Sie jede Vereinbarung verifizierbar.
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <Link
                                        href="/de/pricing"
                                        className="inline-flex items-center gap-2 rounded-lg bg-white border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50 transition shadow-sm"
                                    >
                                        Pläne ansehen
                                    </Link>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* So funktioniert es */}
            <section className="py-16 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                            Signieren in drei Schritten
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Von der Vorbereitung bis zum Abschluss – der gesamte Prozess ist einfach und schnell.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="relative rounded-2xl p-6 bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow"
                                >
                                    <div className="absolute -top-4 left-6">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                                            {index + 1}
                                        </div>
                                    </div>

                                    <Icon className="h-12 w-12 text-purple-600 mb-4 mt-2" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-gray-600">{step.desc}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Funktionsdetails */}
            <section className="py-16 bg-white">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">
                            Leistungsstarke Funktionen, einfache Erfahrung
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Alles, was Sie brauchen, um Vereinbarungen schnell und sicher abzuwickeln.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="rounded-2xl p-8 bg-gradient-to-br from-gray-50 to-white border border-gray-100 shadow-lg hover:shadow-xl transition-all"
                                >
                                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* AI-Präsentation */}
            <AILayerShowcase
                title="SpaceSign AI für jede Vereinbarung"
                description="Dokument-Chat, Klauselanalyse, konversationelle Nachverfolgung und Repository-Suche sind jetzt in SpaceSign integriert, damit Teams in Sekunden von Upload zu Antworten kommen."
                bullets={[
                    'Referenzieren Sie jede Nachricht sicher mit audit-bereiten Zitaten.',
                    'Entdecken Sie Blocker durch automatisierte Risikoeinblicke vor der Übergabe.',
                    'Starten Sie AI-Erfahrungen direkt aus jedem Dealroom oder Template.',
                ]}
                align="left"
            />

            {/* Integrationen */}
            <Integrations />

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-purple-600 to-indigo-600">
                <div className="container mx-auto max-w-4xl px-4 text-center">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        Bereit, Ihren Vereinbarungsprozess zu beschleunigen?
                    </h2>
                    <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
                        Starten Sie jetzt und senden Sie Ihre erste Vereinbarung in wenigen Minuten. Keine Kreditkarte erforderlich.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            href="https://sign.spaceaiapp.com/signin"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-purple-600 shadow-lg hover:scale-[1.02] transition-transform"
                        >
                            Kostenlos starten
                            <Sparkles className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/de/request-a-demo"
                            className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
                        >
                            Demo vereinbaren
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
