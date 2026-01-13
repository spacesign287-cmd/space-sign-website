'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Heart,
    Hospital,
    Brain,
    FileCheck,
    Zap,
    CheckCircle,
    Sparkles,
    Shield,
} from 'lucide-react';
import Integrations from '@/components/german/Integrations';

export default function Healthcare() {
    const coreBenefits = [
        {
            icon: Heart,
            title: 'Patientenzufriedenheit steigern',
            description:
                'Jeder Kontaktpunkt mit Patienten stärkt das Vertrauen. Bieten Sie die sichere, mobiloptimierte digitale Erfahrung, die moderne Patienten erwarten.',
            color: 'from-teal-600 to-blue-600',
        },
        {
            icon: Zap,
            title: 'Verwaltungsworkflows optimieren',
            description:
                'Ermöglichen Sie Mitarbeitern effizienteres Arbeiten und minimieren Sie Kosten durch Automatisierung von Patientenregistrierung, Genehmigungen und Back-Office-Vereinbarungen.',
            color: 'from-blue-600 to-cyan-600',
        },
        {
            icon: FileCheck,
            title: 'EHR-Prozesse integrieren und automatisieren',
            description:
                'Verbinden Sie SpaceSign mit Ihrem EHR zur Synchronisierung von Patientenakten und Betriebsworkflows – eliminieren Sie manuelle Eingriffe.',
            color: 'from-cyan-600 to-blue-700',
        },
    ];

    const healthcareUseCases = [
        {
            title: 'Patientenregistrierung und Genehmigungen',
            items: [
                'Patientendokumente in geführte digitale Formulare umwandeln',
                'Formulare mit früheren Patientendaten automatisch ausfüllen',
                'Abschluss per E-Mail, SMS oder Portalzugang',
                'Barrierefreiheit-Compliance und Genauigkeit sicherstellen',
            ],
        },
        {
            title: 'Recruiting und Mitarbeiter-Onboarding',
            items: [
                'Einstellung durch digitale Onboarding-Vereinbarungen beschleunigen',
                'Zertifizierungs- und Dokumentenvalidierung automatisieren',
                'Remote- und sichere Signaturprozesse ermöglichen',
                'Digitale HR-Workflows zentralisieren',
            ],
        },
        {
            title: 'Regulatorische Compliance: DSGVO und Datenschutz',
            items: [
                'Manipulationssichere Audit-Trails für jede Unterschrift',
                'DSGVO- und Datenschutz-Compliance digital durchsetzen',
                'Audit-fähige Aufzeichnungen pflegen',
                'Menschliche Fehler bei sensiblen Compliance-Prozessen minimieren',
            ],
        },
        {
            title: 'Klinische Forschung',
            items: [
                'Aufzeichnungen gemäß regulatorischer Standards führen',
                'Einwilligungserklärungen und Genehmigungen digital verfolgen',
                'Audit-fähige Dokumentation bereitstellen',
                'Regulatorische Workflows mit E-Signaturen vereinfachen',
            ],
        },
        {
            title: 'Intelligente Workflows',
            items: [
                'Arztdokumentation und Fortbildungsmaterialien automatisieren',
                'Assistenzarzt-Onboarding und interne Formulare digitalisieren',
                'Wertvolle Zeit für Patientenversorgung zurückgewinnen',
                'Nahtlose abteilungsübergreifende Zusammenarbeit ermöglichen',
            ],
        },
        {
            title: 'Verträge und Vereinbarungen',
            items: [
                'Verträge und Arztvereinbarungen digitalisieren',
                'Mit KI Erkenntnisse aus Verträgen extrahieren',
                'Verhandlungen beschleunigen und Risiken reduzieren',
                'Genehmigungsworkflows sicher automatisieren',
            ],
        },
        {
            title: 'Virtuelle Patientenbesuche',
            items: [
                'Mit EHR für Remote-Dokumentenerfassung integrieren',
                'Patienten überall digitale Aufnahmeformulare signieren lassen',
                'Papierarbeit bei Ankunft eliminieren',
                'Signierte Dokumente automatisch zur Patientenakte synchronisieren',
            ],
        },
        {
            title: 'Patientendokumente automatisch ausfüllen',
            items: [
                'Demografische Daten, Versicherung und Allergien vorausfüllen',
                'Wiederholte Dateneingabe für Patienten reduzieren',
                'Vorlagenerstellung für Mitarbeiter vereinfachen',
                'Dokumentengenauigkeit und -geschwindigkeit verbessern',
            ],
        },
        {
            title: 'Innovative Versorgungsansätze',
            items: [
                'Digitale Unterschriften am Krankenbett oder remote unterstützen',
                'Virtuelle Konsultationen und Genehmigungen ermöglichen',
                'Unterversorgte oder abgelegene Patienten einfach erreichen',
                'Digital-native Patienten effektiv ansprechen',
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            <section className="pt-28 pb-10 md:pt-32 md:pb-12">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1.5">
                                <Hospital className="h-4 w-4 text-teal-700" />
                                <span className="text-xs font-bold text-teal-700 uppercase tracking-wide">
                                    SpaceSign Gesundheitswesen
                                </span>
                            </div>

                            <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                                <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                                    Patientenversorgung transformieren
                                </span>{' '}
                                auf der gesamten Gesundheitsreise
                            </h1>

                            <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                                Mit SpaceSign Patienten priorisieren und nachhaltiges Wachstum erzielen. Maximieren Sie EHR-Effizienz, verbessern Sie Koordination und erweitern Sie den Zugang durch KI-gestützte Analysen, intelligente Workflows, APIs und nahtlose Integrationen.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-teal-700 hover:to-blue-700 hover:shadow-lg"
                                >
                                    Kostenlos starten
                                    <Sparkles className="h-4 w-4" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                        >
                            <div className="overflow-hidden rounded-2xl shadow-2xl">
                                <Image
                                    src="/images/healthcare.png"
                                    alt="KI-gestützte digitale Workflows im Gesundheitswesen"
                                    width={700}
                                    height={500}
                                    className="h-auto w-full object-cover"
                                    priority
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-10 border-t border-gray-100 bg-white grid-pattern-bg">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl mb-3">
                            Gesundheitsoperationen{' '}
                            <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                                beschleunigen
                            </span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Patientenerfahrung verbessern und Verwaltungsworkflows im gesamten Gesundheitsökosystem optimieren.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {coreBenefits.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.03, y: -3 }}
                                    transition={{ duration: 0.3 }}
                                    className="rounded-xl border border-teal-200 bg-white p-6 shadow-md hover:shadow-lg"
                                >
                                    <div
                                        className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                                    >
                                        <Icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                            SpaceSign im{' '}
                            <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                                Gesundheitsökosystem
                            </span>
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            SpaceSign ermöglicht Gesundheitsorganisationen, Abläufe sicher zu optimieren, Dokumente zu digitalisieren und den Zugang zur Versorgung zu erweitern.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {healthcareUseCases.map((section, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
                            >
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                                    {section.title}
                                </h3>
                                <ul className="space-y-3">
                                    {section.items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                            <CheckCircle className="mt-0.5 h-4 w-4 text-teal-600" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-12 border-t border-gray-100 bg-white grid-pattern-bg">
                <div className="container mx-auto max-w-5xl px-4 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 flex justify-center items-center gap-2">
                        💻 SpaceSign EHR-Verbindung
                    </h3>
                    <p className="text-gray-600 max-w-3xl mx-auto mb-6">
                        Transformieren Sie Ihre Patienten- und Mitarbeitererfahrung durch digitale Aufnahme-Workflows für Remote- und Klinikbesucher. Übertragen Sie Patientenformulare automatisch per SMS oder E-Mail aus dem EHR, erfassen Sie E-Signaturen und synchronisieren Sie sie zurück zur Patientenakte – alles ohne manuellen Aufwand.
                    </p>
                </div>
            </section>

            <Integrations />
        </div>
    );
}
