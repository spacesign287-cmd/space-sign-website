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
    Layers,
    ClipboardList,
} from 'lucide-react';
import Integrations from '../german/Integrations';

export default function Legal() {
    const aiFeatures = [
        {
            icon: FileText,
            title: 'KI-gestützte Rechtsentwürfe',
            description:
                'Generieren, prüfen und leiten Sie Rechtsdokumente mit KI – reduzieren Sie manuelles Entwerfen und Verwaltungsaufwand um bis zu 80%.',
            color: 'from-purple-500 to-pink-500',
        },
        {
            icon: ShieldCheck,
            title: 'Compliance und Risikomanagement',
            description:
                'Stellen Sie sicher, dass alle Dokumente rechtlichen Standards entsprechen, mit KI-gestützten Audit-Trails und Versionskontrolle.',
            color: 'from-blue-500 to-indigo-500',
        },
        {
            icon: Clock,
            title: 'Beschleunigte Fallvorbereitung',
            description:
                'Vereinfachen Sie Dokumentenprüfung und Genehmigungen, um rechtliche Zeitpläne zu beschleunigen und die Effizienz zu steigern.',
            color: 'from-green-500 to-teal-500',
        },
        {
            icon: Layers,
            title: 'Nahtlose Mandantenzusammenarbeit',
            description:
                'Vereinen Sie Rechtsteams und Mandanten auf einer sicheren Plattform für effiziente Zusammenarbeit und Datentransparenz.',
            color: 'from-orange-500 to-red-500',
        },
    ];

    const aiInAction = [
        {
            title: 'Vertragsmanagement',
            items: [
                'KI-basierte Vertragserstellung und -analyse',
                'Automatisierte Klauselprüfung und Risikobewertung',
                'Digitale Verhandlungen und E-Signatur',
                'Echtzeit-Zusammenarbeit an Rechtsdokumenten',
            ],
        },
        {
            title: 'Prozessunterstützung',
            items: [
                'Dokumentenerkennung und Beweismittelverwaltung',
                'KI-gestützte Fallanalyse und -zusammenfassung',
                'Vergleichsvereinbarungen und Gerichtsunterlagen',
                'Compliance-Berichte und Audit-Trails',
            ],
        },
        {
            title: 'Mandantenservice',
            items: [
                'KI-gestützte Mandantenaufnahme und Dokumentation',
                'Automatisierung von Testamenten und Nachlassplanung',
                'Geistige Eigentumsvereinbarungen',
                'Regulatorische Compliance-Vorbereitung',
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
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1.5">
                                <Briefcase className="h-4 w-4 text-purple-600" />
                                <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">
                                    SpaceSign Rechtswesen
                                </span>
                            </div>

                            <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                                <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                                    SPACESIGN:
                                </span>{' '}
                                Rechtliche Workflows mit KI transformieren
                            </h1>

                            <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                                SPACESIGN digitalisiert Rechtsdokumente, beschleunigt die Fallvorbereitung und gewährleistet Compliance für rechtliche Workflows – vom Entwurf bis zur Prozessführung.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-purple-700 hover:to-pink-600 hover:shadow-lg"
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
                                    src="/images/legal.png"
                                    alt="KI-gestützte Automatisierung von Rechtsdokumenten"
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
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-1.5">
                            <ClipboardList className="h-4 w-4 text-purple-600" />
                            <span className="text-sm font-semibold text-purple-600">KI-erweiterte Funktionen</span>
                        </div>
                        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Moderne Workflows verbessern,{' '}
                            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                                sicher und zuverlässig
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Dokumente beschleunigen, Compliance stärken und Zusammenarbeit optimieren – alles KI-gestützt.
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
                                    className="cursor-pointer rounded-xl border border-purple-200 bg-white p-6 shadow-md transition-all hover:border-purple-300 hover:shadow-lg"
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
                            Wie Rechtsteams{' '}
                            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                                SpaceSign nutzen
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Erfahren Sie, wie Rechtsorganisationen mit SpaceSign's intelligenter Vertragsautomatisierung ihre Abläufe beschleunigen.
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
                                            <CheckCircle className="mt-0.5 h-4 w-4 text-purple-600" />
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
