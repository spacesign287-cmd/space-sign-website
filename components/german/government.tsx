'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Shield,
    FileText,
    Landmark,
    Zap,
    Lock,
    Brain,
    CheckCircle,
    Sparkles,
} from 'lucide-react';
import Integrations from '@/components/german/Integrations';

export default function Government() {
    const aiFeatures = [
        {
            icon: Shield,
            title: 'Sichere E-Signaturen für Behörden-Workflows',
            description:
                'Ende-zu-Ende-Verschlüsselung und KI-gestützte Verifizierung gewährleisten Authentizität und Compliance über alle Behörden hinweg.',
            color: 'from-blue-600 to-blue-700',
        },
        {
            icon: Brain,
            title: 'KI-gestützte Dokumentenklassifizierung',
            description:
                'Automatische Erkennung, Kennzeichnung und Weiterleitung von Richtliniendokumenten, Ausschreibungen und Genehmigungen an die richtige Abteilung.',
            color: 'from-green-600 to-green-700',
        },
        {
            icon: FileText,
            title: 'Automatisiertes Aktenmanagement',
            description:
                'KI pflegt sichere digitale Nachverfolgung und klassifiziert Behördenakten für einfache Audits und Compliance-Prüfungen.',
            color: 'from-purple-600 to-purple-700',
        },
        {
            icon: Zap,
            title: 'Workflow-Automatisierung und Transparenz',
            description:
                'Beschleunigte Entscheidungsfindung durch automatisiertes Routing, Tracking und Genehmigungsbenachrichtigungen für behördenübergreifende Zusammenarbeit.',
            color: 'from-orange-500 to-orange-600',
        },
    ];

    const aiInAction = [
        {
            title: 'Bürgerservices',
            items: [
                'KI-Validierung von Anträgen und Ausweisdokumenten',
                'Automatisches Ausfüllen und Validieren von Formularen',
                'Intelligente Weiterleitung an die richtige Behörde',
                'Echtzeit-Antragsverfolgung für Bürger',
            ],
        },
        {
            title: 'Behördenübergreifende Workflows',
            items: [
                'Digitale Genehmigungsketten für beschleunigte Genehmigungen',
                'KI-Erkennung von doppelten oder widersprüchlichen Einreichungen',
                'Sichere digitale Signaturen mit nachvollziehbaren Protokollen',
                'Datengesteuerte Erkenntnisse für Performance-Tracking',
            ],
        },
        {
            title: 'Öffentliche Akten und Compliance',
            items: [
                'KI-gestützte Compliance und Audit-Vorbereitung',
                'Automatische Klassifizierung und Kennzeichnung von Akten',
                'Verschlüsselung für Dokumentenvertraulichkeit',
                'Automatische Archivierung für Langzeitspeicherung',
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
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5">
                                <Landmark className="h-4 w-4 text-blue-700" />
                                <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">
                                    SpaceSign Behörden
                                </span>
                            </div>

                            <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                                <span className="bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
                                    Sichere intelligente Dokumentensignierung
                                </span>{' '}
                                Behörden
                            </h1>

                            <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                                Vereinfachen Sie die Verwaltung, gewährleisten Sie Compliance und erhöhen Sie Transparenz mit KI-gestützten E-Signatur-Workflows, die speziell für Behörden entwickelt wurden.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-800 hover:to-green-700 hover:shadow-lg"
                                >
                                    Kostenlos starten
                                    <Sparkles className="h-4 w-4" />
                                </Link>
                                <Link
                                    href="/de/request-a-demo"
                                    className="inline-flex items-center gap-2 rounded-lg border border-gray-800 bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-lg"
                                >
                                    Demo anfordern
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="relative"
                        >
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <Image
                                    src="/images/government.png"
                                    alt="KI-Dokumentensignierung für Behörden"
                                    width={600}
                                    height={600}
                                    className="h-auto w-full object-cover"
                                    priority
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 text-center">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
                            <Lock className="h-4 w-4 text-blue-700" />
                            <span className="text-sm font-semibold text-blue-700">KI-gesteuert</span>
                        </div>
                        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Den öffentlichen Sektor mit{' '}
                            <span className="bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
                                KI-Funktionen
                            </span>{' '}
                            stärken
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Sichere Automatisierung und Erkenntnisse für schnellere, intelligentere und transparentere Verwaltung.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        {aiFeatures.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.03, y: -3 }}
                                    transition={{ duration: 0.3 }}
                                    className="cursor-pointer rounded-xl border border-blue-200 bg-white p-6 shadow-md transition-all hover:border-blue-300 hover:shadow-lg"
                                >
                                    <div
                                        className={`mb-3 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} p-2.5`}
                                    >
                                        <Icon className="h-6 w-6 text-white" strokeWidth={2} />
                                    </div>
                                    <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 text-center">
                        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            KI in{' '}
                            <span className="bg-gradient-to-r from-blue-700 to-green-600 bg-clip-text text-transparent">
                                Behörden
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Erfahren Sie, wie KI Verwaltung, Compliance und Bürgerservices verbessert.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {aiInAction.map((section, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.03 }}
                                transition={{ duration: 0.3 }}
                                className="cursor-pointer rounded-xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg"
                            >
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">{section.title}</h3>
                                <ul className="space-y-3">
                                    {section.items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                            <CheckCircle className="mt-0.5 h-4 w-4 text-blue-700" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Integrations />
        </div>
    );
}
