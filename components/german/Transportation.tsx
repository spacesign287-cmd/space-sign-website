'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FileText,
    ShieldCheck,
    Clock,
    Briefcase,
    Sparkles,
    CheckCircle,
    Truck,
    ClipboardList,
} from 'lucide-react';
import Integrations from '../german/Integrations';

export default function Transportation() {
    const aiFeatures = [
        {
            icon: FileText,
            title: 'KI-gestützte Transportverträge',
            description:
                'Generieren, prüfen und optimieren Sie Transportvereinbarungen mit KI – von Frachtverträgen bis Logistikvereinbarungen – reduzieren Sie manuelles Entwerfen um 80%.',
            color: 'from-blue-500 to-indigo-500',
        },
        {
            icon: ShieldCheck,
            title: 'Compliance und Sicherheit',
            description:
                'Stellen Sie sicher, dass alle Vereinbarungen Transportvorschriften und Sicherheitsstandards entsprechen, mit KI-gestützten Audit-Trails und Versionskontrolle.',
            color: 'from-emerald-500 to-green-500',
        },
        {
            icon: Clock,
            title: 'Beschleunigte Abläufe',
            description:
                'Beschleunigen Sie Transportoperationen durch automatisiertes Routing und Genehmigung, reduzieren Sie Verzögerungen und maximieren Sie Effizienz.',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: Truck,
            title: 'Logistik-Zusammenarbeit',
            description:
                'Vereinen Sie Spediteure, Verlader und Makler auf einer Plattform für effiziente Zusammenarbeit und Datentransparenz.',
            color: 'from-orange-500 to-red-500',
        },
    ];

    const aiInAction = [
        {
            title: 'Fracht und Logistik',
            items: [
                'KI-basierte Spediteurvertragserstellung',
                'Transport- und Versandvertragsautomatisierung',
                'KI-gestützte Routenoptimierung und Tracking',
                'Echtzeit-Zusammenarbeit und Disposition',
            ],
        },
        {
            title: 'Flottenmanagement',
            items: [
                'KI-geprüfte Fahrzeugleasing- und Kaufverträge',
                'Wartungs- und Serviceverträge',
                'Fahrvereinbarungen und Compliance',
                'Kraftstoff- und Lieferantenverträge',
            ],
        },
        {
            title: 'Compliance und Versicherung',
            items: [
                'KI-gestützte regulatorische Compliance-Dokumentation',
                'Versicherungs- und Haftungsvereinbarungen',
                'Sicherheitsprotokolle und Schulungsverträge',
                'Audit-Trails und Berichterstattung',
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
                                <Briefcase className="h-4 w-4 text-blue-600" />
                                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                                    SpaceSign Transport
                                </span>
                            </div>

                            <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                                <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                                    Intelligente Transport-
                                </span>{' '}
                                Vereinbarungen | SpaceSign
                            </h1>

                            <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                                SPACESIGN automatisiert Transportvereinbarungen – von Frachtverträgen bis Flottenmanagement – mit KI-gestützter Dokumentation und Compliance-Workflows.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-blue-700 hover:to-indigo-600 hover:shadow-lg"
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
                                    src="/images/transportation.png"
                                    alt="KI-gestützte Vertragsautomatisierung für Transport"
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

            <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 text-center">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5">
                            <ClipboardList className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-semibold text-blue-600">KI-erweiterte Funktionen</span>
                        </div>
                        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Transport-Workflows verbessern,{' '}
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                                sicher und zuverlässig
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Transportoperationen durch intelligente Vertragsautomatisierung beschleunigen.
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
                            Wie Transportteams{' '}
                            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
                                SpaceSign nutzen
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Erfahren Sie, wie Transport- und Logistikunternehmen mit SpaceSign's intelligenter Vertragsautomatisierung ihre Abläufe beschleunigen.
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
                                            <CheckCircle className="mt-0.5 h-4 w-4 text-blue-600" />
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
