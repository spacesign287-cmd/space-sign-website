'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FileSignature,
    Shield,
    Clock,
    Users,
    Sparkles,
    CheckCircle,
    FolderSearch,
    Briefcase,
} from 'lucide-react';
import Integrations from '../german/Integrations';

export default function AccountingTax() {
    const aiFeatures = [
        {
            icon: Clock,
            title: 'Notwendige Geschwindigkeit in zeitkritischen Situationen',
            description:
                'Übertragen Sie Steuer- und Finanzdokumente zur digitalen Signatur und eliminieren Sie zeitaufwändige Aufgaben und Komplexität. Schnellere Dokumentenabwicklung, damit Sie sich auf Kundenlieferungen konzentrieren können.',
            color: 'from-indigo-500 to-blue-600',
        },
        {
            icon: Shield,
            title: 'Sicherheits- und Regulierungsanforderungen erfüllen',
            description:
                'SpaceSign entspricht strengen internationalen Sicherheitsrahmen und bietet robuste Authentifizierung, detaillierte Audit-Trails und integrierte Identitätsverifizierung für vollständige Compliance.',
            color: 'from-purple-500 to-indigo-600',
        },
        {
            icon: Users,
            title: 'Modernes Kundenerlebnis bieten',
            description:
                'Standardisieren Sie Ihre Kunden-Onboarding- und Signatur-Workflows, konzentrieren Sie sich mehr auf Beratung und Kundenbeziehungen und reduzieren Sie gleichzeitig den Verwaltungsaufwand.',
            color: 'from-blue-500 to-indigo-500',
        },
        {
            icon: FolderSearch,
            title: 'KI-gestützte Suche und Analyse',
            description:
                'Nutzen Sie intelligente Automatisierung und KI-Erkenntnisse, um Ihre Buchhaltungs- und Steuerdokumente mühelos zu verfolgen, zu organisieren und zu verbessern.',
            color: 'from-indigo-500 to-violet-600',
        },
    ];

    const aiInAction = [
        {
            title: 'Kundenbindung',
            items: [
                'Geschäftsvereinbarungen',
                'Geschäftskontinuitätsverträge',
                'Vertraulichkeitsvereinbarungen',
                'Gebührentabellen',
            ],
        },
        {
            title: 'Kundenservice',
            items: [
                'Abschlussberichte',
                'Prüfungsbestätigungen',
                'Vollmachtsdokumente',
                'Unternehmensgründungen',
                'Rechnungsstellung und Zahlungsabwicklung',
            ],
        },
        {
            title: 'Recruiting und Team-Onboarding',
            items: [
                'Arbeitsvertragsangebote',
                'Freiberuflerverträge',
                'Hintergrundprüfungsautorisierungen',
                'Steuerdokumente',
                'Richtlinienbestätigungen',
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-white grid-pattern-bg">
            {/* Hero-Bereich */}
            <section className="pt-28 pb-10 md:pt-32 md:pb-12">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
                        {/* Linker Inhalt */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5">
                                <Briefcase className="h-4 w-4 text-indigo-600" />
                                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">
                                    SpaceSign Buchhaltung und Steuern
                                </span>
                            </div>

                            <h1 className="mb-3 text-5xl font-extrabold leading-tight text-gray-900 sm:text-6xl">
                                <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                                    KI E-Signatur
                                </span>{' '}
                                Buchhaltung und Steuern | SpaceSign
                            </h1>

                            <p className="mb-5 text-lg text-gray-600 leading-relaxed max-w-xl">
                                Vereinfachen Sie Buchhaltungs- und Steuer-Workflows mit SpaceSign. Senden, signieren und verwalten Sie Dokumente sicher mit KI-gestützter Automatisierung, Analyse und vollständiger Compliance.
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="https://sign.spaceaiapp.com/signin"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-indigo-700 hover:to-blue-700 hover:shadow-lg"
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

                        {/* Rechtes Bild */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.15 }}
                            className="relative"
                        >
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <Image
                                    src="/images/accounting.png"
                                    alt="KI-gestützte Dokumentensignatur für Buchhaltungs- und Steuerfachleute"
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

            {/* KI-Funktionen */}
            <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 text-center">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-1.5">
                            <FileSignature className="h-4 w-4 text-indigo-600" />
                            <span className="text-sm font-semibold text-indigo-600">
                                KI-erweiterte Funktionen
                            </span>
                        </div>
                        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Moderne Workflows verbessern,{' '}
                            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                                sicher und zuverlässig
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Engpässe beseitigen, Compliance sicherstellen und Produktivität durch Automatisierung und KI-Analyse steigern.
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
                                    className="cursor-pointer rounded-xl border border-indigo-200 bg-white p-6 shadow-md transition-all hover:border-indigo-300 hover:shadow-lg"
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

            {/* KI in der Praxis */}
            <section className="py-10 bg-white grid-pattern-bg border-t border-gray-100">
                <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                    <div className="mb-8 text-center">
                        <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">
                            Wie Buchhaltungs- und Steuerkanzleien{' '}
                            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                                SpaceSign nutzen
                            </span>
                        </h2>
                        <p className="mx-auto max-w-2xl text-base text-gray-600">
                            Vom Kunden-Onboarding bis zur Compliance-Berichterstattung ermöglicht SpaceSign Fachleuten, jeden Schritt zu automatisieren und zu optimieren.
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
                                            <CheckCircle className="mt-0.5 h-4 w-4 text-indigo-600" />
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
